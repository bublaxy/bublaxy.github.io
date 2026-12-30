import{s as mt,j as Rc,a as Iu,p as ui,t as Ye,c as _s,r as rl,b as Nu,w as Uu,d as kr,e as al,n as Sn,f as Fu,g as ol,h as Ds,i as Ou,k as Ea,l as Bu,m as Cc,o as dr,q as yr,u as Gr,v as zu,x as ku,y as Gu,z as Hr,A as Hu,B as _i,C as Is,D as ii,E as Vu,F as Wu,G as ll,H as Xu,I as cl,J as Ns,K as qu,L as ul,M as Pc,N as pr,O as Yu,P as wa,Q as Ku,R as Vr,S as Zu,T as us,U as Ju,V as Ta,W as $u,X as Qu}from"./index-CLY0DUtp.js";const hl="bublaxy:museum-tour:v1";function ju(i,t,e){const n=document.createElement("div");n.id="tourBar";const s=document.createElement("button");s.id="tourOpen",s.textContent=mt("✧ 导览","✧ Guide");const r=document.createElement("div");r.id="tourCard",r.hidden=!0,r.innerHTML='<strong></strong><p aria-live="polite"></p><div><button id="tourSkip"></button><button id="tourGo"></button><button id="tourNext"></button></div>',n.append(t,s,r),i.append(n);const a=[[mt("瓶中的梦","Dreams in bottles"),e?mt("拖动环顾，轻点发光的梦瓶走近它，再点一次重温梦境。","Drag to look around. Tap a glowing bottle to approach, then tap again to enter."):mt("记下一场梦，它就会变成发光的梦瓶。点梦瓶可以回到梦里。","Write a dream to light your first bottle. Tap it to return to that world."),e?mt("找梦瓶","Find bottle"):mt("记梦","Write"),()=>i.querySelector("#focusDream").click()],[mt("伙伴家园 · 梦境小岛","Companion island"),mt("从「伙伴家园」登岛，在「生活」里钓鱼、做饭。在两场梦里结识同一位伙伴，攒够 5 ♥ 就能邀它入住。","Open Spirit haven to visit your island. Tap Life to fish or cook. Meet a friend in two dreams and earn 5 ♥ to have them move in."),mt("去小岛","Visit"),()=>t.click()],[mt("隐藏彩蛋 · 窗边的信","Secret · Window Letter"),mt("在岛上建一间小屋，等伙伴回来休息。打开「奇遇」还能找到另外两条线索。","Build a cottage and wait for a resident to rest. Open Tales for two more clues."),mt("看奇遇","Tales"),()=>{var v;t.click(),(v=i.querySelector('[data-action="tab3"]'))==null||v.click()}]],o=Rc(),l=Iu.filter(v=>!ui(v,o).unlocked),c=document.createElement("div");c.id="starterChoices",r.querySelector("p").after(c);let u=l[0];function f(v){u=v,Array.from(c.children).forEach((T,S)=>T.setAttribute("aria-pressed",String(l[S]===v)))}for(const v of l){const T=document.createElement("button");T.textContent=Ye(v),T.onclick=()=>f(v),c.append(T)}f(u);const h=()=>u&&!rl();function m(){s.textContent=h()&&r.hidden?mt("✦ 领伙伴","✦ Adopt"):mt("✧ 导览","✧ Guide")}m();let _=0;const M=r.querySelector("#tourSkip"),d=r.querySelector("#tourNext"),p=r.querySelector("#tourGo");function x(){if(!r.hidden){r.hidden=!0,m(),s.setAttribute("aria-expanded","false");try{localStorage.setItem(hl,"1")}catch{}}}function w(v){_=v;const[T,S,g]=a[v];r.hidden=!1,m(),s.setAttribute("aria-expanded","true"),r.querySelector("strong").textContent="✦ "+(v+1)+" / 3　"+T,r.querySelector("p").textContent=S,M.textContent=v?mt("上一步","Back"):mt("跳过","Skip"),p.textContent=g,d.textContent=v===2?mt("完成","Done"):mt("下一步","Next"),c.hidden=!!v||!h(),c.hidden||(r.querySelector("strong").textContent=mt("✦ 选择你的第一位伙伴","✦ Choose a companion"),r.querySelector("p").textContent=mt("限选一只，陪你登岛。赠松果屋礼包和 2 月露。","Pick one for your island. Includes a free lodge kit and 2 dew."),p.textContent=mt("领取并登岛","Adopt & visit")),r.scrollTop=0}return s.onclick=()=>r.hidden?w(0):x(),M.onclick=()=>_?w(_-1):x(),d.onclick=()=>_===2?x():w(_+1),p.onclick=()=>{if(!c.hidden){if(!_s(S=>Nu(S,u))&&!rl()){r.querySelector("p").textContent=mt("无法保存，请检查浏览器存储空间。","Check storage and try again.");return}x(),t.click();return}const v=a[_][3];x(),v()},{close:x,start(){try{if(localStorage.getItem(hl))return}catch{}w(0)}}}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const xo="188",th=0,fl=1,eh=2,hs=1,nh=2,ls=3,hi=0,We=1,un=2,zi=0,fs=1,xs=2,dl=3,pl=4,ih=5,Oi=100,sh=101,rh=102,ah=103,oh=104,lh=200,ch=201,uh=202,hh=203,Lc=204,Dc=205,fh=206,dh=207,ph=208,mh=209,gh=210,_h=211,xh=212,vh=213,Mh=214,Aa=0,Ra=1,Ca=2,vs=3,Pa=4,La=5,Da=6,Ia=7,vo=0,Sh=1,yh=2,Fn=0,Ic=1,Nc=2,Uc=3,Fc=4,Oc=5,Bc=6,zc=7,kc=300,Jn=301,fi=302,mr=303,gr=304,Na=1e3,Un=1001,Ua=1002,ye=1003,Wr=1004,ml=1005,Ke=1006,bh=1007,Gi=1008,je=1009,Gc=1010,Hc=1011,Ms=1012,Mo=1013,wn=1014,tn=1015,Tn=1016,So=1017,yo=1018,Hi=1020,Vc=35902,Wc=35899,Xc=1021,qc=1022,En=1023,zn=1026,In=1027,bo=1028,Eo=1029,di=1030,wo=1031,To=1033,_r=33776,xr=33777,vr=33778,Mr=33779,Fa=35840,Oa=35841,Ba=35842,za=35843,ka=36196,Ga=37492,Ha=37496,Va=37488,Wa=37489,br=37490,Xa=37491,qa=37808,Ya=37809,Ka=37810,Za=37811,Ja=37812,$a=37813,Qa=37814,ja=37815,to=37816,eo=37817,no=37818,io=37819,so=37820,ro=37821,ao=36492,oo=36494,lo=36495,co=36283,uo=36284,Er=36285,ho=36286,Eh=3200,wr=0,wh=1,Zn="",Qe="srgb",Tr="srgb-linear",Ar="linear",me="srgb",Xr=7680,Th=519,Ah=512,Rh=513,Ch=514,Yc=515,Ph=516,Lh=517,Kc=518,Zc=519,Jc=35044,gl="300 es",hn=2e3,Ss=2001;function Dh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ys(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ih(){const i=ys("canvas");return i.style.display="block",i}const _l={};function Rr(...i){const t="THREE."+i.shift();console.log(t,...i)}function $c(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function $t(...i){i=$c(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function fe(...i){i=$c(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function fn(...i){const t=i.join(" ");t in _l||(_l[t]=!0,$t(...i))}function Nh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Uh={[Aa]:Aa,[Ca]:Da,[Pa]:Pa,[vs]:La,[Ra]:Ra,[Da]:Ca,[Ia]:Ia,[La]:vs};class pi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let xl=1234567;const ds=Math.PI/180,bs=180/Math.PI;function Qn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ze[i&255]+ze[i>>8&255]+ze[i>>16&255]+ze[i>>24&255]+"-"+ze[t&255]+ze[t>>8&255]+"-"+ze[t>>16&15|64]+ze[t>>24&255]+"-"+ze[e&63|128]+ze[e>>8&255]+"-"+ze[e>>16&255]+ze[e>>24&255]+ze[n&255]+ze[n>>8&255]+ze[n>>16&255]+ze[n>>24&255]).toLowerCase()}function ne(i,t,e){return Math.max(t,Math.min(e,i))}function Ao(i,t){return(i%t+t)%t}function Fh(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Oh(i,t,e){return i!==t?(e-i)/(t-i):0}function ps(i,t,e){return(1-e)*i+e*t}function Bh(i,t,e,n){return ps(i,t,1-Math.exp(-e*n))}function zh(i,t=1){return t-Math.abs(Ao(i,t*2)-t)}function kh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Gh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Hh(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Vh(i,t){return i+Math.random()*(t-i)}function Wh(i){return i*(.5-Math.random())}function Xh(i){i!==void 0&&(xl=i);let t=xl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function qh(i){return i*ds}function Yh(i){return i*bs}function Kh(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Zh(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Cr(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Jh(i,t,e,n,s){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),u=a((t+n)/2),f=r((t-n)/2),h=a((t-n)/2),m=r((n-t)/2),_=a((n-t)/2);switch(s){case"XYX":i.set(o*u,l*f,l*h,o*c);break;case"YZY":i.set(l*h,o*u,l*f,o*c);break;case"ZXZ":i.set(l*f,l*h,o*u,o*c);break;case"XZX":i.set(o*u,l*_,l*m,o*c);break;case"YXY":i.set(l*m,o*u,l*_,o*c);break;case"ZYZ":i.set(l*_,l*m,o*u,o*c);break;default:$t("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Fr(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ro(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;const e=Fr(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Co(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;const e=Fr(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}const Es={DEG2RAD:ds,RAD2DEG:bs,generateUUID:Qn,clamp:ne,euclideanModulo:Ao,mapLinear:Fh,inverseLerp:Oh,lerp:ps,damp:Bh,pingpong:zh,smoothstep:kh,smootherstep:Gh,randInt:Hh,randFloat:Vh,randFloatSpread:Wh,seededRandom:Xh,degToRad:qh,radToDeg:Yh,isPowerOfTwo:Kh,ceilPowerOfTwo:Zh,floorPowerOfTwo:Cr,setQuaternionFromProperEuler:Jh,normalize:Co,denormalize:Ro},Yo=class Yo{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Yo.prototype.isVector2=!0;let Nt=Yo;class qi{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],h=r[a+0],m=r[a+1],_=r[a+2],M=r[a+3];if(f!==M||l!==h||c!==m||u!==_){let d=l*h+c*m+u*_+f*M;d<0&&(h=-h,m=-m,_=-_,M=-M,d=-d);let p=1-o;if(d<.9995){const x=Math.acos(d),w=Math.sin(x);p=Math.sin(p*x)/w,o=Math.sin(o*x)/w,l=l*p+h*o,c=c*p+m*o,u=u*p+_*o,f=f*p+M*o}else{l=l*p+h*o,c=c*p+m*o,u=u*p+_*o,f=f*p+M*o;const x=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=x,c*=x,u*=x,f*=x}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[a],h=r[a+1],m=r[a+2],_=r[a+3];return t[e]=o*_+u*f+l*m-c*h,t[e+1]=l*_+u*h+c*f-o*m,t[e+2]=c*_+u*m+o*h-l*f,t[e+3]=u*_-o*f-l*h-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),f=o(r/2),h=l(n/2),m=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=h*u*f+c*m*_,this._y=c*m*f-h*u*_,this._z=c*u*_+h*m*f,this._w=c*u*f-h*m*_;break;case"YXZ":this._x=h*u*f+c*m*_,this._y=c*m*f-h*u*_,this._z=c*u*_-h*m*f,this._w=c*u*f+h*m*_;break;case"ZXY":this._x=h*u*f-c*m*_,this._y=c*m*f+h*u*_,this._z=c*u*_+h*m*f,this._w=c*u*f-h*m*_;break;case"ZYX":this._x=h*u*f-c*m*_,this._y=c*m*f+h*u*_,this._z=c*u*_-h*m*f,this._w=c*u*f+h*m*_;break;case"YZX":this._x=h*u*f+c*m*_,this._y=c*m*f+h*u*_,this._z=c*u*_-h*m*f,this._w=c*u*f-h*m*_;break;case"XZY":this._x=h*u*f-c*m*_,this._y=c*m*f-h*u*_,this._z=c*u*_+h*m*f,this._w=c*u*f+h*m*_;break;default:$t("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],f=e[10],h=n+o+f;if(h>0){const m=.5/Math.sqrt(h+1);this._w=.25/m,this._x=(u-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>f){const m=2*Math.sqrt(1+n-o-f);this._w=(u-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>f){const m=2*Math.sqrt(1+o-n-f);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+u)/m}else{const m=2*Math.sqrt(1+f-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Ko=class Ko{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(vl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(vl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*u,this.y=n+l*u+o*c-r*f,this.z=s+l*f+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return qr.copy(this).projectOnVector(t),this.sub(qr)}reflect(t){return this.sub(qr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ko.prototype.isVector3=!0;let q=Ko;const qr=new q,vl=new qi,Zo=class Zo{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){const u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],m=n[5],_=n[8],M=s[0],d=s[3],p=s[6],x=s[1],w=s[4],v=s[7],T=s[2],S=s[5],g=s[8];return r[0]=a*M+o*x+l*T,r[3]=a*d+o*w+l*S,r[6]=a*p+o*v+l*g,r[1]=c*M+u*x+f*T,r[4]=c*d+u*w+f*S,r[7]=c*p+u*v+f*g,r[2]=h*M+m*x+_*T,r[5]=h*d+m*w+_*S,r[8]=h*p+m*v+_*g,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=u*a-o*c,h=o*l-u*r,m=c*r-a*l,_=e*f+n*h+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/_;return t[0]=f*M,t[1]=(s*c-u*n)*M,t[2]=(o*n-s*a)*M,t[3]=h*M,t[4]=(u*e-s*l)*M,t[5]=(s*r-o*e)*M,t[6]=m*M,t[7]=(n*l-c*e)*M,t[8]=(a*e-n*r)*M,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return fn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Yr.makeScale(t,e)),this}rotate(t){return fn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Yr.makeRotation(-t)),this}translate(t,e){return fn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Yr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Zo.prototype.isMatrix3=!0;let Qt=Zo;const Yr=new Qt,Ml=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sl=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $h(){const i={enabled:!0,workingColorSpace:Tr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===me&&(s.r=On(s.r),s.g=On(s.g),s.b=On(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===me&&(s.r=ki(s.r),s.g=ki(s.g),s.b=ki(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Zn?Ar:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Tr]:{primaries:t,whitePoint:n,transfer:Ar,toXYZ:Ml,fromXYZ:Sl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Qe},outputColorSpaceConfig:{drawingBufferColorSpace:Qe}},[Qe]:{primaries:t,whitePoint:n,transfer:me,toXYZ:Ml,fromXYZ:Sl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Qe}}}),i}const le=$h();function On(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ki(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let xi;class Qh{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{xi===void 0&&(xi=ys("canvas")),xi.width=t.width,xi.height=t.height;const s=xi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=xi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ys("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=On(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(On(e[n]/255)*255):e[n]=On(e[n]);return{data:e,width:t.width,height:t.height}}else return $t("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let jh=0;class Po{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:jh++}),this.uuid=Qn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Kr(s[a].image)):r.push(Kr(s[a]))}else r=Kr(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Kr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Qh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:($t("Texture: Unable to serialize Texture."),{})}let tf=0;const Zr=new q;class Ue extends pi{constructor(t=Ue.DEFAULT_IMAGE,e=Ue.DEFAULT_MAPPING,n=Un,s=Un,r=Ke,a=Gi,o=En,l=je,c=Ue.DEFAULT_ANISOTROPY,u=Zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tf++}),this.uuid=Qn(),this.name="",this.source=new Po(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Nt(0,0),this.repeat=new Nt(1,1),this.center=new Nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Zr).x}get height(){return this.source.getSize(Zr).y}get depth(){return this.source.getSize(Zr).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){$t(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){$t(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==kc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Na:t.x=t.x-Math.floor(t.x);break;case Un:t.x=t.x<0?0:1;break;case Ua:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Na:t.y=t.y-Math.floor(t.y);break;case Un:t.y=t.y<0?0:1;break;case Ua:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ue.DEFAULT_IMAGE=null;Ue.DEFAULT_MAPPING=kc;Ue.DEFAULT_ANISOTROPY=1;const Jo=class Jo{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){const e=ne(t.w,-1,1);this.w=2*Math.acos(e);const n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],u=l[4],f=l[8],h=l[1],m=l[5],_=l[9],M=l[2],d=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-M)<.01&&Math.abs(_-d)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+M)<.1&&Math.abs(_+d)<.1&&Math.abs(c+m+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const w=(c+1)/2,v=(m+1)/2,T=(p+1)/2,S=(u+h)/4,g=(f+M)/4,y=(_+d)/4;return w>v&&w>T?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=S/n,r=g/n):v>T?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=S/s,r=y/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=g/r,s=y/r),this.set(n,s,r,e),this}let x=Math.sqrt((d-_)*(d-_)+(f-M)*(f-M)+(h-u)*(h-u));return Math.abs(x)<.001&&(x=1),this.x=(d-_)/x,this.y=(f-M)/x,this.z=(h-u)/x,this.w=Math.acos((c+m+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this.w=ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this.w=ne(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Jo.prototype.isVector4=!0;let ve=Jo;class ef extends pi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ke,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ue({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:Ke,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){const o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Po(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class dn extends ef{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Qc extends Ue{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ye,this.minFilter=ye,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class nf extends Ue{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ye,this.minFilter=ye,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const Ur=class Ur{constructor(t,e,n,s,r,a,o,l,c,u,f,h,m,_,M,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,f,h,m,_,M,d)}set(t,e,n,s,r,a,o,l,c,u,f,h,m,_,M,d){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=f,p[14]=h,p[3]=m,p[7]=_,p[11]=M,p[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ur().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,s=1/vi.setFromMatrixColumn(t,0).length(),r=1/vi.setFromMatrixColumn(t,1).length(),a=1/vi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const h=a*u,m=a*f,_=o*u,M=o*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=m+_*c,e[5]=h-M*c,e[9]=-o*l,e[2]=M-h*c,e[6]=_+m*c,e[10]=a*l}else if(t.order==="YXZ"){const h=l*u,m=l*f,_=c*u,M=c*f;e[0]=h+M*o,e[4]=_*o-m,e[8]=a*c,e[1]=a*f,e[5]=a*u,e[9]=-o,e[2]=m*o-_,e[6]=M+h*o,e[10]=a*l}else if(t.order==="ZXY"){const h=l*u,m=l*f,_=c*u,M=c*f;e[0]=h-M*o,e[4]=-a*f,e[8]=_+m*o,e[1]=m+_*o,e[5]=a*u,e[9]=M-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const h=a*u,m=a*f,_=o*u,M=o*f;e[0]=l*u,e[4]=_*c-m,e[8]=h*c+M,e[1]=l*f,e[5]=M*c+h,e[9]=m*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const h=a*l,m=a*c,_=o*l,M=o*c;e[0]=l*u,e[4]=M-h*f,e[8]=_*f+m,e[1]=f,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=m*f+_,e[10]=h-M*f}else if(t.order==="XZY"){const h=a*l,m=a*c,_=o*l,M=o*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=h*f+M,e[5]=a*u,e[9]=m*f-_,e[2]=_*f-m,e[6]=o*u,e[10]=M*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(sf,t,rf)}lookAt(t,e,n){const s=this.elements;return Je.subVectors(t,e),Je.lengthSq()===0&&(Je.z=1),Je.normalize(),Wn.crossVectors(n,Je),Wn.lengthSq()===0&&(Math.abs(n.z)===1?Je.x+=1e-4:Je.z+=1e-4,Je.normalize(),Wn.crossVectors(n,Je)),Wn.normalize(),Us.crossVectors(Je,Wn),s[0]=Wn.x,s[4]=Us.x,s[8]=Je.x,s[1]=Wn.y,s[5]=Us.y,s[9]=Je.y,s[2]=Wn.z,s[6]=Us.z,s[10]=Je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],m=n[13],_=n[2],M=n[6],d=n[10],p=n[14],x=n[3],w=n[7],v=n[11],T=n[15],S=s[0],g=s[4],y=s[8],N=s[12],b=s[1],D=s[5],z=s[9],C=s[13],V=s[2],B=s[6],F=s[10],H=s[14],J=s[3],I=s[7],Z=s[11],ht=s[15];return r[0]=a*S+o*b+l*V+c*J,r[4]=a*g+o*D+l*B+c*I,r[8]=a*y+o*z+l*F+c*Z,r[12]=a*N+o*C+l*H+c*ht,r[1]=u*S+f*b+h*V+m*J,r[5]=u*g+f*D+h*B+m*I,r[9]=u*y+f*z+h*F+m*Z,r[13]=u*N+f*C+h*H+m*ht,r[2]=_*S+M*b+d*V+p*J,r[6]=_*g+M*D+d*B+p*I,r[10]=_*y+M*z+d*F+p*Z,r[14]=_*N+M*C+d*H+p*ht,r[3]=x*S+w*b+v*V+T*J,r[7]=x*g+w*D+v*B+T*I,r[11]=x*y+w*z+v*F+T*Z,r[15]=x*N+w*C+v*H+T*ht,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],f=t[6],h=t[10],m=t[14],_=t[3],M=t[7],d=t[11],p=t[15],x=l*m-c*h,w=o*m-c*f,v=o*h-l*f,T=a*m-c*u,S=a*h-l*u,g=a*f-o*u;return e*(M*x-d*w+p*v)-n*(_*x-d*T+p*S)+s*(_*w-M*T+p*g)-r*(_*v-M*S+d*g)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=t[9],h=t[10],m=t[11],_=t[12],M=t[13],d=t[14],p=t[15],x=e*o-n*a,w=e*l-s*a,v=e*c-r*a,T=n*l-s*o,S=n*c-r*o,g=s*c-r*l,y=u*M-f*_,N=u*d-h*_,b=u*p-m*_,D=f*d-h*M,z=f*p-m*M,C=h*p-m*d,V=x*C-w*z+v*D+T*b-S*N+g*y;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const B=1/V;return t[0]=(o*C-l*z+c*D)*B,t[1]=(s*z-n*C-r*D)*B,t[2]=(M*g-d*S+p*T)*B,t[3]=(h*S-f*g-m*T)*B,t[4]=(l*b-a*C-c*N)*B,t[5]=(e*C-s*b+r*N)*B,t[6]=(d*v-_*g-p*w)*B,t[7]=(u*g-h*v+m*w)*B,t[8]=(a*z-o*b+c*y)*B,t[9]=(n*b-e*z-r*y)*B,t[10]=(_*S-M*v+p*x)*B,t[11]=(f*v-u*S-m*x)*B,t[12]=(o*N-a*D-l*y)*B,t[13]=(e*D-n*N+s*y)*B,t[14]=(M*w-_*T-d*x)*B,t[15]=(u*T-f*w+h*x)*B,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,f=o+o,h=r*c,m=r*u,_=r*f,M=a*u,d=a*f,p=o*f,x=l*c,w=l*u,v=l*f,T=n.x,S=n.y,g=n.z;return s[0]=(1-(M+p))*T,s[1]=(m+v)*T,s[2]=(_-w)*T,s[3]=0,s[4]=(m-v)*S,s[5]=(1-(h+p))*S,s[6]=(d+x)*S,s[7]=0,s[8]=(_+w)*g,s[9]=(d-x)*g,s[10]=(1-(h+M))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=vi.set(s[0],s[1],s[2]).length();const o=vi.set(s[4],s[5],s[6]).length(),l=vi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),an.copy(this);const c=1/a,u=1/o,f=1/l;return an.elements[0]*=c,an.elements[1]*=c,an.elements[2]*=c,an.elements[4]*=u,an.elements[5]*=u,an.elements[6]*=u,an.elements[8]*=f,an.elements[9]*=f,an.elements[10]*=f,e.setFromRotationMatrix(an),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=hn,l=!1){const c=this.elements,u=2*r/(e-t),f=2*r/(n-s),h=(e+t)/(e-t),m=(n+s)/(n-s);let _,M;if(l)_=r/(a-r),M=a*r/(a-r);else if(o===hn)_=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===Ss)_=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=hn,l=!1){const c=this.elements,u=2/(e-t),f=2/(n-s),h=-(e+t)/(e-t),m=-(n+s)/(n-s);let _,M;if(l)_=1/(a-r),M=a/(a-r);else if(o===hn)_=-2/(a-r),M=-(a+r)/(a-r);else if(o===Ss)_=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ur.prototype.isMatrix4=!0;let de=Ur;const vi=new q,an=new de,sf=new q(0,0,0),rf=new q(1,1,1),Wn=new q,Us=new q,Je=new q,yl=new de,bl=new qi;class kn{constructor(t=0,e=0,n=0,s=kn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ne(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:$t("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return yl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(yl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return bl.setFromEuler(this),this.setFromQuaternion(bl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}kn.DEFAULT_ORDER="XYZ";class Lo{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let af=0;const El=new q,Mi=new qi,Rn=new de,Fs=new q,$i=new q,of=new q,lf=new qi,wl=new q(1,0,0),Tl=new q(0,1,0),Al=new q(0,0,1),Rl={type:"added"},cf={type:"removed"},Si={type:"childadded",child:null},Jr={type:"childremoved",child:null};let $r=!0,Qr=!0;class Fe extends pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:af++}),this.uuid=Qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Fe.DEFAULT_UP.clone();const t=new q,e=new kn,n=new qi,s=new q(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new de},normalMatrix:{value:new Qt}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=$r,this.matrixWorldAutoUpdate=Qr,this.matrixWorldNeedsUpdate=!1,this.layers=new Lo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Mi.setFromAxisAngle(t,e),this.quaternion.multiply(Mi),this}rotateOnWorldAxis(t,e){return Mi.setFromAxisAngle(t,e),this.quaternion.premultiply(Mi),this}rotateX(t){return this.rotateOnAxis(wl,t)}rotateY(t){return this.rotateOnAxis(Tl,t)}rotateZ(t){return this.rotateOnAxis(Al,t)}translateOnAxis(t,e){return El.copy(t).applyQuaternion(this.quaternion),this.position.add(El.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(wl,t)}translateY(t){return this.translateOnAxis(Tl,t)}translateZ(t){return this.translateOnAxis(Al,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Rn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Fs.copy(t):Fs.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),$i.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Rn.lookAt($i,Fs,this.up):Rn.lookAt(Fs,$i,this.up),this.quaternion.setFromRotationMatrix(Rn),s&&(Rn.extractRotation(s.matrixWorld),Mi.setFromRotationMatrix(Rn),this.quaternion.premultiply(Mi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(fe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Rl),Si.child=t,this.dispatchEvent(Si),Si.child=null):fe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(cf),Jr.child=t,this.dispatchEvent(Jr),Jr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Rn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Rn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Rn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Rl),Si.child=t,this.dispatchEvent(Si),Si.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($i,t,of),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($i,lf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),f=a(t.shapes),h=a(t.skeletons),m=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),m.length>0&&(n.animations=m),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return fn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$r}static set DEFAULT_MATRIX_AUTO_UPDATE(t){fn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$r=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return fn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Qr}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){fn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Qr=t}}Fe.DEFAULT_UP=new q(0,1,0);class Le extends Fe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const uf={type:"move"};class jr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const M of t.hand.values()){const d=e.getJointPose(M,n),p=this._getHandJoint(c,M);d!==null&&(p.matrix.fromArray(d.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=d.radius),p.visible=d!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),m=.02,_=.005;c.inputState.pinching&&h>m+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=m-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(uf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Le;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const jc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},on={h:0,s:0,l:0},si={h:0,s:0,l:0};function ta(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class qt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=le.workingColorSpace){return this.r=t,this.g=e,this.b=n,le.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=le.workingColorSpace){if(t=Ao(t,1),e=ne(e,0,1),n=ne(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ta(a,r,t+1/3),this.g=ta(a,r,t),this.b=ta(a,r,t-1/3)}return le.colorSpaceToWorking(this,s),this}setStyle(t,e=Qe){function n(r){r!==void 0&&parseFloat(r)<1&&$t("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:$t("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);$t("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Qe){const n=jc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):$t("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=On(t.r),this.g=On(t.g),this.b=On(t.b),this}copyLinearToSRGB(t){return this.r=ki(t.r),this.g=ki(t.g),this.b=ki(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Qe){return le.workingToColorSpace(ke.copy(this),t),Math.round(ne(ke.r*255,0,255))*65536+Math.round(ne(ke.g*255,0,255))*256+Math.round(ne(ke.b*255,0,255))}getHexString(t=Qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.workingToColorSpace(ke.copy(this),e);const n=ke.r,s=ke.g,r=ke.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=le.workingColorSpace){return le.workingToColorSpace(ke.copy(this),e),t.r=ke.r,t.g=ke.g,t.b=ke.b,t}getStyle(t=Qe){le.workingToColorSpace(ke.copy(this),t);const e=ke.r,n=ke.g,s=ke.b;return t!==Qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(on),this.setHSL(on.h+t,on.s+e,on.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(on),t.getHSL(si),on.s===0&&(on.h=si.h),si.s===0&&(si.h=on.h);const n=ps(on.h,si.h,e),s=ps(on.s,si.s,e),r=ps(on.l,si.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ke=new qt;qt.NAMES=jc;class As{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new qt(t),this.density=e}clone(){return new As(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Do extends Fe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kn,this.environmentIntensity=1,this.environmentRotation=new kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const ln=new q,Cn=new q,ea=new q,Pn=new q,yi=new q,bi=new q,Cl=new q,na=new q,ia=new q,sa=new q,ra=new ve,aa=new ve,oa=new ve;class Nn{constructor(t=new q,e=new q,n=new q){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ln.subVectors(t,e),s.cross(ln);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ln.subVectors(s,e),Cn.subVectors(n,e),ea.subVectors(t,e);const a=ln.dot(ln),o=ln.dot(Cn),l=ln.dot(ea),c=Cn.dot(Cn),u=Cn.dot(ea),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;const h=1/f,m=(c*l-o*u)*h,_=(a*u-o*l)*h;return r.set(1-m-_,_,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Pn)===null?!1:Pn.x>=0&&Pn.y>=0&&Pn.x+Pn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Pn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Pn.x),l.addScaledVector(a,Pn.y),l.addScaledVector(o,Pn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return ra.setScalar(0),aa.setScalar(0),oa.setScalar(0),ra.fromBufferAttribute(t,e),aa.fromBufferAttribute(t,n),oa.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ra,r.x),a.addScaledVector(aa,r.y),a.addScaledVector(oa,r.z),a}static isFrontFacing(t,e,n,s){return ln.subVectors(n,e),Cn.subVectors(t,e),ln.cross(Cn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ln.subVectors(this.c,this.b),Cn.subVectors(this.a,this.b),ln.cross(Cn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Nn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Nn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Nn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Nn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Nn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;yi.subVectors(s,n),bi.subVectors(r,n),na.subVectors(t,n);const l=yi.dot(na),c=bi.dot(na);if(l<=0&&c<=0)return e.copy(n);ia.subVectors(t,s);const u=yi.dot(ia),f=bi.dot(ia);if(u>=0&&f<=u)return e.copy(s);const h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(n).addScaledVector(yi,a);sa.subVectors(t,r);const m=yi.dot(sa),_=bi.dot(sa);if(_>=0&&m<=_)return e.copy(r);const M=m*c-l*_;if(M<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(n).addScaledVector(bi,o);const d=u*_-m*f;if(d<=0&&f-u>=0&&m-_>=0)return Cl.subVectors(r,s),o=(f-u)/(f-u+(m-_)),e.copy(s).addScaledVector(Cl,o);const p=1/(d+M+h);return a=M*p,o=h*p,e.copy(n).addScaledVector(yi,a).addScaledVector(bi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class mi{constructor(t=new q(1/0,1/0,1/0),e=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(cn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(cn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=cn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,cn):cn.fromBufferAttribute(r,a),cn.applyMatrix4(t.matrixWorld),this.expandByPoint(cn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Os.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Os.copy(n.boundingBox)),Os.applyMatrix4(t.matrixWorld),this.union(Os)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,cn),cn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Qi),Bs.subVectors(this.max,Qi),Ei.subVectors(t.a,Qi),wi.subVectors(t.b,Qi),Ti.subVectors(t.c,Qi),!la(hf,Ei,wi,Ti,Bs)))return!1;Xn.subVectors(wi,Ei),qn.subVectors(Ti,wi),ri.subVectors(Ei,Ti);let e=[0,-Xn.z,Xn.y,0,-qn.z,qn.y,0,-ri.z,ri.y,Xn.z,0,-Xn.x,qn.z,0,-qn.x,ri.z,0,-ri.x,-Xn.y,Xn.x,0,-qn.y,qn.x,0,-ri.y,ri.x,0];return la(e,Ei,wi,Ti,Bs)?(zs.crossVectors(Xn,qn),e=[zs.x,zs.y,zs.z],la(e,Ei,wi,Ti,Bs)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,cn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(cn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ln),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Ln=[new q,new q,new q,new q,new q,new q,new q,new q],cn=new q,Os=new mi,Ei=new q,wi=new q,Ti=new q,Xn=new q,qn=new q,ri=new q,Qi=new q,Bs=new q,zs=new q,ai=new q,hf=[1,0,0,0,1,0,0,0,1];function la(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ai.fromArray(i,r);const o=s.x*Math.abs(ai.x)+s.y*Math.abs(ai.y)+s.z*Math.abs(ai.z),l=t.dot(ai),c=e.dot(ai),u=n.dot(ai);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const we=new q,ks=new Nt;let ff=0;class pn extends pi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ff++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Jc,this.updateRanges=[],this.gpuType=tn,this.version=0,this._normalizationScale=t!==void 0?Fr(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ks.fromBufferAttribute(this,e),ks.applyMatrix3(t),this.setXY(e,ks.x,ks.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix3(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix4(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyNormalMatrix(t),this.setXYZ(e,we.x,we.y,we.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.transformDirection(t),this.setXYZ(e,we.x,we.y,we.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ro(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Co(t,this.array)}}class tu extends pn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class eu extends pn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class re extends pn{constructor(t,e,n){super(new Float32Array(t),e,n)}}const df=new mi,ji=new q,ca=new q;class Yi{constructor(t=new q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):df.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ji.subVectors(t,this.center);const e=ji.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ji,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ca.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ji.copy(t.center).add(ca)),this.expandByPoint(ji.copy(t.center).sub(ca))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let pf=0;const en=new de,ua=new Fe,Ai=new q,$e=new mi,ts=new mi,xn=new q,Gs=new q,Hs=new q;class be extends pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pf++}),this.uuid=Qn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Dh(t)?eu:tu)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return en.makeRotationFromQuaternion(t),this.applyMatrix4(en),this}rotateX(t){return en.makeRotationX(t),this.applyMatrix4(en),this}rotateY(t){return en.makeRotationY(t),this.applyMatrix4(en),this}rotateZ(t){return en.makeRotationZ(t),this.applyMatrix4(en),this}translate(t,e,n){return en.makeTranslation(t,e,n),this.applyMatrix4(en),this}scale(t,e,n){return en.makeScale(t,e,n),this.applyMatrix4(en),this}lookAt(t){return ua.lookAt(t),ua.updateMatrix(),this.applyMatrix4(ua.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ai).negate(),this.translate(Ai.x,Ai.y,Ai.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new re(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&$t("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){fe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];$e.setFromBufferAttribute(r),this.morphTargetsRelative?(Gs.addVectors(this.boundingBox.min,$e.min),Hs.addVectors(this.boundingBox.max,$e.max),this.boundingBox.expandByPoint(Gs),this.boundingBox.expandByPoint(Hs)):(this.boundingBox.expandByPoint($e.min),this.boundingBox.expandByPoint($e.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&fe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){fe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){const n=this.boundingSphere.center;if($e.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];ts.setFromBufferAttribute(o),this.morphTargetsRelative?(Gs.addVectors($e.min,ts.min),Hs.addVectors($e.max,ts.max),$e.expandByPoint(Gs),$e.expandByPoint(Hs)):($e.expandByPoint(ts.min),$e.expandByPoint(ts.max))}$e.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)xn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(xn));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)xn.fromBufferAttribute(o,c),l&&(Ai.fromBufferAttribute(t,c),xn.add(Ai)),s=Math.max(s,n.distanceToSquared(xn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&fe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){fe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new pn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let N=0;N<n.count;N++)o[N]=new q,l[N]=new q;const u=new q,f=new q,h=new q,m=new Nt,_=new Nt,M=new Nt,d=new q,p=new q;function x(N,b,D){c[N]=c[b]=c[D]=1,u.fromBufferAttribute(n,N),f.fromBufferAttribute(n,b),h.fromBufferAttribute(n,D),m.fromBufferAttribute(r,N),_.fromBufferAttribute(r,b),M.fromBufferAttribute(r,D),f.sub(u),h.sub(u),_.sub(m),M.sub(m);const z=1/(_.x*M.y-M.x*_.y);isFinite(z)&&(d.copy(f).multiplyScalar(M.y).addScaledVector(h,-_.y).multiplyScalar(z),p.copy(h).multiplyScalar(_.x).addScaledVector(f,-M.x).multiplyScalar(z),o[N].add(d),o[b].add(d),o[D].add(d),l[N].add(p),l[b].add(p),l[D].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let N=0,b=w.length;N<b;++N){const D=w[N],z=D.start,C=D.count;for(let V=z,B=Math.min(t.count,z+C);V<B;V+=3)x(t.getX(V+0),t.getX(V+1),t.getX(V+2))}const v=new q,T=new q,S=new q,g=new q;function y(N){S.fromBufferAttribute(s,N),g.copy(S);const b=o[N];v.copy(b),v.sub(S.multiplyScalar(S.dot(b))).normalize(),v.lengthSq()===0&&(Math.abs(g.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(g,v).normalize()),T.crossVectors(g,b);const z=T.dot(l[N])<0?-1:1;a.setXYZW(N,v.x,v.y,v.z,z)}for(let N=0,b=n.count;N<b;++N)c[N]&&y(N);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new pn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,m=n.count;h<m;h++)n.setXYZ(h,0,0,0);const s=new q,r=new q,a=new q,o=new q,l=new q,c=new q,u=new q,f=new q;if(t)for(let h=0,m=t.count;h<m;h+=3){const _=t.getX(h+0),M=t.getX(h+1),d=t.getX(h+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,M),a.fromBufferAttribute(e,d),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,d),o.add(u),l.add(u),c.add(u),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let h=0,m=e.count;h<m;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)xn.fromBufferAttribute(t,e),xn.normalize(),t.setXYZ(e,xn.x,xn.y,xn.z)}toNonIndexed(){function t(o,l){const c=o.array,u=o.itemSize,f=o.normalized,h=new c.constructor(l.length*u);let m=0,_=0;for(let M=0,d=l.length;M<d;M++){o.isInterleavedBufferAttribute?m=l[M]*o.data.stride+o.offset:m=l[M]*u;for(let p=0;p<u;p++)h[_++]=c[m++]}return new pn(h,u,f)}if(this.index===null)return $t("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new be,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){const h=c[u],m=t(h,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){const m=c[f];u.push(m.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(e))}const r=t.morphAttributes;for(const c in r){const u=[],f=r[c];for(let h=0,m=f.length;h<m;h++)u.push(f[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,u=a.length;c<u;c++){const f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class mf{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Jc,this.updateRanges=[],this.version=0,this.uuid=Qn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Pl(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Pl(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Pl(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Qn()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const He=new q;class Pr{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Fr(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Rr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new pn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Pr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Rr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ro(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Co(t,this.data.array)}}const ha=new q,gf=new q,_f=new Qt;class yn{constructor(t=new q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=ha.subVectors(n,e).cross(gf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const s=t.delta(ha),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||_f.getNormalMatrix(t),s=this.coplanarPoint(ha).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let xf=0;class jn extends pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xf++}),this.uuid=Qn(),this.name="",this.type="Material",this.blending=fs,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lc,this.blendDst=Dc,this.blendEquation=Oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Th,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xr,this.stencilZFail=Xr,this.stencilZPass=Xr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){$t(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){$t(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new yn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Nt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Nt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class nu extends jn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new qt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ri;const es=new q,Ci=new q,Pi=new q,Li=new Nt,ns=new Nt,iu=new de,Vs=new q,is=new q,Ws=new q,Ll=new Nt,fa=new Nt,Dl=new Nt;class vf extends Fe{constructor(t=new nu){if(super(),this.isSprite=!0,this.type="Sprite",Ri===void 0){Ri=new be;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new mf(e,5);Ri.setIndex([0,1,2,0,2,3]),Ri.setAttribute("position",new Pr(n,3,0,!1)),Ri.setAttribute("uv",new Pr(n,2,3,!1))}this.geometry=Ri,this.material=t,this.center=new Nt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&fe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ci.setFromMatrixScale(this.matrixWorld),iu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Pi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ci.multiplyScalar(-Pi.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;Xs(Vs.set(-.5,-.5,0),Pi,a,Ci,s,r),Xs(is.set(.5,-.5,0),Pi,a,Ci,s,r),Xs(Ws.set(.5,.5,0),Pi,a,Ci,s,r),Ll.set(0,0),fa.set(1,0),Dl.set(1,1);let o=t.ray.intersectTriangle(Vs,is,Ws,!1,es);if(o===null&&(Xs(is.set(-.5,.5,0),Pi,a,Ci,s,r),fa.set(0,1),o=t.ray.intersectTriangle(Vs,Ws,is,!1,es),o===null))return;const l=t.ray.origin.distanceTo(es);l<t.near||l>t.far||e.push({distance:l,point:es.clone(),uv:Nn.getInterpolation(es,Vs,is,Ws,Ll,fa,Dl,new Nt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}}function Xs(i,t,e,n,s,r){Li.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(ns.x=r*Li.x-s*Li.y,ns.y=s*Li.x+r*Li.y):ns.copy(Li),i.copy(t),i.x+=ns.x,i.y+=ns.y,i.applyMatrix4(iu)}const Dn=new q,da=new q,qs=new q,Ys=new q;class Io{constructor(t=new q,e=new q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Dn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Dn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Dn.copy(this.origin).addScaledVector(this.direction,e),Dn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){da.copy(t).add(e).multiplyScalar(.5),qs.copy(e).sub(t).normalize(),Ys.copy(this.origin).sub(da);const r=t.distanceTo(e)*.5,a=-this.direction.dot(qs),o=Ys.dot(this.direction),l=-Ys.dot(qs),c=Ys.lengthSq(),u=Math.abs(1-a*a);let f,h,m,_;if(u>0)if(f=a*l-o,h=a*o-l,_=r*u,f>=0)if(h>=-_)if(h<=_){const M=1/u;f*=M,h*=M,m=f*(f+a*h+2*o)+h*(a*f+h+2*l)+c}else h=r,f=Math.max(0,-(a*h+o)),m=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(a*h+o)),m=-f*f+h*(h+2*l)+c;else h<=-_?(f=Math.max(0,-(-a*r+o)),h=f>0?-r:Math.min(Math.max(-r,-l),r),m=-f*f+h*(h+2*l)+c):h<=_?(f=0,h=Math.min(Math.max(-r,-l),r),m=h*(h+2*l)+c):(f=Math.max(0,-(a*r+o)),h=f>0?r:Math.min(Math.max(-r,-l),r),m=-f*f+h*(h+2*l)+c);else h=a>0?-r:r,f=Math.max(0,-(a*h+o)),m=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(da).addScaledVector(qs,h),m}intersectSphere(t,e){if(t.radius<0)return null;Dn.subVectors(t.center,this.origin);const n=Dn.dot(this.direction),s=Dn.dot(Dn)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-h.z)*f,l=(t.max.z-h.z)*f):(o=(t.max.z-h.z)*f,l=(t.min.z-h.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Dn)!==null}intersectTriangle(t,e,n,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,f=t.x-a.x,h=t.y-a.y,m=t.z-a.z,_=e.x-a.x,M=e.y-a.y,d=e.z-a.z,p=n.x-a.x,x=n.y-a.y,w=n.z-a.z,v=Math.abs(l),T=Math.abs(c),S=Math.abs(u);let g,y,N,b,D,z,C,V,B,F,H,J;if(v>=T&&v>=S?(N=l,z=f,B=_,J=p,l>=0?(g=c,y=u,b=h,D=m,C=M,V=d,F=x,H=w):(g=u,y=c,b=m,D=h,C=d,V=M,F=w,H=x)):T>=S?(N=c,z=h,B=M,J=x,c>=0?(g=u,y=l,b=m,D=f,C=d,V=_,F=w,H=p):(g=l,y=u,b=f,D=m,C=_,V=d,F=p,H=w)):(N=u,z=m,B=d,J=w,u>=0?(g=l,y=c,b=f,D=h,C=_,V=M,F=p,H=x):(g=c,y=l,b=h,D=f,C=M,V=_,F=x,H=p)),N===0)return null;const I=g/N,Z=y/N,ht=1/N,ct=b-I*z,Pt=D-Z*z,rt=C-I*B,ft=V-Z*B,At=F-I*J,k=H-Z*J,U=At*ft-k*rt,X=ct*k-Pt*At,st=rt*Pt-ft*ct;if(s){if(U<0||X<0||st<0)return null}else if((U<0||X<0||st<0)&&(U>0||X>0||st>0))return null;const tt=U+X+st;if(tt===0)return null;const $=ht*(U*z+X*B+st*J);return(tt>0?$<0:$>0)?null:this.at($/tt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ae extends jn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=vo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Il=new de,oi=new Io,Ks=new Yi,Nl=new q,Zs=new q,Js=new q,$s=new q,Ul=new q,Fl=new q,Ol=new q,Qs=new Nt,js=new Nt,tr=new Nt,pa=new ve,er=new ve,Bl=new q,nr=new q;class ue extends Fe{constructor(t=new be,e=new Ae){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){const s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);const l=this.morphTargetInfluences;if(a&&l){er.setScalar(0);for(let c=0,u=a.length;c<u;c++){const f=l[c];f!==0&&(pa.fromBufferAttribute(a[c],e),o?er.addScaledVector(pa,f):er.addScaledVector(pa.sub(n),f))}n.add(er)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ks.copy(n.boundingSphere),Ks.applyMatrix4(r),oi.copy(t.ray).recast(t.near),!(Ks.containsPoint(oi.origin)===!1&&(oi.intersectSphere(Ks,Nl)===null||oi.origin.distanceToSquared(Nl)>(t.far-t.near)**2))&&(Il.copy(r).invert(),oi.copy(t.ray).applyMatrix4(Il),!(n.boundingBox!==null&&oi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,oi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,M=h.length;_<M;_++){const d=h[_],p=a[d.materialIndex],x=Math.max(d.start,m.start),w=Math.min(o.count,Math.min(d.start+d.count,m.start+m.count));for(let v=x,T=w;v<T;v+=3){const S=o.getX(v),g=o.getX(v+1),y=o.getX(v+2);s=ir(this,p,t,n,c,u,f,S,g,y),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{const _=Math.max(0,m.start),M=Math.min(o.count,m.start+m.count);for(let d=_,p=M;d<p;d+=3){const x=o.getX(d),w=o.getX(d+1),v=o.getX(d+2);s=ir(this,a,t,n,c,u,f,x,w,v),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,M=h.length;_<M;_++){const d=h[_],p=a[d.materialIndex],x=Math.max(d.start,m.start),w=Math.min(l.count,Math.min(d.start+d.count,m.start+m.count));for(let v=x,T=w;v<T;v+=3){const S=v,g=v+1,y=v+2;s=ir(this,p,t,n,c,u,f,S,g,y),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{const _=Math.max(0,m.start),M=Math.min(l.count,m.start+m.count);for(let d=_,p=M;d<p;d+=3){const x=d,w=d+1,v=d+2;s=ir(this,a,t,n,c,u,f,x,w,v),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}}function Mf(i,t,e,n,s,r,a,o){let l;if(t.side===We?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===hi,o),l===null)return null;nr.copy(o),nr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(nr);return c<e.near||c>e.far?null:{distance:c,point:nr.clone(),object:i}}function ir(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Zs),i.getVertexAttribute("position",l,Js),i.getVertexAttribute("position",c,$s);const u=Mf(i,t,e,n,Zs,Js,$s,Bl);if(u){const f=new q;Nn.getBarycoord(Bl,Zs,Js,$s,f),s&&(i.getVertexAttribute("uv",o,Qs),i.getVertexAttribute("uv",l,js),i.getVertexAttribute("uv",c,tr),u.uv=new Nt().addScaledVector(Qs,f.x).addScaledVector(js,f.y).addScaledVector(tr,f.z)),r&&(i.getVertexAttribute("uv1",o,Qs),i.getVertexAttribute("uv1",l,js),i.getVertexAttribute("uv1",c,tr),u.uv1=new Nt().addScaledVector(Qs,f.x).addScaledVector(js,f.y).addScaledVector(tr,f.z)),a&&(i.getVertexAttribute("normal",o,Ul),i.getVertexAttribute("normal",l,Fl),i.getVertexAttribute("normal",c,Ol),u.normal=new q().addScaledVector(Ul,f.x).addScaledVector(Fl,f.y).addScaledVector(Ol,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new q,materialIndex:0};Nn.getNormal(Zs,Js,$s,h.normal),u.face=h,u.barycoord=f}return u}class su extends Ue{constructor(t=null,e=1,n=1,s,r,a,o,l,c=ye,u=ye,f,h){super(null,a,o,l,c,u,s,r,f,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class zl extends pn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Di=new de,kl=new de,sr=[],Gl=new mi,Sf=new de,ss=new ue,rs=new Yi;class Lr extends ue{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new zl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Sf)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new mi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Di),Gl.copy(t.boundingBox).applyMatrix4(Di),this.boundingBox.union(Gl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Di),rs.copy(t.boundingSphere).applyMatrix4(Di),this.boundingSphere.union(rs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(ss.geometry=this.geometry,ss.material=this.material,ss.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rs.copy(this.boundingSphere),rs.applyMatrix4(n),t.ray.intersectsSphere(rs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Di),kl.multiplyMatrices(n,Di),ss.matrixWorld=kl,ss.raycast(t,sr);for(let a=0,o=sr.length;a<o;a++){const l=sr[a];l.instanceId=r,l.object=this,e.push(l)}sr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new zl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new su(new Float32Array(s*this.count),s,this.count,bo,tn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const li=new Yi,yf=new Nt(.5,.5),rr=new q;class ws{constructor(t=new yn,e=new yn,n=new yn,s=new yn,r=new yn,a=new yn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=hn,n=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],f=r[5],h=r[6],m=r[7],_=r[8],M=r[9],d=r[10],p=r[11],x=r[12],w=r[13],v=r[14],T=r[15];if(s[0].setComponents(c-a,m-u,p-_,T-x).normalize(),s[1].setComponents(c+a,m+u,p+_,T+x).normalize(),s[2].setComponents(c+o,m+f,p+M,T+w).normalize(),s[3].setComponents(c-o,m-f,p-M,T-w).normalize(),n)s[4].setComponents(l,h,d,v).normalize(),s[5].setComponents(c-l,m-h,p-d,T-v).normalize();else if(s[4].setComponents(c-l,m-h,p-d,T-v).normalize(),e===hn)s[5].setComponents(c+l,m+h,p+d,T+v).normalize();else if(e===Ss)s[5].setComponents(l,h,d,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),li.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),li.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(li)}intersectsSprite(t){li.center.set(0,0,0);const e=yf.distanceTo(t.center);return li.radius=.7071067811865476+e,li.applyMatrix4(t.matrixWorld),this.intersectsSphere(li)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(rr.x=s.normal.x>0?t.max.x:t.min.x,rr.y=s.normal.y>0?t.max.y:t.min.y,rr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(rr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Hl=new de;class No{constructor(){this.coordinateSystem=hn,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){const r=e[s];Hl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ws),n[s].setFromProjectionMatrix(Hl,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ws),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new No().copy(this)}}class Uo extends jn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Vl=new de,fo=new Io,ar=new Yi,or=new q;class ru extends Fe{constructor(t=new be,e=new Uo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ar.copy(n.boundingSphere),ar.applyMatrix4(s),ar.radius+=r,t.ray.intersectsSphere(ar)===!1)return;Vl.copy(s).invert(),fo.copy(t.ray).applyMatrix4(Vl);const o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){const h=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let _=h,M=m;_<M;_++){const d=c.getX(_);or.fromBufferAttribute(f,d),Wl(or,d,l,s,t,e,this)}}else{const h=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let _=h,M=m;_<M;_++)or.fromBufferAttribute(f,_),Wl(or,_,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Wl(i,t,e,n,s,r,a){const o=fo.distanceSqToPoint(i);if(o<e){const l=new q;fo.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class au extends Ue{constructor(t=[],e=Jn,n,s,r,a,o,l,c,u){super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class bf extends Ue{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Vi extends Ue{constructor(t,e,n=wn,s,r,a,o=ye,l=ye,c,u=zn,f=1){if(u!==zn&&u!==In)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:t,height:e,depth:f};super(h,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Po(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class ou extends Vi{constructor(t,e=wn,n=Jn,s,r,a=ye,o=ye,l,c=zn){const u={width:t,height:t,depth:1},f=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class lu extends Ue{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Gn extends be{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],f=[];let h=0,m=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new re(c,3)),this.setAttribute("normal",new re(u,3)),this.setAttribute("uv",new re(f,2));function _(M,d,p,x,w,v,T,S,g,y,N){const b=v/g,D=T/y,z=v/2,C=T/2,V=S/2,B=g+1,F=y+1;let H=0,J=0;const I=new q;for(let Z=0;Z<F;Z++){const ht=Z*D-C;for(let ct=0;ct<B;ct++){const Pt=ct*b-z;I[M]=Pt*x,I[d]=ht*w,I[p]=V,c.push(I.x,I.y,I.z),I[M]=0,I[d]=0,I[p]=S>0?1:-1,u.push(I.x,I.y,I.z),f.push(ct/g),f.push(1-Z/y),H+=1}}for(let Z=0;Z<y;Z++)for(let ht=0;ht<g;ht++){const ct=h+ht+B*Z,Pt=h+ht+B*(Z+1),rt=h+(ht+1)+B*(Z+1),ft=h+(ht+1)+B*Z;l.push(ct,Pt,ft),l.push(Pt,rt,ft),J+=6}o.addGroup(m,J,N),m+=J,h+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Fo extends be{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],u=e/2,f=Math.PI/2*t,h=e,m=2*f+h,_=n*2+r,M=s+1,d=new q,p=new q;for(let x=0;x<=_;x++){let w=0,v=0,T=0,S=0;if(x<=n){const N=x/n,b=N*Math.PI/2;v=-u-t*Math.cos(b),T=t*Math.sin(b),S=-t*Math.cos(b),w=N*f}else if(x<=n+r){const N=(x-n)/r;v=-u+N*e,T=t,S=0,w=f+N*h}else{const N=(x-n-r)/n,b=N*Math.PI/2;v=u+t*Math.sin(b),T=t*Math.cos(b),S=t*Math.sin(b),w=f+h+N*f}const g=Math.max(0,Math.min(1,w/m));let y=0;x===0?y=-.5/s:x===_&&(y=.5/s);for(let N=0;N<=s;N++){const b=N/s,D=b*Math.PI*2,z=Math.sin(D),C=Math.cos(D);p.x=-T*C,p.y=v,p.z=T*z,o.push(p.x,p.y,p.z),d.set(-T*C,S,T*z),d.normalize(),l.push(d.x,d.y,d.z),c.push(b+y,g)}if(x>0){const N=(x-1)*M;for(let b=0;b<s;b++){const D=N+b,z=N+b+1,C=x*M+b,V=x*M+b+1;a.push(D,z,C),a.push(z,V,C)}}}this.setIndex(a),this.setAttribute("position",new re(o,3)),this.setAttribute("normal",new re(l,3)),this.setAttribute("uv",new re(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fo(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Wi extends be{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new q,u=new Nt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,h=3;f<=e;f++,h+=3){const m=n+f/e*s;c.x=t*Math.cos(m),c.y=t*Math.sin(m),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/t+1)/2,u.y=(a[h+1]/t+1)/2,l.push(u.x,u.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new re(a,3)),this.setAttribute("normal",new re(o,3)),this.setAttribute("uv",new re(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wi(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class De extends be{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],f=[],h=[],m=[];let _=0;const M=[],d=n/2;let p=0;x(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new re(f,3)),this.setAttribute("normal",new re(h,3)),this.setAttribute("uv",new re(m,2));function x(){const v=new q,T=new q;let S=0;const g=(e-t)/n;for(let y=0;y<=r;y++){const N=[],b=y/r,D=b*(e-t)+t;for(let z=0;z<=s;z++){const C=z/s,V=C*l+o,B=Math.sin(V),F=Math.cos(V);T.x=D*B,T.y=-b*n+d,T.z=D*F,f.push(T.x,T.y,T.z),v.set(B,g,F).normalize(),h.push(v.x,v.y,v.z),m.push(C,1-b),N.push(_++)}M.push(N)}for(let y=0;y<s;y++)for(let N=0;N<r;N++){const b=M[N][y],D=M[N+1][y],z=M[N+1][y+1],C=M[N][y+1];(t>0||N!==0)&&(u.push(b,D,C),S+=3),(e>0||N!==r-1)&&(u.push(D,z,C),S+=3)}c.addGroup(p,S,0),p+=S}function w(v){const T=_,S=new Nt,g=new q;let y=0;const N=v===!0?t:e,b=v===!0?1:-1;for(let z=1;z<=s;z++)f.push(0,d*b,0),h.push(0,b,0),m.push(.5,.5),_++;const D=_;for(let z=0;z<=s;z++){const V=z/s*l+o,B=Math.cos(V),F=Math.sin(V);g.x=N*F,g.y=d*b,g.z=N*B,f.push(g.x,g.y,g.z),h.push(0,b,0),S.x=B*.5+.5,S.y=F*.5*b+.5,m.push(S.x,S.y),_++}for(let z=0;z<s;z++){const C=T+z,V=D+z;v===!0?u.push(V,V+1,C):u.push(V+1,V,C),y+=3}c.addGroup(p,y,v===!0?1:2),p+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new De(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Bn extends De{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Bn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Rs extends be{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new re(r,3)),this.setAttribute("normal",new re(r.slice(),3)),this.setAttribute("uv",new re(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const w=new q,v=new q,T=new q;for(let S=0;S<e.length;S+=3)m(e[S+0],w),m(e[S+1],v),m(e[S+2],T),l(w,v,T,x)}function l(x,w,v,T){const S=T+1,g=[];for(let y=0;y<=S;y++){g[y]=[];const N=x.clone().lerp(v,y/S),b=w.clone().lerp(v,y/S),D=S-y;for(let z=0;z<=D;z++)z===0&&y===S?g[y][z]=N:g[y][z]=N.clone().lerp(b,z/D)}for(let y=0;y<S;y++)for(let N=0;N<2*(S-y)-1;N++){const b=Math.floor(N/2);N%2===0?(h(g[y][b+1]),h(g[y+1][b]),h(g[y][b])):(h(g[y][b+1]),h(g[y+1][b+1]),h(g[y+1][b]))}}function c(x){const w=new q;for(let v=0;v<r.length;v+=3)w.x=r[v+0],w.y=r[v+1],w.z=r[v+2],w.normalize().multiplyScalar(x),r[v+0]=w.x,r[v+1]=w.y,r[v+2]=w.z}function u(){const x=new q;for(let w=0;w<r.length;w+=3){x.x=r[w+0],x.y=r[w+1],x.z=r[w+2];const v=d(x)/2/Math.PI+.5,T=p(x)/Math.PI+.5;a.push(v,1-T)}_(),f()}function f(){for(let x=0;x<a.length;x+=6){const w=a[x+0],v=a[x+2],T=a[x+4],S=Math.max(w,v,T),g=Math.min(w,v,T);S>.9&&g<.1&&(w<.2&&(a[x+0]+=1),v<.2&&(a[x+2]+=1),T<.2&&(a[x+4]+=1))}}function h(x){r.push(x.x,x.y,x.z)}function m(x,w){const v=x*3;w.x=t[v+0],w.y=t[v+1],w.z=t[v+2]}function _(){const x=new q,w=new q,v=new q,T=new q,S=new Nt,g=new Nt,y=new Nt;for(let N=0,b=0;N<r.length;N+=9,b+=6){x.set(r[N+0],r[N+1],r[N+2]),w.set(r[N+3],r[N+4],r[N+5]),v.set(r[N+6],r[N+7],r[N+8]),S.set(a[b+0],a[b+1]),g.set(a[b+2],a[b+3]),y.set(a[b+4],a[b+5]),T.copy(x).add(w).add(v).divideScalar(3);const D=d(T);M(S,b+0,x,D),M(g,b+2,w,D),M(y,b+4,v,D)}}function M(x,w,v,T){T<0&&x.x===1&&(a[w]=x.x-1),v.x===0&&v.z===0&&(a[w]=T/2/Math.PI+.5)}function d(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rs(t.vertices,t.indices,t.radius,t.detail)}}class Ts extends Rs{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ts(t.radius,t.detail)}}class Hn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){$t("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const u=n[s],h=n[s+1]-u,m=(a-u)/h;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Nt:new q);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new q,s=[],r=[],a=[],o=new q,l=new de;for(let m=0;m<=t;m++){const _=m/t;s[m]=this.getTangentAt(_,new q)}r[0]=new q,a[0]=new q;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();const _=Math.acos(ne(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(o,_))}a[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(ne(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(m=-m);for(let _=1;_<=t;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],m*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class cu extends Hn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Nt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,m=c-this.aY;l=h*u-m*f+this.aX,c=h*f+m*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Ef extends cu{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Oo(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,f){let h=(a-r)/c-(o-r)/(c+u)+(o-a)/u,m=(o-a)/u-(l-a)/(u+f)+(l-o)/f;h*=u,m*=u,s(a,o,h,m)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const Xl=new q,ql=new q,ma=new Oo,ga=new Oo,_a=new Oo;class uu extends Hn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new q){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(ql.subVectors(s[0],s[1]).add(s[0]),c=ql);const f=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Xl.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Xl),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let _=Math.pow(c.distanceToSquared(f),m),M=Math.pow(f.distanceToSquared(h),m),d=Math.pow(h.distanceToSquared(u),m);M<1e-4&&(M=1),_<1e-4&&(_=M),d<1e-4&&(d=M),ma.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,_,M,d),ga.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,_,M,d),_a.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,_,M,d)}else this.curveType==="catmullrom"&&(ma.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),ga.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),_a.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return n.set(ma.calc(l),ga.calc(l),_a.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new q().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Yl(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function wf(i,t){const e=1-i;return e*e*t}function Tf(i,t){return 2*(1-i)*i*t}function Af(i,t){return i*i*t}function ms(i,t,e,n){return wf(i,t)+Tf(i,e)+Af(i,n)}function Rf(i,t){const e=1-i;return e*e*e*t}function Cf(i,t){const e=1-i;return 3*e*e*i*t}function Pf(i,t){return 3*(1-i)*i*i*t}function Lf(i,t){return i*i*i*t}function gs(i,t,e,n,s){return Rf(i,t)+Cf(i,e)+Pf(i,n)+Lf(i,s)}class Df extends Hn{constructor(t=new Nt,e=new Nt,n=new Nt,s=new Nt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Nt){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(gs(t,s.x,r.x,a.x,o.x),gs(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class If extends Hn{constructor(t=new q,e=new q,n=new q,s=new q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new q){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(gs(t,s.x,r.x,a.x,o.x),gs(t,s.y,r.y,a.y,o.y),gs(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Nf extends Hn{constructor(t=new Nt,e=new Nt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Nt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Uf extends Hn{constructor(t=new q,e=new q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new q){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new q){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ff extends Hn{constructor(t=new Nt,e=new Nt,n=new Nt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Nt){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ms(t,s.x,r.x,a.x),ms(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class hu extends Hn{constructor(t=new q,e=new q,n=new q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new q){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ms(t,s.x,r.x,a.x),ms(t,s.y,r.y,a.y),ms(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Bo extends Hn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Nt){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Yl(o,l.x,c.x,u.x,f.x),Yl(o,l.y,c.y,u.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new Nt().fromArray(s))}return this}}var Of=Object.freeze({__proto__:null,ArcCurve:Ef,CatmullRomCurve3:uu,CubicBezierCurve:Df,CubicBezierCurve3:If,EllipseCurve:cu,LineCurve:Nf,LineCurve3:Uf,QuadraticBezierCurve:Ff,QuadraticBezierCurve3:hu,SplineCurve:Bo});class Cs extends Rs{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Cs(t.radius,t.detail)}}class zo extends be{constructor(t=[new Nt(0,-.5),new Nt(.5,0),new Nt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ne(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],u=1/e,f=new q,h=new Nt,m=new q,_=new q,M=new q;let d=0,p=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:d=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,m.x=p*1,m.y=-d,m.z=p*0,M.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case t.length-1:M.normalize(),l.push(M.x,M.y,M.z);break;default:d=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,m.x=p*1,m.y=-d,m.z=p*0,_.copy(m),m.x+=M.x,m.y+=M.y,m.z+=M.z,m.normalize(),l.push(m.x,m.y,m.z),M.copy(_)}for(let x=0;x<=e;x++){const w=n+x*u*s,v=Math.sin(w),T=Math.cos(w);for(let S=0;S<=t.length-1;S++){f.x=t[S].x*v,f.y=t[S].y,f.z=t[S].x*T,a.push(f.x,f.y,f.z),h.x=x/e,h.y=S/(t.length-1),o.push(h.x,h.y);const g=l[3*S+0]*v,y=l[3*S+1],N=l[3*S+0]*T;c.push(g,y,N)}}for(let x=0;x<e;x++)for(let w=0;w<t.length-1;w++){const v=w+x*t.length,T=v,S=v+t.length,g=v+t.length+1,y=v+1;r.push(T,S,y),r.push(g,y,S)}this.setIndex(r),this.setAttribute("position",new re(a,3)),this.setAttribute("uv",new re(o,2)),this.setAttribute("normal",new re(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zo(t.points,t.segments,t.phiStart,t.phiLength)}}class Me extends Rs{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Me(t.radius,t.detail)}}class $n extends be{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,f=t/o,h=e/l,m=[],_=[],M=[],d=[];for(let p=0;p<u;p++){const x=p*h-a;for(let w=0;w<c;w++){const v=w*f-r;_.push(v,-x,0),M.push(0,0,1),d.push(w/o),d.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<o;x++){const w=x+c*p,v=x+c*(p+1),T=x+1+c*(p+1),S=x+1+c*p;m.push(w,v,S),m.push(v,T,S)}this.setIndex(m),this.setAttribute("position",new re(_,3)),this.setAttribute("normal",new re(M,3)),this.setAttribute("uv",new re(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $n(t.width,t.height,t.widthSegments,t.heightSegments)}}class ko extends be{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],u=[];let f=t;const h=(e-t)/s,m=new q,_=new Nt;for(let M=0;M<=s;M++){for(let d=0;d<=n;d++){const p=r+d/n*a;m.x=f*Math.cos(p),m.y=f*Math.sin(p),l.push(m.x,m.y,m.z),c.push(0,0,1),_.x=(m.x/e+1)/2,_.y=(m.y/e+1)/2,u.push(_.x,_.y)}f+=h}for(let M=0;M<s;M++){const d=M*(n+1);for(let p=0;p<n;p++){const x=p+d,w=x,v=x+n+1,T=x+n+2,S=x+1;o.push(w,v,S),o.push(v,T,S)}}this.setIndex(o),this.setAttribute("position",new re(l,3)),this.setAttribute("normal",new re(c,3)),this.setAttribute("uv",new re(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ko(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ze extends be{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const u=[],f=new q,h=new q,m=[],_=[],M=[],d=[];for(let p=0;p<=n;p++){const x=[],w=p/n,v=a+w*o,T=t*Math.cos(v),S=Math.sqrt(t*t-T*T);let g=0;p===0&&a===0?g=.5/e:p===n&&l===Math.PI&&(g=-.5/e);for(let y=0;y<=e;y++){const N=y/e,b=s+N*r;f.x=-S*Math.cos(b),f.y=T,f.z=S*Math.sin(b),_.push(f.x,f.y,f.z),h.copy(f).normalize(),M.push(h.x,h.y,h.z),d.push(N+g,1-w),x.push(c++)}u.push(x)}for(let p=0;p<n;p++)for(let x=0;x<e;x++){const w=u[p][x+1],v=u[p][x],T=u[p+1][x],S=u[p+1][x+1];(p!==0||a>0)&&m.push(w,v,S),(p!==n-1||l<Math.PI)&&m.push(v,T,S)}this.setIndex(m),this.setAttribute("position",new re(_,3)),this.setAttribute("normal",new re(M,3)),this.setAttribute("uv",new re(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ze(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ne extends be{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],u=[],f=[],h=new q,m=new q,_=new q;for(let M=0;M<=n;M++){const d=a+M/n*o;for(let p=0;p<=s;p++){const x=p/s*r;m.x=(t+e*Math.cos(d))*Math.cos(x),m.y=(t+e*Math.cos(d))*Math.sin(x),m.z=e*Math.sin(d),c.push(m.x,m.y,m.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),_.subVectors(m,h).normalize(),u.push(_.x,_.y,_.z),f.push(p/s),f.push(M/n)}}for(let M=1;M<=n;M++)for(let d=1;d<=s;d++){const p=(s+1)*M+d-1,x=(s+1)*(M-1)+d-1,w=(s+1)*(M-1)+d,v=(s+1)*M+d;l.push(p,x,v),l.push(x,w,v)}this.setIndex(l),this.setAttribute("position",new re(c,3)),this.setAttribute("normal",new re(u,3)),this.setAttribute("uv",new re(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ne(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class Go extends be{constructor(t=new hu(new q(-1,-1,0),new q(-1,1,0),new q(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new q,l=new q,c=new Nt;let u=new q;const f=[],h=[],m=[],_=[];M(),this.setIndex(_),this.setAttribute("position",new re(f,3)),this.setAttribute("normal",new re(h,3)),this.setAttribute("uv",new re(m,2));function M(){for(let w=0;w<e;w++)d(w);d(r===!1?e:0),x(),p()}function d(w){u=t.getPointAt(w/e,u);const v=a.normals[w],T=a.binormals[w];for(let S=0;S<=s;S++){const g=S/s*Math.PI*2,y=Math.sin(g),N=-Math.cos(g);l.x=N*v.x+y*T.x,l.y=N*v.y+y*T.y,l.z=N*v.z+y*T.z,l.normalize(),h.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,f.push(o.x,o.y,o.z)}}function p(){for(let w=1;w<=e;w++)for(let v=1;v<=s;v++){const T=(s+1)*(w-1)+(v-1),S=(s+1)*w+(v-1),g=(s+1)*w+v,y=(s+1)*(w-1)+v;_.push(T,S,y),_.push(S,g,y)}}function x(){for(let w=0;w<=e;w++)for(let v=0;v<=s;v++)c.x=w/e,c.y=v/s,m.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Go(new Of[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function Xi(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];if(Kl(s))s.isRenderTargetTexture?($t("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Kl(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ve(i){const t={};for(let e=0;e<i.length;e++){const n=Xi(i[e]);for(const s in n)t[s]=n[s]}return t}function Kl(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Bf(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function fu(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}const zf={clone:Xi,merge:Ve};var kf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class mn extends jn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kf,this.fragmentShader=Gf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Xi(t.uniforms),this.uniformsGroups=Bf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new qt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Nt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new q().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ve().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Qt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new de().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class Hf extends mn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class nn extends jn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wr,this.normalScale=new Nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Vf extends nn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Nt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new qt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new qt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new qt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return ne(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return fn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){fn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Wf extends jn{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new qt(16777215),this.specular=new qt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wr,this.normalScale=new Nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=vo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Xf extends jn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Eh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class qf extends jn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const xa={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Zl(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Zl(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Zl(i){try{const t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}class Yf{constructor(t,e,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){const f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){const m=c[f],_=c[f+1];if(m.global&&(m.lastIndex=0),m.test(u))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Kf=new Yf;class Ho{constructor(t){this.manager=t!==void 0?t:Kf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}Ho.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ii=new WeakMap;class Zf extends Ho{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=xa.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let f=Ii.get(a);f===void 0&&(f=[],Ii.set(a,f)),f.push({onLoad:e,onError:s})}return a}const o=ys("img");function l(){u(),e&&e(this);const f=Ii.get(this)||[];for(let h=0;h<f.length;h++){const m=f[h];m.onLoad&&m.onLoad(this)}Ii.delete(this),r.manager.itemEnd(t)}function c(f){u(),s&&s(f),xa.remove(`image:${t}`);const h=Ii.get(this)||[];for(let m=0;m<h.length;m++){const _=h[m];_.onError&&_.onError(f)}Ii.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),xa.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}}class Jf extends Ho{constructor(t){super(t)}load(t,e,n,s){const r=new Ue,a=new Zf(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class Vo extends Fe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new qt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class Wo extends Vo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const va=new de,Jl=new q,$l=new q;class du{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Nt(512,512),this.mapType=je,this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ws,this._frameExtents=new Nt(1,1),this._viewportCount=1,this._viewports=[new ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;Jl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Jl),$l.setFromMatrixPosition(t.target.matrixWorld),e.lookAt($l),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){va.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(va,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ss||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(va)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const lr=new q,cr=new qi,vn=new q;class pu extends Fe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(lr,cr,vn),vn.x===1&&vn.y===1&&vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lr,cr,vn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){const s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(lr,cr,vn),vn.x===1&&vn.y===1&&vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lr,cr,vn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const Yn=new q,Ql=new Nt,jl=new Nt;class qe extends pu{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=bs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ds*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return bs*2*Math.atan(Math.tan(ds*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Yn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Yn.x,Yn.y).multiplyScalar(-t/Yn.z),Yn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yn.x,Yn.y).multiplyScalar(-t/Yn.z)}getViewSize(t,e){return this.getViewBounds(t,Ql,jl),e.subVectors(jl,Ql)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ds*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class $f extends du{constructor(){super(new qe(90,1,.5,500)),this.isPointLightShadow=!0}}class Qf extends Vo{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new $f}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class mu extends pu{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class jf extends du{constructor(){super(new mu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Dr extends Vo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.target=new Fe,this.shadow=new jf}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const Ni=-90,Ui=1;class Xo extends Fe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new qe(Ni,Ui,t,e);s.layers=this.layers,this.add(s);const r=new qe(Ni,Ui,t,e);r.layers=this.layers,this.add(r);const a=new qe(Ni,Ui,t,e);a.layers=this.layers,this.add(a);const o=new qe(Ni,Ui,t,e);o.layers=this.layers,this.add(o);const l=new qe(Ni,Ui,t,e);l.layers=this.layers,this.add(l);const c=new qe(Ni,Ui,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===hn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ss)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;t.isWebGLRenderer===!0?d=t.state.buffers.depth.getReversed():d=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=M,t.setRenderTarget(n,5,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(f,h,m),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class td extends qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}const tc=new de;class gu{constructor(t,e,n=0,s=1/0){this.ray=new Io(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Lo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):fe("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return tc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(tc),this}intersectObject(t,e=!0,n=[]){return po(t,this,n,e),n.sort(ec),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)po(t[s],this,n,e);return n.sort(ec),n}}function ec(i,t){return i.distance-t.distance}function po(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)po(r[a],t,e,!0)}}function nc(i,t,e,n){const s=ed(n);switch(e){case Xc:return i*t;case bo:return i*t/s.components*s.byteLength;case Eo:return i*t/s.components*s.byteLength;case di:return i*t*2/s.components*s.byteLength;case wo:return i*t*2/s.components*s.byteLength;case qc:return i*t*3/s.components*s.byteLength;case En:return i*t*4/s.components*s.byteLength;case To:return i*t*4/s.components*s.byteLength;case _r:case xr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case vr:case Mr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Oa:case za:return Math.max(i,16)*Math.max(t,8)/4;case Fa:case Ba:return Math.max(i,8)*Math.max(t,8)/2;case ka:case Ga:case Va:case Wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ha:case br:case Xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case qa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ya:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ka:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Za:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ja:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case $a:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Qa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ja:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case to:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case eo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case no:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case io:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case so:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ro:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ao:case oo:case lo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case co:case uo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Er:case ho:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ed(i){switch(i){case je:case Gc:return{byteLength:1,components:1};case Ms:case Hc:case Tn:return{byteLength:2,components:1};case So:case yo:return{byteLength:2,components:4};case wn:case Mo:case tn:return{byteLength:4,components:1};case Vc:case Wc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:xo}}));typeof window<"u"&&(window.__THREE__?$t("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=xo);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function _u(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function nd(i){const t=new WeakMap;function e(l,c){const u=l.array,f=l.usage,h=u.byteLength,m=i.createBuffer();i.bindBuffer(c,m),i.bufferData(c,u,f),l.onUploadCallback();let _;if(u instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)_=i.HALF_FLOAT;else if(u instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)_=i.SHORT;else if(u instanceof Uint32Array)_=i.UNSIGNED_INT;else if(u instanceof Int32Array)_=i.INT;else if(u instanceof Int8Array)_=i.BYTE;else if(u instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:m,type:_,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){const f=c.array,h=c.updateRanges;if(i.bindBuffer(u,l),h.length===0)i.bufferSubData(u,0,f);else{h.sort(s);let m=0;for(let _=1;_<h.length;_++){const M=h[m],d=h[_];d.start<=M.start+M.count+1?M.count=Math.max(M.count,d.start+d.count-M.start):(++m,h[m]=d)}h.length=m+1;for(let _=0,M=h.length;_<M;_++){const d=h[_];i.bufferSubData(u,d.start*f.BYTES_PER_ELEMENT,f,d.start,d.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var id=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sd=`#ifdef USE_ALPHAHASH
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
#endif`,rd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ad=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,od=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ld=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cd=`#ifdef USE_AOMAP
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
#endif`,ud=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hd=`#ifdef USE_BATCHING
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
#endif`,fd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,md=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gd=`#ifdef USE_IRIDESCENCE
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
#endif`,_d=`#ifdef USE_BUMPMAP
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
#endif`,xd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Md=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,bd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ed=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,wd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Td=`#define PI 3.141592653589793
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
} // validated`,Ad=`vec3 transformedNormal = objectNormal;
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
#endif`,Rd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ld=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Id=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Nd=`#ifdef USE_ENVMAP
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
#endif`,Ud=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Fd=`#ifdef USE_ENVMAP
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
#endif`,Od=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bd=`#ifdef USE_ENVMAP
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
#endif`,zd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,kd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vd=`#ifdef USE_GRADIENTMAP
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
}`,Wd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yd=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Kd=`#ifdef USE_ANISOTROPY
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
#endif`,Zd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$d=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jd=`PhysicalMaterial material;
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
#endif`,tp=`uniform sampler2D dfgLUT;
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
}`,ep=`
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
#endif`,np=`#if defined( RE_IndirectDiffuse )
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
#endif`,ip=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,rp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ap=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,op=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,up=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fp=`#if defined( USE_POINTS_UV )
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
#endif`,dp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gp=`#if defined( USE_MORPHCOLORS )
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
#endif`,_p=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xp=`#ifdef USE_MORPHTARGETS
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
#endif`,vp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Sp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,yp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ep=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,wp=`#ifdef USE_NORMALMAP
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
#endif`,Tp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ap=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Pp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Dp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ip=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Np=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Up=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Op=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gp=`float getShadowMask() {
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
}`,Hp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vp=`#ifdef USE_SKINNING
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
#endif`,Wp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xp=`#ifdef USE_SKINNING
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
#endif`,qp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Kp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jp=`#ifdef USE_TRANSMISSION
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
#endif`,$p=`#ifdef USE_TRANSMISSION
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
#endif`,Qp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const n0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,i0=`uniform sampler2D t2D;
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
}`,s0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r0=`uniform float backgroundBlurriness;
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
}`,a0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l0=`#include <common>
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
}`,c0=`#if DEPTH_PACKING == 3200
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
}`,u0=`#define DISTANCE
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
}`,h0=`#define DISTANCE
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
}`,f0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,d0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p0=`uniform float scale;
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
}`,m0=`uniform vec3 diffuse;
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
}`,g0=`#include <common>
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
}`,_0=`uniform vec3 diffuse;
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
}`,x0=`#define LAMBERT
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
}`,v0=`#define LAMBERT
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
}`,M0=`#define MATCAP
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
}`,S0=`#define MATCAP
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
}`,y0=`#define NORMAL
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
}`,b0=`#define NORMAL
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
}`,E0=`#define PHONG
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
}`,w0=`#define PHONG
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
}`,T0=`#define STANDARD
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
}`,A0=`#define STANDARD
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
}`,R0=`#define TOON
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
}`,C0=`#define TOON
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
}`,P0=`uniform float size;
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
}`,L0=`uniform vec3 diffuse;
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
}`,D0=`#include <common>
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
}`,I0=`uniform vec3 color;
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
}`,N0=`uniform float rotation;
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
}`,U0=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:id,alphahash_pars_fragment:sd,alphamap_fragment:rd,alphamap_pars_fragment:ad,alphatest_fragment:od,alphatest_pars_fragment:ld,aomap_fragment:cd,aomap_pars_fragment:ud,batching_pars_vertex:hd,batching_vertex:fd,begin_vertex:dd,beginnormal_vertex:pd,bsdfs:md,iridescence_fragment:gd,bumpmap_pars_fragment:_d,clipping_planes_fragment:xd,clipping_planes_pars_fragment:vd,clipping_planes_pars_vertex:Md,clipping_planes_vertex:Sd,color_fragment:yd,color_pars_fragment:bd,color_pars_vertex:Ed,color_vertex:wd,common:Td,defaultnormal_vertex:Ad,displacementmap_pars_vertex:Rd,displacementmap_vertex:Cd,emissivemap_fragment:Pd,emissivemap_pars_fragment:Ld,colorspace_fragment:Dd,colorspace_pars_fragment:Id,envmap_fragment:Nd,envmap_common_pars_fragment:Ud,envmap_pars_fragment:Fd,envmap_pars_vertex:Od,envmap_physical_pars_fragment:Kd,envmap_vertex:Bd,fog_vertex:zd,fog_pars_vertex:kd,fog_fragment:Gd,fog_pars_fragment:Hd,gradientmap_pars_fragment:Vd,lightmap_pars_fragment:Wd,lights_lambert_fragment:Xd,lights_lambert_pars_fragment:qd,lights_pars_begin:Yd,lights_toon_fragment:Zd,lights_toon_pars_fragment:Jd,lights_phong_fragment:$d,lights_phong_pars_fragment:Qd,lights_physical_fragment:jd,lights_physical_pars_fragment:tp,lights_fragment_begin:ep,lights_fragment_maps:np,lights_fragment_end:ip,lightprobes_pars_fragment:sp,logdepthbuf_fragment:rp,logdepthbuf_pars_fragment:ap,logdepthbuf_pars_vertex:op,logdepthbuf_vertex:lp,map_fragment:cp,map_pars_fragment:up,map_particle_fragment:hp,map_particle_pars_fragment:fp,metalnessmap_fragment:dp,metalnessmap_pars_fragment:pp,morphinstance_vertex:mp,morphcolor_vertex:gp,morphnormal_vertex:_p,morphtarget_pars_vertex:xp,morphtarget_vertex:vp,normal_fragment_begin:Mp,normal_fragment_maps:Sp,normal_pars_fragment:yp,normal_pars_vertex:bp,normal_vertex:Ep,normalmap_pars_fragment:wp,clearcoat_normal_fragment_begin:Tp,clearcoat_normal_fragment_maps:Ap,clearcoat_pars_fragment:Rp,iridescence_pars_fragment:Cp,opaque_fragment:Pp,packing:Lp,premultiplied_alpha_fragment:Dp,project_vertex:Ip,dithering_fragment:Np,dithering_pars_fragment:Up,roughnessmap_fragment:Fp,roughnessmap_pars_fragment:Op,shadowmap_pars_fragment:Bp,shadowmap_pars_vertex:zp,shadowmap_vertex:kp,shadowmask_pars_fragment:Gp,skinbase_vertex:Hp,skinning_pars_vertex:Vp,skinning_vertex:Wp,skinnormal_vertex:Xp,specularmap_fragment:qp,specularmap_pars_fragment:Yp,tonemapping_fragment:Kp,tonemapping_pars_fragment:Zp,transmission_fragment:Jp,transmission_pars_fragment:$p,uv_pars_fragment:Qp,uv_pars_vertex:jp,uv_vertex:t0,worldpos_vertex:e0,background_vert:n0,background_frag:i0,backgroundCube_vert:s0,backgroundCube_frag:r0,cube_vert:a0,cube_frag:o0,depth_vert:l0,depth_frag:c0,distance_vert:u0,distance_frag:h0,equirect_vert:f0,equirect_frag:d0,linedashed_vert:p0,linedashed_frag:m0,meshbasic_vert:g0,meshbasic_frag:_0,meshlambert_vert:x0,meshlambert_frag:v0,meshmatcap_vert:M0,meshmatcap_frag:S0,meshnormal_vert:y0,meshnormal_frag:b0,meshphong_vert:E0,meshphong_frag:w0,meshphysical_vert:T0,meshphysical_frag:A0,meshtoon_vert:R0,meshtoon_frag:C0,points_vert:P0,points_frag:L0,shadow_vert:D0,shadow_frag:I0,sprite_vert:N0,sprite_frag:U0};class qo extends dn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new au(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Gn(5,5,5),r=new mn({name:"CubemapFromEquirect",uniforms:Xi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:We,blending:zi});r.uniforms.tEquirect.value=e;const a=new ue(s,r),o=e.minFilter;return e.minFilter===Gi&&(e.minFilter=Ke),new Xo(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}class xu{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Xo(1,10,null),this._boxMesh=new ue(new Gn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Jn||t.mapping===fi?(this._cubemapMaterial===null&&(this._cubemapMaterial=sc(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ic(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;const a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sc(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ic(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Ir(i,t,e){return new qo(i,{minFilter:Gi,generateMipmaps:t,type:Tn,colorSpace:Tr,depthBuffer:e})}function Ki(i,t,e){return new mn({name:i,uniforms:t,vertexShader:ie.cube_vert,fragmentShader:e,side:We,blending:zi,depthTest:!1,depthWrite:!1})}function ic(i){return Ki(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function sc(i){return Ki(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const F0=256,rc=256,O0=512;class B0{constructor(t){this._cubeMapGenerator=new xu(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){const s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Cr(6/r),16),F0),o=Math.min(2*a,rc),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Ir(a,!1,!1),n.texture.minFilter=Ke);const f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=z0());const h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){const e=t.image,s=t.mapping===Jn||t.mapping===fi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Cr(s),rc),O0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ir(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function z0(){return Ki("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const Ut={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new Nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new Nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},bn={basic:{uniforms:Ve([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:Ve([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new qt(0)},envMapIntensity:{value:1}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:Ve([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:Ve([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:Ve([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new qt(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:Ve([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:Ve([Ut.points,Ut.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:Ve([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:Ve([Ut.common,Ut.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:Ve([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:Ve([Ut.sprite,Ut.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distance:{uniforms:Ve([Ut.common,Ut.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distance_vert,fragmentShader:ie.distance_frag},shadow:{uniforms:Ve([Ut.lights,Ut.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};bn.physical={uniforms:Ve([bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new Nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new Nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new Nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};const ur={r:0,b:0,g:0},k0=new de,vu=new Qt;vu.set(-1,0,0,0,1,0,0,0,1);function G0(i,t,e,n,s,r){const a=new qt(0);let o=s===!0?0:1,l,c,u=null,f=0,h=null,m=new WeakMap,_=null;function M(T){let S=T.isScene===!0?T.background:null;if(S&&S.isTexture){const g=S.mapping;(g===Jn||g===fi||g===mr||g===gr)&&T.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=d(T):S=t.get(S)}return S}function d(T){const S=T.background;let g=m.get(T);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},m.set(T,g));const y=T.backgroundBlurriness;if(g.texture!==S||g.version!==S.pmremVersion||g.blurriness!==y){const N=S.image;if(!(N&&(S.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;_===null&&(_=new B0(i)),g.renderTarget=_.fromTexture(S,y,g.renderTarget),g.texture!==S&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),S.addEventListener("dispose",g.onTextureDispose),g.texture=S),g.version=S.pmremVersion,g.blurriness=y}return g.renderTarget.texture}function p(T){let S=!1;const g=M(T);g===null?w(a,o):g&&g.isColor&&(w(g,1),S=!0);const y=i.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(T,S){const g=M(S);g&&g.isCubeTexture?(c===void 0&&(c=new ue(new Gn(1,1,1),new mn({name:"BackgroundCubeMaterial",uniforms:Xi(bn.backgroundCube.uniforms),vertexShader:bn.backgroundCube.vertexShader,fragmentShader:bn.backgroundCube.fragmentShader,side:We,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,N,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(k0.makeRotationFromEuler(S.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(vu),c.material.toneMapped=le.getTransfer(g.colorSpace)!==me,(u!==g||f!==g.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=g,f=g.version,h=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new ue(new $n(2,2),new mn({name:"BackgroundMaterial",uniforms:Xi(bn.background.uniforms),vertexShader:bn.background.vertexShader,fragmentShader:bn.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=le.getTransfer(g.colorSpace)!==me,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(u!==g||f!==g.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=g,f=g.version,h=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function w(T,S){T.getRGB(ur,fu(i)),e.buffers.color.setClear(ur.r,ur.g,ur.b,S,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(T,S=1){a.set(T),o=S,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,w(a,o)},render:p,addToRenderList:x,dispose:v}}function H0(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null);let r=s,a=!1;function o(D,z,C,V,B){let F=!1;const H=f(D,V,C,z);r!==H&&(r=H,c(r.object)),F=m(D,V,C,B),F&&_(D,V,C,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(F||a)&&(a=!1,v(D,z,C,V),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function u(D){return i.deleteVertexArray(D)}function f(D,z,C,V){const B=V.wireframe===!0;let F=n[z.id];F===void 0&&(F={},n[z.id]=F);const H=D.isInstancedMesh===!0?D.id:0;let J=F[H];J===void 0&&(J={},F[H]=J);let I=J[C.id];I===void 0&&(I={},J[C.id]=I);let Z=I[B];return Z===void 0&&(Z=h(l()),I[B]=Z),Z}function h(D){const z=[],C=[],V=[];for(let B=0;B<e;B++)z[B]=0,C[B]=0,V[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:C,attributeDivisors:V,object:D,attributes:{},index:null}}function m(D,z,C,V){const B=r.attributes,F=z.attributes;let H=0;const J=C.getAttributes();for(const I in J)if(J[I].location>=0){const ht=B[I];let ct=F[I];if(ct===void 0&&(I==="instanceMatrix"&&D.instanceMatrix&&(ct=D.instanceMatrix),I==="instanceColor"&&D.instanceColor&&(ct=D.instanceColor)),ht===void 0||ht.attribute!==ct||ct&&ht.data!==ct.data)return!0;H++}return r.attributesNum!==H||r.index!==V}function _(D,z,C,V){const B={},F=z.attributes;let H=0;const J=C.getAttributes();for(const I in J)if(J[I].location>=0){let ht=F[I];ht===void 0&&(I==="instanceMatrix"&&D.instanceMatrix&&(ht=D.instanceMatrix),I==="instanceColor"&&D.instanceColor&&(ht=D.instanceColor));const ct={};ct.attribute=ht,ht&&ht.data&&(ct.data=ht.data),B[I]=ct,H++}r.attributes=B,r.attributesNum=H,r.index=V}function M(){const D=r.newAttributes;for(let z=0,C=D.length;z<C;z++)D[z]=0}function d(D){p(D,0)}function p(D,z){const C=r.newAttributes,V=r.enabledAttributes,B=r.attributeDivisors;C[D]=1,V[D]===0&&(i.enableVertexAttribArray(D),V[D]=1),B[D]!==z&&(i.vertexAttribDivisor(D,z),B[D]=z)}function x(){const D=r.newAttributes,z=r.enabledAttributes;for(let C=0,V=z.length;C<V;C++)z[C]!==D[C]&&(i.disableVertexAttribArray(C),z[C]=0)}function w(D,z,C,V,B,F,H){H===!0?i.vertexAttribIPointer(D,z,C,B,F):i.vertexAttribPointer(D,z,C,V,B,F)}function v(D,z,C,V){M();const B=V.attributes,F=C.getAttributes(),H=z.defaultAttributeValues;for(const J in F){const I=F[J];if(I.location>=0){let Z=B[J];if(Z===void 0&&(J==="instanceMatrix"&&D.instanceMatrix&&(Z=D.instanceMatrix),J==="instanceColor"&&D.instanceColor&&(Z=D.instanceColor)),Z!==void 0){const ht=Z.normalized,ct=Z.itemSize,Pt=t.get(Z);if(Pt===void 0)continue;const rt=Pt.buffer,ft=Pt.type,At=Pt.bytesPerElement,k=ft===i.INT||ft===i.UNSIGNED_INT||Z.gpuType===Mo;if(Z.isInterleavedBufferAttribute){const U=Z.data,X=U.isInterleavedBuffer===!0?U.stride:U.itemSize,st=Z.offset;if(U.isInstancedInterleavedBuffer||U.isInstancedBufferAttribute){for(let tt=0;tt<I.locationSize;tt++)p(I.location+tt,U.meshPerAttribute);D.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let tt=0;tt<I.locationSize;tt++)d(I.location+tt);i.bindBuffer(i.ARRAY_BUFFER,rt);for(let tt=0;tt<I.locationSize;tt++)w(I.location+tt,ct/I.locationSize,ft,ht,X*At,(st+ct/I.locationSize*tt)*At,k)}else{if(Z.isInstancedBufferAttribute){for(let U=0;U<I.locationSize;U++)p(I.location+U,Z.meshPerAttribute);D.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let U=0;U<I.locationSize;U++)d(I.location+U);i.bindBuffer(i.ARRAY_BUFFER,rt);for(let U=0;U<I.locationSize;U++)w(I.location+U,ct/I.locationSize,ft,ht,ct*At,ct/I.locationSize*U*At,k)}}else if(H!==void 0){const ht=H[J];if(ht!==void 0)switch(ht.length){case 2:i.vertexAttrib2fv(I.location,ht);break;case 3:i.vertexAttrib3fv(I.location,ht);break;case 4:i.vertexAttrib4fv(I.location,ht);break;default:i.vertexAttrib1fv(I.location,ht)}}}}x()}function T(){N();for(const D in n){const z=n[D];for(const C in z){const V=z[C];for(const B in V){const F=V[B];for(const H in F)u(F[H].object),delete F[H];delete V[B]}}delete n[D]}}function S(D){if(n[D.id]===void 0)return;const z=n[D.id];for(const C in z){const V=z[C];for(const B in V){const F=V[B];for(const H in F)u(F[H].object),delete F[H];delete V[B]}}delete n[D.id]}function g(D){for(const z in n){const C=n[z];for(const V in C){const B=C[V];if(B[D.id]===void 0)continue;const F=B[D.id];for(const H in F)u(F[H].object),delete F[H];delete B[D.id]}}}function y(D){for(const z in n){const C=n[z],V=D.isInstancedMesh===!0?D.id:0,B=C[V];if(B!==void 0){for(const F in B){const H=B[F];for(const J in H)u(H[J].object),delete H[J];delete B[F]}delete C[V],Object.keys(C).length===0&&delete n[z]}}}function N(){b(),a=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:b,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:y,releaseStatesOfProgram:g,initAttributes:M,enableAttribute:d,disableUnusedAttributes:x}}function V0(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let m=0;m<u;m++)h+=c[m];e.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function W0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==En&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){const y=g===Tn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==je&&g!==tn&&!y&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&($t("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&$t("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&$t("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:d,maxAttributes:p,maxVertexUniforms:x,maxVaryings:w,maxFragmentUniforms:v,maxSamples:T,samples:S}}function X0(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new yn,o=new Qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const m=f.length!==0||h||n!==0||s;return s=h,n=f.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){e=u(f,h,0)},this.setState=function(f,h,m){const _=f.clippingPlanes,M=f.clipIntersection,d=f.clipShadows,p=i.get(f);if(!s||_===null||_.length===0||r&&!d)r?u(null):c();else{const x=r?0:n,w=x*4;let v=p.clippingState||null;l.value=v,v=u(_,h,w,m);for(let T=0;T!==w;++T)v[T]=e[T];p.clippingState=v,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,h,m,_){const M=f!==null?f.length:0;let d=null;if(M!==0){if(d=l.value,_!==!0||d===null){const p=m+M*4,x=h.matrixWorldInverse;o.getNormalMatrix(x),(d===null||d.length<p)&&(d=new Float32Array(p));for(let w=0,v=m;w!==M;++w,v+=4)a.copy(f[w]).applyMatrix4(x,o),a.normal.toArray(d,v),d[v+3]=a.constant}l.value=d,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,d}}const ac=256,q0=3,Y0=20,Mu=256,Su=16,K0=3,Z0=new q,J0=new qt;class Nr{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new xu(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){const{size:a=256,position:o=Z0}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);const f=l.autoClear,h=l.autoClearColor,m=l.autoClearDepth,_=l.autoClearStencil,M=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(t.background=l.getClearColor(J0));const d=new Xo(n,s,u);return d.position.copy(o),d.update(l,t),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=m,l.autoClearStencil=_,t.background=M,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ac,Cr(t))}_fromTexture(t,e){t.mapping===Jn||t.mapping===fi?this._setSize(t.image.length===0?ac:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=Ir(t,!1,!1),n=Math.log2(t)-q0;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ir(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=$0(),this._integrationMaterial=Q0());const e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Su);for(let a=0;a<=n;a++){const o=Nr.lodToRoughness(a,n);if(a>n-K0)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{const l=o>0?Math.log2(e)+.5*Math.log2(6/(Mu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=j0());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}}function $0(){return Ki("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Mu}u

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
	`)}function Q0(){return Ki("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Su}},`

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
	`)}function j0(){return Ki("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Y0}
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
	`)}function tm(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,m=!1){return h==null?null:m?a(h):r(h)}function r(h){if(h&&h.isTexture){const m=h.mapping;if(m===mr||m===gr)if(t.has(h)){const _=t.get(h).texture;return o(_,h.mapping)}else{const _=h.image;if(_&&_.height>0){const M=new qo(_.height);return M.fromEquirectangularTexture(i,h),t.set(h,M),h.addEventListener("dispose",c),o(M.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const m=h.mapping,_=m===mr||m===gr,M=m===Jn||m===fi;if(_||M){let d=e.get(h);const p=d!==void 0?d.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return n===null&&(n=new Nr(i)),d=_?n.fromEquirectangular(h,d):n.fromCubemap(h,d),d.texture.pmremVersion=h.pmremVersion,e.set(h,d),d.texture;if(d!==void 0)return d.texture;{const x=h.image;return _&&x&&x.height>0||M&&x&&l(x)?(n===null&&(n=new Nr(i)),d=_?n.fromEquirectangular(h):n.fromCubemap(h),d.texture.pmremVersion=h.pmremVersion,e.set(h,d),h.addEventListener("dispose",u),d.texture):null}}}return h}function o(h,m){return m===mr?h.mapping=Jn:m===gr&&(h.mapping=fi),h}function l(h){let m=0;const _=6;for(let M=0;M<_;M++)h[M]!==void 0&&m++;return m===_}function c(h){const m=h.target;m.removeEventListener("dispose",c);const _=t.get(m);_!==void 0&&(t.delete(m),_.dispose())}function u(h){const m=h.target;m.removeEventListener("dispose",u);const _=e.get(m);_!==void 0&&(e.delete(m),_.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function em(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&fn("WebGLRenderer: "+n+" extension not supported."),s}}}function nm(i,t,e,n){const s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(const d in _.attributes)t.remove(_.attributes[d]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);const M=r.get(_);M&&(t.remove(M),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),e.memory.geometries++),M}function u(_){const M=_.attributes;for(const d in M)t.update(M[d],i.ARRAY_BUFFER)}function f(_){const M=_.index,d=_.attributes.position;let p=0;if(d===void 0)return;const x=M!==null?M.count:d.count-1,w=d.count>=65535?eu:tu,v=new w(Math.ceil(x/3)*6,1),T=v.array;if(M!==null){const g=M.array;p=M.version;for(let y=0,N=0;y<x;y+=3){const b=g[y+0],D=g[y+1],z=g[y+2];T[N++]=b,T[N++]=D,T[N++]=D,T[N++]=z,T[N++]=z,T[N++]=b}}else{p=d.version;for(let g=0,y=0;g<x;g+=3){const N=g+0,b=g+1,D=g+2;T[y++]=N,T[y++]=b,T[y++]=b,T[y++]=D,T[y++]=D,T[y++]=N}}v.version=p;const S=r.get(_);S&&t.remove(S),r.set(_,v)}function h(_){const M=r.get(_);if(M){const d=_.index;d!==null&&M.version<d.version&&f(_)}else f(_);return r.get(_)}function m(){for(const _ in s){const M=s[_].deref();M!==void 0&&l(M)}}return{get:c,update:u,getWireframeAttribute:h,dispose:m}}function im(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,h){i.drawElements(n,h,r,f*a),e.update(h,n,1)}function c(f,h,m){m!==0&&(i.drawElementsInstanced(n,h,r,f*a,m),e.update(h,n,m))}function u(f,h,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,m);let M=0;for(let d=0;d<m;d++)M+=h[d];e.update(M,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function sm(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:fe("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function rm(i,t,e){const n=new WeakMap,s=new ve;function r(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0;let h=n.get(o);if(h===void 0||h.count!==f){let N=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",N)};h!==void 0&&h.texture.dispose();const m=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let w=0;m===!0&&(w=1),_===!0&&(w=2),M===!0&&(w=3);let v=o.attributes.position.count*w,T=1;v>t.maxTextureSize&&(T=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);const S=new Float32Array(v*T*4*f),g=new Qc(S,v,T,f);g.type=tn,g.needsUpdate=!0;const y=w*4;for(let b=0;b<f;b++){const D=d[b],z=p[b],C=x[b],V=v*T*4*b;for(let B=0;B<D.count;B++){const F=B*y;m===!0&&(s.fromBufferAttribute(D,B),S[V+F+0]=s.x,S[V+F+1]=s.y,S[V+F+2]=s.z,S[V+F+3]=0),_===!0&&(s.fromBufferAttribute(z,B),S[V+F+4]=s.x,S[V+F+5]=s.y,S[V+F+6]=s.z,S[V+F+7]=0),M===!0&&(s.fromBufferAttribute(C,B),S[V+F+8]=s.x,S[V+F+9]=s.y,S[V+F+10]=s.z,S[V+F+11]=C.itemSize===4?s.w:1)}}h={count:f,texture:g,size:new Nt(v,T)},n.set(o,h),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let M=0;M<c.length;M++)m+=c[M];const _=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function am(i,t,e,n,s){let r=new WeakMap;function a(c){const u=s.render.frame,f=c.geometry,h=t.get(c,f);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){const m=c.skeleton;r.get(m)!==u&&(m.update(),r.set(m,u))}return h}function o(){r=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}const om={[Ic]:"LINEAR_TONE_MAPPING",[Nc]:"REINHARD_TONE_MAPPING",[Uc]:"CINEON_TONE_MAPPING",[Fc]:"ACES_FILMIC_TONE_MAPPING",[Bc]:"AGX_TONE_MAPPING",[zc]:"NEUTRAL_TONE_MAPPING",[Oc]:"CUSTOM_TONE_MAPPING"};function lm(i,t,e,n,s,r){const a=new dn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const u=new be;u.setAttribute("position",new re([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new re([0,2,0,0,2,0],2));const f=new Hf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new ue(u,f),m=new mu(-1,1,1,-1,0,1);let _=null,M=null,d=!1,p,x=null,w=[],v=!1,T=performance.now();this.setSize=function(S,g){a.setSize(S,g),o!==null&&o.setSize(S,g),l!==null&&l.setSize(S,g);for(let y=0;y<w.length;y++){const N=w[y];N.setSize&&N.setSize(S,g)}},this.setEffects=function(S){w=S,v=w.length>0&&w[0].isRenderPass===!0;const g=a.width,y=a.height;w.length>0&&o===null&&(o=new dn(g,y,{type:Tn,depthBuffer:!1,stencilBuffer:!1}),l=new dn(g,y,{type:Tn,depthBuffer:!1,stencilBuffer:!1}));const N=s===!0&&w.some(b=>b.needsDepthTexture===!0);N!==(a.depthTexture!==null)&&(N===!0&&c===null&&(c=new Vi(g,y),r===!0&&(c.format=In,c.type=Hi)),a.dispose(),a.depthTexture=N?c:null,a.resolveDepthBuffer=N,a.storeMultisampledDepthBuffer=N);for(let b=0;b<w.length;b++){const D=w[b];D.setSize&&D.setSize(g,y),N&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(S,g){if(d||S.toneMapping===Fn&&w.length===0)return!1;if(x=g,g!==null){const y=g.width,N=g.height;(a.width!==y||a.height!==N)&&this.setSize(y,N)}return v===!1&&S.setRenderTarget(a),p=S.toneMapping,S.toneMapping=Fn,!0},this.hasRenderPass=function(){return v},this.end=function(S){S.toneMapping=p,d=!0;const g=performance.now(),y=(g-T)/1e3;T=g;let N=a,b=o;for(let D=0;D<w.length;D++){const z=w[D];z.enabled!==!1&&(z.render(S,b,N,y),z.needsSwap!==!1&&(N=b,b=b===o?l:o))}if(_!==S.outputColorSpace||M!==S.toneMapping){_=S.outputColorSpace,M=S.toneMapping,f.defines={},le.getTransfer(_)===me&&(f.defines.SRGB_TRANSFER="");const D=om[M];D&&(f.defines[D]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=N.texture,S.setRenderTarget(x),S.render(h,m),x=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}const yu=new Ue,bu=new Vi(1,1),Eu=new ou(1),wu=new Qc,Tu=new nf,Au=new au,oc=[],lc=[],cc=new Float32Array(16),uc=new Float32Array(9),hc=new Float32Array(4);function Zi(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=oc[s];if(r===void 0&&(r=new Float32Array(s),oc[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Re(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ce(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Or(i,t){let e=lc[t];e===void 0&&(e=new Int32Array(t),lc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function cm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function um(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2fv(this.addr,t),Ce(e,t)}}function hm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Re(e,t))return;i.uniform3fv(this.addr,t),Ce(e,t)}}function fm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4fv(this.addr,t),Ce(e,t)}}function dm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;hc.set(n),i.uniformMatrix2fv(this.addr,!1,hc),Ce(e,n)}}function pm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;uc.set(n),i.uniformMatrix3fv(this.addr,!1,uc),Ce(e,n)}}function mm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;cc.set(n),i.uniformMatrix4fv(this.addr,!1,cc),Ce(e,n)}}function gm(i,t){const e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function _m(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2iv(this.addr,t),Ce(e,t)}}function xm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;i.uniform3iv(this.addr,t),Ce(e,t)}}function vm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4iv(this.addr,t),Ce(e,t)}}function Mm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Sm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2uiv(this.addr,t),Ce(e,t)}}function ym(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;i.uniform3uiv(this.addr,t),Ce(e,t)}}function bm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4uiv(this.addr,t),Ce(e,t)}}function Br(i){return i.version===0&&(i.compareFunction=Zc,i.needsUpdate=!0),i}function Em(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Br(bu):r=yu,e.setTexture2D(t||r,s)}function wm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Tu,s)}function Tm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Br(Eu):r=Au,e.setTextureCube(t||r,s)}function Am(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||wu,s)}function Rm(i){switch(i){case 5126:return cm;case 35664:return um;case 35665:return hm;case 35666:return fm;case 35674:return dm;case 35675:return pm;case 35676:return mm;case 5124:case 35670:return gm;case 35667:case 35671:return _m;case 35668:case 35672:return xm;case 35669:case 35673:return vm;case 5125:return Mm;case 36294:return Sm;case 36295:return ym;case 36296:return bm;case 35678:case 36198:case 36298:case 36306:case 35682:return Em;case 35679:case 36299:case 36307:return wm;case 35680:case 36300:case 36308:case 36293:return Tm;case 36289:case 36303:case 36311:case 36292:return Am}}function Cm(i,t){i.uniform1fv(this.addr,t)}function Pm(i,t){const e=Zi(t,this.size,2);i.uniform2fv(this.addr,e)}function Lm(i,t){const e=Zi(t,this.size,3);i.uniform3fv(this.addr,e)}function Dm(i,t){const e=Zi(t,this.size,4);i.uniform4fv(this.addr,e)}function Im(i,t){const e=Zi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Nm(i,t){const e=Zi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Um(i,t){const e=Zi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Fm(i,t){i.uniform1iv(this.addr,t)}function Om(i,t){i.uniform2iv(this.addr,t)}function Bm(i,t){i.uniform3iv(this.addr,t)}function zm(i,t){i.uniform4iv(this.addr,t)}function km(i,t){i.uniform1uiv(this.addr,t)}function Gm(i,t){i.uniform2uiv(this.addr,t)}function Hm(i,t){i.uniform3uiv(this.addr,t)}function Vm(i,t){i.uniform4uiv(this.addr,t)}function Wm(i,t,e){const n=this.cache,s=t.length,r=Or(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Br(bu):a=yu;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Xm(i,t,e){const n=this.cache,s=t.length,r=Or(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Tu,r[a])}function qm(i,t,e){const n=this.cache,s=t.length,r=Or(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Br(Eu):a=Au;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Ym(i,t,e){const n=this.cache,s=t.length,r=Or(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||wu,r[a])}function Km(i){switch(i){case 5126:return Cm;case 35664:return Pm;case 35665:return Lm;case 35666:return Dm;case 35674:return Im;case 35675:return Nm;case 35676:return Um;case 5124:case 35670:return Fm;case 35667:case 35671:return Om;case 35668:case 35672:return Bm;case 35669:case 35673:return zm;case 5125:return km;case 36294:return Gm;case 36295:return Hm;case 36296:return Vm;case 35678:case 36198:case 36298:case 36306:case 35682:return Wm;case 35679:case 36299:case 36307:return Xm;case 35680:case 36300:case 36308:case 36293:return qm;case 36289:case 36303:case 36311:case 36292:return Ym}}class Zm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Rm(e.type)}}class Jm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Km(e.type)}}class $m{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const Ma=/(\w+)(\])?(\[|\.)?/g;function fc(i,t){i.seq.push(t),i.map[t.id]=t}function Qm(i,t,e){const n=i.name,s=n.length;for(Ma.lastIndex=0;;){const r=Ma.exec(n),a=Ma.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){fc(e,c===void 0?new Zm(o,i,t):new Jm(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new $m(o),fc(e,f)),e=f}}}class Sr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Qm(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function dc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const jm=37297;let tg=0;function eg(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const pc=new Qt;function ng(i){le._getMatrix(pc,le.workingColorSpace,i);const t=`mat3( ${pc.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(i)){case Ar:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return $t("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function mc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+eg(i.getShaderSource(t),o)}else return r}function ig(i,t){const e=ng(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const sg={[Ic]:"Linear",[Nc]:"Reinhard",[Uc]:"Cineon",[Fc]:"ACESFilmic",[Bc]:"AgX",[zc]:"Neutral",[Oc]:"Custom"};function rg(i,t){const e=sg[t];return e===void 0?($t("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const hr=new q;function ag(){le.getLuminanceCoefficients(hr);const i=hr.x.toFixed(4),t=hr.y.toFixed(4),e=hr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function og(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(cs).join(`
`)}function lg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function cg(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function cs(i){return i!==""}function gc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function _c(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const ug=/^[ \t]*#include +<([\w\d./]+)>/gm;function mo(i){return i.replace(ug,hg)}function hg(i,t){const e=ie[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return mo(e)}const fg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xc(i){return i.replace(fg,dg)}function dg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vc(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}const pg={[hs]:"SHADOWMAP_TYPE_PCF",[ls]:"SHADOWMAP_TYPE_VSM"};function mg(i){return pg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const gg={[fi]:"ENVMAP_MODE_REFRACTION"};function _g(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":gg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const xg={[vo]:"ENVMAP_BLENDING_MULTIPLY",[Sh]:"ENVMAP_BLENDING_MIX",[yh]:"ENVMAP_BLENDING_ADD"};function vg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":xg[i.combine]||"ENVMAP_BLENDING_NONE"}function Mg(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=mg(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=_g(e),f=vg(e),h=og(e),m=lg(r),_=s.createProgram();let M,d,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(cs).join(`
`),M.length>0&&(M+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(cs).join(`
`),d.length>0&&(d+=`
`)):(M=[vc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(cs).join(`
`),d=[vc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Fn?"#define TONE_MAPPING":"",e.toneMapping!==Fn?ie.tonemapping_pars_fragment:"",e.toneMapping!==Fn?rg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,ig("linearToOutputTexel",e.outputColorSpace),ag(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(cs).join(`
`)),a=mo(a),a=gc(a,e),a=_c(a,e),o=mo(o),o=gc(o,e),o=_c(o,e),a=xc(a),o=xc(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,M=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,d=["#define varying in",e.glslVersion===gl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===gl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const x=p+M+a,w=p+d+o,v=dc(s,s.VERTEX_SHADER,x),T=dc(s,s.FRAGMENT_SHADER,w);s.attachShader(_,v),s.attachShader(_,T),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function S(b){if(i.debug.checkShaderErrors){const D=s.getProgramInfoLog(_)||"",z=s.getShaderInfoLog(v)||"",C=s.getShaderInfoLog(T)||"",V=D.trim(),B=z.trim(),F=C.trim();let H=!0,J=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,v,T);else{const I=mc(s,v,"vertex"),Z=mc(s,T,"fragment");fe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+V+`
`+I+`
`+Z)}else V!==""?$t("WebGLProgram: Program Info Log:",V):(B===""||F==="")&&(J=!1);J&&(b.diagnostics={runnable:H,programLog:V,vertexShader:{log:B,prefix:M},fragmentShader:{log:F,prefix:d}})}s.deleteShader(v),s.deleteShader(T),g=new Sr(s,_),y=cg(s,_)}let g;this.getUniforms=function(){return g===void 0&&S(this),g};let y;this.getAttributes=function(){return y===void 0&&S(this),y};let N=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(_,jm)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=tg++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=v,this.fragmentShader=T,this}let Sg=0;class yg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new bg(t),e.set(t,n)),n}}class bg{constructor(t){this.id=Sg++,this.code=t,this.usedTimes=0}}function Eg(i){return i===di||i===br||i===Er}function wg(i,t,e,n,s,r){const a=new Lo,o=new yg,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(g){return l.add(g),g===0?"uv":`uv${g}`}function _(g,y,N,b,D,z){const C=b.fog,V=D.geometry,B=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?b.environment:null,F=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,H=t.get(g.envMap||B,F),J=h[g.type];let I=n.precision;g.precision!==null&&(I=n.getMaxPrecision(g.precision),I!==g.precision&&$t("WebGLProgram.getParameters:",g.precision,"not supported, using",I,"instead."));const Z=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ht=Z!==void 0?Z.length:0;let ct=0;V.morphAttributes.position!==void 0&&(ct=1),V.morphAttributes.normal!==void 0&&(ct=2),V.morphAttributes.color!==void 0&&(ct=3);let Pt,rt,ft,At;if(J){const Ct=bn[J];Pt=Ct.vertexShader,rt=Ct.fragmentShader}else{Pt=g.vertexShader,rt=g.fragmentShader;const Ct=o.getVertexShaderStage(g),Zt=o.getFragmentShaderStage(g);o.update(g,Ct,Zt),ft=Ct.id,At=Zt.id}const k=i.getRenderTarget(),U=i.state.buffers.depth.getReversed(),X=D.isInstancedMesh===!0,st=D.isBatchedMesh===!0,tt=!!g.map,$=!!g.matcap,bt=!!H,_t=bt&&H.isPMREMTexture===!0,vt=!!g.aoMap,ot=!!g.lightMap,Rt=!!g.bumpMap&&g.wireframe===!1,gt=!!g.normalMap,Mt=!!g.displacementMap,Lt=!!g.emissiveMap,Ht=!!g.metalnessMap,Wt=!!g.roughnessMap,Xt=g.anisotropy>0,Y=g.clearcoat>0,ee=g.diffuseRoughness>0,jt=g.dispersion>0,te=g.retroreflectivity>0,Tt=g.iridescence>0,ce=g.sheen>0,zt=g.transmission>0,Yt=Xt&&!!g.anisotropyMap,L=Y&&!!g.clearcoatMap,E=Y&&!!g.clearcoatNormalMap,nt=Y&&!!g.clearcoatRoughnessMap,St=ee&&!!g.diffuseRoughnessMap,Q=Tt&&!!g.iridescenceMap,dt=Tt&&!!g.iridescenceThicknessMap,O=ce&&!!g.sheenColorMap,W=ce&&!!g.sheenRoughnessMap,A=!!g.specularMap,G=!!g.specularColorMap,et=!!g.specularIntensityMap,P=zt&&!!g.transmissionMap,K=zt&&!!g.thicknessMap,it=!!g.gradientMap,at=!!g.alphaMap,Et=g.alphaTest>0,yt=!!g.alphaHash,Ot=!!g.extensions;let pt=Fn;g.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(pt=i.toneMapping);const Bt=_t?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,wt={shaderID:J,shaderType:g.type,shaderName:g.name,vertexShader:Pt,fragmentShader:rt,defines:g.defines,customVertexShaderID:ft,customFragmentShaderID:At,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:I,batching:st,batchingColor:st&&D._colorsTexture!==null,instancing:X,instancingColor:X&&D.instanceColor!==null,instancingMorph:X&&D.morphTexture!==null,outputColorSpace:k===null?i.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:le.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:tt,matcap:$,envMap:bt,envMapMode:bt&&H.mapping,envMapPMREM:_t,envMapMaxLod:_t?Bt.length-1:null,envMapSize:_t?Bt[0].width:null,aoMap:vt,lightMap:ot,bumpMap:Rt,normalMap:gt,displacementMap:Mt,emissiveMap:Lt,normalMapObjectSpace:gt&&g.normalMapType===wh,normalMapTangentSpace:gt&&g.normalMapType===wr,packedNormalMap:gt&&g.normalMapType===wr&&Eg(g.normalMap.format),metalnessMap:Ht,roughnessMap:Wt,anisotropy:Xt,anisotropyMap:Yt,clearcoat:Y,clearcoatMap:L,clearcoatNormalMap:E,clearcoatRoughnessMap:nt,diffuseRoughness:ee,diffuseRoughnessMap:St,dispersion:jt,retroreflection:te,iridescence:Tt,iridescenceMap:Q,iridescenceThicknessMap:dt,sheen:ce,sheenColorMap:O,sheenRoughnessMap:W,specularMap:A,specularColorMap:G,specularIntensityMap:et,transmission:zt,transmissionMap:P,thicknessMap:K,gradientMap:it,opaque:g.transparent===!1&&g.blending===fs&&g.alphaToCoverage===!1,alphaMap:at,alphaTest:Et,alphaHash:yt,combine:g.combine,mapUv:tt&&m(g.map.channel),aoMapUv:vt&&m(g.aoMap.channel),lightMapUv:ot&&m(g.lightMap.channel),bumpMapUv:Rt&&m(g.bumpMap.channel),normalMapUv:gt&&m(g.normalMap.channel),displacementMapUv:Mt&&m(g.displacementMap.channel),emissiveMapUv:Lt&&m(g.emissiveMap.channel),metalnessMapUv:Ht&&m(g.metalnessMap.channel),roughnessMapUv:Wt&&m(g.roughnessMap.channel),anisotropyMapUv:Yt&&m(g.anisotropyMap.channel),clearcoatMapUv:L&&m(g.clearcoatMap.channel),clearcoatNormalMapUv:E&&m(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&m(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:St&&m(g.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&m(g.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&m(g.iridescenceThicknessMap.channel),sheenColorMapUv:O&&m(g.sheenColorMap.channel),sheenRoughnessMapUv:W&&m(g.sheenRoughnessMap.channel),specularMapUv:A&&m(g.specularMap.channel),specularColorMapUv:G&&m(g.specularColorMap.channel),specularIntensityMapUv:et&&m(g.specularIntensityMap.channel),transmissionMapUv:P&&m(g.transmissionMap.channel),thicknessMapUv:K&&m(g.thicknessMap.channel),alphaMapUv:at&&m(g.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(gt||Xt),vertexNormals:!!V.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!V.attributes.uv&&(tt||at),fog:!!C,useFog:g.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||V.attributes.normal===void 0&&gt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:U,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:ct,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter(Ct=>Ct.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:pt,decodeVideoTexture:tt&&g.map.isVideoTexture===!0&&le.getTransfer(g.map.colorSpace)===me,decodeVideoTextureEmissive:Lt&&g.emissiveMap.isVideoTexture===!0&&le.getTransfer(g.emissiveMap.colorSpace)===me,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===un,flipSided:g.side===We,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Ot&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&g.extensions.multiDraw===!0||st)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return wt.vertexUv1s=l.has(1),wt.vertexUv2s=l.has(2),wt.vertexUv3s=l.has(3),l.clear(),wt}function M(g){const y=[];if(g.shaderID?y.push(g.shaderID):(y.push(g.customVertexShaderID),y.push(g.customFragmentShaderID)),g.defines!==void 0)for(const N in g.defines)y.push(N),y.push(g.defines[N]);return g.isRawShaderMaterial===!1&&(d(y,g),p(y,g)),y.push(g.customProgramCacheKey),y.join()}function d(g,y){g.push(y.precision),g.push(y.outputColorSpace),g.push(y.envMapMode),g.push(y.envMapPMREM),g.push(y.envMapMaxLod),g.push(y.envMapSize),g.push(y.mapUv),g.push(y.alphaMapUv),g.push(y.lightMapUv),g.push(y.aoMapUv),g.push(y.bumpMapUv),g.push(y.normalMapUv),g.push(y.displacementMapUv),g.push(y.emissiveMapUv),g.push(y.metalnessMapUv),g.push(y.roughnessMapUv),g.push(y.anisotropyMapUv),g.push(y.clearcoatMapUv),g.push(y.clearcoatNormalMapUv),g.push(y.clearcoatRoughnessMapUv),g.push(y.diffuseRoughnessMapUv),g.push(y.iridescenceMapUv),g.push(y.iridescenceThicknessMapUv),g.push(y.sheenColorMapUv),g.push(y.sheenRoughnessMapUv),g.push(y.specularMapUv),g.push(y.specularColorMapUv),g.push(y.specularIntensityMapUv),g.push(y.transmissionMapUv),g.push(y.thicknessMapUv),g.push(y.combine),g.push(y.fogExp2),g.push(y.sizeAttenuation),g.push(y.morphTargetsCount),g.push(y.numSunLights),g.push(y.numDirLights),g.push(y.numPointLights),g.push(y.numSpotLights),g.push(y.numSpotLightMaps),g.push(y.numHemiLights),g.push(y.numRectAreaLights),g.push(y.numSunLightShadows),g.push(y.numDirLightShadows),g.push(y.numPointLightShadows),g.push(y.numSpotLightShadows),g.push(y.numSpotLightShadowsWithMaps),g.push(y.numLightProbeGrids),g.push(y.shadowMapType),g.push(y.toneMapping),g.push(y.numClippingPlanes),g.push(y.numClipIntersection),g.push(y.depthPacking)}function p(g,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function x(g){const y=h[g.type];let N;if(y){const b=bn[y];N=zf.clone(b.uniforms)}else N=g.uniforms;return N}function w(g,y){let N=u.get(y);return N!==void 0?++N.usedTimes:(N=new Mg(i,y,g,s),c.push(N),u.set(y,N)),N}function v(g){if(--g.usedTimes===0){const y=c.indexOf(g);c[y]=c[c.length-1],c.pop(),u.delete(g.cacheKey),g.destroy()}}function T(g){o.remove(g)}function S(){o.dispose()}return{getParameters:_,getProgramCacheKey:M,getUniforms:x,acquireProgram:w,releaseProgram:v,releaseShaderCache:T,programs:c,dispose:S}}function Tg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Ag(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Mc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Sc(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(h){let m=0;return h.isInstancedMesh&&(m+=2),h.isSkinnedMesh&&(m+=1),m}function o(h,m,_,M,d,p){let x=i[t];return x===void 0?(x={id:h.id,object:h,geometry:m,material:_,materialVariant:a(h),groupOrder:M,renderOrder:h.renderOrder,z:d,group:p},i[t]=x):(x.id=h.id,x.object=h,x.geometry=m,x.material=_,x.materialVariant=a(h),x.groupOrder=M,x.renderOrder=h.renderOrder,x.z=d,x.group=p),t++,x}function l(h,m,_,M,d,p,x){x.reversedDepth===!0&&(d=-d);const w=o(h,m,_,M,d,p);_.transmission>0?n.push(w):_.transparent===!0?s.push(w):e.push(w)}function c(h,m,_,M,d,p){const x=o(h,m,_,M,d,p);_.transmission>0?n.unshift(x):_.transparent===!0?s.unshift(x):e.unshift(x)}function u(h,m){e.length>1&&e.sort(h||Ag),n.length>1&&n.sort(m||Mc),s.length>1&&s.sort(m||Mc)}function f(){for(let h=t,m=i.length;h<m;h++){const _=i[h];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function Rg(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new Sc,i.set(n,[a])):s>=r.length?(a=new Sc,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Cg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new q,color:new qt};break;case"SpotLight":e={position:new q,direction:new q,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new q,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new q,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new q,halfWidth:new q,halfHeight:new q};break}return i[t.id]=e,e}}}function Pg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Lg=0;function Dg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Ig(i){const t=new Cg,e=Pg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new q,r=new de,a=new de;function o(c){let u=0,f=0,h=0,m=0,_=0,M=0,d=0,p=0,x=0,w=0,v=0,T=0,S=0,g=0,y=0,N=0;c.sort(Dg);for(let D=0,z=c.length;D<z;D++){const C=c[D],V=C.color,B=C.intensity,F=C.distance;let H=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===di?H=C.shadow.map.texture:H=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=V.r*B,f+=V.g*B,h+=V.b*B;else if(C.isSunLight){const J=t.get(C);if(J.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const I=C.shadow,Z=e.get(C);Z.shadowIntensity=I.intensity,Z.shadowBias=I.bias,Z.shadowNormalBias=I.normalBias,Z.shadowRadius=I.radius,Z.shadowMapSize.copy(I.mapSize).multiply(I.getFrameExtents()),n.sunShadow[_]=Z,n.sunShadowMap[_]=H;const ht=I.getViewportCount();for(let ct=0;ct<ht;ct++)n.sunShadowMatrix[M+ct]=I.getMatrix(ct),n.sunShadowCascade[M+ct]=I._cascadeData[ct];M+=ht,_++}n.sun[m]=J,m++}else if(C.isDirectionalLight){const J=t.get(C);if(J.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const I=C.shadow,Z=e.get(C);Z.shadowIntensity=I.intensity,Z.shadowBias=I.bias,Z.shadowNormalBias=I.normalBias,Z.shadowRadius=I.radius,Z.shadowMapSize=I.mapSize,n.directionalShadow[d]=Z,n.directionalShadowMap[d]=H,n.directionalShadowMatrix[d]=C.shadow.matrix,T++}n.directional[d]=J,d++}else if(C.isSpotLight){const J=t.get(C);J.position.setFromMatrixPosition(C.matrixWorld),J.color.copy(V).multiplyScalar(B),J.distance=F,J.coneCos=Math.cos(C.angle),J.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),J.decay=C.decay,n.spot[x]=J;const I=C.shadow;if(C.map&&(n.spotLightMap[y]=C.map,y++,I.updateMatrices(C),C.castShadow&&N++),n.spotLightMatrix[x]=I.matrix,C.castShadow){const Z=e.get(C);Z.shadowIntensity=I.intensity,Z.shadowBias=I.bias,Z.shadowNormalBias=I.normalBias,Z.shadowRadius=I.radius,Z.shadowMapSize=I.mapSize,n.spotShadow[x]=Z,n.spotShadowMap[x]=H,g++}x++}else if(C.isRectAreaLight){const J=t.get(C);J.color.copy(V).multiplyScalar(B),J.halfWidth.set(C.width*.5,0,0),J.halfHeight.set(0,C.height*.5,0),n.rectArea[w]=J,w++}else if(C.isPointLight){const J=t.get(C);if(J.color.copy(C.color).multiplyScalar(C.intensity),J.distance=C.distance,J.decay=C.decay,C.castShadow){const I=C.shadow,Z=e.get(C);Z.shadowIntensity=I.intensity,Z.shadowBias=I.bias,Z.shadowNormalBias=I.normalBias,Z.shadowRadius=I.radius,Z.shadowMapSize=I.mapSize,Z.shadowCameraNear=I.camera.near,Z.shadowCameraFar=I.camera.far,n.pointShadow[p]=Z,n.pointShadowMap[p]=H,n.pointShadowMatrix[p]=C.shadow.matrix,S++}n.point[p]=J,p++}else if(C.isHemisphereLight){const J=t.get(C);J.skyColor.copy(C.color).multiplyScalar(B),J.groundColor.copy(C.groundColor).multiplyScalar(B),n.hemi[v]=J,v++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ut.LTC_FLOAT_1,n.rectAreaLTC2=Ut.LTC_FLOAT_2):(n.rectAreaLTC1=Ut.LTC_HALF_1,n.rectAreaLTC2=Ut.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;const b=n.hash;(b.sunLength!==m||b.directionalLength!==d||b.pointLength!==p||b.spotLength!==x||b.rectAreaLength!==w||b.hemiLength!==v||b.numSunShadows!==_||b.numDirectionalShadows!==T||b.numPointShadows!==S||b.numSpotShadows!==g||b.numSpotMaps!==y)&&(n.sun.length=m,n.directional.length=d,n.spot.length=x,n.rectArea.length=w,n.point.length=p,n.hemi.length=v,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+y-N,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=N,b.sunLength=m,b.directionalLength=d,b.pointLength=p,b.spotLength=x,b.rectAreaLength=w,b.hemiLength=v,b.numSunShadows=_,b.numDirectionalShadows=T,b.numPointShadows=S,b.numSpotShadows=g,b.numSpotMaps=y,n.version=Lg++)}function l(c,u){let f=0,h=0,m=0,_=0,M=0,d=0;const p=u.matrixWorldInverse;for(let x=0,w=c.length;x<w;x++){const v=c[x];if(v.isSunLight){const T=n.sun[f];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(p),f++}else if(v.isDirectionalLight){const T=n.directional[h];T.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),h++}else if(v.isSpotLight){const T=n.spot[_];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),_++}else if(v.isRectAreaLight){const T=n.rectArea[M];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(p),a.identity(),r.copy(v.matrixWorld),r.premultiply(p),a.extractRotation(r),T.halfWidth.set(v.width*.5,0,0),T.halfHeight.set(0,v.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),M++}else if(v.isPointLight){const T=n.point[m];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(p),m++}else if(v.isHemisphereLight){const T=n.hemi[d];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(p),d++}}}return{setup:o,setupView:l,state:n}}function yc(i){const t=new Ig(i),e=[],n=[],s=[];function r(f){u.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){t.setupView(e,f)}const u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Ng(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new yc(i),t.set(s,[o])):r>=a.length?(o=new yc(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const Ug=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Fg=`uniform sampler2D shadow_pass;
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
}`,Og=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],Bg=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],bc=new de,as=new q,Sa=new q;function zg(i,t,e){let n=new ws;const s=new Nt,r=new Nt,a=new ve,o=new Xf,l=new qf,c={},u=e.maxTextureSize,f={[hi]:We,[We]:hi,[un]:un},h=new mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Nt},radius:{value:4}},vertexShader:Ug,fragmentShader:Fg}),m=h.clone();m.defines.HORIZONTAL_PASS=1;const _=new be;_.setAttribute("position",new pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new ue(_,h),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hs;let p=this.type;this.render=function(S,g,y){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||S.length===0)return;this.type===nh&&($t("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=hs);const N=i.getRenderTarget(),b=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),z=i.state;z.setBlending(zi),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const C=p!==this.type;C&&g.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(B=>B.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,B=S.length;V<B;V++){const F=S[V],H=F.shadow;if(H===void 0){$t("WebGLShadowMap:",F,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);const J=H.getFrameExtents();s.multiply(J),r.copy(H.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/J.x),s.x=r.x*J.x,H.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/J.y),s.y=r.y*J.y,H.mapSize.y=r.y));const I=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=I,H.map===null||C===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===ls){if(F.isPointLight){$t("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new dn(s.x,s.y,{format:di,type:Tn,minFilter:Ke,magFilter:Ke,generateMipmaps:!1}),H.map.texture.name=F.name+".shadowMap",H.map.depthTexture=new Vi(s.x,s.y,tn),H.map.depthTexture.name=F.name+".shadowMapDepth",H.map.depthTexture.format=zn,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=ye,H.map.depthTexture.magFilter=ye}else F.isPointLight?(H.map=new qo(s.x),H.map.depthTexture=new ou(s.x,wn)):(H.map=new dn(s.x,s.y),H.map.depthTexture=new Vi(s.x,s.y,wn)),H.map.depthTexture.name=F.name+".shadowMap",H.map.depthTexture.format=zn,this.type===hs?(H.map.depthTexture.compareFunction=I?Kc:Yc,H.map.depthTexture.minFilter=Ke,H.map.depthTexture.magFilter=Ke):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=ye,H.map.depthTexture.magFilter=ye);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);const Z=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();F.isPointLight!==!0&&H.updateMatrices(F,y);const ht=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:y.layers;for(let ct=0;ct<Z;ct++){const Pt=H.getCamera(ct);if(F.isPointLight){const rt=H.camera,ft=H.matrix,At=F.distance||rt.far;At!==rt.far&&(rt.far=At,rt.updateProjectionMatrix()),as.setFromMatrixPosition(F.matrixWorld),rt.position.copy(as),Sa.copy(rt.position),Sa.add(Og[ct]),rt.up.copy(Bg[ct]),rt.lookAt(Sa),rt.updateMatrixWorld(),ft.makeTranslation(-as.x,-as.y,-as.z),bc.multiplyMatrices(rt.projectionMatrix,rt.matrixWorldInverse),H._frustum.setFromProjectionMatrix(bc,rt.coordinateSystem,rt.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,ct),i.clear();else{ct===0&&(i.setRenderTarget(H.map),i.clear());const rt=H.getViewport(ct);a.set(r.x*rt.x,r.y*rt.y,r.x*rt.z,r.y*rt.w),z.viewport(a)}n=H.getFrustum(ct),v(g,y,Pt,F,ht,this.type)}H.isPointLightShadow!==!0&&this.type===ls&&x(H,y),H.needsUpdate=!1}p=this.type,d.needsUpdate=!1,i.setRenderTarget(N,b,D)};function x(S,g){const y=t.update(M);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,m.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,m.needsUpdate=!0),S.mapPass===null?S.mapPass=new dn(s.x,s.y,{format:di,type:Tn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(g,null,y,h,M,null),m.uniforms.shadow_pass.value=S.mapPass.texture,m.uniforms.resolution.value.set(S.map.width,S.map.height),m.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(g,null,y,m,M,null)}function w(S,g,y,N){let b=null;const D=y.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)b=D;else if(b=y.isPointLight===!0?l:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){const z=b.uuid,C=g.uuid;let V=c[z];V===void 0&&(V={},c[z]=V);let B=V[C];B===void 0&&(B=b.clone(),V[C]=B,g.addEventListener("dispose",T)),b=B}if(b.visible=g.visible,b.wireframe=g.wireframe,N===ls?b.side=g.shadowSide!==null?g.shadowSide:g.side:b.side=g.shadowSide!==null?g.shadowSide:f[g.side],b.alphaMap=g.alphaMap,b.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,b.map=g.map,b.clipShadows=g.clipShadows,b.clippingPlanes=g.clippingPlanes,b.clipIntersection=g.clipIntersection,b.displacementMap=g.displacementMap,b.displacementScale=g.displacementScale,b.displacementBias=g.displacementBias,b.wireframeLinewidth=g.wireframeLinewidth,b.linewidth=g.linewidth,y.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const z=i.properties.get(b);z.light=y}return b}function v(S,g,y,N,b,D){if(S.visible===!1)return;if(S.layers.test(b)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&D===ls)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,S.matrixWorld);const V=t.update(S),B=S.material;if(Array.isArray(B)){const F=V.groups;for(let H=0,J=F.length;H<J;H++){const I=F[H],Z=B[I.materialIndex];if(Z&&Z.visible){const ht=w(S,Z,N,D);S.onBeforeShadow(i,S,g,y,V,ht,I),i.renderBufferDirect(y,null,V,ht,S,I),S.onAfterShadow(i,S,g,y,V,ht,I)}}}else if(B.visible){const F=w(S,B,N,D);S.onBeforeShadow(i,S,g,y,V,F,null),i.renderBufferDirect(y,null,V,F,S,null),S.onAfterShadow(i,S,g,y,V,F,null)}}const C=S.children;for(let V=0,B=C.length;V<B;V++)v(C[V],g,y,N,b,D)}function T(S){S.target.removeEventListener("dispose",T);for(const y in c){const N=c[y],b=S.target.uuid;b in N&&(N[b].dispose(),delete N[b])}}}function kg(i,t){function e(){let P=!1;const K=new ve;let it=null;const at=new ve(0,0,0,0);return{setMask:function(Et){it!==Et&&!P&&(i.colorMask(Et,Et,Et,Et),it=Et)},setLocked:function(Et){P=Et},setClear:function(Et,yt,Ot,pt,Bt){Bt===!0&&(Et*=pt,yt*=pt,Ot*=pt),K.set(Et,yt,Ot,pt),at.equals(K)===!1&&(i.clearColor(Et,yt,Ot,pt),at.copy(K))},reset:function(){P=!1,it=null,at.set(-1,0,0,0)}}}function n(){let P=!1,K=!1,it=null,at=null,Et=null;return{setReversed:function(yt){if(K!==yt){const Ot=t.get("EXT_clip_control");yt?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT),K=yt;const pt=Et;Et=null,this.setClear(pt)}},getReversed:function(){return K},setTest:function(yt){yt?U(i.DEPTH_TEST):X(i.DEPTH_TEST)},setMask:function(yt){it!==yt&&!P&&(i.depthMask(yt),it=yt)},setFunc:function(yt){if(K&&(yt=Uh[yt]),at!==yt){switch(yt){case Aa:i.depthFunc(i.NEVER);break;case Ra:i.depthFunc(i.ALWAYS);break;case Ca:i.depthFunc(i.LESS);break;case vs:i.depthFunc(i.LEQUAL);break;case Pa:i.depthFunc(i.EQUAL);break;case La:i.depthFunc(i.GEQUAL);break;case Da:i.depthFunc(i.GREATER);break;case Ia:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}at=yt}},setLocked:function(yt){P=yt},setClear:function(yt){Et!==yt&&(Et=yt,K&&(yt=1-yt),i.clearDepth(yt))},reset:function(){P=!1,it=null,at=null,Et=null,K=!1}}}function s(){let P=!1,K=null,it=null,at=null,Et=null,yt=null,Ot=null,pt=null,Bt=null;return{setTest:function(wt){P||(wt?U(i.STENCIL_TEST):X(i.STENCIL_TEST))},setMask:function(wt){K!==wt&&!P&&(i.stencilMask(wt),K=wt)},setFunc:function(wt,Ct,Zt){(it!==wt||at!==Ct||Et!==Zt)&&(i.stencilFunc(wt,Ct,Zt),it=wt,at=Ct,Et=Zt)},setOp:function(wt,Ct,Zt){(yt!==wt||Ot!==Ct||pt!==Zt)&&(i.stencilOp(wt,Ct,Zt),yt=wt,Ot=Ct,pt=Zt)},setLocked:function(wt){P=wt},setClear:function(wt){Bt!==wt&&(i.clearStencil(wt),Bt=wt)},reset:function(){P=!1,K=null,it=null,at=null,Et=null,yt=null,Ot=null,pt=null,Bt=null}}}const r=new e,a=new n,o=new s;let l={};const c=new WeakMap;let u={},f={},h={},m=new WeakMap,_=[],M=null,d=!1,p=null,x=null,w=null,v=null,T=null,S=null,g=null,y=new qt(0,0,0),N=0,b=!1,D=null,z=null,C=null,V=null,B=null;const F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,J=0;const I=i.getParameter(i.VERSION);I.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(I)[1]),H=J>=1):I.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),H=J>=2);let Z=null,ht={};const ct=i.getParameter(i.SCISSOR_BOX),Pt=i.getParameter(i.VIEWPORT),rt=new ve().fromArray(ct),ft=new ve().fromArray(Pt);function At(P,K,it,at){const Et=new Uint8Array(4),yt=i.createTexture();i.bindTexture(P,yt),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ot=0;Ot<it;Ot++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,at,0,i.RGBA,i.UNSIGNED_BYTE,Et):i.texImage2D(K+Ot,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Et);return yt}const k={};k[i.TEXTURE_2D]=At(i.TEXTURE_2D,i.TEXTURE_2D,1),k[i.TEXTURE_CUBE_MAP]=At(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),k[i.TEXTURE_2D_ARRAY]=At(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),k[i.TEXTURE_3D]=At(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),U(i.DEPTH_TEST),a.setFunc(vs),gt(!1),Mt(fl),U(i.CULL_FACE),ot(zi);function U(P){u[P]!==!0&&(i.enable(P),u[P]=!0)}function X(P){u[P]!==!1&&(i.disable(P),u[P]=!1)}function st(P,K){return P===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===K&&h[i.READ_FRAMEBUFFER]===K?!1:(i.bindFramebuffer(i.FRAMEBUFFER,K),h[i.DRAW_FRAMEBUFFER]=K,h[i.READ_FRAMEBUFFER]=K,!0):h[P]===K?!1:(i.bindFramebuffer(P,K),h[P]=K,!0)}function tt(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),h[P]||null}function $(P,K){let it=_,at=!1;if(P){it=m.get(K),it===void 0&&(it=[],m.set(K,it));const Et=P.textures;if(it.length!==Et.length||it[0]!==i.COLOR_ATTACHMENT0){for(let yt=0,Ot=Et.length;yt<Ot;yt++)it[yt]=i.COLOR_ATTACHMENT0+yt;it.length=Et.length,at=!0}}else it[0]!==i.BACK&&(it[0]=i.BACK,at=!0);at&&i.drawBuffers(it)}function bt(P){return M!==P?(i.useProgram(P),M=P,!0):!1}const _t={[Oi]:i.FUNC_ADD,[sh]:i.FUNC_SUBTRACT,[rh]:i.FUNC_REVERSE_SUBTRACT};_t[ah]=i.MIN,_t[oh]=i.MAX;const vt={[lh]:i.ZERO,[ch]:i.ONE,[uh]:i.SRC_COLOR,[Lc]:i.SRC_ALPHA,[gh]:i.SRC_ALPHA_SATURATE,[ph]:i.DST_COLOR,[fh]:i.DST_ALPHA,[hh]:i.ONE_MINUS_SRC_COLOR,[Dc]:i.ONE_MINUS_SRC_ALPHA,[mh]:i.ONE_MINUS_DST_COLOR,[dh]:i.ONE_MINUS_DST_ALPHA,[_h]:i.CONSTANT_COLOR,[xh]:i.ONE_MINUS_CONSTANT_COLOR,[vh]:i.CONSTANT_ALPHA,[Mh]:i.ONE_MINUS_CONSTANT_ALPHA};function ot(P,K,it,at,Et,yt,Ot,pt,Bt,wt){if(P===zi){d===!0&&(X(i.BLEND),d=!1);return}if(d===!1&&(U(i.BLEND),d=!0),P!==ih){if(P!==p||wt!==b){if((x!==Oi||T!==Oi)&&(i.blendEquation(i.FUNC_ADD),x=Oi,T=Oi),wt)switch(P){case fs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xs:i.blendFunc(i.ONE,i.ONE);break;case dl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case pl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:fe("WebGLState: Invalid blending: ",P);break}else switch(P){case fs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case dl:fe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case pl:fe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:fe("WebGLState: Invalid blending: ",P);break}w=null,v=null,S=null,g=null,y.set(0,0,0),N=0,p=P,b=wt}return}Et=Et||K,yt=yt||it,Ot=Ot||at,(K!==x||Et!==T)&&(i.blendEquationSeparate(_t[K],_t[Et]),x=K,T=Et),(it!==w||at!==v||yt!==S||Ot!==g)&&(i.blendFuncSeparate(vt[it],vt[at],vt[yt],vt[Ot]),w=it,v=at,S=yt,g=Ot),(pt.equals(y)===!1||Bt!==N)&&(i.blendColor(pt.r,pt.g,pt.b,Bt),y.copy(pt),N=Bt),p=P,b=!1}function Rt(P,K){P.side===un?X(i.CULL_FACE):U(i.CULL_FACE);let it=P.side===We;K&&(it=!it),gt(it),P.blending===fs&&P.transparent===!1?ot(zi):ot(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);const at=P.stencilWrite;o.setTest(at),at&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Ht(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?U(i.SAMPLE_ALPHA_TO_COVERAGE):X(i.SAMPLE_ALPHA_TO_COVERAGE)}function gt(P){D!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),D=P)}function Mt(P){P!==th?(U(i.CULL_FACE),P!==z&&(P===fl?i.cullFace(i.BACK):P===eh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):X(i.CULL_FACE),z=P}function Lt(P){P!==C&&(H&&i.lineWidth(P),C=P)}function Ht(P,K,it){P?(U(i.POLYGON_OFFSET_FILL),(V!==K||B!==it)&&(V=K,B=it,a.getReversed()&&(K=-K,it=-it),i.polygonOffset(K,it))):X(i.POLYGON_OFFSET_FILL)}function Wt(P){P?U(i.SCISSOR_TEST):X(i.SCISSOR_TEST)}function Xt(P){P===void 0&&(P=i.TEXTURE0+F-1),Z!==P&&(i.activeTexture(P),Z=P)}function Y(P,K,it){it===void 0&&(Z===null?it=i.TEXTURE0+F-1:it=Z);let at=ht[it];at===void 0&&(at={type:void 0,texture:void 0},ht[it]=at),(at.type!==P||at.texture!==K)&&(Z!==it&&(i.activeTexture(it),Z=it),i.bindTexture(P,K||k[P]),at.type=P,at.texture=K)}function ee(){const P=ht[Z];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function jt(){try{i.compressedTexImage2D(...arguments)}catch(P){fe("WebGLState:",P)}}function te(){try{i.compressedTexImage3D(...arguments)}catch(P){fe("WebGLState:",P)}}function Tt(){try{i.texSubImage2D(...arguments)}catch(P){fe("WebGLState:",P)}}function ce(){try{i.texSubImage3D(...arguments)}catch(P){fe("WebGLState:",P)}}function zt(){try{i.compressedTexSubImage2D(...arguments)}catch(P){fe("WebGLState:",P)}}function Yt(){try{i.compressedTexSubImage3D(...arguments)}catch(P){fe("WebGLState:",P)}}function L(){try{i.texStorage2D(...arguments)}catch(P){fe("WebGLState:",P)}}function E(){try{i.texStorage3D(...arguments)}catch(P){fe("WebGLState:",P)}}function nt(){try{i.texImage2D(...arguments)}catch(P){fe("WebGLState:",P)}}function St(){try{i.texImage3D(...arguments)}catch(P){fe("WebGLState:",P)}}function Q(P){return f[P]!==void 0?f[P]:i.getParameter(P)}function dt(P,K){f[P]!==K&&(i.pixelStorei(P,K),f[P]=K)}function O(P){rt.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),rt.copy(P))}function W(P){ft.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),ft.copy(P))}function A(P,K){let it=c.get(K);it===void 0&&(it=new WeakMap,c.set(K,it));let at=it.get(P);at===void 0&&(at=i.getUniformBlockIndex(K,P.name),i.uniformBlockBinding(K,at,at),it.set(P,at))}function G(P,K,it){const Et=c.get(K).get(P);l[Et]!==it&&(i.bindBufferBase(i.UNIFORM_BUFFER,Et,it),l[Et]=it)}function et(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},Z=null,ht={},h={},l={},m=new WeakMap,_=[],M=null,d=!1,p=null,x=null,w=null,v=null,T=null,S=null,g=null,y=new qt(0,0,0),N=0,b=!1,D=null,z=null,C=null,V=null,B=null,rt.set(0,0,i.canvas.width,i.canvas.height),ft.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:U,disable:X,bindFramebuffer:st,getBoundFramebuffer:tt,drawBuffers:$,useProgram:bt,setBlending:ot,setMaterial:Rt,setFlipSided:gt,setCullFace:Mt,setLineWidth:Lt,setPolygonOffset:Ht,setScissorTest:Wt,activeTexture:Xt,bindTexture:Y,unbindTexture:ee,compressedTexImage2D:jt,compressedTexImage3D:te,texImage2D:nt,texImage3D:St,pixelStorei:dt,getParameter:Q,updateUBOMapping:A,uniformBlockBinding:G,texStorage2D:L,texStorage3D:E,texSubImage2D:Tt,texSubImage3D:ce,compressedTexSubImage2D:zt,compressedTexSubImage3D:Yt,scissor:O,viewport:W,reset:et}}function Gg(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Nt,u=new WeakMap,f=new Set;let h;const m=new WeakMap,_=new Set,M=new FinalizationRegistry(L=>_.delete(L));let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(L,E){return d?new OffscreenCanvas(L,E):ys("canvas")}function x(L,E,nt){let St=1;const Q=Yt(L);if((Q.width>nt||Q.height>nt)&&(St=nt/Math.max(Q.width,Q.height)),St<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const dt=Math.floor(St*Q.width),O=Math.floor(St*Q.height);h===void 0&&(h=p(dt,O));const W=E?p(dt,O):h;return W.width=dt,W.height=O,W.getContext("2d").drawImage(L,0,0,dt,O),$t("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+dt+"x"+O+")."),W}else return"data"in L&&$t("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),L;return L}function w(L){return L.type===tn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function v(L){i.generateMipmap(L)}function T(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(L,E,nt,St,Q,dt=!1){if(L!==null){if(i[L]!==void 0)return i[L];$t("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let O;St&&(O=t.get("EXT_texture_norm16"),O||$t("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let W=E;if(E===i.RED&&(nt===i.FLOAT&&(W=i.R32F),nt===i.HALF_FLOAT&&(W=i.R16F),nt===i.UNSIGNED_BYTE&&(W=i.R8),nt===i.UNSIGNED_SHORT&&O&&(W=O.R16_EXT),nt===i.SHORT&&O&&(W=O.R16_SNORM_EXT)),E===i.RED_INTEGER&&(nt===i.UNSIGNED_BYTE&&(W=i.R8UI),nt===i.UNSIGNED_SHORT&&(W=i.R16UI),nt===i.UNSIGNED_INT&&(W=i.R32UI),nt===i.BYTE&&(W=i.R8I),nt===i.SHORT&&(W=i.R16I),nt===i.INT&&(W=i.R32I)),E===i.RG&&(nt===i.FLOAT&&(W=i.RG32F),nt===i.HALF_FLOAT&&(W=i.RG16F),nt===i.UNSIGNED_BYTE&&(W=i.RG8),nt===i.UNSIGNED_SHORT&&O&&(W=O.RG16_EXT),nt===i.SHORT&&O&&(W=O.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(nt===i.UNSIGNED_BYTE&&(W=i.RG8UI),nt===i.UNSIGNED_SHORT&&(W=i.RG16UI),nt===i.UNSIGNED_INT&&(W=i.RG32UI),nt===i.BYTE&&(W=i.RG8I),nt===i.SHORT&&(W=i.RG16I),nt===i.INT&&(W=i.RG32I)),E===i.RGB_INTEGER&&(nt===i.UNSIGNED_BYTE&&(W=i.RGB8UI),nt===i.UNSIGNED_SHORT&&(W=i.RGB16UI),nt===i.UNSIGNED_INT&&(W=i.RGB32UI),nt===i.BYTE&&(W=i.RGB8I),nt===i.SHORT&&(W=i.RGB16I),nt===i.INT&&(W=i.RGB32I)),E===i.RGBA_INTEGER&&(nt===i.UNSIGNED_BYTE&&(W=i.RGBA8UI),nt===i.UNSIGNED_SHORT&&(W=i.RGBA16UI),nt===i.UNSIGNED_INT&&(W=i.RGBA32UI),nt===i.BYTE&&(W=i.RGBA8I),nt===i.SHORT&&(W=i.RGBA16I),nt===i.INT&&(W=i.RGBA32I)),E===i.RGB&&(nt===i.UNSIGNED_SHORT&&O&&(W=O.RGB16_EXT),nt===i.SHORT&&O&&(W=O.RGB16_SNORM_EXT),nt===i.UNSIGNED_INT_5_9_9_9_REV&&(W=i.RGB9_E5),nt===i.UNSIGNED_INT_10F_11F_11F_REV&&(W=i.R11F_G11F_B10F)),E===i.RGBA){const A=dt?Ar:le.getTransfer(Q);nt===i.FLOAT&&(W=i.RGBA32F),nt===i.HALF_FLOAT&&(W=i.RGBA16F),nt===i.UNSIGNED_BYTE&&(W=A===me?i.SRGB8_ALPHA8:i.RGBA8),nt===i.UNSIGNED_SHORT&&O&&(W=O.RGBA16_EXT),nt===i.SHORT&&O&&(W=O.RGBA16_SNORM_EXT),nt===i.UNSIGNED_SHORT_4_4_4_4&&(W=i.RGBA4),nt===i.UNSIGNED_SHORT_5_5_5_1&&(W=i.RGB5_A1)}return(W===i.R16F||W===i.R32F||W===i.RG16F||W===i.RG32F||W===i.RGBA16F||W===i.RGBA32F)&&t.get("EXT_color_buffer_float"),W}function g(L,E){let nt;return L?E===null||E===wn||E===Hi?nt=i.DEPTH24_STENCIL8:E===tn?nt=i.DEPTH32F_STENCIL8:E===Ms&&(nt=i.DEPTH24_STENCIL8,$t("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===wn||E===Hi?nt=i.DEPTH_COMPONENT24:E===tn?nt=i.DEPTH_COMPONENT32F:E===Ms&&(nt=i.DEPTH_COMPONENT16),nt}function y(L,E){return w(L)===!0||L.isFramebufferTexture&&L.minFilter!==ye&&L.minFilter!==Ke?Math.log2(Math.max(E.width,E.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?E.mipmaps.length:1}function N(L){const E=new WeakRef(L);n.get(L).__ref=E,_.add(E),M.register(L,E,E)}function b(L){const E=n.get(L).__ref;E!==void 0&&(_.delete(E),M.unregister(E))}function D(L){C(L.target)}function z(L){V(L.target)}function C(L){L.removeEventListener("dispose",D),b(L),F(L),L.isVideoTexture&&u.delete(L),L.isHTMLTexture&&f.delete(L)}function V(L){L.removeEventListener("dispose",z),b(L),J(L)}function B(){for(const L of _){const E=L.deref();E!==void 0&&(E.isRenderTarget===!0?V(E):C(E))}_.clear(),f.clear()}function F(L){const E=n.get(L);if(E.__webglInit===void 0)return;const nt=L.source,St=m.get(nt);if(St){const Q=St[E.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&H(L),Object.keys(St).length===0&&m.delete(nt)}n.remove(L)}function H(L){const E=n.get(L);i.deleteTexture(E.__webglTexture);const nt=L.source,St=m.get(nt);delete St[E.__cacheKey],a.memory.textures--}function J(L){const E=n.get(L);E.__depthDisposeCallback&&E.__depthDisposeCallback();const nt=L.depthTexture;if(nt&&nt.renderTarget===L&&C(nt),L.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(E.__webglFramebuffer[Q]))for(let dt=0;dt<E.__webglFramebuffer[Q].length;dt++)i.deleteFramebuffer(E.__webglFramebuffer[Q][dt]);else i.deleteFramebuffer(E.__webglFramebuffer[Q]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[Q])}else{if(Array.isArray(E.__webglFramebuffer))for(let Q=0;Q<E.__webglFramebuffer.length;Q++)i.deleteFramebuffer(E.__webglFramebuffer[Q]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Q=0;Q<E.__webglColorRenderbuffer.length;Q++)E.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[Q]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const St=L.textures;for(let Q=0,dt=St.length;Q<dt;Q++){const O=n.get(St[Q]);O.__webglTexture&&(i.deleteTexture(O.__webglTexture),a.memory.textures--),n.remove(St[Q])}n.remove(L)}let I=0;function Z(){I=0}function ht(){return I}function ct(L){I=L}function Pt(){const L=I;return L>=s.maxTextures&&$t("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),I+=1,L}function rt(L){const E=[];return E.push(L.wrapS),E.push(L.wrapT),E.push(L.wrapR||0),E.push(L.magFilter),E.push(L.minFilter),E.push(L.anisotropy),E.push(L.internalFormat),E.push(L.format),E.push(L.type),E.push(L.generateMipmaps),E.push(L.mipmapsAutoUpdate),E.push(L.premultiplyAlpha),E.push(L.flipY),E.push(L.unpackAlignment),E.push(L.colorSpace),E.join()}function ft(L,E){const nt=n.get(L);if(L.isVideoTexture&&ce(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&nt.__version!==L.version){const St=L.image;if(St===null)$t("WebGLRenderer: Texture marked for update but no image data found.");else if(St.complete===!1)$t("WebGLRenderer: Texture marked for update but image is incomplete");else{ot(nt,L,E);return}}else L.isExternalTexture&&(nt.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,nt.__webglTexture,i.TEXTURE0+E)}function At(L,E){const nt=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&nt.__version!==L.version){ot(nt,L,E);return}else L.isExternalTexture&&(nt.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,nt.__webglTexture,i.TEXTURE0+E)}function k(L,E){const nt=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&nt.__version!==L.version){ot(nt,L,E);return}e.bindTexture(i.TEXTURE_3D,nt.__webglTexture,i.TEXTURE0+E)}function U(L,E){const nt=n.get(L);if(L.version>0&&nt.__version!==L.version){Rt(nt,L,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture,i.TEXTURE0+E)}const X={[Na]:i.REPEAT,[Un]:i.CLAMP_TO_EDGE,[Ua]:i.MIRRORED_REPEAT},st={[ye]:i.NEAREST,[Wr]:i.NEAREST_MIPMAP_NEAREST,[ml]:i.NEAREST_MIPMAP_LINEAR,[Ke]:i.LINEAR,[bh]:i.LINEAR_MIPMAP_NEAREST,[Gi]:i.LINEAR_MIPMAP_LINEAR},tt={[Ah]:i.NEVER,[Zc]:i.ALWAYS,[Rh]:i.LESS,[Yc]:i.LEQUAL,[Ch]:i.EQUAL,[Kc]:i.GEQUAL,[Ph]:i.GREATER,[Lh]:i.NOTEQUAL};function $(L,E){let nt=E.magFilter,St=E.minFilter;if(E.type===tn&&E.format!==zn&&E.format!==In&&t.has("OES_texture_float_linear")===!1&&((nt!==ye||St!==ye&&St!==Wr)&&fn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),nt=ye,St=St!==ye&&St!==Ke&&E.mipmaps.length>0?Wr:ye),i.texParameteri(L,i.TEXTURE_WRAP_S,X[E.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,X[E.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,X[E.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,st[nt]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,st[St]),E.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,tt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===ye||E.minFilter!==ml&&E.minFilter!==Gi||E.type===tn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const Q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function bt(L,E){let nt=!1;L.__webglInit===void 0&&(L.__webglInit=!0,E.addEventListener("dispose",D),N(E));const St=E.source;let Q=m.get(St);Q===void 0&&(Q={},m.set(St,Q));const dt=rt(E);if(dt!==L.__cacheKey){Q[dt]===void 0&&(Q[dt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,nt=!0),Q[dt].usedTimes++;const O=Q[L.__cacheKey];O!==void 0&&(Q[L.__cacheKey].usedTimes--,O.usedTimes===0&&H(E)),L.__cacheKey=dt,L.__webglTexture=Q[dt].texture}return nt}function _t(L,E,nt){return Math.floor(Math.floor(L/nt)/E)}function vt(L,E,nt,St){const dt=L.updateRanges;if(dt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,nt,St,E.data);else{dt.sort((et,P)=>et.start-P.start);let O=0;for(let et=1;et<dt.length;et++){const P=dt[O],K=dt[et],it=P.start+P.count,at=_t(K.start,E.width,4),Et=_t(P.start,E.width,4);K.start<=it+1&&at===Et&&_t(K.start+K.count-1,E.width,4)===at?P.count=Math.max(P.count,K.start+K.count-P.start):(++O,dt[O]=K)}dt.length=O+1;const W=e.getParameter(i.UNPACK_ROW_LENGTH),A=e.getParameter(i.UNPACK_SKIP_PIXELS),G=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let et=0,P=dt.length;et<P;et++){const K=dt[et],it=Math.floor(K.start/4),at=Math.ceil(K.count/4),Et=it%E.width,yt=Math.floor(it/E.width),Ot=at,pt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Et),e.pixelStorei(i.UNPACK_SKIP_ROWS,yt),e.texSubImage2D(i.TEXTURE_2D,0,Et,yt,Ot,pt,nt,St,E.data)}L.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,W),e.pixelStorei(i.UNPACK_SKIP_PIXELS,A),e.pixelStorei(i.UNPACK_SKIP_ROWS,G)}}function ot(L,E,nt){let St=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(St=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(St=i.TEXTURE_3D);const Q=bt(L,E),dt=E.source;e.bindTexture(St,L.__webglTexture,i.TEXTURE0+nt);const O=n.get(dt);if(dt.version!==O.__version||Q===!0){if(e.activeTexture(i.TEXTURE0+nt),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){const pt=le.getPrimaries(le.workingColorSpace),Bt=E.colorSpace===Zn?null:le.getPrimaries(E.colorSpace),wt=E.colorSpace===Zn||pt===Bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt)}e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let A=x(E.image,!1,s.maxTextureSize);A=zt(E,A);const G=r.convert(E.format,E.colorSpace),et=r.convert(E.type);let P=S(E.internalFormat,G,et,E.normalized,E.colorSpace,E.isVideoTexture);$(St,E);let K;const it=E.mipmaps,at=E.isVideoTexture!==!0,Et=O.__version===void 0||Q===!0,yt=dt.dataReady,Ot=y(E,A);if(E.isDepthTexture)P=g(E.format===In,E.type),Et&&(at?e.texStorage2D(i.TEXTURE_2D,1,P,A.width,A.height):e.texImage2D(i.TEXTURE_2D,0,P,A.width,A.height,0,G,et,null));else if(E.isDataTexture)if(it.length>0){at&&Et&&e.texStorage2D(i.TEXTURE_2D,Ot,P,it[0].width,it[0].height);for(let pt=0,Bt=it.length;pt<Bt;pt++)K=it[pt],at?yt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,K.width,K.height,G,et,K.data):e.texImage2D(i.TEXTURE_2D,pt,P,K.width,K.height,0,G,et,K.data);E.generateMipmaps=!1}else at?(Et&&e.texStorage2D(i.TEXTURE_2D,Ot,P,A.width,A.height),yt&&vt(E,A,G,et)):e.texImage2D(i.TEXTURE_2D,0,P,A.width,A.height,0,G,et,A.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){at&&Et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ot,P,it[0].width,it[0].height,A.depth);for(let pt=0,Bt=it.length;pt<Bt;pt++)if(K=it[pt],E.format!==En)if(G!==null)if(at){if(yt)if(E.layerUpdates.size>0){const wt=nc(K.width,K.height,E.format,E.type);for(const Ct of E.layerUpdates){const Zt=K.data.subarray(Ct*wt/K.data.BYTES_PER_ELEMENT,(Ct+1)*wt/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,Ct,K.width,K.height,1,G,Zt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,K.width,K.height,A.depth,G,K.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pt,P,K.width,K.height,A.depth,0,K.data,0,0);else $t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else at?yt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,K.width,K.height,A.depth,G,et,K.data):e.texImage3D(i.TEXTURE_2D_ARRAY,pt,P,K.width,K.height,A.depth,0,G,et,K.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{at&&Et&&e.texStorage2D(i.TEXTURE_2D,Ot,P,it[0].width,it[0].height);for(let pt=0,Bt=it.length;pt<Bt;pt++)K=it[pt],E.format!==En?G!==null?at?yt&&e.compressedTexSubImage2D(i.TEXTURE_2D,pt,0,0,K.width,K.height,G,K.data):e.compressedTexImage2D(i.TEXTURE_2D,pt,P,K.width,K.height,0,K.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?yt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,K.width,K.height,G,et,K.data):e.texImage2D(i.TEXTURE_2D,pt,P,K.width,K.height,0,G,et,K.data)}else if(E.isDataArrayTexture)if(at){if(Et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ot,P,A.width,A.height,A.depth),yt)if(E.layerUpdates.size>0){const pt=nc(A.width,A.height,E.format,E.type);for(const Bt of E.layerUpdates){const wt=A.data.subarray(Bt*pt/A.data.BYTES_PER_ELEMENT,(Bt+1)*pt/A.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Bt,A.width,A.height,1,G,et,wt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,A.width,A.height,A.depth,G,et,A.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,P,A.width,A.height,A.depth,0,G,et,A.data);else if(E.isData3DTexture)at?(Et&&e.texStorage3D(i.TEXTURE_3D,Ot,P,A.width,A.height,A.depth),yt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,A.width,A.height,A.depth,G,et,A.data)):e.texImage3D(i.TEXTURE_3D,0,P,A.width,A.height,A.depth,0,G,et,A.data);else if(E.isFramebufferTexture){if(Et)if(at)e.texStorage2D(i.TEXTURE_2D,Ot,P,A.width,A.height);else{let pt=A.width,Bt=A.height;for(let wt=0;wt<Ot;wt++)e.texImage2D(i.TEXTURE_2D,wt,P,pt,Bt,0,G,et,null),pt>>=1,Bt>>=1}}else if(E.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){const pt=i.canvas;if(pt.getAttribute("content")!=="drawable"&&pt.setAttribute("content","drawable"),A.hasAttribute("drawable")||A.setAttribute("drawable",""),A.parentNode!==pt){pt.appendChild(A),f.add(E),pt.onpaint=Zt=>{const oe=Zt.changedElements;for(const Ee of f)oe.includes(Ee.image)&&(Ee.needsUpdate=!0)},pt.requestPaint();return}let Bt;try{Bt=pt.getElementImageDefaultSize(A)}catch(Zt){if(Zt.name!=="InvalidStateError")throw Zt;pt.requestPaint();return}const wt=Math.ceil(Bt.width),Ct=Math.ceil(Bt.height);if(wt===0||Ct===0)return;(Et||L.__width!==wt||L.__height!==Ct)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,wt,Ct,0,i.RGBA,i.UNSIGNED_BYTE,null),L.__width=wt,L.__height=Ct),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,A,{width:wt,height:Ct}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(it.length>0){if(at&&Et){const pt=Yt(it[0]);e.texStorage2D(i.TEXTURE_2D,Ot,P,pt.width,pt.height)}for(let pt=0,Bt=it.length;pt<Bt;pt++)K=it[pt],at?yt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,G,et,K):e.texImage2D(i.TEXTURE_2D,pt,P,G,et,K);E.generateMipmaps=!1}else if(at){if(Et){const pt=Yt(A);e.texStorage2D(i.TEXTURE_2D,Ot,P,pt.width,pt.height)}yt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,G,et,A)}else e.texImage2D(i.TEXTURE_2D,0,P,G,et,A);w(E)&&E.mipmapsAutoUpdate===!0&&v(St),O.__version=dt.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function Rt(L,E,nt){if(E.image.length!==6)return;const St=bt(L,E),Q=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+nt);const dt=n.get(Q);if(Q.version!==dt.__version||St===!0){e.activeTexture(i.TEXTURE0+nt);const O=le.getPrimaries(le.workingColorSpace),W=E.colorSpace===Zn?null:le.getPrimaries(E.colorSpace),A=E.colorSpace===Zn||O===W?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,A);const G=E.isCompressedTexture||E.image[0].isCompressedTexture,et=E.image[0]&&E.image[0].isDataTexture,P=[];for(let Ct=0;Ct<6;Ct++)!G&&!et?P[Ct]=x(E.image[Ct],!0,s.maxCubemapSize):P[Ct]=et?E.image[Ct].image:E.image[Ct],P[Ct]=zt(E,P[Ct]);const K=P[0],it=r.convert(E.format,E.colorSpace),at=r.convert(E.type);let Et=S(E.internalFormat,it,at,E.normalized,E.colorSpace);const yt=E.isVideoTexture!==!0,Ot=dt.__version===void 0||St===!0,pt=Q.dataReady;let Bt=y(E,K);$(i.TEXTURE_CUBE_MAP,E);let wt;if(E.isDepthTexture){if(Et=g(E.format===In,E.type),Ot)if(yt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Et,K.width,K.height);else for(let Ct=0;Ct<6;Ct++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,Et,K.width,K.height,0,it,at,null)}else if(G){yt&&Ot&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Bt,Et,K.width,K.height);for(let Ct=0;Ct<6;Ct++){wt=P[Ct].mipmaps;for(let Zt=0;Zt<wt.length;Zt++){const oe=wt[Zt];E.format!==En?it!==null?yt?pt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Zt,0,0,oe.width,oe.height,it,oe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Zt,Et,oe.width,oe.height,0,oe.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):yt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Zt,0,0,oe.width,oe.height,it,at,oe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Zt,Et,oe.width,oe.height,0,it,at,oe.data)}}}else{if(wt=E.mipmaps,yt&&Ot){wt.length>0&&Bt++;const Ct=Yt(P[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Bt,Et,Ct.width,Ct.height)}for(let Ct=0;Ct<6;Ct++)if(et){yt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,P[Ct].width,P[Ct].height,it,at,P[Ct].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,Et,P[Ct].width,P[Ct].height,0,it,at,P[Ct].data);for(let Zt=0;Zt<wt.length;Zt++){const Ee=wt[Zt].image[Ct].image;yt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Zt+1,0,0,Ee.width,Ee.height,it,at,Ee.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Zt+1,Et,Ee.width,Ee.height,0,it,at,Ee.data)}}else{yt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,it,at,P[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,Et,it,at,P[Ct]);for(let Zt=0;Zt<wt.length;Zt++){const oe=wt[Zt];yt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Zt+1,0,0,it,at,oe.image[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Zt+1,Et,it,at,oe.image[Ct])}}}w(E)&&E.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),dt.__version=Q.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function gt(L,E,nt,St,Q,dt){const O=r.convert(nt.format,nt.colorSpace),W=r.convert(nt.type),A=S(nt.internalFormat,O,W,nt.normalized,nt.colorSpace),G=n.get(E),et=n.get(nt);if(et.__renderTarget=E,!G.__hasExternalTextures){const P=Math.max(1,E.width>>dt),K=Math.max(1,E.height>>dt);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,dt,A,P,K,E.depth,0,O,W,null):e.texImage2D(Q,dt,A,P,K,0,O,W,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),Tt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,Q,et.__webglTexture,0,te(E)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,St,Q,et.__webglTexture,dt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Mt(L,E,nt){if(i.bindRenderbuffer(i.RENDERBUFFER,L),E.depthBuffer){const St=E.depthTexture,Q=St&&St.isDepthTexture?St.type:null,dt=g(E.stencilBuffer,Q),O=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Tt(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,te(E),dt,E.width,E.height):nt?i.renderbufferStorageMultisample(i.RENDERBUFFER,te(E),dt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,dt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,O,i.RENDERBUFFER,L)}else{const St=E.textures;for(let Q=0;Q<St.length;Q++){const dt=St[Q],O=r.convert(dt.format,dt.colorSpace),W=r.convert(dt.type),A=S(dt.internalFormat,O,W,dt.normalized,dt.colorSpace);Tt(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,te(E),A,E.width,E.height):nt?i.renderbufferStorageMultisample(i.RENDERBUFFER,te(E),A,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,A,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Lt(L,E,nt){const St=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Q=n.get(E.depthTexture);Q.__renderTarget=E;const dt=St?E.depthTexture.image[0]:E.depthTexture.image;(!Q.__webglTexture||dt.width!==E.width||dt.height!==E.height)&&(dt.width=E.width,dt.height=E.height,E.depthTexture.needsUpdate=!0),St?U(E.depthTexture,0):ft(E.depthTexture,0);const O=Q.__webglTexture,W=te(E),A=St?i.TEXTURE_CUBE_MAP_POSITIVE_X+nt:i.TEXTURE_2D,G=E.depthTexture.format===In?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===zn)Tt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,G,A,O,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,G,A,O,0);else if(E.depthTexture.format===In)Tt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,G,A,O,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,G,A,O,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ht(L){const E=n.get(L),nt=L.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==L.depthTexture){const St=L.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),St){const Q=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,St.removeEventListener("dispose",Q)};St.addEventListener("dispose",Q),E.__depthDisposeCallback=Q}E.__boundDepthTexture=St}if(L.depthTexture&&!E.__autoAllocateDepthBuffer)if(nt)for(let St=0;St<6;St++)Lt(E.__webglFramebuffer[St],L,St);else L.texture.mipmaps.length>0?Lt(E.__webglFramebuffer[0],L,0):Lt(E.__webglFramebuffer,L,0);else if(nt){E.__webglDepthbuffer=[];for(let St=0;St<6;St++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[St]),E.__webglDepthbuffer[St]===void 0)E.__webglDepthbuffer[St]=i.createRenderbuffer(),Mt(E.__webglDepthbuffer[St],L,!1);else{const Q=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=E.__webglDepthbuffer[St];i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,dt)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),Mt(E.__webglDepthbuffer,L,!1);else{const Q=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,dt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Wt(L,E,nt){const St=n.get(L);E!==void 0&&gt(St.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),nt!==void 0&&Ht(L)}function Xt(L){const E=L.texture,nt=n.get(L),St=n.get(E);L.addEventListener("dispose",z),N(L);const Q=L.textures,dt=L.isWebGLCubeRenderTarget===!0,O=Q.length>1;if(O||(St.__webglTexture===void 0&&(St.__webglTexture=i.createTexture()),St.__version=E.version,a.memory.textures++),dt){nt.__webglFramebuffer=[];for(let W=0;W<6;W++)if(E.mipmaps.length>0){nt.__webglFramebuffer[W]=[];for(let A=0;A<E.mipmaps.length;A++)nt.__webglFramebuffer[W][A]=i.createFramebuffer()}else nt.__webglFramebuffer[W]=i.createFramebuffer()}else{if(E.mipmaps.length>0){nt.__webglFramebuffer=[];for(let W=0;W<E.mipmaps.length;W++)nt.__webglFramebuffer[W]=i.createFramebuffer()}else nt.__webglFramebuffer=i.createFramebuffer();if(O)for(let W=0,A=Q.length;W<A;W++){const G=n.get(Q[W]);G.__webglTexture===void 0&&(G.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&Tt(L)===!1){nt.__webglMultisampledFramebuffer=i.createFramebuffer(),nt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,nt.__webglMultisampledFramebuffer);for(let W=0;W<Q.length;W++){const A=Q[W];nt.__webglColorRenderbuffer[W]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,nt.__webglColorRenderbuffer[W]);const G=r.convert(A.format,A.colorSpace),et=r.convert(A.type),P=S(A.internalFormat,G,et,A.normalized,A.colorSpace,L.isXRRenderTarget===!0),K=te(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,P,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+W,i.RENDERBUFFER,nt.__webglColorRenderbuffer[W])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(nt.__webglDepthRenderbuffer=i.createRenderbuffer(),Mt(nt.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(dt){e.bindTexture(i.TEXTURE_CUBE_MAP,St.__webglTexture),$(i.TEXTURE_CUBE_MAP,E);for(let W=0;W<6;W++)if(E.mipmaps.length>0)for(let A=0;A<E.mipmaps.length;A++)gt(nt.__webglFramebuffer[W][A],L,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+W,A);else gt(nt.__webglFramebuffer[W],L,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0);w(E)?v(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(O){for(let W=0,A=Q.length;W<A;W++){const G=Q[W],et=n.get(G);let P=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(P=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(P,et.__webglTexture),$(P,G),gt(nt.__webglFramebuffer,L,G,i.COLOR_ATTACHMENT0+W,P,0),w(G)&&v(P)}e.unbindTexture()}else{let W=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(W=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(W,St.__webglTexture),$(W,E),E.mipmaps.length>0)for(let A=0;A<E.mipmaps.length;A++)gt(nt.__webglFramebuffer[A],L,E,i.COLOR_ATTACHMENT0,W,A);else gt(nt.__webglFramebuffer,L,E,i.COLOR_ATTACHMENT0,W,0);w(E)?v(W):E.mipmaps.length>0&&i.texParameteri(W,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&Ht(L)}function Y(L){const E=L.textures;for(let nt=0,St=E.length;nt<St;nt++){const Q=E[nt];if(w(Q)&&Q.mipmapsAutoUpdate===!0){const dt=T(L),O=n.get(Q).__webglTexture;e.bindTexture(dt,O),v(dt),e.unbindTexture()}}}const ee=[];function jt(L){if(L.samples>0){if(Tt(L)===!1){const E=L.textures,nt=L.width,St=L.height;let Q=i.COLOR_BUFFER_BIT;const dt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,O=n.get(L),W=E.length>1;if(W)for(let G=0;G<E.length;G++)e.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+G,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,O.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+G,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,O.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,O.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,O.__webglFramebuffer);for(let G=0;G<E.length;G++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),W){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,O.__webglColorRenderbuffer[G]);const et=n.get(E[G]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,et,0)}i.blitFramebuffer(0,0,nt,St,0,0,nt,St,Q,i.NEAREST),l===!0&&(ee.length=0,ee.push(i.COLOR_ATTACHMENT0+G),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&ee.push(dt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ee))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),W)for(let G=0;G<E.length;G++){e.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+G,i.RENDERBUFFER,O.__webglColorRenderbuffer[G]);const et=n.get(E[G]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,O.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+G,i.TEXTURE_2D,et,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,O.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){const E=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function te(L){return Math.min(s.maxSamples,L.samples)}function Tt(L){const E=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function ce(L){const E=a.render.frame;u.get(L)!==E&&(u.set(L,E),L.update())}function zt(L,E){const nt=L.colorSpace,St=L.format,Q=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||nt!==Tr&&nt!==Zn&&(le.getTransfer(nt)===me?(St!==En||Q!==je)&&$t("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):fe("WebGLTextures: Unsupported texture color space:",nt)),E}function Yt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=Pt,this.resetTextureUnits=Z,this.getTextureUnits=ht,this.setTextureUnits=ct,this.setTexture2D=ft,this.setTexture2DArray=At,this.setTexture3D=k,this.setTextureCube=U,this.rebindTextures=Wt,this.setupRenderTarget=Xt,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=jt,this.setupDepthRenderbuffer=Ht,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=Tt,this.dispose=B}function Hg(i,t){function e(n,s=Zn){let r;const a=le.getTransfer(s);if(n===je)return i.UNSIGNED_BYTE;if(n===So)return i.UNSIGNED_SHORT_4_4_4_4;if(n===yo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Vc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Wc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Gc)return i.BYTE;if(n===Hc)return i.SHORT;if(n===Ms)return i.UNSIGNED_SHORT;if(n===Mo)return i.INT;if(n===wn)return i.UNSIGNED_INT;if(n===tn)return i.FLOAT;if(n===Tn)return i.HALF_FLOAT;if(n===Xc)return i.ALPHA;if(n===qc)return i.RGB;if(n===En)return i.RGBA;if(n===zn)return i.DEPTH_COMPONENT;if(n===In)return i.DEPTH_STENCIL;if(n===bo)return i.RED;if(n===Eo)return i.RED_INTEGER;if(n===di)return i.RG;if(n===wo)return i.RG_INTEGER;if(n===To)return i.RGBA_INTEGER;if(n===_r||n===xr||n===vr||n===Mr)if(a===me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===_r)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===_r)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===vr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Mr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Fa||n===Oa||n===Ba||n===za)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Fa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Oa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ba)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===za)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ka||n===Ga||n===Ha||n===Va||n===Wa||n===br||n===Xa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ka||n===Ga)return a===me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ha)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Va)return r.COMPRESSED_R11_EAC;if(n===Wa)return r.COMPRESSED_SIGNED_R11_EAC;if(n===br)return r.COMPRESSED_RG11_EAC;if(n===Xa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===qa||n===Ya||n===Ka||n===Za||n===Ja||n===$a||n===Qa||n===ja||n===to||n===eo||n===no||n===io||n===so||n===ro)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===qa)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ya)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ka)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Za)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ja)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===$a)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Qa)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ja)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===to)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===eo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===no)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===io)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===so)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ro)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ao||n===oo||n===lo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ao)return a===me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===oo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===lo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===co||n===uo||n===Er||n===ho)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===co)return r.COMPRESSED_RED_RGTC1_EXT;if(n===uo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Er)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ho)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Hi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Vg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Wg=`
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

}`;class Xg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new lu(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new mn({vertexShader:Vg,fragmentShader:Wg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ue(new $n(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class qg extends pi{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,h=null,m=null,_=null;const M=typeof XRWebGLBinding<"u",d=new Xg,p={},x=e.getContextAttributes();let w=null,v=null;const T=[],S=[],g=new Nt;let y=null,N=null;const b=new qe;b.viewport=new ve;const D=new qe;D.viewport=new ve;const z=[b,D],C=new td;let V=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(rt){let ft=T[rt];return ft===void 0&&(ft=new jr,T[rt]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(rt){let ft=T[rt];return ft===void 0&&(ft=new jr,T[rt]=ft),ft.getGripSpace()},this.getHand=function(rt){let ft=T[rt];return ft===void 0&&(ft=new jr,T[rt]=ft),ft.getHandSpace()};function F(rt){const ft=S.indexOf(rt.inputSource);if(ft===-1)return;const At=T[ft];At!==void 0&&(At.update(rt.inputSource,rt.frame,c||a),At.dispatchEvent({type:rt.type,data:rt.inputSource}))}function H(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",J);for(let rt=0;rt<T.length;rt++){const ft=S[rt];ft!==null&&(S[rt]=null,T[rt].disconnect(ft))}V=null,B=null,d.reset();for(const rt in p)delete p[rt];if(t.setRenderTarget(w),m=null,h=null,f=null,s=null,v=null,Pt.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(g.width,g.height,!1),N!==null){const rt=N.camera;rt.fov=N.fov,rt.zoom=N.zoom,rt.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(rt){r=rt,n.isPresenting===!0&&$t("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(rt){o=rt,n.isPresenting===!0&&$t("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(rt){c=rt},this.getBaseLayer=function(){return h!==null?h:m},this.getBinding=function(){return f===null&&M&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(rt){if(s=rt,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",H),s.addEventListener("inputsourceschange",J),x.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(g),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,k=null,U=null;x.depth&&(U=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,At=x.stencil?In:zn,k=x.stencil?Hi:wn);const X={colorFormat:e.RGBA8,depthFormat:U,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(X),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),v=new dn(h.textureWidth,h.textureHeight,{format:En,type:je,depthTexture:new Vi(h.textureWidth,h.textureHeight,k,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const At={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,At),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),v=new dn(m.framebufferWidth,m.framebufferHeight,{format:En,type:je,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Pt.setContext(s),Pt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function J(rt){for(let ft=0;ft<rt.removed.length;ft++){const At=rt.removed[ft],k=S.indexOf(At);k>=0&&(S[k]=null,T[k].disconnect(At))}for(let ft=0;ft<rt.added.length;ft++){const At=rt.added[ft];let k=S.indexOf(At);if(k===-1){for(let X=0;X<T.length;X++)if(X>=S.length){S.push(At),k=X;break}else if(S[X]===null){S[X]=At,k=X;break}if(k===-1)break}const U=T[k];U&&U.connect(At)}}function I(rt,ft){ft===null?rt.matrixWorld.copy(rt.matrix):rt.matrixWorld.multiplyMatrices(ft.matrixWorld,rt.matrix),rt.matrixWorldInverse.copy(rt.matrixWorld).invert()}this.updateCamera=function(rt){if(s===null)return;let ft=rt.near,At=rt.far;d.texture!==null&&(d.depthNear>0&&(ft=d.depthNear),d.depthFar>0&&(At=d.depthFar)),C.near=D.near=b.near=ft,C.far=D.far=b.far=At,(V!==C.near||B!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),V=C.near,B=C.far),C.layers.mask=rt.layers.mask|6,b.layers.mask=C.layers.mask&-5,D.layers.mask=C.layers.mask&-3;const k=rt.parent,U=C.cameras;I(C,k);for(let X=0;X<U.length;X++)I(U[X],k);C.projectionMatrix.copy(b.projectionMatrix),C.projectionMatrixInverse.copy(b.projectionMatrixInverse),N===null&&rt.isPerspectiveCamera&&(N={camera:rt,fov:rt.fov,zoom:rt.zoom}),Z(rt,C,k)};function Z(rt,ft,At){At===null?rt.matrix.copy(ft.matrixWorld):(rt.matrix.copy(At.matrixWorld),rt.matrix.invert(),rt.matrix.multiply(ft.matrixWorld)),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.updateMatrixWorld(!0),rt.projectionMatrix.copy(ft.projectionMatrix),rt.projectionMatrixInverse.copy(ft.projectionMatrixInverse),rt.isPerspectiveCamera&&(rt.fov=bs*2*Math.atan(1/rt.projectionMatrix.elements[5]),rt.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(h===null&&m===null))return l},this.setFoveation=function(rt){l=rt,h!==null&&(h.fixedFoveation=rt),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=rt)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(C)},this.getCameraTexture=function(rt){return p[rt]};let ht=null;function ct(rt,ft){if(u=ft.getViewerPose(c||a),_=ft,u!==null){const At=u.views;m!==null&&(t.setRenderTargetFramebuffer(v,m.framebuffer),t.setRenderTarget(v));let k=!1;At.length!==C.cameras.length&&(C.cameras.length=0,k=!0);for(let tt=0;tt<At.length;tt++){const $=At[tt];let bt=null;if(m!==null)bt=m.getViewport($);else{const vt=f.getViewSubImage(h,$);bt=vt.viewport,tt===0&&(t.setRenderTargetTextures(v,vt.colorTexture,vt.depthStencilTexture),t.setRenderTarget(v))}let _t=z[tt];_t===void 0&&(_t=new qe,_t.layers.enable(tt),_t.viewport=new ve,z[tt]=_t),_t.matrix.fromArray($.transform.matrix),_t.matrix.decompose(_t.position,_t.quaternion,_t.scale),_t.projectionMatrix.fromArray($.projectionMatrix),_t.projectionMatrixInverse.copy(_t.projectionMatrix).invert(),_t.viewport.set(bt.x,bt.y,bt.width,bt.height),tt===0&&(C.matrix.copy(_t.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),k===!0&&C.cameras.push(_t)}const U=s.enabledFeatures;if(U&&U.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){f=n.getBinding();const tt=f.getDepthInformation(At[0]);tt&&tt.isValid&&tt.texture&&d.init(tt,s.renderState)}if(U&&U.includes("camera-access")&&M){t.state.unbindTexture(),f=n.getBinding();for(let tt=0;tt<At.length;tt++){const $=At[tt].camera;if($){let bt=p[$];bt||(bt=new lu,p[$]=bt);const _t=f.getCameraImage($);bt.sourceTexture=_t}}}}for(let At=0;At<T.length;At++){const k=S[At],U=T[At];k!==null&&U!==void 0&&U.update(k,ft,c||a)}ht&&ht(rt,ft),ft.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ft}),_=null}const Pt=new _u;Pt.setAnimationLoop(ct),this.setAnimationLoop=function(rt){ht=rt},this.dispose=function(){}}}const Yg=new de,Ru=new Qt;Ru.set(-1,0,0,0,1,0,0,0,1);function Kg(i,t){function e(d,p){d.matrixAutoUpdate===!0&&d.updateMatrix(),p.value.copy(d.matrix)}function n(d,p){p.color.getRGB(d.fogColor.value,fu(i)),p.isFog?(d.fogNear.value=p.near,d.fogFar.value=p.far):p.isFogExp2&&(d.fogDensity.value=p.density)}function s(d,p,x,w,v){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(d,p):p.isMeshLambertMaterial?(r(d,p),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(d,p),f(d,p)):p.isMeshPhongMaterial?(r(d,p),u(d,p),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(d,p),h(d,p),p.isMeshPhysicalMaterial&&m(d,p,v)):p.isMeshMatcapMaterial?(r(d,p),_(d,p)):p.isMeshDepthMaterial?r(d,p):p.isMeshDistanceMaterial?(r(d,p),M(d,p)):p.isMeshNormalMaterial?r(d,p):p.isLineBasicMaterial?(a(d,p),p.isLineDashedMaterial&&o(d,p)):p.isPointsMaterial?l(d,p,x,w):p.isSpriteMaterial?c(d,p):p.isShadowMaterial?(d.color.value.copy(p.color),d.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(d,p){d.opacity.value=p.opacity,p.color&&d.diffuse.value.copy(p.color),p.emissive&&d.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(d.map.value=p.map,e(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,e(p.alphaMap,d.alphaMapTransform)),p.bumpMap&&(d.bumpMap.value=p.bumpMap,e(p.bumpMap,d.bumpMapTransform),d.bumpScale.value=p.bumpScale,p.side===We&&(d.bumpScale.value*=-1)),p.normalMap&&(d.normalMap.value=p.normalMap,e(p.normalMap,d.normalMapTransform),d.normalScale.value.copy(p.normalScale),p.side===We&&d.normalScale.value.negate()),p.displacementMap&&(d.displacementMap.value=p.displacementMap,e(p.displacementMap,d.displacementMapTransform),d.displacementScale.value=p.displacementScale,d.displacementBias.value=p.displacementBias),p.emissiveMap&&(d.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,d.emissiveMapTransform)),p.specularMap&&(d.specularMap.value=p.specularMap,e(p.specularMap,d.specularMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest);const x=t.get(p),w=x.envMap,v=x.envMapRotation;w&&(d.envMap.value=w,d.envMapRotation.value.setFromMatrix4(Yg.makeRotationFromEuler(v)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(Ru),d.reflectivity.value=p.reflectivity,d.ior.value=p.ior,d.refractionRatio.value=p.refractionRatio),p.lightMap&&(d.lightMap.value=p.lightMap,d.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,d.lightMapTransform)),p.aoMap&&(d.aoMap.value=p.aoMap,d.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,d.aoMapTransform))}function a(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,p.map&&(d.map.value=p.map,e(p.map,d.mapTransform))}function o(d,p){d.dashSize.value=p.dashSize,d.totalSize.value=p.dashSize+p.gapSize,d.scale.value=p.scale}function l(d,p,x,w){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.size.value=p.size*x,d.scale.value=w*.5,p.map&&(d.map.value=p.map,e(p.map,d.uvTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,e(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function c(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.rotation.value=p.rotation,p.map&&(d.map.value=p.map,e(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,e(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function u(d,p){d.specular.value.copy(p.specular),d.shininess.value=Math.max(p.shininess,1e-4)}function f(d,p){p.gradientMap&&(d.gradientMap.value=p.gradientMap)}function h(d,p){d.metalness.value=p.metalness,p.metalnessMap&&(d.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,d.metalnessMapTransform)),d.roughness.value=p.roughness,p.roughnessMap&&(d.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,d.roughnessMapTransform)),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)}function m(d,p,x){d.ior.value=p.ior,p.diffuseRoughness>0&&(d.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),p.sheen>0&&(d.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),d.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(d.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,d.sheenColorMapTransform)),p.sheenRoughnessMap&&(d.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,d.sheenRoughnessMapTransform))),p.clearcoat>0&&(d.clearcoat.value=p.clearcoat,d.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(d.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,d.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(d.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===We&&d.clearcoatNormalScale.value.negate())),p.dispersion>0&&(d.dispersion.value=p.dispersion),p.retroreflectivity>0&&(d.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(d.iridescence.value=p.iridescence,d.iridescenceIOR.value=p.iridescenceIOR,d.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(d.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,d.iridescenceMapTransform)),p.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),p.transmission>0&&(d.transmission.value=p.transmission,d.transmissionSamplerMap.value=x.texture,d.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(d.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,d.transmissionMapTransform)),d.thickness.value=p.thickness,p.thicknessMap&&(d.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=p.attenuationDistance,d.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(d.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(d.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=p.specularIntensity,d.specularColor.value.copy(p.specularColor),p.specularColorMap&&(d.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,d.specularColorMapTransform)),p.specularIntensityMap&&(d.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,d.specularIntensityMapTransform))}function _(d,p){p.matcap&&(d.matcap.value=p.matcap)}function M(d,p){const x=t.get(p).light;d.referencePosition.value.setFromMatrixPosition(x.matrixWorld),d.nearDistance.value=x.shadow.camera.near,d.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Zg(i,t,e,n){let s={},r={};function a(x,w){const v=w.program;n.uniformBlockBinding(x,v,s[x.id])}function o(x,w){let v=s[x.id];v===void 0&&(_(x),v=l(x),s[x.id]=v,x.addEventListener("dispose",d));const T=w.program;n.updateUBOMapping(x,T);const S=t.render.frame;r[x.id]!==S&&(c(x),r[x.id]=S)}function l(x){const w=i.createBuffer(),v=x.__size,T=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,v,T),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(x){const w=s[x.id],v=x.uniforms,T=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let S=0,g=v.length;S<g;S++){const y=v[S];if(Array.isArray(y))for(let N=0,b=y.length;N<b;N++)u(y[N],S,N,T);else u(y,S,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(x,w,v,T){if(h(x,w,v,T)===!0){const S=x.__offset,g=x.value;if(Array.isArray(g)){let y=0;for(let N=0;N<g.length;N++){const b=g[N],D=M(b,!0);f(b,x.__data,y),y+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else f(g,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,x.__data)}}function f(x,w,v){typeof x=="number"||typeof x=="boolean"?w[v]=x:x.isMatrix3?(w[v]=x.elements[0],w[v+1]=x.elements[1],w[v+2]=x.elements[2],w[v+3]=0,w[v+4]=x.elements[3],w[v+5]=x.elements[4],w[v+6]=x.elements[5],w[v+7]=0,w[v+8]=x.elements[6],w[v+9]=x.elements[7],w[v+10]=x.elements[8],w[v+11]=0):ArrayBuffer.isView(x)?w.set(x.subarray(0,w.length-v),v):x.toArray(w,v)}function h(x,w,v,T){const S=x.value,g=w+"_"+v;if(Array.isArray(S)){T[g]===void 0&&(T[g]=[]);const y=T[g];let N=!1;for(let b=0;b<S.length;b++)m(S[b],y,b)===!0&&(N=!0);return N}return m(S,T,g)}function m(x,w,v){if(w[v]===void 0)return typeof x=="number"||typeof x=="boolean"?w[v]=x:ArrayBuffer.isView(x)?w[v]=x.slice():w[v]=x.clone(),!0;{const T=w[v];if(typeof x=="number"||typeof x=="boolean"){if(T!==x)return w[v]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(T.equals(x)===!1)return T.copy(x),!0}}return!1}function _(x){const w=x.uniforms;let v=0;const T=16;for(let g=0,y=w.length;g<y;g++){const N=Array.isArray(w[g])?w[g]:[w[g]];for(let b=0,D=N.length;b<D;b++){const z=N[b],C=Array.isArray(z.value)?z.value:[z.value],V=Array.isArray(w[g])||Array.isArray(z.value);let B=v;for(let H=0,J=C.length;H<J;H++){const I=C[H],Z=M(I,V),ht=v%T,ct=ht%Z.boundary,Pt=ht+ct;v+=ct,Pt!==0&&T-Pt<Z.storage&&(v+=T-Pt),H===0&&(B=v),v+=Z.storage}const F=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new F((v-B)/Float32Array.BYTES_PER_ELEMENT),z.__offset=B}}const S=v%T;return S>0&&(v+=T-S),x.__size=v,x.__cache={},this}function M(x,w){const v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=16,v.storage=48):x.isMatrix4?(v.boundary=16,v.storage=64):x.isTexture?$t("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(v.boundary=16,v.storage=x.byteLength):$t("WebGLRenderer: Unsupported uniform value type.",x),w===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function d(x){const w=x.target;w.removeEventListener("dispose",d),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function p(){for(const x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:p}}const Jg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Mn=null;function $g(){return Mn===null&&(Mn=new su(Jg,16,16,di,Tn),Mn.name="DFG_LUT",Mn.minFilter=Ke,Mn.magFilter=Ke,Mn.wrapS=Un,Mn.wrapT=Un,Mn.generateMipmaps=!1,Mn.needsUpdate=!0),Mn}class Qg{constructor(t={}){const{canvas:e=Ih(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:m=je}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;const M=m,d=new Set([To,wo,Eo]),p=new Set([je,wn,Ms,Hi,So,yo]),x=new Uint32Array(4),w=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]};let T=null,S=null;const g=[],y=[];let N=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let D=!1,z=null,C=null,V=null,B=null;this._outputColorSpace=Qe;let F=0,H=0,J=null,I=-1,Z=null;const ht=new ve,ct=new ve;let Pt=null;const rt=new qt(0);let ft=0,At=e.width,k=e.height,U=1,X=null,st=null;const tt=new ve(0,0,At,k),$=new ve(0,0,At,k);let bt=!1;const _t=new ws,vt=new No;let ot=!1,Rt=!1;const gt=new de,Mt=new q,Lt=new ve,Ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Wt=!1;function Xt(){return J===null?U:1}let Y=n;function ee(R,j){return e.getContext(R,j)}let jt,te,Tt,ce,zt,Yt,L,E,nt,St,Q,dt,O,W,A,G,et,P,K,it,at,Et,yt;try{const R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${xo}`),e.addEventListener("webglcontextlost",Bt,!1),e.addEventListener("webglcontextrestored",wt,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),Y===null){const j="webgl2";if(Y=ee(j,R),Y===null)throw ee(j)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ot()}catch(R){throw e.removeEventListener("webglcontextlost",Bt,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),fe("WebGLRenderer: "+R.message),R}function Ot(){jt=new em(Y),jt.init(),at=new Hg(Y,jt),te=new W0(Y,jt,t,at),Tt=new kg(Y,jt),te.reversedDepthBuffer&&h&&Tt.buffers.depth.setReversed(!0),C=Y.createFramebuffer(),V=Y.createFramebuffer(),B=Y.createFramebuffer(),ce=new sm(Y),zt=new Tg,Yt=new Gg(Y,jt,Tt,zt,te,at,ce),L=new tm(b),E=new nd(Y),Et=new H0(Y,E),nt=new nm(Y,E,ce,Et),St=new am(Y,nt,E,Et,ce),P=new rm(Y,te,Yt),A=new X0(zt),Q=new wg(b,L,jt,te,Et,A),dt=new Kg(b,zt),O=new Rg,W=new Ng(jt),et=new G0(b,L,Tt,St,_,l),G=new zg(b,St,te),yt=new Zg(Y,ce,te,Tt),K=new V0(Y,jt,ce),it=new im(Y,jt,ce),ce.programs=Q.programs,b.capabilities=te,b.extensions=jt,b.properties=zt,b.renderLists=O,b.shadowMap=G,b.state=Tt,b.info=ce}M!==je&&(N=new lm(M,e.width,e.height,o,s,r));const pt=new qg(b,Y);this.xr=pt,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){const R=jt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=jt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(R){R===void 0||R===U||(U=R,this.setSize(At,k,!1))},this.getSize=function(R){return R.set(At,k)},this.setSize=function(R,j,xt=!0){if(pt.isPresenting){$t("WebGLRenderer: Can't change size while VR device is presenting.");return}At=R,k=j,e.width=Math.floor(R*U),e.height=Math.floor(j*U),xt===!0&&(e.style.width=R+"px",e.style.height=j+"px"),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,R,j)},this.getDrawingBufferSize=function(R){return R.set(At*U,k*U).floor()},this.setDrawingBufferSize=function(R,j,xt){At=R,k=j,U=xt,e.width=Math.floor(R*xt),e.height=Math.floor(j*xt),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,R,j)},this.setEffects=function(R){if(M===je){fe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let j=0;j<R.length;j++)if(R[j].isOutputPass===!0){$t("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(ht)},this.getViewport=function(R){return R.copy(tt)},this.setViewport=function(R,j,xt,lt){R.isVector4?tt.set(R.x,R.y,R.z,R.w):tt.set(R,j,xt,lt),Tt.viewport(ht.copy(tt).multiplyScalar(Xt()).round())},this.getScissor=function(R){return R.copy($)},this.setScissor=function(R,j,xt,lt){R.isVector4?$.set(R.x,R.y,R.z,R.w):$.set(R,j,xt,lt),Tt.scissor(ct.copy($).multiplyScalar(Xt()).round())},this.getScissorTest=function(){return bt},this.setScissorTest=function(R){Tt.setScissorTest(bt=R)},this.setOpaqueSort=function(R){X=R},this.setTransparentSort=function(R){st=R},this.getClearColor=function(R){return R.copy(et.getClearColor())},this.setClearColor=function(){et.setClearColor(...arguments)},this.getClearAlpha=function(){return et.getClearAlpha()},this.setClearAlpha=function(){et.setClearAlpha(...arguments)},this.clear=function(R=!0,j=!0,xt=!0){let lt=0;if(R){let ut=!1;if(J!==null){const Dt=J.texture.format;ut=d.has(Dt)}if(ut){const Dt=J.texture.type,kt=p.has(Dt),It=et.getClearColor(),Ft=et.getClearAlpha(),Kt=It.r,Jt=It.g,ae=It.b;kt?(x[0]=Kt,x[1]=Jt,x[2]=ae,x[3]=Ft,Y.clearBufferuiv(Y.COLOR,0,x)):(w[0]=Kt,w[1]=Jt,w[2]=ae,w[3]=Ft,Y.clearBufferiv(Y.COLOR,0,w))}else lt|=Y.COLOR_BUFFER_BIT}j&&(lt|=Y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),xt&&(lt|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),lt!==0&&Y.clear(lt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),z=R},this.dispose=function(){e.removeEventListener("webglcontextlost",Bt,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),N!==null&&N.dispose(),et.dispose(),O.dispose(),W.dispose(),Yt.dispose(),zt.dispose(),L.dispose(),St.dispose(),nt.dispose(),Et.dispose(),yt.dispose(),Q.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",ti),pt.removeEventListener("sessionend",gi),An.stop()};function Bt(R){R.preventDefault(),Rr("WebGLRenderer: Context Lost."),D=!0}function wt(){Rr("WebGLRenderer: Context Restored."),D=!1;const R=ce.autoReset,j=G.enabled,xt=G.autoUpdate,lt=G.needsUpdate,ut=G.type;Ot(),ce.autoReset=R,G.enabled=j,G.autoUpdate=xt,G.needsUpdate=lt,G.type=ut}function Ct(R){fe("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Zt(R){const j=R.target;j.removeEventListener("dispose",Zt),oe(j)}function oe(R){Ee(R),zt.remove(R)}function Ee(R){const j=zt.get(R).programs;j!==void 0&&(j.forEach(function(xt){Q.releaseProgram(xt)}),(R.isShaderMaterial||R.isNodeMaterial)&&Q.releaseShaderCache(R))}this.renderBufferDirect=function(R,j,xt,lt,ut,Dt){j===null&&(j=Ht);const kt=ut.isMesh&&ut.matrixWorld.determinantAffine()<0,It=Pu(R,j,xt,lt,ut);Tt.setMaterial(lt,kt);let Ft=xt.index,Kt=1;if(lt.wireframe===!0){if(Ft=nt.getWireframeAttribute(xt),Ft===void 0)return;Kt=2}const Jt=xt.drawRange,ae=xt.attributes.position;let Vt=Jt.start*Kt,se=(Jt.start+Jt.count)*Kt;Dt!==null&&(Vt=Math.max(Vt,Dt.start*Kt),se=Math.min(se,(Dt.start+Dt.count)*Kt)),Ft!==null?(Vt=Math.max(Vt,0),se=Math.min(se,Ft.count)):ae!=null&&(Vt=Math.max(Vt,0),se=Math.min(se,ae.count));const Se=se-Vt;if(Se<0||Se===1/0)return;Et.setup(ut,lt,It,xt,Ft);let _e,ge=K;if(Ft!==null&&(_e=E.get(Ft),ge=it,ge.setIndex(_e)),ut.isMesh)lt.wireframe===!0?(Tt.setLineWidth(lt.wireframeLinewidth*Xt()),ge.setMode(Y.LINES)):ge.setMode(Y.TRIANGLES);else if(ut.isLine){let Oe=lt.linewidth;Oe===void 0&&(Oe=1),Tt.setLineWidth(Oe*Xt()),ut.isLineSegments?ge.setMode(Y.LINES):ut.isLineLoop?ge.setMode(Y.LINE_LOOP):ge.setMode(Y.LINE_STRIP)}else ut.isPoints?ge.setMode(Y.POINTS):ut.isSprite&&ge.setMode(Y.TRIANGLES);if(ut.isBatchedMesh)if(jt.get("WEBGL_multi_draw"))ge.renderMultiDraw(ut._multiDrawStarts,ut._multiDrawCounts,ut._multiDrawCount);else{const Oe=ut._multiDrawStarts,Gt=ut._multiDrawCounts,Ge=ut._multiDrawCount,pe=Ft?E.get(Ft).bytesPerElement:1,ei=zt.get(lt).currentProgram.getUniforms();for(let Be=0;Be<Ge;Be++)ei.setValue(Y,"_gl_DrawID",Be),ge.render(Oe[Be]/pe,Gt[Be])}else if(ut.isInstancedMesh)ge.renderInstances(Vt,Se,ut.count);else if(xt.isInstancedBufferGeometry){const Oe=xt._maxInstanceCount!==void 0?xt._maxInstanceCount:1/0,Gt=Math.min(xt.instanceCount,Oe);ge.renderInstances(Vt,Se,Gt)}else ge.render(Vt,Se)};function sn(R,j,xt,lt){z!==null&&R.isNodeMaterial&&z.setObject(lt,R),ot===!0&&A.setState(R,xt,!1),R.transparent===!0&&R.side===un&&R.forceSinglePass===!1?(R.side=We,R.needsUpdate=!0,Ji(R,j,lt),R.side=hi,R.needsUpdate=!0,Ji(R,j,lt),R.side=un):Ji(R,j,lt)}this.compile=function(R,j,xt=null){xt===null&&(xt=R),z!==null&&z.renderStart(R,j,xt),S=W.get(xt),S.init(j),y.push(S),xt.traverseVisible(function(ut){ut.isLight&&ut.layers.test(j.layers)&&(S.pushLight(ut),ut.castShadow&&S.pushShadow(ut))}),R!==xt&&R.traverseVisible(function(ut){ut.isLight&&ut.layers.test(j.layers)&&(S.pushLight(ut),ut.castShadow&&S.pushShadow(ut))}),S.setupLights(),z!==null&&z.updateLights(S.state.lightsArray),Rt=this.localClippingEnabled,ot=A.init(this.clippingPlanes,Rt),ot===!0&&A.setGlobalState(this.clippingPlanes,j),z!==null&&G.render(S.state.shadowsArray,xt,j);const lt=new Set;return R.traverse(function(ut){if(!(ut.isMesh||ut.isPoints||ut.isLine||ut.isSprite))return;const Dt=ut.material;if(Dt)if(Array.isArray(Dt))for(let kt=0;kt<Dt.length;kt++){const It=Dt[kt];sn(It,xt,j,ut),lt.add(It)}else sn(Dt,xt,j,ut),lt.add(Dt)}),S=y.pop(),z!==null&&z.renderEnd(),lt},this.compileAsync=function(R,j,xt=null){const lt=this.compile(R,j,xt);return new Promise(ut=>{function Dt(){if(lt.forEach(function(kt){const Ft=zt.get(kt).currentProgram;(Ft===void 0||Ft.isReady())&&lt.delete(kt)}),lt.size===0){ut(R);return}setTimeout(Dt,10)}jt.get("KHR_parallel_shader_compile")!==null?Dt():setTimeout(Dt,10)})};let Xe=null;function gn(R){Xe&&Xe(R)}function ti(){An.stop()}function gi(){An.start()}const An=new _u;An.setAnimationLoop(gn),typeof self<"u"&&An.setContext(self),this.setAnimationLoop=function(R){Xe=R,pt.setAnimationLoop(R),R===null?An.stop():An.start()},pt.addEventListener("sessionstart",ti),pt.addEventListener("sessionend",gi),this.render=function(R,j){if(j!==void 0&&j.isCamera!==!0){fe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;z!==null&&z.renderStart(R,j);const xt=pt.enabled===!0&&pt.isPresenting===!0,lt=N!==null&&(J===null||xt)&&N.begin(b,J);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(j),j=pt.getCamera()),R.isScene===!0&&R.onBeforeRender(b,R,j,J),S=W.get(R,y.length),S.init(j),S.state.textureUnits=Yt.getTextureUnits(),y.push(S),gt.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),j.isArrayCamera?vt.setFromArrayCamera(j):_t.setFromProjectionMatrix(gt,hn,j.reversedDepth),Rt=this.localClippingEnabled,ot=A.init(this.clippingPlanes,Rt),T=O.get(R,g.length),T.init(),g.push(T),this.info.render.frame++,pt.enabled===!0&&pt.isPresenting===!0){const kt=b.xr.getDepthSensingMesh();kt!==null&&zr(kt,j,-1/0,b.sortObjects)}zr(R,j,0,b.sortObjects),T.finish(),z!==null&&z.updateLights(S.state.lightsArray),b.sortObjects===!0&&T.sort(X,st),Wt=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,Wt&&et.addToRenderList(T,R),this.info.autoReset===!0&&this.info.reset(),ot===!0&&A.beginShadows();const ut=S.state.shadowsArray;if(G.render(ut,R,j),ot===!0&&A.endShadows(),(lt&&N.hasRenderPass())===!1){const kt=T.opaque,It=T.transmissive;if(S.setupLights(),j.isArrayCamera){const Ft=j.cameras;if(It.length>0)for(let Kt=0,Jt=Ft.length;Kt<Jt;Kt++){const ae=Ft[Kt];Qo(kt,It,R,ae)}Wt&&et.render(R);for(let Kt=0,Jt=Ft.length;Kt<Jt;Kt++){const ae=Ft[Kt];$o(T,R,ae,ae.viewport)}}else It.length>0&&Qo(kt,It,R,j),Wt&&et.render(R),$o(T,R,j)}J!==null&&H===0&&(Yt.updateMultisampleRenderTarget(J),Yt.updateRenderTargetMipmap(J)),lt&&N.end(b),R.isScene===!0&&R.onAfterRender(b,R,j),Et.resetDefaultState(),I=-1,Z=null,y.pop(),y.length>0?(S=y[y.length-1],Yt.setTextureUnits(S.state.textureUnits),ot===!0&&A.setGlobalState(b.clippingPlanes,S.state.camera)):S=null,g.pop(),g.length>0?T=g[g.length-1]:T=null,z!==null&&z.renderEnd()};function zr(R,j,xt,lt){if(R.visible===!1)return;if(R.layers.test(j.layers)){if(R.isGroup)xt=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(j);else if(R.isLight)S.pushLight(R),R.castShadow&&S.pushShadow(R);else if(R.isSprite){const kt=j.isArrayCamera?vt:_t;if(!R.frustumCulled||R.intersectsFrustum(kt)){lt&&Lt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(gt);const It=St.update(R),Ft=R.material;Ft.visible&&T.push(R,It,Ft,xt,Lt.z,null,j)}}else if(R.isMesh||R.isLine||R.isPoints){const kt=j.isArrayCamera?vt:_t;if(!R.frustumCulled||R.intersectsFrustum(kt)){const It=St.update(R),Ft=R.material;if(lt&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Lt.copy(R.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),Lt.copy(It.boundingSphere.center)),Lt.applyMatrix4(R.matrixWorld).applyMatrix4(gt)),Array.isArray(Ft)){const Kt=It.groups;for(let Jt=0,ae=Kt.length;Jt<ae;Jt++){const Vt=Kt[Jt],se=Ft[Vt.materialIndex];se&&se.visible&&T.push(R,It,se,xt,Lt.z,Vt,j)}}else Ft.visible&&T.push(R,It,Ft,xt,Lt.z,null,j)}}}const Dt=R.children;for(let kt=0,It=Dt.length;kt<It;kt++)zr(Dt[kt],j,xt,lt)}function $o(R,j,xt,lt){const{opaque:ut,transmissive:Dt,transparent:kt}=R;S.setupLightsView(xt),ot===!0&&A.setGlobalState(b.clippingPlanes,xt),lt&&Tt.viewport(ht.copy(lt)),ut.length>0&&Ps(ut,j,xt),Dt.length>0&&Ps(Dt,j,xt),kt.length>0&&Ps(kt,j,xt),Tt.buffers.depth.setTest(!0),Tt.buffers.depth.setMask(!0),Tt.buffers.color.setMask(!0),Tt.setPolygonOffset(!1)}function Qo(R,j,xt,lt){if((xt.isScene===!0?xt.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[lt.id]===void 0){const Vt=jt.has("EXT_color_buffer_half_float")||jt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[lt.id]=new dn(1,1,{generateMipmaps:!0,type:Vt?Tn:je,minFilter:Gi,samples:Math.max(4,te.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:le.workingColorSpace})}const Dt=S.state.transmissionRenderTarget[lt.id],kt=lt.viewport||ht;Dt.setSize(kt.z*b.transmissionResolutionScale,kt.w*b.transmissionResolutionScale);const It=b.getRenderTarget(),Ft=b.getActiveCubeFace(),Kt=b.getActiveMipmapLevel();b.setRenderTarget(Dt),b.getClearColor(rt),ft=b.getClearAlpha(),ft<1&&b.setClearColor(16777215,.5),b.clear(),Wt&&et.render(xt);const Jt=b.toneMapping;b.toneMapping=Fn;const ae=lt.viewport;if(lt.viewport!==void 0&&(lt.viewport=void 0),S.setupLightsView(lt),ot===!0&&A.setGlobalState(b.clippingPlanes,lt),Ps(R,xt,lt),Yt.updateMultisampleRenderTarget(Dt),Yt.updateRenderTargetMipmap(Dt),jt.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let se=0,Se=j.length;se<Se;se++){const _e=j[se],{object:ge,geometry:Oe,material:Gt,group:Ge}=_e;if(Gt.side===un&&ge.layers.test(lt.layers)){const pe=Gt.side;Gt.side=We,Gt.needsUpdate=!0,jo(ge,xt,lt,Oe,Gt,Ge),Gt.side=pe,Gt.needsUpdate=!0,Vt=!0}}Vt===!0&&(Yt.updateMultisampleRenderTarget(Dt),Yt.updateRenderTargetMipmap(Dt))}b.setRenderTarget(It,Ft,Kt),b.setClearColor(rt,ft),ae!==void 0&&(lt.viewport=ae),b.toneMapping=Jt}function Ps(R,j,xt){const lt=j.isScene===!0?j.overrideMaterial:null;for(let ut=0,Dt=R.length;ut<Dt;ut++){const kt=R[ut],{object:It,geometry:Ft,group:Kt}=kt;let Jt=kt.material;Jt.allowOverride===!0&&lt!==null&&(Jt=lt),It.layers.test(xt.layers)&&jo(It,j,xt,Ft,Jt,Kt)}}function jo(R,j,xt,lt,ut,Dt){z!==null&&ut.isNodeMaterial&&z.setObject(R,ut),R.onBeforeRender(b,j,xt,lt,ut,Dt),R.modelViewMatrix.multiplyMatrices(xt.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),ut.onBeforeRender(b,j,xt,lt,R,Dt),ut.transparent===!0&&ut.side===un&&ut.forceSinglePass===!1?(ut.side=We,ut.needsUpdate=!0,b.renderBufferDirect(xt,j,lt,ut,R,Dt),ut.side=hi,ut.needsUpdate=!0,b.renderBufferDirect(xt,j,lt,ut,R,Dt),ut.side=un):b.renderBufferDirect(xt,j,lt,ut,R,Dt),R.onAfterRender(b,j,xt,lt,ut,Dt)}function tl(R){let j=0;for(const xt of R)xt.texture!==null&&j++;return j}function Ji(R,j,xt){j.isScene!==!0&&(j=Ht);const lt=zt.get(R),ut=S.state.lights,Dt=S.state.shadowsArray,kt=ut.state.version,It=Q.getParameters(R,ut.state,Dt,j,xt,S.state.lightProbeGridArray),Ft=Q.getProgramCacheKey(It);let Kt=lt.programs;lt.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?j.environment:null,lt.fog=j.fog;const Jt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;lt.envMap=L.get(R.envMap||lt.environment,Jt),lt.envMapRotation=lt.environment!==null&&R.envMap===null?j.environmentRotation:R.envMapRotation,Kt===void 0&&(R.addEventListener("dispose",Zt),Kt=new Map,lt.programs=Kt,lt.programVariants=new Map);let ae=Kt.get(Ft);if(ae!==void 0){if(lt.currentProgram===ae&&lt.lightsStateVersion===kt)return nl(R,It),ae}else It.uniforms=Q.getUniforms(R),z!==null&&R.isNodeMaterial&&z.build(R,xt,It),R.onBeforeCompile(It,b),ae=Q.acquireProgram(It,Ft),Kt.set(Ft,ae),lt.uniforms=It.uniforms;const Vt=lt.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Vt.clippingPlanes=A.uniform),nl(R,It),lt.needsLights=Du(R),lt.lightsStateVersion=kt,lt.needsLights&&(Vt.ambientLightColor.value=ut.state.ambient,Vt.sunLights.value=ut.state.sun,Vt.sunLightShadows.value=ut.state.sunShadow,Vt.directionalLights.value=ut.state.directional,Vt.directionalLightShadows.value=ut.state.directionalShadow,Vt.spotLights.value=ut.state.spot,Vt.spotLightShadows.value=ut.state.spotShadow,Vt.rectAreaLights.value=ut.state.rectArea,Vt.ltc_1.value=ut.state.rectAreaLTC1,Vt.ltc_2.value=ut.state.rectAreaLTC2,Vt.pointLights.value=ut.state.point,Vt.pointLightShadows.value=ut.state.pointShadow,Vt.hemisphereLights.value=ut.state.hemi,Vt.sunShadowMatrix.value=ut.state.sunShadowMatrix,Vt.sunShadowCascade.value=ut.state.sunShadowCascade,Vt.directionalShadowMatrix.value=ut.state.directionalShadowMatrix,Vt.spotLightMatrix.value=ut.state.spotLightMatrix,Vt.spotLightMap.value=ut.state.spotLightMap,Vt.pointShadowMatrix.value=ut.state.pointShadowMatrix),lt.numLightProbeGrids=tl(S.state.lightProbeGridArray),lt.currentProgram=ae,lt.uniformsList=null,ae}function Cu(R,j,xt,lt,ut){const Dt=zt.get(R),kt=Dt.currentProgram.id+","+lt+","+ut;let It=Dt.programVariants.get(kt);return It===void 0?(It=Ji(R,j,xt),Dt.programVariants.set(kt,It)):(Dt.currentProgram=It,Dt.uniformsList=null,Dt.outputColorSpace=lt,Dt.toneMapping=ut),It}function el(R){if(R.uniformsList===null){const j=R.currentProgram.getUniforms();R.uniformsList=Sr.seqWithValue(j.seq,R.uniforms)}return R.uniformsList}function nl(R,j){const xt=zt.get(R);xt.outputColorSpace=j.outputColorSpace,xt.batching=j.batching,xt.batchingColor=j.batchingColor,xt.instancing=j.instancing,xt.instancingColor=j.instancingColor,xt.instancingMorph=j.instancingMorph,xt.skinning=j.skinning,xt.morphTargets=j.morphTargets,xt.morphNormals=j.morphNormals,xt.morphColors=j.morphColors,xt.morphTargetsCount=j.morphTargetsCount,xt.numClippingPlanes=j.numClippingPlanes,xt.numIntersection=j.numClipIntersection,xt.vertexAlphas=j.vertexAlphas,xt.vertexTangents=j.vertexTangents,xt.toneMapping=j.toneMapping}function Pu(R,j,xt,lt,ut){j.isScene!==!0&&(j=Ht),Yt.resetTextureUnits();const Dt=j.fog,kt=lt.isMeshStandardMaterial||lt.isMeshLambertMaterial||lt.isMeshPhongMaterial?j.environment:null,It=J===null?b.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:le.workingColorSpace,Ft=lt.isMeshStandardMaterial||lt.isMeshLambertMaterial&&!lt.envMap||lt.isMeshPhongMaterial&&!lt.envMap,Kt=L.get(lt.envMap||kt,Ft),Jt=lt.vertexColors===!0&&!!xt.attributes.color&&xt.attributes.color.itemSize===4,ae=!!xt.attributes.tangent&&(!!lt.normalMap||lt.anisotropy>0),Vt=!!xt.morphAttributes.position,se=!!xt.morphAttributes.normal,Se=!!xt.morphAttributes.color;let _e=Fn;lt.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(_e=b.toneMapping);const ge=xt.morphAttributes.position||xt.morphAttributes.normal||xt.morphAttributes.color,Oe=ge!==void 0?ge.length:0,Gt=zt.get(lt),Ge=S.state.lights;if(ot===!0&&(Rt===!0||R!==Z)){const xe=R===Z&&lt.id===I;A.setState(lt,R,xe)}let pe=!1,ei=!1;lt.version===Gt.__version?Gt.needsLights&&Gt.lightsStateVersion!==Ge.state.version||ut.isBatchedMesh&&Gt.batching===!1||!ut.isBatchedMesh&&Gt.batching===!0||ut.isBatchedMesh&&Gt.batchingColor===!0&&ut._colorsTexture===null||ut.isBatchedMesh&&Gt.batchingColor===!1&&ut._colorsTexture!==null||ut.isInstancedMesh&&Gt.instancing===!1||!ut.isInstancedMesh&&Gt.instancing===!0||ut.isSkinnedMesh&&Gt.skinning===!1||!ut.isSkinnedMesh&&Gt.skinning===!0||ut.isInstancedMesh&&Gt.instancingColor===!0&&ut.instanceColor===null||ut.isInstancedMesh&&Gt.instancingColor===!1&&ut.instanceColor!==null||ut.isInstancedMesh&&Gt.instancingMorph===!0&&ut.morphTexture===null||ut.isInstancedMesh&&Gt.instancingMorph===!1&&ut.morphTexture!==null||Gt.envMap!==Kt||lt.fog===!0&&Gt.fog!==Dt||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==A.numPlanes||Gt.numIntersection!==A.numIntersection)||Gt.vertexAlphas!==Jt||Gt.vertexTangents!==ae||Gt.morphTargets!==Vt||Gt.morphNormals!==se||Gt.morphColors!==Se||Gt.morphTargetsCount!==Oe||Gt.numLightProbeGrids!==tl(S.state.lightProbeGridArray)?pe=!0:(Gt.outputColorSpace!==It||Gt.toneMapping!==_e)&&(ei=!0):(pe=!0,Gt.__version=lt.version);let Be=Gt.currentProgram;(pe===!0||ei===!0)&&(Be=ei===!0?Cu(lt,j,ut,It,_e):Ji(lt,j,ut),z&&lt.isNodeMaterial&&z.onUpdateProgram(lt,Be,Gt));let Ls=!1,Vn=!1,ni=!1;const he=Be.getUniforms(),Pe=Gt.uniforms;if(Tt.useProgram(Be.program)&&(Ls=!0,Vn=!0,ni=!0),lt.id!==I&&(I=lt.id,Vn=!0),Ls||Z!==R){Tt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),he.setValue(Y,"projectionMatrix",R.projectionMatrix),he.setValue(Y,"viewMatrix",R.matrixWorldInverse);const Te=he.map.cameraPosition;Te!==void 0&&Te.setValue(Y,Mt.setFromMatrixPosition(R.matrixWorld)),te.logarithmicDepthBuffer&&he.setValue(Y,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(lt.isMeshPhongMaterial||lt.isMeshToonMaterial||lt.isMeshLambertMaterial||lt.isMeshBasicMaterial||lt.isMeshStandardMaterial||lt.isShaderMaterial)&&he.setValue(Y,"isOrthographic",R.isOrthographicCamera===!0),Z!==R&&(Z=R,Vn=!0,ni=!0)}if(Gt.needsLights&&(Ge.state.sunShadowMap.length>0&&he.setValue(Y,"sunShadowMap",Ge.state.sunShadowMap,Yt),Ge.state.directionalShadowMap.length>0&&he.setValue(Y,"directionalShadowMap",Ge.state.directionalShadowMap,Yt),Ge.state.spotShadowMap.length>0&&he.setValue(Y,"spotShadowMap",Ge.state.spotShadowMap,Yt),Ge.state.pointShadowMap.length>0&&he.setValue(Y,"pointShadowMap",Ge.state.pointShadowMap,Yt)),ut.isSkinnedMesh){he.setOptional(Y,ut,"bindMatrix"),he.setOptional(Y,ut,"bindMatrixInverse");const xe=ut.skeleton;xe&&(xe.boneTexture===null&&xe.computeBoneTexture(),he.setValue(Y,"boneTexture",xe.boneTexture,Yt))}ut.isBatchedMesh&&(he.setOptional(Y,ut,"batchingTexture"),he.setValue(Y,"batchingTexture",ut._matricesTexture,Yt),he.setOptional(Y,ut,"batchingIdTexture"),he.setValue(Y,"batchingIdTexture",ut._indirectTexture,Yt),he.setOptional(Y,ut,"batchingColorTexture"),ut._colorsTexture!==null&&he.setValue(Y,"batchingColorTexture",ut._colorsTexture,Yt));const rn=xt.morphAttributes;if((rn.position!==void 0||rn.normal!==void 0||rn.color!==void 0)&&P.update(ut,xt,Be),(Vn||Gt.receiveShadow!==ut.receiveShadow)&&(Gt.receiveShadow=ut.receiveShadow,he.setValue(Y,"receiveShadow",ut.receiveShadow)),(lt.isMeshStandardMaterial||lt.isMeshLambertMaterial||lt.isMeshPhongMaterial)&&lt.envMap===null&&j.environment!==null&&(Pe.envMapIntensity.value=j.environmentIntensity),Pe.dfgLUT!==void 0&&(Pe.dfgLUT.value=$g()),Vn){if(he.setValue(Y,"toneMappingExposure",b.toneMappingExposure),Gt.needsLights&&Lu(Pe,ni),Dt&&lt.fog===!0&&dt.refreshFogUniforms(Pe,Dt),dt.refreshMaterialUniforms(Pe,lt,U,k,S.state.transmissionRenderTarget[R.id]),Gt.needsLights&&Gt.numLightProbeGrids>0){const xe=v;let Te=0;for(const _n of S.state.lightProbeGridArray)_n.texture!==null&&(xe.textures[Te]=_n.texture,xe.min[Te]=_n.boundingBox.min,xe.max[Te]=_n.boundingBox.max,xe.resolution[Te]=_n.resolution,xe.intensity[Te]=_n.intensity,Te++);for(const _n in xe)xe[_n].length=Te;Pe.probesSH.value=xe.textures,Pe.probesMin.value=xe.min,Pe.probesMax.value=xe.max,Pe.probesResolution.value=xe.resolution,Pe.probesIntensity.value=xe.intensity}Sr.upload(Y,el(Gt),Pe,Yt)}if(lt.isShaderMaterial&&lt.uniformsNeedUpdate===!0&&(Sr.upload(Y,el(Gt),Pe,Yt),lt.uniformsNeedUpdate=!1),lt.isSpriteMaterial&&he.setValue(Y,"center",ut.center),he.setValue(Y,"modelViewMatrix",ut.modelViewMatrix),he.setValue(Y,"normalMatrix",ut.normalMatrix),he.setValue(Y,"modelMatrix",ut.matrixWorld),lt.uniformsGroups!==void 0){const xe=lt.uniformsGroups;for(let Te=0,_n=xe.length;Te<_n;Te++){const sl=xe[Te];yt.update(sl,Be),yt.bind(sl,Be)}}return Be}function Lu(R,j){R.ambientLightColor.needsUpdate=j,R.sunLights.needsUpdate=j,R.sunLightShadows.needsUpdate=j,R.directionalLights.needsUpdate=j,R.directionalLightShadows.needsUpdate=j,R.pointLights.needsUpdate=j,R.pointLightShadows.needsUpdate=j,R.spotLights.needsUpdate=j,R.spotLightShadows.needsUpdate=j,R.rectAreaLights.needsUpdate=j,R.hemisphereLights.needsUpdate=j}function Du(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(R,j,xt){const lt=zt.get(R);lt.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,lt.__autoAllocateDepthBuffer===!1&&(lt.__useRenderToTexture=!1),zt.get(R.texture).__webglTexture=j,zt.get(R.depthTexture).__webglTexture=lt.__autoAllocateDepthBuffer?void 0:xt,lt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,j){const xt=zt.get(R);xt.__webglFramebuffer=j,xt.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(R,j=0,xt=0){J=R,F=j,H=xt;let lt=null,ut=!1,Dt=!1;if(R){const It=zt.get(R);if(It.__useDefaultFramebuffer!==void 0){Tt.bindFramebuffer(Y.FRAMEBUFFER,It.__webglFramebuffer),ht.copy(R.viewport),ct.copy(R.scissor),Pt=R.scissorTest,Tt.viewport(ht),Tt.scissor(ct),Tt.setScissorTest(Pt),I=-1;return}else if(It.__webglFramebuffer===void 0)Yt.setupRenderTarget(R);else if(It.__hasExternalTextures)Yt.rebindTextures(R,zt.get(R.texture).__webglTexture,zt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Jt=R.depthTexture;if(It.__boundDepthTexture!==Jt){if(Jt!==null&&zt.has(Jt)&&(R.width!==Jt.image.width||R.height!==Jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Yt.setupDepthRenderbuffer(R)}}const Ft=R.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(Dt=!0);const Kt=zt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Kt[j])?lt=Kt[j][xt]:lt=Kt[j],ut=!0):R.samples>0&&Yt.useMultisampledRTT(R)===!1?lt=zt.get(R).__webglMultisampledFramebuffer:Array.isArray(Kt)?lt=Kt[xt]:lt=Kt,ht.copy(R.viewport),ct.copy(R.scissor),Pt=R.scissorTest}else ht.copy(tt).multiplyScalar(U).round(),ct.copy($).multiplyScalar(U).round(),Pt=bt;if(xt!==0&&(lt=C),Tt.bindFramebuffer(Y.FRAMEBUFFER,lt)&&Tt.drawBuffers(R,lt),Tt.viewport(ht),Tt.scissor(ct),Tt.setScissorTest(Pt),ut){const It=zt.get(R.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+j,It.__webglTexture,xt)}else if(Dt){const It=j;for(let Ft=0;Ft<R.textures.length;Ft++){const Kt=zt.get(R.textures[Ft]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+Ft,Kt.__webglTexture,xt,It)}}else if(R!==null&&xt!==0){const It=zt.get(R.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,It.__webglTexture,xt)}I=-1};function il(R){const j=zt.get(R);return(j.__readFormat!==R.format||j.__readType!==R.type)&&(j.__readFormat=R.format,j.__readType=R.type,j.__formatReadable=te.textureFormatReadable(R.format),j.__typeReadable=te.textureTypeReadable(R.type)),j}this.readRenderTargetPixels=function(R,j,xt,lt,ut,Dt,kt,It=0){if(!(R&&R.isWebGLRenderTarget)){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=zt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&kt!==void 0&&(Ft=Ft[kt]),Array.isArray(Ft)&&(Ft=Ft[0]),Ft){const Kt=Tt.getBoundFramebuffer(Y.READ_FRAMEBUFFER);Tt.bindFramebuffer(Y.READ_FRAMEBUFFER,Ft);try{const Jt=R.textures[It],ae=Jt.format,Vt=Jt.type;R.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+It);const se=il(Jt);if(se.__formatReadable===!1){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(se.__typeReadable===!1){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=R.width-lt&&xt>=0&&xt<=R.height-ut&&Y.readPixels(j,xt,lt,ut,at.convert(ae),at.convert(Vt),Dt)}finally{Tt.bindFramebuffer(Y.READ_FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(R,j,xt,lt,ut,Dt,kt,It=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=zt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&kt!==void 0&&(Ft=Ft[kt]),Array.isArray(Ft)&&(Ft=Ft[0]),Ft)if(j>=0&&j<=R.width-lt&&xt>=0&&xt<=R.height-ut){const Kt=Tt.getBoundFramebuffer(Y.READ_FRAMEBUFFER);Tt.bindFramebuffer(Y.READ_FRAMEBUFFER,Ft);const Jt=R.textures[It],ae=Jt.format,Vt=Jt.type;R.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+It);const se=il(Jt);if(se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Se=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,Se),Y.bufferData(Y.PIXEL_PACK_BUFFER,Dt.byteLength,Y.STREAM_READ),Y.readPixels(j,xt,lt,ut,at.convert(ae),at.convert(Vt),0),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Tt.bindFramebuffer(Y.READ_FRAMEBUFFER,Kt);const _e=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await Nh(Y,_e,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,Se),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,Dt),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Y.deleteBuffer(Se),Y.deleteSync(_e),Dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,j=null,xt=0){const lt=Math.pow(2,-xt),ut=Math.floor(R.image.width*lt),Dt=Math.floor(R.image.height*lt),kt=j!==null?j.x:0,It=j!==null?j.y:0;Yt.setTexture2D(R,0),Tt.activeTexture(Y.TEXTURE0),Y.copyTexSubImage2D(Y.TEXTURE_2D,xt,0,0,kt,It,ut,Dt),Tt.unbindTexture()},this.copyTextureToTexture=function(R,j,xt=null,lt=null,ut=0,Dt=0){let kt,It,Ft,Kt,Jt,ae,Vt,se,Se;const _e=R.isCompressedTexture?R.mipmaps[Dt]:R.image;if(xt!==null)kt=xt.max.x-xt.min.x,It=xt.max.y-xt.min.y,Ft=xt.isBox3?xt.max.z-xt.min.z:1,Kt=xt.min.x,Jt=xt.min.y,ae=xt.isBox3?xt.min.z:0;else{const he=Math.pow(2,-ut);kt=Math.floor(R.width*he),It=Math.floor(R.height*he),R.isDataArrayTexture?Ft=_e.depth:R.isData3DTexture?Ft=Math.floor(_e.depth*he):Ft=1,Kt=0,Jt=0,ae=0}lt!==null?(Vt=lt.x,se=lt.y,Se=lt.z):(Vt=0,se=0,Se=0);const ge=at.convert(j.format),Oe=at.convert(j.type);let Gt;j.isData3DTexture?(Yt.setTexture3D(j,0),Gt=Y.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(Yt.setTexture2DArray(j,0),Gt=Y.TEXTURE_2D_ARRAY):(Yt.setTexture2D(j,0),Gt=Y.TEXTURE_2D),Tt.activeTexture(Y.TEXTURE0),Tt.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,j.flipY),Tt.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),Tt.pixelStorei(Y.UNPACK_ALIGNMENT,j.unpackAlignment);const Ge=Tt.getParameter(Y.UNPACK_ROW_LENGTH),pe=Tt.getParameter(Y.UNPACK_IMAGE_HEIGHT),ei=Tt.getParameter(Y.UNPACK_SKIP_PIXELS),Be=Tt.getParameter(Y.UNPACK_SKIP_ROWS),Ls=Tt.getParameter(Y.UNPACK_SKIP_IMAGES);Tt.pixelStorei(Y.UNPACK_ROW_LENGTH,_e.width),Tt.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,_e.height),Tt.pixelStorei(Y.UNPACK_SKIP_PIXELS,Kt),Tt.pixelStorei(Y.UNPACK_SKIP_ROWS,Jt),Tt.pixelStorei(Y.UNPACK_SKIP_IMAGES,ae);const Vn=R.isDataArrayTexture||R.isData3DTexture,ni=j.isDataArrayTexture||j.isData3DTexture;if(R.isDepthTexture){const he=zt.get(R),Pe=zt.get(j),rn=zt.get(he.__renderTarget),xe=zt.get(Pe.__renderTarget);Tt.bindFramebuffer(Y.READ_FRAMEBUFFER,rn.__webglFramebuffer),Tt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let Te=0;Te<Ft;Te++)Vn&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,zt.get(R).__webglTexture,ut,ae+Te),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,zt.get(j).__webglTexture,Dt,Se+Te)),Y.blitFramebuffer(Kt,Jt,Kt+kt,Jt+It,Vt,se,Vt+kt,se+It,Y.DEPTH_BUFFER_BIT,Y.NEAREST);Tt.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(ut!==0||R.isRenderTargetTexture||zt.has(R)){const he=zt.get(R),Pe=zt.get(j);Tt.bindFramebuffer(Y.READ_FRAMEBUFFER,V),Tt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,B);for(let rn=0;rn<Ft;rn++)Vn?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,he.__webglTexture,ut,ae+rn):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,he.__webglTexture,ut),ni?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Pe.__webglTexture,Dt,Se+rn):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Pe.__webglTexture,Dt),ut!==0?Y.blitFramebuffer(Kt,Jt,Kt+kt,Jt+It,Vt,se,Vt+kt,se+It,Y.COLOR_BUFFER_BIT,Y.NEAREST):ni?Y.copyTexSubImage3D(Gt,Dt,Vt,se,Se+rn,Kt,Jt,kt,It):Y.copyTexSubImage2D(Gt,Dt,Vt,se,Kt,Jt,kt,It);Tt.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else ni?R.isDataTexture||R.isData3DTexture?Y.texSubImage3D(Gt,Dt,Vt,se,Se,kt,It,Ft,ge,Oe,_e.data):j.isCompressedArrayTexture?Y.compressedTexSubImage3D(Gt,Dt,Vt,se,Se,_e.width,_e.height,Ft,ge,_e.data):Y.texSubImage3D(Gt,Dt,Vt,se,Se,kt,It,Ft,ge,Oe,_e):R.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,Dt,Vt,se,kt,It,ge,Oe,_e.data):R.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,Dt,Vt,se,_e.width,_e.height,ge,_e.data):Y.texSubImage2D(Y.TEXTURE_2D,Dt,Vt,se,kt,It,ge,Oe,_e);Tt.pixelStorei(Y.UNPACK_ROW_LENGTH,Ge),Tt.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,pe),Tt.pixelStorei(Y.UNPACK_SKIP_PIXELS,ei),Tt.pixelStorei(Y.UNPACK_SKIP_ROWS,Be),Tt.pixelStorei(Y.UNPACK_SKIP_IMAGES,Ls),Dt===0&&j.generateMipmaps===!0&&j.mipmapsAutoUpdate===!0&&Y.generateMipmap(Gt),Tt.unbindTexture()},this.initRenderTarget=function(R){zt.get(R).__webglFramebuffer===void 0&&Yt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Yt.setTextureCube(R,0):R.isData3DTexture?Yt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Yt.setTexture2DArray(R,0):Yt.setTexture2D(R,0),Tt.unbindTexture()},this.resetState=function(){F=0,H=0,J=null,Tt.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}}const fr=i=>Object.entries(i).map(([t,e])=>Sn(t)+" ×"+e).join(" · "),Ec=i=>i==="fish"?mt("渔夫","Fisher"):i==="ore"?mt("矿工","Miner"):mt("伐木工","Woodcutter"),jg=[["采集","Gather"],["厨房","Cook"],["制作","Craft"],["商店","Shop"],["心愿","Wishes"],["日历","Events"]],t_={fish:["钓到鱼","Catch a fish"],ore:["开采星矿","Mine ore"],cook:["烹饪一次","Cook a meal"],craft:["制作家具","Craft furniture"],sell:["卖出物品","Sell an item"]};function e_({ui:i,garden:t,world:e,names:n,ping:s,reset:r,still:a,note:o}){const l=document.createElement("dialog");l.id="islandLife",document.body.append(l);function c(k,U,X,st){const tt=document.createElement(U);return st&&(tt.className=st),tt.textContent=X,k.append(tt),tt}function u(k,U,X,st,tt=!1){const $=c(k,"button",X);return $.dataset.life=U,$.disabled=tt,$.onclick=st,$}const f=u(i.querySelector("#islandTools"),"open",mt("生活","Life"),()=>V(0)),h=c(l,"div","","lifeHead");c(h,"strong",mt("月湾 · 岛上生活","Moon Bay · Island Life")),u(h,"close","×",()=>l.close()).ariaLabel=mt("关闭","Close");const m=c(l,"div","","wallet"),_=c(l,"nav",""),M=jg.map((k,U)=>u(_,"tab"+U,mt(...k),()=>V(U))),d=c(l,"div","","lifeContent"),p=c(l,"div","","lifeStatus");p.setAttribute("role","status");let x,w=0,v,T,S="",g=0,y,N=0;const b=performance.now(),D=mt("保存失败，请检查浏览器存储空间","Check browser storage to save"),z=k=>Ea(x,k);function C(k){let U=[];const X=_s(st=>(U=Uu(st,n,k),!0));if(!X){f.disabled=!0,o.textContent=D;return}x=X,y=x.life.day,T=y.serial,g=Math.min(...n.map(st=>x.life.jobs[st].since+9e4)),U.length&&(S=U.map(st=>Ye(st.who)+" +"+fr({[st.id]:st.n})).join(" · "),l.open||(o.textContent=S))}C(Date.now());function V(k){x&&(r(),clearTimeout(v),w=k,l.open||(C(Date.now()),l.showModal()),Z(),p.textContent=S||mt("所有物品自动保存在此浏览器","Items are saved in this browser."),S="",d.scrollTop=0)}l.onclose=()=>{var k;clearTimeout(v),x&&((k=t.refresh)==null||k.call(t,Cc())),r()};function B(k,U){clearTimeout(v);let X;const st=_s($=>(X=Bu($,k,U,n),!!X));if(!st){p.textContent=st===!1?D:mt("材料不足或奖励已领取","Missing supplies or already claimed");return}x=st,y=x.life.day,T=y.serial,s(830);const tt=d.scrollTop;Z(),d.scrollTop=tt,p.textContent=k==="eat"?mt("下一轮采集加成 ×","Extra yield for ")+x.life.boost+mt(" 次"," gathers"):(k==="wish"?Ye(U)+mt("很开心！ "," is delighted! "):"")+"✦ +"+fr(X)}const F=k=>c(d,"p",k);function H(k,U){const X=c(d,"div","","lifeRow"),st=c(X,"div","");return c(st,"strong",k),c(st,"small",U),X}function J(){const k=c(d,"div","","activityScene");k.innerHTML='<svg viewBox="0 0 340 124" aria-hidden="true"><circle cx="84" cy="38" r="21" fill="#ffe6b5"/><path d="M0 75L54 42L104 72L193 19L248 59L309 25L340 57V124H0Z" fill="#475982"/><path d="M0 71Q93 59 195 71T340 74V124H0Z" fill="#206888"/><path d="M0 101L39 68L71 65L130 87L76 89L66 124H0Z" fill="#3e928e"/><path d="M204 124L260 46L280 72L310 48L340 91V124Z" fill="#332d5a"/><path d="M258 95L247 67L254 56L269 83L281 61L287 81L273 98Z" fill="#8fe7fa"/><path d="M88 83H159M114 84V100M146 84V98" stroke="#e5a76d" stroke-width="6"/><path d="M35 110H55M126 117H185M175 90H213M66 78H98" stroke="#9ee9eb" stroke-width="2"/><g class="bobber"><path d="M128 78L171 44L189 96" fill="none" stroke="#ffdaa1" stroke-width="2"/><circle cx="189" cy="96" r="5" fill="#ff9868"/></g></svg>';const U=c(d,"div","","lifeActions"),X=u(U,"fish",mt("抛竿","Cast line"),()=>{st.disabled=!0,X.disabled=!0,k.classList.add("cast"),p.textContent=mt("等待浮漂下沉…","Wait for the float to dip…"),v=setTimeout(()=>{s(670),X.disabled=!1,k.classList.add("bite"),X.textContent=mt("收竿！","Reel in!"),p.textContent=mt("上钩了，快收竿！","A bite! Reel it in."),X.onclick=()=>B("catch","fish"),v=setTimeout(()=>{Z(),p.textContent=mt("鱼游走了，再试一次吧","It got away. Try again.")},a?12e3:4600)},900+Math.random()*1500)}),st=u(U,"mine",mt("采矿","Mine"),()=>{U.replaceChildren(),k.remove();const tt=c(d,"div","","oreGrid");d.prepend(tt);let $=0,bt=-1;function _t(){let vt=(bt+1+Math.floor(Math.random()*8))%9;bt<0&&(vt=Math.floor(Math.random()*9)),bt=vt,tt.replaceChildren(),p.textContent=mt("点击发光的晶簇","Tap the glowing crystal")+" · "+$+"/3";for(let ot=0;ot<9;ot++){const Rt=u(tt,ot===vt?"vein":"rock",ot===vt?"✦":"◆",()=>{if(ot!==vt){p.textContent=mt("这是岩石，找亮起的星星","Look for the bright star.");return}s(430+$*118),++$===3?B("catch","ore"):_t()});Rt.ariaLabel=ot===vt?mt("晶簇","Crystal"):mt("岩石","Rock")}}_t()});F(mt("钓鱼等浮漂下沉再收竿。采矿连续点亮三颗星。","Reel in when the float dips. Strike three glowing crystals to mine.")),n.length&&F(n.map(tt=>Ye(tt)+" · "+Ec(kr(tt,T))).join(" / ")),x.life.boost&&F(mt("料理加成剩余 ","Meal bonus left: ")+x.life.boost)}function I(){m.replaceChildren();for(const k of["coin","fish","ore","wood","dew","dust"])c(m,"span",Sn(k)+" "+z(k))}function Z(){if(clearTimeout(v),d.replaceChildren(),I(),M.forEach((k,U)=>k.setAttribute("aria-pressed",String(U===w))),w===0)return J();if(w===1||w===2){F(w===1?mt("吃下料理可让每次采集多得一份，效果不能叠加。","Eat for +1 per gather. Finish one meal bonus before the next."):mt("进屋选择空位摆放。收起时家具会退回背包。","Choose an empty spot inside a home. Removed pieces return to your bag."));for(const[k,U]of Object.entries(Fu)){if(w===1!==["stew","grill"].includes(k))continue;const X=H(Sn(k)+" ×"+z(k),fr(U));u(X,k,mt("制作","Make"),()=>B("make",k),!ol(x,U)),w===1&&u(X,"eat"+k,mt("吃","Eat")+" ×"+(k==="stew"?3:5),()=>B("eat",k),!z(k)||!!x.life.boost)}if(w===1&&x.life.boost&&F(mt("加成剩余 ","Boost left: ")+x.life.boost),w===2)for(const[k]of Object.entries(Ds))!Ds[k][2]&&!Ds[k][3]&&k!=="coin"&&z(k)&&F(Sn(k)+" ×"+z(k))}else if(w===3){F(mt("价格单位为月币，每次交易一件。","Prices in coins. Trade one item at a time."));for(const[k,[,,U,X]]of Object.entries(Ds)){if(!X)continue;const st=H(Sn(k)+" ×"+z(k),"");U&&u(st,"buy"+k,mt("买 ","Buy ")+U,()=>B("buy",k),z("coin")<U),u(st,"sell"+k,mt("卖 ","Sell ")+X,()=>B("sell",k),!z(k))}}else if(w===4){n.length?F(mt("每 90 秒工作一次，离线最多积累 6 轮。渔夫和矿工帮你额外采集一份。每实现 3 个心愿，产量 +1，最高 3。","Residents work every 90 s, up to 6 rounds away. Fishers and miners add one to matching gathers. Each 3 wishes raise work yield by one, up to 3.")):F(mt("与同一伙伴相遇两场梦并达到 5 ♥，即可入住。","Reach 5 ♥ with a friend in two dreams to welcome them home."));for(const k of n){const U=Ou(k,T),X=y.wishes.includes(k),st=H(Ye(k)+" · "+Ec(kr(k,T))+"　♡ "+(x.life.thanks[k]||0),X?mt("谢谢你的礼物！","Thanks for the gift!"):mt("今天我想要","Today I’d love ")+Sn(U)+" ×1");u(st,"wish-"+k,X?"✓":mt("赠送","Give"),()=>B("wish",k),X||!z(U))}}else{const{tasks:k,season:U,festival:X}=al(Date.now()),[st,tt,$,bt]=U,_t=x.life.festivals.includes(X),vt=H("✧ "+mt(tt,$),fr(bt)+" → "+Sn(st)+" +15 "+Sn("coin"));u(vt,"festival",_t?"✓":mt("兑换","Redeem"),()=>B("season",X),_t||!ol(x,bt)),F(mt("每年 3、6、9、12 月换季，限定灯可在室内摆放。每日任务于本地午夜刷新。","Seasons change in March, June, September and December. Place the special lamp indoors. Daily tasks reset at local midnight."));for(const ot of k){const Rt=y.claimed.includes(ot),gt=H(mt(...t_[ot]),"+6 "+Sn("coin")+" · +1 "+Sn("wood"));u(gt,"claim"+ot,Rt?"✓":mt("领取","Claim"),()=>B("daily",ot),Rt||!y.progress[ot])}}}const ht=new Le;e.add(ht);const ct=new Le,Pt=new Le;ht.add(ct,Pt);function rt(k,U,X,st,tt,$,bt=!1){const _t=new ue(U,bt?new Ae({color:X}):new nn({color:X}));return _t.position.set(st,tt,$),k.add(_t),_t}for(let k=0;k<6;k++)rt(ct,new Gn(1,.12,.3),k%2?12028526:8477012,0,.04,k*.32-.4);for(const k of[-.41,.41])rt(ct,new De(.06,.07,1.4,8),8409159,k,.06,.92),rt(ct,new Ze(.105,9,7),16768904,k,.78,.92,!0);for(let k=0;k<7;k++){const U=k*2.39,X=rt(Pt,new Me(.22+k*.024),k%2?7859967:6576263,.41*Math.cos(U),.31,.4*Math.sin(U),k%2);X.scale.y=1.7,X.rotation.z=Math.cos(U)*.34}function ft(){var X,st;const k=Date.now();if(x&&!f.disabled&&k>=N&&(N=k+1e3,k>=g||al(k).serial!==T)&&!((X=t.drag)!=null&&X.active)){const tt=T;C(k),l.open&&tt!==T?V(w):l.open?(I(),w!==0&&Z(),p.textContent=S):x&&((st=t.refresh)==null||st.call(t,x))}ht.visible=t.inside<0;const U=t.radius;ct.position.set(-U*.69,0,U*.67),ct.rotation.y=-.78,Pt.position.set(U*.78,0,U*.56)}function At(k,U){if(!x||t.inside>=0||Math.floor((U-b)/1e3)%18<13)return;const X=kr(k,T),st=X==="fish"?ct.position:Pt.position;return X==="wood"?[0,1,-t.radius*.84]:[st.x*.9,1.18,st.z*.9]}return{tap(k){if(!ht.visible||f.disabled)return!1;const U=k.intersectObjects(ht.children,!0)[0];return U?(V(0),l.querySelector(U.object.parent===ct?"[data-life=fish]":"[data-life=mine]").click(),!0):!1},get active(){return l.open},show:V,update:ft,target:At,dispose(){clearTimeout(v),l.onclose=null,l.remove()}}}function n_({world:i,cam:t,ui:e,room:n,keys:s,joy:r,reset:a,garden:o,sun:l,stars:c,still:u,terrain:f,rim:h,woods:m,moon:_,make:M,note:d}){const p=document.createElement("div");p.id="islandTools",e.querySelector("output").after(p);const x=["walk","sky","weather"].map($=>{const bt=document.createElement("button");return bt.dataset.action=$,p.append(bt),bt}),[w,v,T]=x;v.title=mt("切换时段，↻ 表示自动","Change time · ↻ means automatic"),T.title=mt("切换天气，↻ 表示自动","Change weather · ↻ means automatic"),w.disabled=!o.walk;const S=new q(0,1.37,3.55),g=new q,y=new q(0,1,0);let N=0,b=-.15,D=performance.now(),z=-1,C=-1,V="",B=0,F=0;const H=()=>Math.floor(Date.now()/6e4)%4,J=[mt("晨曦","Dawn"),mt("白昼","Day"),mt("黄昏","Dusk"),mt("夜晚","Night")],I=[15645074,8441582,10971810,1381440].map($=>new qt($)),Z=[mt("晴","Clear"),mt("雨","Rain"),mt("雪","Snow")],ht=M(new Wi(36,64),2251143,0,-.56,0);ht.rotation.x=-Math.PI/2;const ct=[];for(let $=0;$<4;$++){const bt=M(new ko(1,1.008,96),8781814,0,-.535,0,!0);bt.rotation.x=-Math.PI/2,bt.material.transparent=!0,ct.push(bt)}const Pt=new Float32Array(540);for(let $=0;$<Pt.length;$++)Pt[$]=Math.random()*18-9;const rt=new be;rt.setAttribute("position",new pn(Pt,3));const ft=new ru(rt,new Uo({color:15137279,size:.056,transparent:!0,opacity:.78}));i.add(ft);const At=new Lr(new Ze(1,10,7),new Ae({color:16772572,transparent:!0,opacity:.52,depthWrite:!1}),48),k=new de;for(let $=0;$<48;$++){const bt=Math.floor($/4),_t=bt*2.4,vt=15+bt%3*2,ot=$%4;At.setMatrixAt($,k.makeScale(1.9,.36+ot%3*.32,1.1).setPosition(Math.sin(_t)*vt+ot*.97,2+bt%5*.82,Math.cos(_t)*vt))}const U=new Lr(new $n(1,1),new Ae({color:11335167,transparent:!0,opacity:.49}),380);for(let $=0;$<380;$++){const bt=4.55+$*17%83/5;U.setMatrixAt($,k.makeRotationX(-Math.PI/2).scale(new q(.08+$%8*.08,.028,1)).setPosition(Math.sin($*2.4)*bt,-.51,Math.cos($*2.4)*bt))}i.add(At,U);const X=[ht,...ct,ft,At,U],st=i.children.find($=>$.isHemisphereLight);w.onclick=()=>{a(),o.walk(),o.walking&&(N=0,b=-.12,S.set(0,1.35,o.radius-.41),o.blocked(S.x,S.z)&&S.set(0,1.35,0)),d.textContent=o.walking?mt("摇杆或 WASD 移动 · 拖动环顾 · 点房屋进入","Stick or WASD to move · Drag to look · Tap a home"):mt("直接拖动物件 · 点选旋转","Drag items to move · Tap to rotate")},v.onclick=()=>{z=z===-1?(B+1)%4:z===H()?-1:(z+1)%4},T.onclick=()=>{C=C===-1?(F+1)%3:C===Math.floor(Date.now()/9e4)%3?-1:(C+1)%3};function tt($){const bt=Math.min(.08,($-D)/1e3);D=$;const _t=o.inside>=0,vt=o.walking;B=z<0?H():z,F=C<0?Math.floor(Date.now()/9e4)%3:C;const ot=[_t,vt,B,F,z,C,o.radius].join("/");if(ot!==V){V=ot,n.classList.toggle("islandWalk",vt),e.classList.toggle("roaming",vt),w.textContent=vt?mt("俯视","Overview"):mt("漫游","Walk"),v.textContent=(z<0?"↻ ":"")+J[B],T.textContent=(C<0?"↻ ":"")+Z[F],p.hidden=_t,e.querySelector("h2").textContent="✧ "+(_t?o.cabin.id==="cottage"?mt("松果屋","Pine Lodge"):mt("观星塔","Star Tower"):mt("月湾小岛","Moon Bay Island"))+" ✧",ht.material.color.set([5020602,3515050,5925023,1520745][B]),At.material.color.set([16769206,16775152,16162230,5722765][B]);for(const Mt of[...f,...X])Mt.visible=!_t;ft.visible=!_t&&F>0,ft.material.size=F===1?.042:.091,c.visible=!_t&&B!==1;const gt=o.radius/4.3;h.forEach(Mt=>Mt.scale.set(gt,Mt.geometry.type==="TorusGeometry"?gt:1,gt)),m.forEach(Mt=>{var Lt;(Lt=Mt.userData).original??(Lt.original=Mt.position.clone()),Mt.position.x=Mt.userData.original.x*gt*1.09,Mt.position.z=Mt.userData.original.z*gt*1.09}),l.intensity=_t?2.6:[1.9,2.45,1.7,1.32][B],l.color.set(_t?16770748:[16766362,16775135,16755846,10466815][B]),st.intensity=_t?2:F?1.48:1.9,_.material.color.set(B===1?16772511:16770762),i.fog.density=_t?.007:(F===1?.033:.016)*(vt?1:1/gt);for(const Mt of f)(Mt===_||Mt.userData.celestial)&&(Mt.position.z=-o.radius-2.2)}i.background.lerp(_t?I[3]:I[B],u?1:1-Math.exp(-bt*2.5)),i.fog.color.copy(i.background);const Rt=u?0:$/1e3;if(!vt&&!_t&&!o.editing){const gt=u?0:Math.sin($/9500)*.085;_.rotation.y=gt}if(At.rotation.y=Rt*.009,U.rotation.y=Rt*.012,U.material.opacity=.33+.15*Math.sin(Rt*1.93),ct.forEach((gt,Mt)=>{const Lt=(Rt*.17+Mt*.25)%1;gt.scale.setScalar(o.radius+.2+Lt*3),gt.material.opacity=.5*(1-Lt)}),ft.visible&&!u){for(let gt=1;gt<Pt.length;gt+=3)Pt[gt]-=bt*(F===1?7:1.2),Pt[gt]<-.5&&(Pt[gt]+=9);rt.attributes.position.needsUpdate=!0,ft.rotation.y=Rt*(F===1?.04:.12)}if(t.aspect=innerWidth/innerHeight,t.clearViewOffset(),t.fov=vt?71:42,vt){const gt=Mt=>Number(s.has(Mt));N+=bt*1.85*(gt("ArrowLeft")-gt("ArrowRight")),g.set(r.x+gt("KeyD")-gt("KeyA"),0,r.y+gt("KeyS")-gt("KeyW")+gt("ArrowDown")-gt("ArrowUp")).clampLength(0,1).applyAxisAngle(y,N).multiplyScalar(bt*2.7);for(const Mt of["x","z"])S[Mt]+=g[Mt],(Math.hypot(S.x,S.z)>o.radius-.16||o.blocked(S.x,S.z))&&(S[Mt]-=g[Mt]);t.position.copy(S),t.rotation.set(b,N,0,"YXZ")}else{const gt=_t||o.editing,Mt=_t?3.6:o.radius+.23,Lt=gt?Math.max(2*Mt/(.66*t.aspect),Mt*5.5):Math.max(10,8.65/t.aspect)*o.radius/4.3,Ht=gt?1.045:.39;t.position.set(0,(gt?.55:1)+Lt*Math.sin(Ht),Lt*Math.cos(Ht)),t.lookAt(0,gt?.55:1,0),innerHeight<=550&&t.aspect>1?t.setViewOffset(innerWidth,innerHeight,innerWidth*.21,0,innerWidth,innerHeight):gt&&t.setViewOffset(innerWidth,innerHeight,0,innerHeight*.055,innerWidth,innerHeight)}t.updateProjectionMatrix(),t.updateMatrixWorld()}return{frame:tt,look($,bt){N-=$*.005,b=Es.clamp(b-bt*.005,-1.1,1.15)},activity($,bt){var _t;return o.inside>=0?((_t=o.cabin.room)==null?void 0:_t.find(ot=>(ot==null?void 0:ot.id)===(B===3?"bed":B===1?"desk":"seat")))?B===3?mt("在云朵床上打盹","is napping on the cloud bed"):B===1?mt("正在绘制星图","is charting the stars"):mt("在贝壳椅上休息","is resting in the shell chair"):mt("正在房间里探险","is exploring the room"):F===1?mt("在听雨声","is listening to the rain"):F===2?mt("在追逐小雪花","is chasing snowflakes"):B===3?mt("在数星星","is counting stars"):$%2?mt("正在海边散步","is strolling by the sea"):mt("在寻找今天的第一束花","is looking for flowers")},routine($,bt){var _t;if(o.inside>=0){const vt=((_t=o.cabin.room)==null?void 0:_t.filter(Boolean))||[],ot=vt.find(Rt=>Rt.id===(B===3?"bed":B===1?"desk":"seat"))||vt[$%vt.length];return ot?[ot.pos[0]+($%2?.34:-.34)+Math.sin((ot.angle||0)*Math.PI/4)*.43,B===3?.82:1.14,ot.pos[1]+Math.cos((ot.angle||0)*Math.PI/4)*.43+$%3*.39]:[Math.sin($*2.4)*1.67,.92,Math.cos($*2.4)*1.5]}if(F===2&&Math.floor(bt/6e3)%4===3){const vt=$*2.4+(u?0:bt/1800);return[Math.sin(vt)*o.radius*.65,1.3+.24*Math.sin(vt*3),Math.cos(vt)*o.radius*.65]}if(o.plots&&(B===3||F===1)&&Math.floor((bt+$*750)/6e3)%4!==1){const vt=o.plots[0].flatMap((ot,Rt)=>ot?[Rt]:[]);if(vt.length){const[ot,Rt]=dr({plots:o.plots},0,vt[$%vt.length]),Mt=(o.plots[0][vt[$%vt.length]].angle||0)*Math.PI/4;return[ot+Math.sin(Mt)*.96+($%2?.42:-.42),.54,Rt+Math.cos(Mt)*.96]}}},dispose(){n.classList.remove("islandWalk"),a()}}}function wc(i,t){const e=(a,o,l,c,u,f,h,m=!1)=>{const _=new ue(new Gn(c,u,f),m?new Ae({color:h}):new nn({color:h,roughness:.6}));return i.add(_),_.position.set(a,o,l),_};if(t==="room"||t==="tower"){for(let o=0;o<12;o++)e(0,-.09,o*.5-2.75,6,.18,.49,o%2?9791323:8937812);const a=t==="tower"?3557748:7030879;for(const o of[-2,2])e(o,1.42,-3,2,2.84,.12,a);for(const o of[.4,2.62])e(0,o,-3,2,o<1?.8:.42,.1,a);e(0,1.6,-3.08,2,1.64,.05,t==="tower"?7912959:16760455,!0);for(const o of[-1,1]){const l=t==="tower"?4343428:12341871;for(let c=0;c<3;c++)e(o*(1.01+c*.112),1.54,-2.85,.145,1.95-c*.08,.11,l).rotation.z=o*.065;e(o*1.13,1.22,-2.75,.41,.08,.09,16435324),e(o*2,1.72,-2.85,.24,.47,.19,16766064,!0);for(const c of[1.47,1.98])e(o*2,c,-2.85,.33,.08,.28,16435324);e(o*2,2.36,-2.84,.032,.72,.035,16435324);for(let c=0;c<5;c++)e(1.4*o,.038,-.45+c*.43,.18,.03,.055,15052704)}e(0,.81,-2.87,2.65,.11,.35,8867659);for(const o of[-1,0,1])e(o,1.62,-2.99,.07,1.7,.12,16435324);e(0,1.6,-3,2,.06,.13,16435324);for(const o of[-3,3])e(o,.32,0,.1,.64,6,a),e(o,.68,0,.16,.07,6,16435324),e(o,1.42,-3,.17,2.86,.19,8867659);e(0,2.87,-3,6.2,.13,.2,16435324),e(0,.012,.4,2.75,.022,2.3,4279684);for(const o of[-1,1])e(o*1.28,.03,.4,.035,.01,2.2,16435324)}else if(t==="tank"){e(0,.27,0,1.12,.54,.59,4337745),e(0,.84,0,1.08,.61,.52,1674665,!0);for(const a of[.54,1.16])e(0,a,0,1.14,.06,.61,16435324);for(const a of[-.52,.52])e(a,.84,.27,.045,.61,.045,16435324);for(let a=0;a<3;a++){const o=a*.29-.26,l=.78+.13*Math.sin(a*3.8);e(o,l,.278,.18,.09,.025,16767879,!0),e(o-.11,l,.28,.062,.062,.026,16748169,!0).rotation.z=.78}}else if(t==="clock"){e(0,.7,0,.61,1.4,.47,8867659),e(0,.4,.24,.26,.52,.04,4337745),e(0,.46,.28,.022,.43,.02,16435324),e(0,.29,.28,.13,.13,.03,16435324).rotation.z=.78,e(0,1.43,0,.71,.11,.52,16435324);const a=new ue(new Wi(.246,24),new Ae({color:16770493}));a.position.set(0,1.04,.25),i.add(a),e(0,1.11,.27,.033,.16,.02,4337745),e(.06,1.04,.27,.145,.033,.02,4337745)}else if(t==="bed")e(0,.22,0,1.04,.4,1.35,8867659),e(0,.49,0,1.08,.2,1.36,16773338),e(0,.64,.19,1.1,.15,.9,8094669),e(0,.65,-.46,.77,.18,.32,16767715),e(0,.52,-.68,1.12,.92,.09,16435324);else if(t==="desk"){e(0,.69,0,1.09,.12,.77,8867659);for(const a of[-.44,.44])for(const o of[-.3,.3])e(a,.35,o,.09,.7,.09,16435324);e(0,.76,0,.73,.025,.45,16768409),e(.17,.78,0,.27,.018,.28,5204372).rotation.y=.55}else if(t==="shelf"){e(0,.88,-.17,1.19,1.76,.13,4337745);for(const a of[-.61,.61])e(a,.88,0,.08,1.76,.41,8867659);for(let a=0;a<4;a++)if(e(0,.1+a*.53,0,1.32,.09,.42,16435324),a<3)for(let o=0;o<6;o++)e(-.47+.18*o,.34+a*.53,.05,.157,.33+o%3*.05,.28,[10016712,13260656,4351896][(a+o)%3])}else if(t==="seat"){e(0,.24,0,.69,.46,.62,4337745),e(0,.51,0,.7,.14,.62,16030632);for(let a=-2;a<=2;a++)e(.14*a,.77,-.29,.145,.66-.06*Math.abs(a),.16,16760753).rotation.z=-a*.095}else{e(0,.07,0,.42,.14,.42,8867659),e(0,.59,0,.08,1.16,.08,16435324);const a=new ue(new Ze(.29,18,12),new Ae({color:16770469}));if(t!=="light"){const l={winter:10678271,spring:16752076,summer:4386748,fall:16745545}[t];a.material.color.setHex(l);for(let c=0;c<6;c++)e(.27*Math.cos(c*1.047),1.22+.27*Math.sin(c*1.047),0,.124,.124,.11,l,!0).rotation.z=.78}a.position.y=1.22,i.add(a);const o=new ue(new Ne(.36,.025,6,24),new Ae({color:16435324}));o.position.y=1.22,o.rotation.x=1.1,i.add(o)}}function i_(i,t,e,n){let s;function r(l,c){const u=l.intersectObjects(i.children,!0).find(_=>{var M;return(M=_.object.parent)==null?void 0:M.userData.handle});if(!u)return;const f=u.object.parent,[h,m]=f.userData.handle;s={group:f,row:h,i:m,inside:c,plane:new yn(new q(0,1,0),-u.point.y),offset:f.position.clone().sub(u.point),origin:f.position.clone()}}function a(l,c){if(!s)return;const u=l.ray.intersectPlane(s.plane,new q);if(!u)return;u.add(s.offset);const f=[u.x,u.z].map(h=>Math.round(h*100)/100);s.valid=yr(c,s.row,s.i,f,s.inside),s.group.position.set(f[0],s.valid?0:.24,f[1]),s.to=f,t(s.valid?mt("松开放置","Release to place"):mt("此处放不下，松开撤回","No space here. Release to undo."))}function o(l){if(!s)return!1;const{row:c,i:u,group:f,inside:h,to:m,origin:_,valid:M}=s;return f.position.copy(_),s=null,!l&&M?(n(c,u),e(d=>{if(!yr(d,c,u,m,h))return!1;const p=h<0?d.plots[c][u]:d.plots[0][h].room[u];return p?(p.pos=m,!0):!1},mt("已移动","Moved"))):l||t(mt("已放回原位","Returned to the original spot")),!0}return{start:r,move:a,finish:o,get active(){return!!s}}}function s_({ui:i,note:t,world:e,make:n,orb:s,glow:r,dispose:a,ping:o,pets:l}){const c=i.querySelector("section"),u=document.createElement("output");u.id="supplies",i.querySelector("div").after(u);const f=document.createElement("div"),h=document.createElement("div");f.id="projects",h.id="workbench",c.prepend(f,h);const m=[mt("建屋","Build"),mt("花圃","Plant"),mt("装饰","Decor"),mt("奇遇","Tales")];let _=-1,M=0,d,p=!1,x=-1,w=-1,v=-1,T=!1;const S=()=>_>=0&&_<3||v>=0,g=new Le;e.add(g);const y=mt("收集梦境碎片、穿越星门或完成剧情，带回更多材料。","Collect fragments, cross gates or finish a dream for supplies."),N=mt("无法保存，请检查浏览器存储空间。","Check your browser storage to save."),b=k=>t.textContent=k;try{d=Cc()}catch{p=!0,b(N)}const D=(k,U,X,st)=>{const tt=document.createElement("button");return tt.textContent=U,tt.onclick=X,st&&(tt.dataset.action=st),k.append(tt),tt},z=m.map((k,U)=>D(f,k,()=>{_=_===U?-1:U,M=0,_>=0&&_<3&&(M=Math.max(0,d.plots[_].findIndex(X=>!X))),Z(),ht()},"tab"+U));if(p)return f.hidden=!0,d={level:0},{update(){},target(){},tap(){},feast(){},inside:-1,radius:4.3};const C=document.createElement("button");C.id="starterTask",c.prepend(C),C.onclick=()=>{const k=Gr(d);k<0||(k===2&&(_=3,M=0),I(U=>zu(U,k),[mt("松果屋建好了！","Your lodge is ready!"),mt("窗台上多了一封信。","A letter appeared on the sill."),mt("已领取 20 月币和 3 星砂！","Received 20 coins and 3 dust!")][k]))};const V=i_(g,b,I,(k,U)=>{_=k,M=U}),B=D(f,"",()=>{_=_===4?-1:4,Z(),ht()},"expand"),F=k=>{v=k,_=0,M=0,T=!1,Z(),ht(),b(mt("拖动家具摆放，点击选中","Drag furniture to place it. Tap to select."))};function H(){v=-1,_=-1,T=!1,Z(),ht(),b(mt("返回小岛","Back on the island"))}const J=k=>mt(Is[k][1],Is[k][2]);function I(k,U){const X=_s(k);if(!X){b(X===!1?N:y);return}d=X,o(784),b(U),Z(),ht()}function Z(){var ot,Rt;V.finish(!0);const k=Gr(d);if(C.hidden=v>=0||_>=0||k<0,k>=0&&(C.textContent=ku(k,d)),f.hidden=v>=0,i.classList.toggle("interior",v>=0),B.textContent=mt("扩建","Grow"),u.textContent=Gu.map((gt,Mt)=>["♧","◊","✧"][Mt]+" "+mt(...gt)+" "+d.bag[Mt]).join("　"),z.forEach((gt,Mt)=>gt.setAttribute("aria-pressed",String(Mt===_))),z[3].textContent=m[3]+" "+d.events.length+"/3",h.replaceChildren(),h.hidden=_<0,c.classList.toggle("working",_>=0),_<0)return;const U=document.createElement("div");h.append(U);function X(gt){M=(M+gt+st)%st,Z(),ht()}const st=v>=0?cl.length:_===4?1:_===3?Hr.length:d.plots[_].length;D(U,"‹",()=>X(-1),"prev").ariaLabel=mt("上一个","Previous");const tt=document.createElement("strong");U.append(tt),tt.textContent=_===4?mt("岛屿","Island")+" Lv."+(1+(d.level||0)):(v>=0?mt("家具","Furniture"):m[_])+"　"+(M+1)+" / "+st,D(U,"›",()=>X(1),"next").ariaLabel=mt("下一个","Next"),D(U,"×",()=>{if(v>=0)return H();_=-1,Z(),ht()},"close").ariaLabel=mt("关闭","Close");const $=document.createElement("small");if(h.append($),_===4){U.querySelectorAll("button").forEach((Mt,Lt)=>Mt.hidden=Lt<2);const gt=Hu[d.level||0];$.textContent=gt?mt("增加一栋房屋、一块花圃和一件装饰的空间","Adds space for a home, a garden bed and a decoration."):mt("已扩建到最大面积","Your island is fully expanded."),gt&&(D(h,mt("扩建 · ","Expand · ")+_i(gt),()=>I(Wu,mt("新岸线升起了！","A new shoreline rises!")),"grow").disabled=gt.some((Mt,Lt)=>Mt>d.bag[Lt]));return}const bt=()=>D(h,mt("↻ 旋转","↻ Rotate"),()=>I(gt=>{const Mt=v>=0?gt.plots[0][v].room[M]:gt.plots[_][M];return Mt?(Mt.angle=((Mt.angle||0)+1)%8,!0):!1},mt("已旋转 45°","Rotated 45°")),"rotate");if(v>=0){const gt=d.plots[0][v],Mt=(ot=gt.room)==null?void 0:ot[M];if($.textContent=J(gt.id)+" · "+(Mt?mt(...Ns[Mt.id]):mt("选择家具后拖动摆放","Choose a piece, then drag to place.")),Mt)bt(),D(h,mt("收起","Remove"),()=>I(Lt=>{const Ht=Lt.plots[0][v].room[M];return Ht?(Ns[Ht.id][3]&&ul(Lt,Ht.id,1),Lt.plots[0][v].room[M]=null,!0):!1},mt("已收起","Removed")),"remove");else for(const[Lt,Ht]of Object.entries(Ns))Ht[3]&&!Ea(d,Lt)||D(h,mt(...Ht),()=>I(Wt=>{var ee;const Xt=(ee=Wt.plots[0][v]).room??(ee.room=Array(cl.length).fill(null)),Y=qu(Wt,0,M,v,Lt);if(Xt[M]||!Y)return!1;if(Ht[3]){if(!Ea(Wt,Lt))return!1;ul(Wt,Lt,-1)}return Xt[M]={id:Lt,pos:Y},!0},mt("已摆放","Placed")),Lt);D(h,mt("出门","Outside"),H,"outside");return}if(_===3){const gt=d.events.find(Ht=>Ht.which===M),Mt=Hr[M],Lt=[mt("建好房屋，等伙伴回家休息。","Build a home and wait for a resident to rest."),mt("留一朵盛开的花，等伙伴来访。","Leave a flower in bloom for a visitor."),mt("摆放装饰，等两位伙伴相聚。","Place a decoration and let two friends meet.")];$.textContent=gt?gt.actors.map(Ye).join(" × ")+" · "+mt(Mt[0],Mt[1])+" — "+mt(Mt[2],Mt[3])+" +"+_i(Mt[4]):"◇ "+Lt[M];return}const _t=d.plots[_][M];function vt(gt,Mt,Lt){return D(h,Mt,()=>I(Ht=>ll(Ht,_,M,gt),Lt),gt)}if(_t)if(_===1){$.id="growing";const gt=ii(_t);$.textContent=J(_t.id)+" · "+(gt?mt("盛开","In bloom"):Math.ceil((_t.due-Date.now())/1e3)+" s")+(_t.tended?mt(" · 伙伴照料 −15 秒"," · Tended −15 s"):"");const Mt="+"+_i(_t.id==="lily"?[0,3,1]:[2,1,1]);gt?vt("harvest",mt("收获 ","Harvest ")+Mt,Mt):vt("water",_t.water?mt("已浇水","Watered"):mt("浇水 −30 秒","Water −30 s"),mt("嫩芽舒展开了。","The leaves unfurl.")).disabled=!!_t.water}else{const gt=_i(Is[_t.id][3]);if($.textContent=J(_t.id)+" · "+mt("拖动或点空地移动","Drag or tap empty ground"),bt(),_===0&&D(h,mt("进屋","Enter"),()=>F(M),"enter"),(Rt=_t.room)!=null&&Rt.some(Boolean)){$.textContent+=mt(" · 拆除前请收起家具"," · Remove furniture before reclaiming");return}vt("store",mt("拆回材料 ","Reclaim ")+gt,"+"+gt)}else{$.textContent=y;for(const[gt,[Mt,,,Lt]]of Object.entries(Is)){if(Mt!==_)continue;const Ht=vt(gt,J(gt)+" · "+_i(Lt),J(gt)+" ✧ "+mt("已放置","Placed"));Ht.disabled=Lt.some((Wt,Xt)=>d.bag[Xt]<Wt)}}}function ht(){var bt;if(a(g),g.clear(),v>=0){const _t=d.plots[0][v],vt=new Le;g.add(vt),wc(vt,_t.id==="cottage"?"room":"tower");for(const ot of[-2,2])r(vt,16758384,1.7,1.68,.74).position.set(ot,1.68,-2.72);(bt=_t.room)==null||bt.forEach((ot,Rt)=>{if(!ot)return;const gt=new Le;if(g.add(gt),gt.position.set(ot.pos[0],0,ot.pos[1]),gt.rotation.y=(ot.angle||0)*Math.PI/4,gt.userData.handle=[0,Rt],wc(gt,ot.id),ot.id==="light"&&r(gt,16764800,1.6,1.2,.76),Rt===M){const Mt=new ue(new Ne(Ns[ot.id][2],.025,6,32),new Ae({color:7929855}));Mt.rotation.x=Math.PI/2,Mt.position.y=.065,gt.add(Mt)}});return}let k,U=null;const X=_t=>(_t.userData.plot=U,k?(_t.position.sub(k.position),k.add(_t)):g.add(_t),_t),st=(..._t)=>X(s(..._t)),tt=(_t,vt,ot,Rt,gt,Mt)=>X(n(new De(Rt,Rt*1.15,gt,10),Mt,_t,vt,ot)),$=16763765;d.plots.forEach((_t,vt)=>_t.forEach((ot,Rt)=>{const[gt,Mt]=dr(d,vt,Rt);k=new Le,g.add(k),k.position.set(gt,0,Mt),k.rotation.y=((ot==null?void 0:ot.angle)||0)*Math.PI/4,ot&&(k.userData.handle=[vt,Rt]),U=[vt,Rt];const Lt=d.plots[vt][Rt],Ht=vt===_&&Rt===M;if((Ht||!Lt&&_===vt)&&(X(n(new Ne([.87,.53,.52][vt],Ht?.045:.015,5,32),Ht?8454143:$,gt,.09,Mt,!0)).rotation.x=Math.PI/2),!!Lt)if(vt===0){const Wt=Lt.id==="observatory",Xt=Wt?1.82:1.16;tt(gt,Xt/2,Mt,.64,Xt,Wt?5334686:11693157);for(const ee of[.1,Xt])tt(gt,ee,Mt,.71,.085,$);if(Wt)st(.71,3575219,gt,Xt,Mt).scale.y=1.03,X(n(new Ne(.53,.035,6,28),$,gt,Xt+.69,Mt,!0)).rotation.z=.5;else for(let ee=0;ee<3;ee++)X(n(new Bn(1-.2*ee,.86,10),[4732788,8474777,13137308][ee],gt,Xt+.39+ee*.33,Mt));st(.095,$,gt,Xt+1.51,Mt,!0);const Y=st(.3,$,gt,.38,Mt+.62,!0);Y.scale.set(.8,1.55,.4),r(Y,$,1.9,0,.8);for(const ee of[-.46,.46])st(.11,$,gt+ee,Xt-.29,Mt+.46,!0)}else if(vt===1){tt(gt,.08,Mt,.44,.17,9918068);const Wt=ii(Lt),Xt=Lt.id==="lily",Y=Wt?.77:Lt.water?.52:.33;tt(gt,Y/2,Mt,.04,Y,6344864);for(const te of[-1,1])st(.19,5952660,gt+te*.15,.28,Mt).scale.set(1,.4,.52);const ee=Xt?16756191:8584683;if(Wt)for(let te=0;te<6;te++){const Tt=te*Math.PI/3,ce=st(.138,ee,gt+Math.cos(Tt)*.21,Y+Math.sin(Tt)*.19,Mt,!0);ce.scale.set(Xt?1.45:1,Xt?.72:1.55,.8),ce.rotation.z=Tt}const jt=st(.14,Wt?$:ee,gt,Y,Mt+.06,!0);Wt&&r(jt,ee,1.7,0,.8)}else{const Wt=Lt.id==="crystal";if(tt(gt,.54,Mt,.045,1.08,$),st(.08,16764531,gt,.64,Mt+.16,!0).scale.set(.6,1.25,1.65),Lt.id==="chime"){tt(gt,1.16,Mt,.39,.09,$);for(let Y=-1;Y<=1;Y++)tt(gt+Y*.23,.85,Mt,.034,.65-.17*Math.abs(Y),8519679)}else{const Y=Wt?7728895:$,ee=X(n(Wt?new Me(.37):new Ze(.253,12,8),Y,gt,1.13,Mt,!0));ee.scale.y=1.37,r(ee,Y,2.25,0,.94)}}})),k=null,U=null;for(const _t of d.events)if(_t.which===2&&(X(n(new Ne(.72,.032,6,40),$,0,1.19,0,!0)).rotation.x=1.2),_t.which===1)for(let vt=0;vt<9;vt++)st(.044,16449400,Math.sin(vt*2.4)*1.94,.6+.54*Math.sin(vt),1.6+.5*Math.cos(vt),!0);w=d.plots[1].map(_t=>+ii(_t)).join("")}Z(),ht();const ct=performance.now();function Pt(k){var tt;const U=k.intersectObjects(g.children,!0).find($=>{var bt;return((bt=$.object.parent)==null?void 0:bt.userData.handle)||$.object.userData.plot});if(!U){if(!S()||!(v>=0?(tt=d.plots[0][v].room)==null?void 0:tt[M]:d.plots[_][M]))return;const bt=k.ray.intersectPlane(new yn(new q(0,1,0),0),new q);if(!bt)return;const _t=[bt.x,bt.z];if(!yr(d,_,M,_t,v)){b(mt("这里没有足够的空间","Not enough space here"));return}I(vt=>{var Rt;const ot=v>=0?(Rt=vt.plots[0][v].room)==null?void 0:Rt[M]:vt.plots[_][M];return!ot||!yr(vt,_,M,_t,v)?!1:(ot.pos=_t,!0)},mt("已移动","Moved"));return}const[X,st]=U.object.parent.userData.handle||U.object.userData.plot;if(T&&X===0)return F(st);T=!1,_=X,M=st,Z(),ht()}function rt(){const k=new Date().toDateString();if(!d.plots[0].some(Boolean)||d.daily===k||!l().length)return;const U=l()[0].name,X=_s(st=>st.daily===k||!st.plots[0].some(Boolean)?!1:(st.daily=k,st.bag[1]++,st.bag[2]++,!0));X?(d=X,Z(),b(Ye(U)+mt("分享星果，送来今日礼物 · 月露 +1 · 星砂 +1"," shared star fruit. Daily gift · Dew +1 · Dust +1"))):X===!1&&b(N)}function ft(k,U){const X=Math.floor((k-ct)/6e3)%4;if(X===3)return;const st=d.plots[X],tt=st.flatMap((ot,Rt)=>ot?[Rt]:[]);if(!tt.length)return;const $=tt[(X===2?Math.floor(U/2):U)%tt.length],[bt,_t]=dr(d,X,$),vt=(st[$].angle||0)*Math.PI/4;return X===0?[bt+Math.sin(vt)*1.1+(U%2?1:-1)*.42,.6,_t+Math.cos(vt)*1.1]:[bt+(U%2?1:-1)*(.47+.2*Math.floor(U/2)),X===0?.62:1.3,_t+(X===0?1.03:.35)]}function At(k,U){if(V.active||v>=0)return;const X=Math.floor(k/1e3);if(X===x)return;x=X;const st=k-ct,tt=l().map(vt=>vt.name),$=Math.floor(st/6e3)%4;if(!U&&tt.length&&st%6e3>1900&&$<3){const vt=d.plots[1].findIndex(ot=>ot&&!ot.tended&&!ii(ot));if($===1&&vt>=0&&I(ot=>ll(ot,1,vt,"tend"),Ye(tt[0])+mt("帮花圃浇了水。"," watered the garden.")),!($===0&&st<24e3&&Gr(d)===1)&&!d.events.some(ot=>ot.which===$)&&d.plots[$].some(ot=>ot&&($!==1||ii(ot)))&&($!==2||tt.length>=2)){const ot=Hr[$];I(Rt=>Xu(Rt,$,tt),"✧ "+mt(ot[0],ot[1])+" · "+mt(ot[2],ot[3])+" +"+_i(ot[4]))}}w!==d.plots[1].map(vt=>+ii(vt)).join("")&&(ht(),Z());const bt=h.querySelector("#growing"),_t=d.plots[1][M];bt&&_t&&!ii(_t)&&(bt.textContent=bt.textContent.replace(/\d+ s/,Math.ceil((_t.due-Date.now())/1e3)+" s"))}return{target:ft,update:At,tap:Pt,feast:rt,drag:V,move(k){V.move(k,d)},refresh(k){d=k,Z()},get editing(){return S()},get inside(){return v},get walking(){return T},get radius(){return Vu(d)},get plots(){return d.plots},get cabin(){return d.plots[0][v]},walk(){T=!T,_=-1,Z(),ht()},blocked(k,U){return d.plots[0].some((X,st)=>{if(!X)return!1;const[tt,$]=dr(d,0,st);return Math.hypot(k-tt,U-$)<.88})}}}function go(i,t,e,n,s){let r=7;for(const p of i)r=r*31+p.charCodeAt(0)>>>0;const a=new Le;t.add(a);const o=new qt().setHSL(r%360/360,.83,.73),l=s.form;l&&o.lerp(new qt(l.color),.72);const c=new nn({color:o,emissive:o,emissiveIntensity:.47,roughness:.18}),u=new Ae({color:16770471}),f=new Ae({color:1188675}),h=new Ze(1,14,10);function m(p,x,w,v,T,S,g,y=h){const N=new ue(y,p);return N.position.set(x,w,v),N.scale.set(T,S,g),a.add(N),N}m(c,0,0,0,.155,.142,.14);const _=[];for(const p of[-1,1])m(f,p*.054,0,.13,.013,.023,.012),_.push(m(u,p*.182,.035,-.022,.111,.035,.046)),/狐|猫|兔|狗|鹿/.test(i)&&(m(c,p*.095,.128,0,.062,/兔/.test(i)?.225:.124,.055,new Bn(1,1,6)).rotation.z=-p*.24);m(u,0,.238,0,1,1,1,new Ne(.12,.009,6,26)).rotation.x=1.3;const M=new Le;if(a.add(M),l){const p=new Me(1);for(let x=0;x<6;x++){const w=x*Math.PI/3;if(l.id==="wind"){const v=x%2?1:-1,T=Math.floor(x/2);m(c,v*(.26-T*.025),.1-T*.06,-.04,.165-T*.02,.028,.03,p).rotation.z=v*(.65-T*.32)}else{const v=l.id==="bloom",T=m(x%2?u:c,Math.cos(w)*.19,v?.22:Math.sin(w)*.24,v?Math.sin(w)*.19:-.08,.04,v?.074:.038,.035,p);M.add(T)}}l.id==="moon"&&M.add(m(u,0,0,-.08,1,1,1,new Ne(.24,.007,5,32))),s.master&&m(u,0,.36,0,.05,.085,.05,p)}if(n(a,o,1.24,0,.67),!e)return a;const d=e.register(a,i);return d.spirit=!0,(p,x,w,v,T,S=1)=>{const g=S*(innerWidth<620?.48:1.28);a.position.set(p.x+g*Math.cos(x)-2.15*Math.sin(x),p.y+.36+.09*Math.sin(w*2),p.z-g*Math.sin(x)-2.15*Math.cos(x)),v&&a.position.lerp(T,.22),c.emissiveIntensity=v?1.2+.4*Math.sin(w*7):.47,M.rotation[(l==null?void 0:l.id)==="moon"?"z":"y"]=w*.7,a.rotation.y=x-S*.22,_.forEach((y,N)=>y.rotation.z=(N?1:-1)*(.45+.53*Math.sin(w*6)))}}function r_(i,t,e,n,s,r,a,o,l,c){const u=new Do,f=new qe(42,1,.1,80);u.background=new qt(1381440),u.fog=new As(3154003,.036),u.add(new Wo(16772863,8939770,2));const h=new Dr(16772016,2.3);h.position.set(-4,7,4),u.add(h);const m=(U,X,st,tt,$,bt=!1)=>{const _t=new ue(U,bt?new Ae({color:X}):new nn({color:X}));return _t.position.set(st,tt,$),u.add(_t),_t},_=(U,X,st)=>m(new De(U,U*.92,.22,64),st,0,X,0),M=(U,X,st,tt,$,bt)=>m(new Ze(U,20,12),X,st,tt,$,bt),d=16766615;_(4.4,-.32,5720451),_(4.3,-.15,3372407);for(const U of[1.05,4.29])m(new Ne(U,.035,6,80),d,0,.01,0,!0).rotation.x=Math.PI/2;const p=[u.children[2],u.children[3],u.children[5]];_(1,.01,3775424);const x=M(1.12,16770748,0,3,-5,!0);e(x,d,7,0,.88);for(const U of[1.45,1.58])m(new Ne(U,.014,6,80),d,0,3,-5,!0);for(const U of u.children.slice(u.children.indexOf(x)))U.userData.celestial=!0;const w=n(u,950,9,8,16769195,.08);for(let U=0;U<13;U++){const X=U*.31-.3,st=Math.cos(X)*3.82,tt=-Math.sin(X)*3.82,$=.6+U*7%5*.19;m(new De(.045,.11,$),7753847,st,$/2,tt),M(.55,U%2?9788065:3438978,st,$,tt).scale.y=1.3,M(.34,14323112,st-.28,$+.32,tt+.15)}const v=u.children.slice(u.children.indexOf(w)+1),T=M(.15,16756067,0,.65,0,!0);e(T,d,1.7,0,.95);for(let U=0;U<8;U++){const X=U*Math.PI/4,st=M(.15,16754887,.38*Math.sin(X),.29,.38*Math.cos(X));st.scale.set(.85,.45,1.85),st.rotation.order="YXZ",st.rotation.y=X,st.rotation.x=-.28}const S=new Lr(new Me(.065),new Ae,160);u.add(S);for(let U=0;U<S.count;U++){const X=3.15+.88*Math.abs(Math.sin(U*7));S.setMatrixAt(U,new de().makeTranslation(X*Math.cos(U*2.4),.1+.09*Math.sin(U),X*Math.sin(U*2.4))),S.setColorAt(U,new qt([16756703,16769689,9108462][U%3]))}const g=u.children.slice(2);p.push(S);const y=document.createElement("div");y.id="haven",y.innerHTML='<h2>✧　月湾家园　✧</h2><div></div><section style="position:static;transform:none"><p aria-live="polite"></p><button>召集</button><button>星契组队</button><button>下一组</button><button>回馆</button></section>',i.append(y);const[N,b,D,z]=y.querySelectorAll("button"),C=y.querySelector("p"),V=Rc(),B=Pc(V),F=[...new Set([...B,...Object.keys(V.friends).filter(U=>ui(U,V).unlocked)])];let H=0,J=[],I=0;const Z=U=>U.traverse(X=>{var st,tt;X.isInstancedMesh&&X.dispose(),(st=X.geometry)==null||st.dispose(),(tt=X.material)==null||tt.dispose()});function ht(){for(const X of J)u.remove(X),Z(X);J=F.slice(H,H+6).map(X=>{const st=go(X,u,null,e,ui(X,V));return st.name=X,st.scale.setScalar(2.3),st});const U=wa(B,V);y.querySelector("div").textContent=F.length+" 位居民　"+(U?B.join(" × ")+" · "+U.rank:"轻触星灵，听听它的心事"),C.textContent=J.length?J.map(X=>X.name).join("　"):"在两场梦里结识同一位伙伴，积累 5 ♥ 后入住",D.hidden=F.length<=6,N.hidden=!J.length,pr(y)}ht();const ct=s_({ui:y,note:C,world:u,make:m,orb:M,glow:e,dispose:Z,ping:r,pets:()=>J}),Pt=n_({world:u,cam:f,ui:y,room:i,keys:o,joy:l,reset:c,garden:ct,sun:h,stars:w,still:s,terrain:g,rim:p,woods:v,moon:x,make:m,note:C}),rt=e_({ui:y,garden:ct,world:u,names:F,ping:r,reset:c,still:s,note:C});D.onclick=()=>{H=H+6>=F.length?0:H+6,ht()},N.onclick=()=>{I=performance.now()+6500,r(784),C.textContent=J.map(U=>U.name).join("、")+"围在月泉边分享星果。",pr(C),ct.feast()},b.onclick=()=>{a(),Yu()},z.onclick=a;const ft=new gu,At=new q;function k(U){return ft.setFromCamera(new Nt(U.clientX/innerWidth*2-1,1-U.clientY/innerHeight*2),f),ft}return{start(U){var X;ct.walking||(X=ct.drag)==null||X.start(k(U),ct.inside)},move(U,X,st,tt){var $;ct.walking?Pt.look(X,st):tt>=6&&(($=ct.move)==null||$.call(ct,k(U)))},finish(U){var X;(X=ct.drag)==null||X.finish(U)},tap(U){if(ft.setFromCamera(new Nt(U.clientX/innerWidth*2-1,1-U.clientY/innerHeight*2),f),ct.editing&&ct.inside<0)return ct.tap(ft);const X=ft.intersectObjects(J,!0)[0];if(!X)return rt.tap(ft)||ct.tap(ft);let st=X.object;for(;st.parent!==u;)st=st.parent;st.userData.happy=performance.now()+2e3,r(660);const tt=J.find(bt=>bt!==st),$=tt&&wa([st.name,tt.name],V);C.textContent=$!=null&&$.count?st.name+"「和"+tt.name+"一起走过 "+$.count+" 场梦了。下次去"+$.site+"吧！」":st.name+"「"+ui(st.name,V).voice+"」",pr(C),(ct.inside>=0||ct.walking)&&(C.textContent=Ye(st.name)+" · "+Pt.activity(J.indexOf(st),performance.now())),tt&&(tt.userData.happy=performance.now()+1500)},frame(U){rt.update(),rt.active||ct.update(U,U<I),Pt.frame(U);const X=s?0:U*.001;T.position.y=.64+.08*Math.sin(X*2),T.scale.setScalar(U<I?1.8:1),w.rotation.y=X*.035,J.forEach((st,tt)=>{const $=U<I&&ct.inside<0,bt=U<st.userData.happy,_t=tt*6.283/J.length+1.57+X*.36,vt=(X+tt*.28)%24,ot=vt>18&&!$,Rt=vt>11&&!ot&&!$,gt=ot?(tt%2?2:-2)+(Math.floor(tt/2)-1)*.55:Rt?tt%2?.57:-.57:Math.sin(_t)*($?1.28:2.32),Mt=ot?-.72+Math.floor(tt/2)*.44:Rt?1.7-Math.floor(tt/2)*1.48:Math.cos(_t)*($?1.28:2),Lt=(ot?.42:1.02)+(bt?.65:0)+Math.sin(X*(Rt?6:2)+tt)*.12,Ht=!$&&(rt.target(st.name,U)||Pt.routine(tt,U)||ct.target(U,tt));st.scale.setScalar(ct.inside>=0?1.57:2.3),Ht&&ct.inside>=0&&(Ht[0]=Es.clamp(Ht[0],-2.6,2.6),Ht[2]=Es.clamp(Ht[2],-2.6,2.6)),st.position.lerp(Ht?At.set(Ht[0],Ht[1]+(bt?.65:0)+Math.sin(X*2)*.08,Ht[2]):At.set(gt,Lt,Mt),s||!st.userData.ready?1:.055),st.userData.ready=!0,st.rotation.y=Rt||$?-Math.sign(gt)*1.12:Math.sin(_t)*.36,Ht&&(st.rotation.y=tt%2?-1:1),st.rotation.z=(Ht?Ht[1]<1:ot)?1.02:Math.sin(X*3+tt)*.13}),t.render(u,f)},dispose(){rt.dispose(),Pt.dispose(),Z(u),y.remove()}}}function a_(i,t,e,n){const s=document.createElement("div");s.id="quest",s.innerHTML='<div class="chapter"></div><button id="journey"></button><div id="choice" hidden><button>Keep</button><button>Release</button></div><div id="reply" role="status"></div>',i.append(s);const[r,a,o,l]=s.children,c=document.createElement("div");c.id="seal";const u=document.createElement("div");c.append(u);for(const d of t.symbols){const p=document.createElement("button");p.textContent=d,p.onclick=()=>{t.rune(d,e),M()},c.append(p)}const f=document.createElement("button");f.id="cast",f.onclick=()=>{n(),t.cast(e),M()},l.before(c,f);const h=(d,p)=>{p=Ye(p),d.textContent!==p&&(d.textContent=p)},m=document.createElement("div");m.id="conversation",m.setAttribute("role","dialog"),i.append(m),m.hidden=!0;let _=null;const M=()=>{var w,v,T;const d=t.talk.current;if(d!==_&&(_=d,m.hidden=!d,i.classList.toggle("talking",!!d),m.replaceChildren(),d)){n(),t.stop();const S=document.createElement("strong"),g=document.createElement("p");S.textContent="✧　"+d.name+(d.rank?"　"+d.rank:""),g.textContent=d.line,m.append(S,g),d.options.forEach(([y],N)=>{const b=document.createElement("button");b.textContent=y,b.onclick=()=>{t.talk.current===d&&(e(620+N*100),t.talk.choose(N),M())},m.append(b)}),pr(m),m.scrollTop=0,m.querySelector("button").focus({preventScroll:!0})}if(d)return;const p=t.step;h(r,"✧ "+t.title+"　"+Math.min(t.index+1,t.steps.length)+" / "+t.steps.length);const x=t.talk.partner;if(f.hidden=!x||!p||t.nearby&&!t.locked||!t.locked&&t.guide,f.hidden||h(f,t.talk.pair?"♢ "+t.talk.pair.names.join(" × ")+" · "+(t.talk.pair.count>=3?"三术合一":t.talk.pair.name):"✧ "+t.talk.visitor+" · "+(t.locked?((w=x.form)==null?void 0:w.id)==="moon"?"月读解印":"点亮一纹":((v=x.form)==null?void 0:v.id)==="wind"?"乘风追踪":((T=x.form)==null?void 0:T.id)==="bloom"?"花域寻踪":"星术引路")),c.hidden=!t.locked,t.locked&&h(u,"Tap in order　"+t.code.map((S,g)=>g<t.progress?"✓":S).join("  ")),a.hidden=!p||t.locked,o.hidden=!!p||!!t.answer,p){const S=p.prompt;h(a,t.nearby?"✦ "+S+" · Act":t.guide?"Stop · "+S:"Go to "+p.label+"　"+t.distance),a.classList.toggle("ready",t.nearby)}h(l,t.message||(!p&&!t.answer?"Where should the starlight go?":"")),s.hidden=!!t.answer&&!t.message};return a.onclick=()=>{n(),t.act(e),M()},o.children[0].onclick=()=>{t.finish("keep",e),M()},o.children[1].onclick=()=>{t.finish("release",e),M()},{update:M,activate:()=>{a.hidden||a.click()}}}const o_=/小魔女|魔法师|巫师|女巫|星术师|王子|公主|女王|国王|小精灵|精灵|旅人|探险家|水手|妈妈|爸爸|奶奶|爷爷|朋友|同学|姐姐|妹妹|哥哥|弟弟|陌生人|小女孩|小男孩|老师|外婆|外公|伙伴|小孩|孩子/g,l_=/[黑白橙橘金灰]?(?:色的?|小)?(?:狐狸|猫咪|猫(?!头鹰)|狗狗|狗|兔子|兔)/g,c_=/猫头鹰|夜枭|白鹿|小鹿|梅花鹿|鹿|鲸鱼|鲸|海豚/g,u_=/跳舞|起舞|旋转|挥手|招手|奔跑|跑步|追赶|追逐|逃跑|跳跃|蹦跳|跳起来|鞠躬|低头|哭泣|哭了|睡着|睡觉|打盹|躲藏|带路|跟随|点头|唱歌|飞翔|飞舞|飞行|飞起来/g,h_=/(?:没有|并没有|并未|并不|不会|没|别|不再|从未|不是|不想|不敢|无法|不能|不)(?:一只|一个|在|再|任何|看到|看见|正在|了|地)*$/,_o=i=>{var t;return((t=i.match(/猫头鹰|狐狸|猫|狗|兔|鹿|鲸|海豚/))==null?void 0:t[0])||i};function f_(i){var M,d;const t=i.replace(/(?:没有|没|并无|不存在|未曾)(?:看见|看到|遇到|遇见|出现)?(?:一只|一个|任何|了)?(?:猫头鹰|白鹿|小鹿|鹿|白狐狸|狐狸|小猫|猫|狗|兔子|鲸鱼|灯塔|城堡|木屋|神社|下雨|下雪|妈妈|爸爸|妹妹|哥哥)/g,""),e=[...new Set(t.match(o_)||[])].slice(0,4),n=[...new Set(t.match(l_)||[])].slice(0,3),s=[...e,...n,...t.match(c_)||[]].sort((p,x)=>x.length-p.length),r=new RegExp([...s,"我们","我","她","他","它"].join("|"),"g"),a=new Map;let o=[],l,c;for(const p of t.split(/[，。！？、；,!?\n]|然后|接着|后来|最后|随后/)){const x=[...p.matchAll(r),...p.matchAll(u_)].sort((v,T)=>v.index-T.index);let w=-1;for(const v of x){const T=v[0],S=p.slice(0,v.index);if(!h_.test(S))if(s.includes(T)||/^(我|我们|他|她|它)$/.test(T)){let g=T;if(T==="它"&&(g=c),(T==="他"||T==="她")&&(g=l),e.includes(g)?l=g:s.includes(g)&&(c=g),T==="我们"){o=e;continue}if(!g)continue;o=w>=0&&/^(和|与|跟|还有)$/.test(p.slice(w,v.index))?[...o,g]:[g],w=v.index+T.length}else for(const g of o){if(g==="我")continue;const y=_o(g);a.has(y)||a.set(y,[]),a.get(y).push(T)}}}const u=/丢失|遗失|弄丢|丢了|找不到|寻找|找回|搜寻|藏着|藏起/.test(t),f=/迷路|受伤|走散|被困|害怕|哭泣|救出|救了|救下/.test(t),h=(M=t.match(/钥匙|项链|花束|戒指|贝壳|羽毛|信封|[一封]信(?!号)|宝石|星星|月亮|灯笼|提灯|愿灯|水晶|铃铛|蝴蝶|花瓣/))==null?void 0:M[0],m=h!=null&&h.endsWith("信")?"信笺":h||(f?"暖光":"星砂"),_=(d=t.match(/(?:交给|还给|送给|递给|送到|给了)(?:了)?([^，。！？]{1,12})/))==null?void 0:d[1];return{text:t,people:e,animals:n,actions:a,action:p=>{var x;return((x=a.get(_o(p)))==null?void 0:x.join(" "))||""},lost:u,rescue:f,item:m,gift:h,recipient:_}}const ya={星角鹿:/白鹿|小鹿|鹿/,月光猫头鹰:/猫头鹰|夜枭/,星鲸:/鲸鱼|鲸|海豚|鱼/,朱砂鸟居:/神社|鸟居|古寺|寺庙|樱花/,引航灯塔:/灯塔|海岸|海边|海岛|航海/,松林小屋:/木屋|雪夜|雪村|小屋|山村|风车/,星塔:/城堡|宫殿|塔楼|城市|小镇/,愿灯:/提灯|灯笼|愿灯|一盏/,星瓶:/星瓶|花瓶|魔法瓶/};function d_(i,t,e){var M,d;const{text:n,item:s,lost:r,rescue:a,recipient:o}=i,l=[],c=[],u=new Set;for(const p of t){const{name:x}=p;if(u.has(x))continue;u.add(x);const w=n.search(ya[x]||x);if(w<0)continue;const v=/鸟居|灯塔|小屋|星塔|愿灯|星瓶/.test(x),T=x==="松林小屋"?((M=n.match(/小屋|木屋|风车/))==null?void 0:M[0])||"木屋":x==="引航灯塔"?"灯塔":x==="朱砂鸟居"?n.includes("神社")?"神社":"鸟居":ya[x]?n.match(ya[x])[0]:x,S=i.action(x),g=v?/灯|塔/.test(x)?"点亮":T==="风车"?"转动":/小屋/.test(x)?"敲门":"唤醒":a?"安抚":/睡/.test(S)?"轻唤":/跳舞|起舞/.test(S)?"共舞":/挥手|招手/.test(S)?"挥手":"结伴",y={at:w,target:p,label:T,verb:g,kind:v?"place":"meet"};(v?c:l).push(y)}l.sort((p,x)=>p.at-x.at),c.sort((p,x)=>p.at-x.at);const f=o&&l.find(p=>o.includes(p.label)||o.includes(_o(p.label))),h=l.filter(p=>p!==f).slice(0,2),m={kind:"collect",label:s,verb:r?"找回":"拾取",at:i.gift?n.indexOf(i.gift):1/0};if(h.push(m),c.length&&h.push(...c.slice(0,2)),h.sort((p,x)=>p.at-x.at),a&&c.length&&l.length&&!f){const p=c[c.length-1],x=h.indexOf(p);x>=0&&h.splice(x,1),h.push({...p,verb:"护送至"})}f?h.push({...f,kind:"give",verb:"交给"}):r&&l.length&&!a&&h.push({...l[0],kind:"give",verb:"归还"}),(h.length===1||s==="钥匙"||e||/穿过|追逐|带路|跟着|逃离/.test(n))&&h.splice(h.at(-1).kind==="give"?h.length-1:h.length,0,{kind:"cross",label:e?"云上星环":"回声之门",verb:s==="钥匙"?"解锁":"穿过"});const _=f?s+"的归途":a?"迷途相遇":r?"失落的"+s:e?"逐风之旅":c.length?c[0].label+"之约":l.length?l[0].label+"的邀请":"拾光之旅";for(const p of h){const{verb:x,label:w}=p;p.prompt={归还:"把"+s+"还给"+w,共舞:"与"+w+"共舞",结伴:"邀请"+w+"同行",挥手:"向"+w+"挥手",敲门:"敲响"+w+"的门",护送至:"护送"+((d=l[0])==null?void 0:d.label)+"到"+w}[x]||x+w}return{title:_,steps:h}}function p_(i,t,e){var H,J;const{text:n,item:s}=t,a=((H=e.find(I=>I.kind==="place"))==null?void 0:H.label)||(/海|鲸/.test(n)?"潮汐深处":/森林|树/.test(n)?"林间":"夜空"),[o,l,c]=/雪|冬/.test(n)?["雪中火种","积雪下面，有一团火一直没有熄灭。","❄"]:/海|船|鲸/.test(n)?["潮汐贝壳","退潮的时候，有只贝壳叫了你的名字。","≈"]:/花|神社|鹿/.test(n)?["月下花种","有一颗种子只在月光下发芽。","❀"]:["迷途星核","有颗星星一直找不到回家的路。","✦"],u=((J=e.find(I=>I.kind==="meet"||I.kind==="give"))==null?void 0:J.label)||"守梦人";function f(I){return/狐/.test(I)?"嘘，听听我尾巴上的铃声。":/鹿/.test(I)?"我角上的光，能照见藏起来的路。":/猫头鹰/.test(I)?"咕，我在树梢看见了另一条路。":/猫/.test(I)?"喵，月亮把秘密藏在了爪印里。":/狗/.test(I)?"汪！我闻到一条熟悉的小路。":/兔/.test(I)?"我的耳朵听见了地下的回声。":/鲸/.test(I)?"跟着我的歌声，别怕深水。":/奶奶|外婆|妈妈/.test(I)?"慢些走，我还记得你小时候的愿望。":/妹妹|弟弟/.test(I)?"你终于来了！我想给你看个秘密。":"我在"+a+"等你很久了。"}const h=t.rescue?"我一路走到这里，却找不到回去的路。":t.lost?"我知道"+s+"掉在哪里了。":/伤心|难过|孤独|哭/.test(n)?"你不用一个人走完这段路。":"你也听见那阵回声了吗？",m=e.find(I=>["meet","give"].includes(I.kind))||e[0],_=[],M=new Set,d=Ku(i),p=d?wa(Pc()):null,x=e.filter(I=>I.kind==="meet"||I.kind==="give").map(I=>I.label).find(I=>{var Z;return(Z=Vr(i,I))==null?void 0:Z.memories.some(ht=>ht.id!==i.id)}),w=d||x,v=w&&Vr(i,w),T=v==null?void 0:v.memories.find(I=>I.id!==i.id),S=d?v:null,g=S==null?void 0:S.form,y=d&&T;function N(I,Z){const ht=Vr(i,I);return ht?ht.line+" "+Z:Z}let b="direct",D=null;function z(I,Z,ht){const ct=ui(I);D={name:I,line:Z,options:ht,rank:i.id==="SKY"||I==="守梦人"?"":ct.rank+" ♥ "+ct.score}}function C(I,Z){const ht=I.label;if(I===m)z(u,N(u,f(u)+h),[["一起继续走",Z],["问起另一条路",()=>{z(u,l+" 如果绕道去找它，你愿意吗？",[["去找"+o,()=>{b="detour",e.splice(e.indexOf(I)+1,0,{kind:"secret",label:o,verb:"探查",prompt:"探查"+o}),Z()}],["先完成约定",Z]])}]]),T&&D.options.push([y?"✦ 与"+w+"缔结星契":"✧ 追寻"+w+"的旧梦",()=>{z(w,v.line+" 那场梦留下了一盏灯。我们把它带来吧。",[["接起两场梦",()=>{b=y?"pact":"memory",e.splice(e.indexOf(I)+1,0,{kind:"beacon",label:"旧梦之灯",prompt:"唤回《"+T.title+"》",memory:!0}),Z()}],["留在此刻",Z]])}]),g&&D.options.push(["✦ "+w+" · "+g.site,()=>{e.splice(e.indexOf(I)+1,0,{kind:"beacon",trial:!0,label:g.site,prompt:"与"+w+"探查"+g.site}),Z()}]),p!=null&&p.count&&D.options.push(["♢ 双人秘境 · "+p.site,()=>{e.splice(e.indexOf(I)+1,0,{kind:"beacon",duo:!0,label:p.site,prompt:p.action}),Z()}]);else if(I.duo)z(d,p.line,[["听听"+p.names[1]+"的想法",()=>z(p.names[1],p.reply,[[p.action,()=>{b="duet",Z()}],["留待下次",Z]])]]);else if(I.trial){const ct=()=>z(w,S.voice+" 《"+T.title+"》的光落在这里。"+g.story,[[g.answers[0],()=>{b="trial",Z()}],[g.answers[1],()=>z(w,"光慢慢暗了下去。要不要再试一次？",[["再试一次",ct],["让它安睡",Z]])]]);ct()}else if(I.memory)z(w,(T.gift?"你送的"+T.gift:"那束星光")+"还在。要把它带到下一场梦吗？",[["一起守护它",Z],["把光送回过去",()=>{b=y?"homecoming":"echo",Z()}]]);else if(I.kind==="secret")z(u,"它在你手心里发亮。你想把这点光留给谁？",[["送给"+u,()=>{b="bond",us(i,u,"gift",o),Z()}],["让它照亮"+a,()=>{b="beacon",e.splice(e.indexOf(I)+1,0,{kind:"beacon",label:"许愿台",prompt:"在许愿台点灯"}),Z()}]]);else if(I.kind==="meet"||I.kind==="give"){const ct=I.kind==="give";z(ht,ct?"这是给我的"+s+"吗？我还以为再也见不到它了。":f(ht)+"要我陪你走一段吗？",[[ct?"把它交给你":"请跟我来",Z],["说起"+u,()=>z(ht,(b==="bond"?"我认得那束光。":"原来你们遇见了。")+"我会在这里留一盏灯。",[["点亮约定之灯",()=>{e.splice(e.indexOf(I)+1,0,{kind:"beacon",label:"约定之灯",prompt:"点亮约定之灯"}),Z()}]])]])}else Z()}function V(I,Z){D||z(I,N(I,f(I)),[["下一步去哪儿？",()=>z(I,Z?"去找"+Z.label+"吧。青色星芒会指路。":"你的故事已经走到尽头，下次也许会不同。",[["谢谢你",()=>{}]])],["晚点见",()=>{}]])}function B(I){const Z=D==null?void 0:D.options[I];if(!Z)return;const ht=Ju(D.name);us(i,ht,"choice",Z[0]),D.main&&M.add(ht),D.main&&_.push(D.name+" · "+Z[0]),D=null,Z[1]()}function F(I){if(b==="duet")return{named:p.ends[I?0:1],ending:p.names.join("和")+"在"+p.site+"一同"+p.action+"。"+(I?"你把这段回忆带回了伙伴家园。":"它化作星光，为后来的人指路。"),choices:_.slice()};if(b==="trial")return{named:(S.master?"星耀 · ":"")+g.ending[I?0:1],ending:w+"与你唤醒了"+g.site+"。"+g.result[I?0:1]+(S.master?" 从此，两场梦之间多了一扇只有你们能打开的星门。":""),choices:_.slice()};if(T&&["memory","pact","homecoming","echo"].includes(b))return{named:{memory:["昨日来信","隔梦相望"],echo:["回声邮局","逆流的星"],pact:["双梦守望者","并翼星河"],homecoming:["归途灯塔","穿梦信使"]}[b][I?0:1],ending:w+(["homecoming","echo"].includes(b)?"把灯送回了《"+T.title+"》。":"把《"+T.title+"》的灯带到了这里。")+(I?"两场梦在瓶中相连。":"天上多了一道星桥。"),choices:_.slice(),source:T.id};const Z=b==="bond"?I?"掌心的约定":"两颗同行星":b==="beacon"?I?"不灭的灯":"星河归途":I?"瓶底留光":"夜空来信",ht=b==="bond"?u+"收下了"+o+"，"+(I?"把一半光藏进了你的口袋。":"你们的影子化作并肩的双星。"):b==="beacon"?a+(I?"从此有了一盏永不熄灭的灯。":"亮起了一条通向银河的小路。"):u+(I?"在瓶底留下一枚印记。":"抬头看着光点飞回星空。");return{named:Z,ending:ht,choices:_.slice()}}return{visitor:d,pair:p,partner:S,complete(I){var ht;const Z=[];if(d&&M.add(d),p){M.add(p.names[1]);const ct=Zu(p,i);Z.push(ct?"双人同行 "+ct+" 场 · "+p.site:"小队羁绊未保存")}for(const ct of M){if(ct==="守梦人"||i.id==="SKY")continue;if(!us(i,ct,"finish",I.named)){Z.push("羁绊未保存");continue}const Pt=ui(ct);Z.push(ct+" ♥ "+Pt.score+(Pt.unlocked?ct===d||ct===(p==null?void 0:p.names[1])?" · "+Pt.stage+(((ht=Pt.form)==null?void 0:ht.name)||""):" · 可邀请同行":""))}return Z.join("　")},get current(){return D},get branch(){return b},sign:c,begin(I,Z){C(I,Z),D&&I!==m&&["give","meet"].includes(I.kind)&&(D.line=N(D.name,D.line)),D&&(D.main=!0)},chat:V,choose(I){const Z=D==null?void 0:D.main;B(I),Z&&D&&(D.main=!0)},ending:F}}const os=Math.PI*2;function m_({d:i,story:t,art:e,scene:n,group:s,put:r,shape:a,glow:o,sparks:l,heights:c,flying:u,gold:f,white:h,burst:m}){const{title:_,steps:M}=d_(t,e.targets,u),d=p_(i,t,M),p=d.visitor?go(d.visitor,n,e,o,d.partner):null,x=d.pair,w=x==null?void 0:x.names[1],v=w&&ui(w),T=w&&go(w,n,e,o,v),S=(Q,dt)=>{var O,W,A;return((W=(O=d.partner)==null?void 0:O.form)==null?void 0:W.id)===Q||((A=v==null?void 0:v.form)==null?void 0:A.id)===Q||(x==null?void 0:x.index)===dt||(x==null?void 0:x.count)>=3},g=S("wind",0),y=S("moon",1),N=S("bloom",2);let b=null;function D(Q){if(!(!p||!Y()||d.current)){if(b=Y(),us(i,d.visitor,"skill",!0),w&&us(i,w,"skill",!0),Q(880),Tt){const dt=y?jt.length:1;for(let O=0;O<dt&&Tt;O++)zt(jt[te],Q);return}Ht=!vt,Rt=x?x.names.join(" × ")+" · "+x.name+" · "+(x.count>=3?"三术合一":x.power):d.visitor+"「"+d.partner.voice+"」",gt=Mt+2300}}const z=new Ae({color:8911615}),C=s(n),V=s(n),B=s(n),F=(Q,dt,O,W)=>r(Q,new ue(new Ne(dt,O,6,40),W)),H=new Me(1),J=new Gn,{item:I}=t;if(I==="钥匙"){F(C,.16,.037,f).position.y=.2,a(C,J,f,0,-.16,0,.052,.46,.052);for(const Q of[-.34,-.21])a(C,J,f,.078,Q,0,.15,.044,.052);C.rotation.z=-.54}else if(/信/.test(I)){a(C,J,h,0,0,0,.65,.4,.06);for(const Q of[-1,1])a(C,J,f,Q*.152,.082,.04,.364,.019,.014).rotation.z=Q*.58;a(C,H,z,0,0,.06,.091)}else if(/星|光|砂/.test(I))for(let Q=0;Q<5;Q++){const dt=os*Q/5;a(C,H,f,.149*Math.sin(dt),.149*Math.cos(dt),0,.14,.24,.116).rotation.z=-dt}else if(/花|蝶|贝壳|羽毛/.test(I)){const Q=new Ae({color:16759271});for(let dt=0;dt<7;dt++){const O=os*dt/7;a(C,H,Q,.15*Math.sin(O),.15*Math.cos(O),0,.109,.192,.074).rotation.z=-O}a(C,H,f,0,0,.07,.133)}else F(C,.31,.019,f),a(C,H,z,0,0,0,.18,.28,.18);o(C,5372666,1.83,0,.94),F(V,1.46,.037,z),F(V,1.56,.018,f);for(let Q=0;Q<10;Q++){const dt=os*Q/10;a(V,H,h,Math.sin(dt)*1.51,Math.cos(dt)*1.51,0,.064,.143,.064).rotation.z=-dt}const Z=a(B,H,z,0,.35,0,.12,.24,.12);o(B,6160375,1.4,.35,.91),F(B,.42,.017,z).rotation.x=Math.PI/2;let ht=123;for(const Q of i.id+i.text)ht=Math.imul(ht,31)+Q.codePointAt(0)>>>0;const ct=()=>(ht=Math.imul(ht,1664525)+1013904223>>>0)/4294967296,Pt=l(n,165,2.25,4.5,10027007,.14,ct);Pt.visible=!1;const rt=ct()>.5?1:-1;C.position.set(rt*(1.1+ct()*1.45),0,-3-ct()*5),V.position.set(-rt*(1.3+ct()*1.3),0,-8-ct()*4),V.rotation.y=rt*.22;const ft=(Q,dt)=>u?dt:c(Q.x,Q.z)+1.42,At=ft(C.position,6+ct()*3);V.position.y=ft(V.position,8+ct()*4);const k=s(n),U=s(k),X=new Ae({color:16750543});for(let Q=0;Q<8;Q++){const dt=Q*os/8;a(U,H,Q%2?X:f,.27*Math.sin(dt),.27*Math.cos(dt),0,.125,.29,.093).rotation.z=-dt}o(U,16751324,2.5,0,.89);const st=s(k);F(st,.39,.024,f),a(st,H,h,0,0,0,.22,.46,.22),o(st,16764528,3,0,.93);const tt=new q,$=new q,bt=new q;let _t=0,vt=!1,ot="",Rt="",gt=0,Mt=0,Lt,Ht=!1,Wt=0;const Xt=new q,Y=()=>M[_t],ee=["☾","✦","❀"],jt=Array.from({length:3},()=>ee[Math.floor(ct()*3)]);let te=0,Tt=!1;const ce=s(V);F(ce,.62,.043,f),a(ce,new Ze(.174,20,12),f,0,.12,0,1),a(ce,J,f,0,-.11,0,.16,.41,.13),ce.visible=I==="钥匙";function zt(Q,dt){if(!(!Tt||!vt)){if(Q!==jt[te]){if(N&&b===Y()){Rt="花冠护住了已点亮的星纹",gt=Mt+1800,dt(440);return}te=0,Rt="星纹熄灭了，按顺序再试一次",gt=Mt+1600,dt(262);return}te++,dt(540+te*112),Rt="",gt=0,te===jt.length&&(Tt=!1,ce.visible=!1,Yt(dt))}}function Yt(Q){const dt=Y();if(!(!dt||d.current)){if(!vt){Ht=!Ht;return}if(Ht=!1,dt.kind==="cross"&&I==="钥匙"&&te<jt.length){Tt=!0,Rt="",gt=0;return}d.begin(dt,()=>L(dt,Q))}}function L(Q,dt){const O=Q.target;O&&(O.reaction=Mt+2250),Q.kind==="meet"?(Lt&&Lt!==O&&(Lt.arrived=Xt.clone()),Lt=O,Xt.copy(O.p.position),Rt=Q.verb==="安抚"?Q.label+"放松下来，跟上了你":Q.label+"回应了你，与你同行"):Q.kind==="secret"?(Rt=d.branch==="bond"?"伙伴接住了光，身边亮起一圈星尘。":"远处浮现了一座许愿台。",Lt&&d.branch==="bond"&&o(Lt.p,16751057,2.8,1,.85)):Q.kind==="beacon"?(Rt="暖光穿过了整片夜空。",o(n,16758872,8,0,.9).position.copy(tt)):Q.kind==="give"?(Rt=Q.label+"接过了"+I+"，向你点头",Lt===O&&(Lt=null)):Q.kind==="collect"?Rt="你拾起了"+I:Q.kind==="cross"?Rt="门后传来你自己的回声":(Rt=Q.verb==="护送至"?"暖光照亮了归途，伙伴平安到家了":Q.label+"亮起了引路的光",Q.verb==="护送至"&&Lt&&(Lt.arrived=tt.clone(),Lt.arrived.z+=1.45,Lt=null)),m(tt,Mt),dt(550+_t*82),gt=Mt+2100,vt=!1,_t++,k.visible=B.visible=C.visible=V.visible=!1}function E(Q,dt){if(ot||Y())return;ot=Q==="keep"?"收藏":"放飞";const O={title:_,answer:ot,...d.ending(Q==="keep"),route:M.map(et=>et.prompt)},{ending:W}=O;function A(et){const P=et.endings||[et.adventure].filter(Boolean);et.endings=[O,...P.filter(K=>(K.named||K.answer)!==O.named)],et.adventure=O}A(i);let G=!1;try{const et="dream.v1."+i.id,P=localStorage.getItem(et);if(P){const K=JSON.parse(P);K.text===i.text&&(A(K),i.endings=K.endings,localStorage.setItem(et,JSON.stringify(K)),G=!0)}}catch{}Rt=[Ta(i,"end"),W+(G?" 已写入档案 ":"")+d.complete(O)].filter(Boolean).join("　"),gt=Mt+6500,Wt=Mt,dt(1174),Pt.position.copy($),Pt.position.y-=1.3,Pt.visible=!0}function nt(Q,dt,O,W){Mt=O,T==null||T(dt,W,Q,!!Y()&&b===Y(),tt,-1),p==null||p(dt,W,Q,!!Y()&&b===Y(),tt),$.copy(dt);const A=Y();for(const at of e.targets)if(at.arrived){const{x:Et,z:yt}=at.arrived;at.p.position.set(Et,c(Et,yt),yt),at.p.rotation.y=.12*Math.sin(Q)}if(Lt&&(A==null?void 0:A.kind)==="give"&&A.target===Lt&&(Lt.arrived=Xt.clone(),Lt=null),Lt){const at=innerWidth<600,Et=at?.75:1.1,yt=at?3.6:2.4,Ot=bt.set(dt.x-Et*Math.cos(W)-yt*Math.sin(W),0,dt.z+Et*Math.sin(W)-yt*Math.cos(W)),pt=Q>0,Bt=pt?Math.min(1,(O-(Lt.last||O))*.004):1;Lt.last=O,Xt.lerp(Ot,Bt);const wt=Lt.p,Ct=/鲸|猫头鹰/.test(Lt.name);wt.position.set(Xt.x,(u?dt.y-(Ct?-.32:1.08):c(Xt.x,Xt.z)+(Ct?2.24:0))+(pt?.08*Math.abs(Math.sin(Q*6)):0),Xt.z),wt.rotation.y=W+.34*Math.sin(Q*2),Ct&&/鲸/.test(Lt.name)&&wt.scale.setScalar(.37)}if(Pt.visible){const at=(O-Wt)/4400;Pt.rotation.y=Q*.85,Pt.material.opacity=Math.max(0,1-at),ot==="放飞"&&Q?Pt.position.y=$.y-1.3+5*at:Pt.scale.setScalar(1-.68*Math.min(at,1)),at>=1&&(Pt.visible=!1)}if(B.visible=!!A,C.visible=(A==null?void 0:A.kind)==="collect",V.visible=(A==null?void 0:A.kind)==="cross",k.visible=(A==null?void 0:A.kind)==="secret"||(A==null?void 0:A.kind)==="beacon",!A)return;if(k.visible){const at=A.kind==="secret";U.visible=at,st.visible=!at,k.position.set(at?-rt*4:rt*5,0,at?6:-5),k.position.y=ft(k.position,at?7:5)+.13*Math.sin(Q*2),k.rotation.y=Math.atan2(dt.x-k.position.x,dt.z-k.position.z),U.rotation.z=Q*.55,tt.copy(k.position)}else if(C.visible)C.position.y=At+.15*Math.sin(Q*1.8),C.rotation.y=.76*Math.sin(Q),tt.copy(C.position);else if(V.visible)tt.copy(V.position);else{const at=A.target;tt.copy(at.p.position),A.kind==="place"?(tt.y=ft(tt,4.8),/星塔|灯塔|小屋/.test(at.name)&&(tt.z+=2.3)):/鲸|猫头鹰/.test(at.name)||(tt.y+=1.25)}B.position.copy(tt),B.position.y+=A.kind==="cross"?1.86:C.visible?.66:.95,Z.position.y=.35+.11*Math.sin(Q*3),B.rotation.y=Q;const G=tt.x-dt.x,et=tt.z-dt.z,P=Math.hypot(G,et,u?tt.y-dt.y:0);vt=P<St.stopDistance+.46,V.visible&&I==="钥匙"&&(V.rotation.y=Math.atan2(-G,-et)),vt?Ht=!1:Tt=!1;const K=Math.atan2(G,-et)+W,it="↑↗→↘↓↙←↖"[(Math.round(K*8/os)%8+8)%8];St.distance=it+" "+Math.ceil(P)+" m"}const St={talk:d,frameSpeaker(Q){var et,P;B.visible=!1;const dt=(et=d.current)==null?void 0:et.name,O=e.targets.find(K=>K.name===dt)||((P=M.find(K=>K.label===dt))==null?void 0:P.target);if(!O)return;const W=O.p.position.clone();W.y+=O.spirit||/猫头鹰|鲸/.test(O.name)?0:/鹿/.test(O.name)?1.35:/猫|狗|兔|狐/.test(O.name)?1.05:1.35;const A=O.spirit?1.15:/鲸/.test(O.name)?6:Q.aspect<.7?2.9:2.45,G=/鲸/.test(O.name)?new q().subVectors(Q.position,W):new q(0,0,1).applyQuaternion(O.p.quaternion);G.y=0,G.lengthSq()<.001&&(G.z=1),G.setLength(A),Q.position.copy(W).add(G),Q.position.y+=.24,W.y-=A*.13,Q.lookAt(W)},cast:D,get boost(){return Ht&&b===Y()?g?(x==null?void 0:x.index)===0||(x==null?void 0:x.count)>=3?3:2:1.35:1},get stopDistance(){var Q,dt;return N&&b===Y()&&((Q=Y())==null?void 0:Q.kind)!=="cross"?4:((dt=Y())==null?void 0:dt.kind)==="cross"?I==="钥匙"?3.65:.65:2},title:_,steps:M,code:jt,symbols:ee,rune:zt,get locked(){return Tt},get progress(){return te},update:nt,act:Yt,finish:E,get destination(){return Ht?tt:null},get guide(){return Ht},stop(){Ht=!1},get nearby(){return vt},get step(){return Y()},get index(){return _t},get answer(){return ot},get message(){return Mt<gt?Rt:""}};return St}const ba=Math.PI*2;function g_({scene:i,group:t,shape:e,ball:n,box:s,cone:r,ink:a,gold:o,white:l,heights:c,material:u,lit:f,glow:h,moving:m,rng:_,text:M,art:d,compact:p,batch:x,flying:w}){const v=C=>C.test(M),T=u(8009282),S=u(12987942),g=u(16772561),y=u(2184310),N=(C,V)=>t(i,C,c(C,V),V),b=(C,V,B,F,H,J,I,Z)=>e(C,s,V,B,F,H,J,I,Z),D=(C,V,B,F,H)=>{const J=new q(...B),I=new q(...F),Z=I.clone().sub(J),ht=J.lerp(I,.5);e(C,new De(.64,1,1,7),V,ht.x,ht.y,ht.z,H,Z.length(),H).quaternion.setFromUnitVectors(new q(0,1,0),Z.normalize())},z=v(/狐狸|猫咪|小狗|兔子/)?1.65:0;if(v(/鹿/)){const C=N(z,-1.45),V=d.register(C,"星角鹿"),B=u(v(/白鹿|雪鹿/)?16773858:13138759);e(C,n,B,0,.88,0,.34,.38,.61),e(C,n,B,0,1.19,.33,.235,.47,.233).rotation.x=.27;const F=t(C,0,1.57,.46);e(F,n,B,0,0,0,.33,.32,.34),e(F,n,g,0,-.108,.235,.207,.154,.183),e(F,n,a,0,-.066,.402,.076,.048,.04);for(const H of[-1,1]){e(F,n,B,H*.353,.154,0,.091,.205,.081).rotation.z=-H*.86,e(F,n,a,H*.168,.024,.282,.047,.067,.035),e(F,n,l,H*.16,.045,.31,.014);for(const Z of[-.33,.31])D(C,B,[.16*H,.07,Z],[.196*H,.88,Z],.069),e(C,n,a,H*.16,.066,Z,.075,.071,.09);for(let Z=0;Z<5;Z++)e(C,n,l,H*(.25+.056*Math.sin(Z*.79)),1+Z%2*.081,Z*.122-.26,.03);const J=[[H*.13,.2,0],[H*.23,.51,-.06],[H*.45,.68,-.1],[H*.52,.88,-.08]];for(let Z=1;Z<J.length;Z++)D(F,o,J[Z-1],J[Z],.046-Z*.006);D(F,o,J[1],[H*.17,.76,-.1],.023),D(F,o,J[2],[H*.36,.93,-.08],.021);const I=e(F,new Me(.048),o,...J[3],1,1.53,1);h(I,16761975,.61,0,.83)}m.push(H=>{C.rotation.y=-.42+.18*Math.sin(H),F.rotation.x=Math.sin(H*.82)*.11+V.energy*.48,F.rotation.z=.09*Math.sin(H*1.44),w&&(C.position.y=4+.2*Math.sin(H))})}if(v(/猫头鹰|夜枭/)){const C=t(i),V=d.register(C,"月光猫头鹰");e(C,n,T,0,0,0,.34,.435,.28),e(C,n,g,0,-.12,.1,.26,.29,.22);for(const B of[-1,1]){e(C,r,T,B*.205,.374,0,.139,.228,.13).rotation.z=-B*.33;for(const[H,J,I]of[[g,.194,.184],[o,.312,.109],[a,.365,.084],[l,.44,.019]])e(C,n,H,B*.14,.119,J,I);const F=t(C,B*.263,.022,0);for(let H=0;H<4;H++)e(F,n,H%2?y:T,B*(.21+H*.037),.04-H*.064,0,.288,.076,.08);m.push(H=>F.rotation.z=B*Math.sin(H*5)*.54)}e(C,r,o,0,.005,.366,.057,.152,.058).rotation.x=-2.93,m.push(B=>C.position.set(1+.58*Math.sin(B*.73),(w?5.6:2.14)+.21*Math.cos(B*1.5)+V.energy,-1.36))}if(v(/神社|鸟居|古寺|寺庙|樱花/)){const C=N(0,-6.8),V=d.register(C,"朱砂鸟居");for(const F of[-1,1]){b(C,S,2*F,2,0,.34,4.9,.35),b(C,a,2*F,.3,0,.44,1,.46),b(C,o,2*F,.82,0,.45,.075,.47),b(C,a,2*F,4.06,0,.69,.18,.6);for(let H=0;H<3;H++){const J=F*(1.34-H*.388);b(C,T,J,3.23,0,.023,.55,.023);const I=e(C,n,S,J,2.92,0,.165,.203,.165);e(C,n,o,J,2.731,0,.096,.041,.096),h(I,16750135,5,0,.89)}}b(C,S,0,3.55,0,5.64,.24,.22),b(C,S,0,4.33,0,6.16,.27,.48),b(C,a,0,4.53,0,6.7,.22,.71),b(C,T,0,3.97,.16,.58,.84,.13),e(C,new Me(.16),o,0,3.96,.26,1,1.55,.5);for(const F of[-1,1])b(C,a,F*3.39,4.62,0,.86,.21,.71).rotation.z=F*.24;const B=h(C,16756313,4,3.25,.25);m.push(F=>B.material.opacity=.19+.07*Math.sin(F)+V.energy*.62)}if(v(/灯塔|海岸|海边|海岛|航海/)){const C=N(4,-9),V=d.register(C,"引航灯塔");e(C,new Ts(1),a,0,-.25,0,3,1.12,2.7);for(let J=0;J<6;J++)e(C,new De(1-(J+1)*.065,1-J*.065,1,16),J%2?g:S,0,J+1,0,1);e(C,new De(1,1,.2,16),y,0,6.55,0,1),e(C,new De(.58,.58,1,12),o,0,7.1,0,1),e(C,r,S,0,8,0,1,.95,1);for(let J=0;J<6;J++)b(C,a,.58*Math.sin(J*ba/6),7.1,.58*Math.cos(J*ba/6),.08,1.16,.08);const B=h(C,16767626,6,7,.9),F=t(C,0,7,0),H=e(F,r,new Ae({color:16772513,transparent:!0,opacity:.09,depthWrite:!1,blending:xs}),0,0,6,1.5,12,1.5);H.rotation.x=-Math.PI/2,m.push(J=>{F.rotation.y=J*.59,B.material.opacity=.59+.32*Math.cos(J*.59)+V.energy})}if(v(/木屋|雪夜|雪村|小屋|山村|风车/)){const C=N(2.5,-6),V=d.register(C,"松林小屋");b(C,T,0,1,0,3.6,2.55,3);for(const F of[-1,1])b(C,v(/雪/)?g:y,F,2.75,0,2.7,.25,3.65).rotation.z=-F*.62,b(C,o,F*1.08,1.3,1.51,.72,.83,.06),b(C,T,F*1.08,1.3,1.56,.07,.85,.056),b(C,T,F*1.08,1.3,1.56,.74,.07,.056);e(C,new Bn(2.53,1.39,4),T,0,2.78,0,1,1,.83).rotation.y=Math.PI/4,b(C,a,0,.74,1.536,.83,1.73,.09),b(C,T,1,3.31,0,.52,1.7,.62);const B=h(C,16758097,3,1.27,.62);if(B.position.z=1.64,m.push(F=>B.material.opacity=.46+.06*Math.sin(F*3)+V.energy),v(/风车/)){const F=t(C,0,3.03,1.96);for(let H=0;H<4;H++){const J=t(F);J.rotation.z=H*ba/4,b(J,T,0,1.31,0,.105,2.62,.1),b(J,g,.25,1.71,0,.44,1.65,.07)}e(F,n,o,0,0,.1,.23),m.push(H=>F.rotation.z=H*.48)}}if(v(/樱花|桃花|枫叶|秋天|落叶/)){const C=v(/枫叶|秋天|落叶/),V=f(C?16750139:16759519),B=Array.from({length:p?120:260},()=>[_()*22-11,_()*9,_()*22-11]),F=x(new Cs(.052),V,B.length,(J,I)=>{J.position.set(...B[I]),J.scale.set(.82,1.44,.32),J.rotation.set(0,I*.23,I)}),H=new Fe;m.push(J=>{for(let I=0;I<F.count;I++){const[Z,ht,ct]=B[I];H.position.set(Z+.58*Math.sin(J+I),(ht+9-J*.57%9)%9,ct+.39*Math.cos(I+J)),H.rotation.set(J+I,I,J*.83+I),H.scale.set(.82,1.44,.32),H.updateMatrix(),F.setMatrixAt(I,H.matrix)}F.instanceMatrix.needsUpdate=!0})}}const __=[{kind:"人物",name:"紫色星月礼裙，宽裙摆收腰",radii:[9,7,5,3,5,4],color:"紫",detail:"星月",finish:"绒毛"},{kind:"人物",name:"青色羽翼斗篷",radii:[8,1,3,6,4,2],color:"青",detail:"羽翼",finish:"金属"},{kind:"人物",name:"粉色荷花裙",radii:[9,7,5,3,5,4],color:"粉",detail:"花瓣",finish:"水晶"},{kind:"人物",name:"银色收腰长袍",radii:[9,7,5,3,5,4],color:"银",detail:"花瓣",finish:"金属"},{kind:"动物",name:"橙色狐狸，圆肚细颈",radii:[9,7,5,3,5,4],color:"橙",detail:"花瓣",finish:"金属"},{kind:"动物",name:"白色猫咪",radii:[9,7,5,3,5,4],color:"白",detail:"花瓣",finish:"金属"},{kind:"动物",name:"金色小狗",radii:[9,7,5,3,5,4],color:"金",detail:"花瓣",finish:"金属"},{kind:"动物",name:"银灰兔子",radii:[9,7,5,3,5,4],color:"银",detail:"花瓣",finish:"绒毛"},{kind:"建筑",name:"蓝色流线尖塔",radii:[9,6,4,3,2,1],color:"蓝",detail:"流苏",finish:"金属"},{kind:"建筑",name:"紫色洋葱圆顶",radii:[9,6,4,3,2,1],color:"紫",detail:"花瓣",finish:"金属"},{kind:"建筑",name:"青色宝塔飞檐",radii:[9,6,4,3,2,1],color:"青",detail:"花瓣",finish:"金属"},{kind:"建筑",name:"红色锥形钟楼",radii:[9,6,4,3,2,1],color:"红",detail:"花瓣",finish:"金属"},{kind:"物件",name:"金色流苏提灯",radii:[9,6,4,3,2,1],color:"金",detail:"流苏",finish:"金属"},{kind:"物件",name:"蓝水晶花瓶",radii:[9,7,5,3,5,4],color:"蓝",detail:"花瓣",finish:"水晶"},{kind:"物件",name:"粉色莲花灯",radii:[4,7,8,7,5,3],color:"粉",detail:"花瓣",finish:"金属"},{kind:"物件",name:"银色魔法瓶",radii:[9,7,5,3,5,4],color:"银",detail:"花瓣",finish:"金属"}];function x_(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new be;l.morphTargetsRelative=o;let c=0;for(let u=0;u<i.length;++u){const f=i[u];let h=0,m=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const _ in f.attributes){if(!n.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+_+'" attribute exists among all geometries, or in none of them.'),null;r[_]===void 0&&(r[_]=[]),r[_].push(f.attributes[_]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const _ in f.morphAttributes){if(!s.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[_].length!==i[0].morphAttributes[_].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+_+'" morph attribute.'),null;a[_]===void 0&&(a[_]=[]),a[_].push(f.morphAttributes[_]),m++}if(m!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let _;if(e)_=f.index.count;else if(f.attributes.position!==void 0)_=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,_,u),c+=_}}if(e){let u=0;const f=[];for(let h=0;h<i.length;++h){const m=i[h].index;for(let _=0;_<m.count;++_)f.push(m.getX(_)+u);u+=i[h].attributes.position.count}l.setIndex(f)}for(const u in r){const f=Tc(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(const u in a){const f=a[u][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<f;++h){const m=[];for(let M=0;M<a[u].length;++M)m.push(a[u][M][h]);const _=Tc(m);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(_)}}}return l}function Tc(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const u=i[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;const f=u.isInterleavedBufferAttribute?tn:u.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}const a=new t(r),o=new pn(a,e,n);let l=0;for(let c=0;c<i.length;++c){const u=i[c];if(u.isInterleavedBufferAttribute){const f=l/e;for(let h=0,m=u.count;h<m;h++)for(let _=0;_<e;_++){const M=u.getComponent(h,_);o.setComponent(h+f,_,M)}}else a.set(u.array,l);l+=u.count*e}return s!==void 0&&(o.gpuType=s),o}const v_=new Float64Array(1);new Int32Array(v_.buffer);const Bi=Math.PI*2,M_={金:16759368,银:11782911,白:16774370,蓝:3565252,青:1617071,绿:5815156,紫:10247900,粉:15892648,红:12598352,橙:15429937,黑:2498617,棕:8737331};function Fi(i,t,e,n,s,r=0,a=!1){const o=new Bo(i.map((m,_)=>new Nt(m,t*_/(i.length-1)))),l=[],c=[],u=a?32:64,f=a?14:32;o.getPoints(f).forEach(({x:m,y:_},M)=>{for(let d=0;d<u;d++){const p=Bi*d/u,x=e*m*(1+s*Math.cos(n*p+r*M/f));l.push(Math.cos(p)*x,_,Math.sin(p)*x);const w=M*u+d,v=M*u+(d+1)%u;M&&c.push(w-u,w,v,v,v-u,w-u)}});const h=new be;return h.setAttribute("position",new re(l,3)),h.setIndex(c),h.computeVertexNormals(),h}function S_({scene:i,group:t,shape:e,put:n,ball:s,ink:r,white:a,gold:o,glow:l,moving:c,rng:u,text:f,heights:h,flying:m,compact:_}){const M=[],d=new nn({color:16762999,metalness:.52,roughness:.23,emissive:5580808}),p=(b,D=.44)=>new nn({color:b,roughness:D,side:un});function x(b,D=null){const z=__.filter(B=>B.kind===b),C=z[D??Math.floor(u()*z.length)],V=new qt(M_[C.color]).offsetHSL((u()-.5)*.045,0,0);return{...C,color:V,fold:6+Math.floor(u()*8),curve:C.radii.map(B=>B/9*(.91+u()*.18))}}const w=(b,D,z,C=d,V=.012)=>{const B=n(b,new ue(new Ne(D,V,8,44),C),0,z);return B.rotation.x=Math.PI/2,B};function v(b,D,z,C){const V=new uu(D.map(B=>new q(...B)));return n(b,new ue(new Go(V,18,z,7),C))}function T(b,D){const z={p:b,name:D,energy:0};return M.push(z),z}function S(b,D){const z=/紫色|紫裙/.test(f)?0:/粉色/.test(f)?2:null,C=x("人物",z),{color:V,curve:B,fold:F}=C,H=/魔女|魔法师|巫师|女巫|星术师/.test(D),J=/公主|王子|国王|女王/.test(D),I=/探险家|旅人|水手/.test(D),Z=/精灵/.test(D);H&&V.set(5719725),J&&V.set(12337516),I&&V.set(3437690),Z&&V.set(4832412);const ht=p(V,C.finish==="金属"?.3:.56),ct=p(/奶奶|爷爷|老人/.test(D)?13222869:3482423),Pt=p(16762777),rt=p(16157831),ft=t(b,0,1.5,0),At=T(b,D);if(H){e(ft,s,ht,0,.263,-.04,.52,.052,.46),n(ft,new ue(Fi([1,.85,.57,.43,.2,.012],.67,.316,8,.04),ht),0,.245,-.04).rotation.z=.19,w(ft,.29,.348,d,.027),e(ft,new Me(.071),o,-.13,.916,-.04,1,1.62,1);const tt=t(b,.58,.15,.18);e(tt,new De(.025,.034,1.59,7),d,0,.72,0,1);const $=e(tt,new Me(.13),o,0,1.64,0,1,1.55,1);l($,9559807,1.13,0,.82),c.push(bt=>{$.rotation.y=bt,tt.position.y=.19+.06*Math.sin(bt*2)})}else if(J){w(ft,.235,.286,d,.039);for(let tt=0;tt<9;tt++){const $=tt*Bi/9;e(ft,new Bn(.076,.202,5),d,Math.sin($)*.23,.38,Math.cos($)*.23,1,tt%3?1:1.47,1)}e(ft,new Me(.063),o,0,.352,.281,1,1.44,1)}else if(I)e(ft,s,ht,0,.222,0,.42,.044,.39),e(ft,s,ht,0,.281,0,.291,.164,.284),w(ft,.288,.301,d,.021),e(b,s,ct,0,.881,-.235,.308,.331,.183);else if(Z){for(const tt of[-1,1])e(ft,s,Pt,.294*tt,.01,0,.064,.174,.064).rotation.z=-tt*.95,e(ft,s,d,.357*tt,.1,0,.022);w(ft,.24,.433,o,.012)}const k=[.44,.37,.275,.172,.196,.15].map((tt,$)=>tt*(.75+.32*B[$])),U=.34+u()*.13;n(b,new ue(Fi(k,1.22-U,1,F,.076,1.8),ht),0,U),w(b,k[0],U+.01,d,.019),w(b,k[3]+.012,U+(1.22-U)*.6,d,.029),e(b,s,Pt,0,1.236,0,.093,.13,.092),e(ft,s,Pt,0,0,0,.26,.274,.246),e(ft,s,ct,0,.066,-.068,.302,.285,.265);for(let tt=-4;tt<=4;tt++){const $=tt*.285;e(ft,s,ct,.232*Math.sin($),.184+.027*Math.sin(tt),.218*Math.cos($),.077,.108+.03*Math.cos(tt),.06).rotation.z=.39}const X=[],st=[];for(const tt of[-1,1]){const $=tt;e(ft,s,ct,$*.245,.01,.04,.062,.193,.11),e(ft,s,ct,$*.237,.221,-.086,.118,.118,.118),e(ft,s,d,$*.25,-.14,.106,.025,.047,.025),st.push(e(ft,s,r,$*.103,.001,.226,.035,.05,.023)),e(ft,s,a,$*.095,.019,.246,.011),e(ft,s,rt,$*.147,-.062,.196,.042,.019,.013),v(ft,[[.065*$,.079,.233],[.108*$,.091,.218],[.144*$,.078,.199]],.009,ct);const bt=t(b,$*.173,1.158,0);e(bt,s,ht,0,-.061,0,.107,.125,.107),e(bt,s,Pt,0,-.279,0,.055,.185,.056),w(bt,.058,-.39,d,.011),e(bt,s,Pt,0,-.47,0,.06,.083,.053),e(bt,s,Pt,.044,-.455,.029,.03,.048,.026);const _t=t(b,$*.102,.57,0);e(_t,s,a,0,-.26,0,.075,.275,.077),e(_t,s,ht,0,-.504,.034,.094,.072,.139),e(_t,s,d,0,-.48,.144,.043,.027,.025),X.push({arm:bt,leg:_t,sign:tt});for(let vt=0;vt<5;vt++){const ot=vt*Bi/5;e(ft,s,vt%2?o:ht,$*.217+Math.cos(ot)*.042,.178+.043*Math.sin(ot),.186,.034,.032,.027)}}v(ft,[[-.039,-.084,.231],[0,-.097,.232],[.039,-.084,.231]],.007,p(11289675)),w(b,.171,1.202),e(b,new Me(.054),o,0,1.12,.202,1,1.4,1);for(let tt=0;tt<F;tt++){const $=Bi*tt/F;e(b,new Me(.028),o,Math.sin($)*k[0],U-.024,Math.cos($)*k[0],1,1.55,1)}if(Z||m||C.detail==="羽翼")for(const tt of[-1,1])for(let $=0;$<6;$++){const bt=e(b,s,p($%2?16768957:16774655),tt*(.38+$*.029),.83+$*.07,-.21,.085,.34+$*.036,.046);bt.rotation.z=tt*(-1.99+$*.23)}return c.push(tt=>{ft.rotation.z=.05*Math.sin(tt*1.5)+At.energy*.26,ft.rotation.y=.12*Math.sin(tt*.9),st.forEach($=>$.scale.y=.05*(Math.cos(tt*2+1.3)>.996?.14:1))}),{limbs:X,state:At}}function g(b,D,z){const C=/狐/.test(b),V=/兔/.test(b),B=/狗|犬/.test(b),F=x("动物",C?0:B?2:V?3:1),H=p(/白/.test(b)?16774107:/黑/.test(b)?3156288:/橘|橙/.test(b)?14846526:F.color,.86),J=p(16773849),I=p(16160662),Z=[0,1.62,-.75][D],ht=[-1,-2.35,-3.76][D],ct=/睡|打盹/.test(z),Pt=/跳|蹦/.test(z),rt=/跑|追/.test(z),ft=t(i,Z,0,ht),At=t(ft,0,1.07,.05),k=T(ft,b);n(ft,new ue(Fi(F.curve.map((X,st)=>[.24,.35,.37,.315,.24,.175][st]*(.74+.42*X)),.87,1,F.fold,.018),H),0,.06),e(ft,s,J,0,.49,.256,.196,.314,.117),e(At,s,H,0,0,0,.468,.389,.394);for(const X of[-1,1]){const st=t(At,.305*X,.235,0);st.rotation.z=X*(B?-2.78:-.26);const tt=V?.75:B?.43:C?.405:.295;for(const $ of[!1,!0]){const bt=Fi(B?[.65,1,.89,.03]:V?[.55,1,.79,.01]:[1,.81,.48,.01],tt*($?.7:1),$?.091:.15,6,.016),_t=n(st,new ue(bt,$?I:H),0,.012,$?.082:0);_t.scale.z=.63}if(e(At,s,J,X*.092,-.092,.344,.147,.104,.091),e(At,s,r,X*.17,.019,.366,.068,.089,.04),e(At,s,a,X*.154,.05,.402,.019),e(At,s,I,X*.277,-.075,.313,.058,.026,.022),e(ft,s,J,X*.19,.12,.29,.145,.105,.164),!B&&!V)for(let $=0;$<3;$++)v(At,[[X*.148,-.1,.424],[X*.33,-.098+$*.026,.419],[X*.54,-.141+$*.06,.394]],.004,a)}e(At,s,r,0,-.058,.446,.05,.035,.034);const U=t(ft,.227,.16,-.16);v(U,[[0,0,0],[.31,.14,.01],[.49,.53,.01],[.37,.78,0]],C?.173:.083,H),e(U,s,J,.37,.78,0,C?.169:.086),w(ft,.265,.743,d,.03),e(ft,s,o,0,.67,.298,.064),c.push(X=>{ft.position.x=Z+(rt?Math.sin(X*1.8)*1.2:0),ft.position.z=ht+(rt?Math.cos(X*1.8)*.66:0),ft.position.y=(Pt||rt?Math.abs(Math.sin(X*4))*(Pt?.54:.14):0)+(m?4.24+.14*Math.sin(X):h(ft.position.x,ft.position.z))+k.energy*.4,At.rotation.z=.091*Math.sin(X*1.44)+k.energy*.36;const st=ct?1-k.energy:0;At.rotation.x=st*.56+k.energy*.21,ft.scale.y=1-st*.41+Math.sin(X*2)*.015,U.rotation.z=Math.sin(X*(B?6:2)+k.energy*3)*(.24+.52*k.energy),ft.rotation.y=.19*Math.sin(X)})}function y(b,D,z,C){const V=t(i,b,h(b,D)-.24,D),B=x("建筑",C%4),F=.78+u()*.61,H=C%2?8:12,J=p(new qt(6574474).lerp(B.color,.2)),I=p(B.color.clone().multiplyScalar(.6)),Z=new De(F,F*1.1,z,H);n(V,new ue(Z,J),0,z/2);const ht=B.curve.map((k,U)=>k*[1,.95,.72,.6,.44,.2][U]+(C%4===1?Math.sin(U*.63)*.35:0)),ct=z+F*2.14;n(V,new ue(Fi(ht,F*2.14,F*1.26,H,.056,0,_),I),0,z),e(V,new Me(.12),o,0,ct,0,1,2.8,1);const Pt=[],rt=[];for(let k=0;k<Math.floor(z);k++)for(let U=0;U<8;U++){const X=Bi*(U+.5)/8,st=new Fo(.105,.32,_?1:3,_?4:6);st.translate(Math.sin(X)*F*(1.075-k*.1/z),k+.6,Math.cos(X)*F*(1.075-k*.1/z)),rt.push(st)}for(const k of[.36,z-.25,z,z+.12])Pt.push(new Ne(F*(k<1?1.1:1.055),.041,_?4:6,_?18:32).rotateX(Math.PI/2).translate(0,k,0));for(const[k,U]of[[Pt,d],[rt,o]])n(V,new ue(x_(k),U)),k.forEach(X=>X.dispose());const ft=T(V,"星塔"),At=l(V,16759648,2.9,ct,.46);c.push(k=>At.material.opacity=.38+.14*Math.sin(k+C)+ft.energy)}function N(){const b=x("物件",/灯/.test(f)?0:/花瓶/.test(f)?1:3),D=t(i,1.66,m?5.12:1.43,-.32),z=T(D,/灯/.test(f)?"愿灯":"星瓶"),C=new Vf({color:b.color,emissive:b.color,emissiveIntensity:.42,roughness:.15,clearcoat:1,transparent:!0,opacity:.65,side:un});n(D,new ue(Fi(b.curve,.62,.31,b.fold,.145,2),C),0,-.31);for(const B of[-1,1])w(D,.31*b.curve[B<0?0:5],.31*B,d,.022);e(D,new Me(.119),o,0,0,0,1,1.65,1);const V=l(D,b.color,1.96,0,.65);v(D,[[-.14,.29,0],[-.17,.47,0],[0,.59,0],[.17,.47,0],[.14,.29,0]],.015,d);for(let B=0;B<6;B++){const F=Bi*B/6,H=.3*b.curve[0];e(D,new Me(.04),d,H*Math.sin(F),-.38,H*Math.cos(F),1,2.5,1)}c.push(B=>{D.rotation.y=B*.63+z.energy*3,D.position.y=(m?5.1:1.42)+.095*Math.sin(B),V.material.opacity=.58+.21*Math.sin(B*2)+z.energy})}return{person:S,animal:g,tower:y,relic:N,register:T,targets:M}}const ci=Math.PI*2;function y_(i,t,e,n,s=!1){const r=new Do,a=f_(i.text+$u(i.text)),o=a.text,l=i.plan,c=Qu(o,l),u=l?[...l.places,...l.objects,...l.events,l.mood,l.action,o].join(" "):o,f=O=>O.test(u),h=f(/樱花|桃花|秋天|枫叶|落叶/),m=f(/灯塔|海|鲸|船|潜水|游泳|沙滩|湖|水面|河流|水下|大水/),_=h||f(/鹿|神社|木屋|树|森|林|花|草|山|公园|猫|狗|兔|狐狸/),M=f(/雪|冰川|冬天/),d=f(/城|宫殿|塔楼|学校|街|楼|家|房|村|车站|小镇|教室/),p=c||f(/飞|云端|天空|宇宙|星空|太空/),x=f(/雨|风暴/),w=f(/落日|夕阳|晚霞|黄昏|日出|火焰/),v=f(/黑暗|害怕|逃|追赶|恐怖|噩梦|焦虑|紧张|恐惧|不安/),T=new qt(h?"#ff97c9":w?"#ff9969":M?"#a6e9ff":v?"#da5985":i.hue),S=new qt(h?"#ffaccb":w?"#ff9261":v?"#8e477e":_?"#81d8cb":m?"#68bfff":"#c28aff").lerp(T,.22),g=t()*30;r.fog=new As(S,.032);const y=O=>new nn({color:O,roughness:.62}),N=O=>new Ae({color:O});function b(O,W,A=0,G=0,et=0){return W.position.set(A,G,et),O.add(W),W}const D=(...O)=>b(O[0],new Le,...O.slice(1)),z=new Gn,C=new Ze(1,s?14:24,s?10:16),V=new Ts(1),B=new Bn(1,1,9);function F(O,W,A,G,et,P,K,it=K,at=K){const Et=b(O,new ue(W,A),G,et,P);return Et.scale.set(K,it,at),Et}const H=N(16770976),J=N(16775137),I=y(1381938),Z=y(4405873),ht=y(M?13171455:2583668);r.add(new Wo(16772863,10060478,1.22));const ct=b(r,new Dr(16768693,2.35),-8,14,6);ct.castShadow=!0,Object.assign(ct.shadow.camera,{left:-16,right:16,bottom:-16,top:16,near:.3,far:45}),ct.shadow.camera.updateProjectionMatrix(),ct.shadow.mapSize.set(1024,1024),ct.shadow.normalBias=.026,ct.shadow.bias=-35e-5,b(r,new Dr(T,2.25),4,4,-7);const Pt=b(r,new Qf(16759399,0,5),0,0,0),rt={value:0},ft=new mn({side:We,depthWrite:!1,uniforms:{clock:rt,base:{value:S},light:{value:T},seed:{value:g}},vertexShader:`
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
 }`}),At=F(r,new Ze(1,64,32),ft,0,0,0,54),k=n(r,4800,42,32,16775935,.14,t),U=F(r,C,J,-5,8,-25,3.15);e(U,T,4.8,0,.85);const X=(O,W)=>m?0:Math.sin(O*.33+g)*Math.cos(W*.41)*.53+.25*Math.sin(W*.68+O*.15),st=new $n(86,86,s?80:148,s?80:148);st.rotateX(-Math.PI/2);const tt=st.attributes.position;for(let O=0;O<tt.count;O++)tt.setY(O,X(tt.getX(O),tt.getZ(O)));st.computeVertexNormals();const $=y(M?11131642:_?1393746:4206693),bt=new mn({uniforms:{clock:rt,base:{value:S}},vertexShader:`
 varying vec3 v;uniform float clock;void main(){v=position;v.y=.06*sin(v.x*1.7+clock)+.07*cos(v.z*2.-clock);gl_Position=projectionMatrix*modelViewMatrix*vec4(v,1.);}`,fragmentShader:`
 varying vec3 v;uniform float clock;uniform vec3 base;
 void main(){vec3 n=normalize(cameraPosition-v);float d=length(cameraPosition-v);
 float wave=sin(16.*v.z+clock+2.*sin(v.x*2.+clock+v.z)+sin(8.*v.x+v.z*9.)+sin(v.x*14.-v.z*17.+clock));
 float b=pow(max(dot(normalize(-n.xz),normalize(vec2(-5.,-25.)+vec2(wave*3.,0.))),0.),75.);
 vec3 col=mix(vec3(.006,.028,.115),base,.08+.042*wave+.56*exp(-.26*d)+smoothstep(4.,45.,d)*.9);
 col+=vec3(1.,.78,.55)*b*smoothstep(.25,1.,wave)*smoothstep(2.,12.,d);
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 }`});b(r,new ue(st,m?bt:$)).receiveShadow=!0;const _t=new Fe;function vt(O,W,A,G){const et=b(r,new Lr(O,W,s?Math.ceil(A*(A>800?.38:A>=120?.73:1)):A));for(let P=0;P<A;P++)G(_t,P),_t.updateMatrix(),P<et.count&&et.setMatrixAt(P,_t.matrix);return et}vt(B,Z,64,(O,W)=>{const A=W*ci/64,G=26+t()*10,et=4+t()*12;O.position.set(Math.cos(A)*G,-1,Math.sin(A)*G),O.scale.set(4+t()*5,et*2,6)});const ot=[];if(_||M||!m&&!d&&!p){for(let O=0;O<245;O++){const W=t()*46-23,A=t()*46-23;if(Math.abs(W)<3||Math.hypot(W,A-4)<5)continue;const G=1+t()*4;h&&Math.abs(W)<3.2+.65*G&&A>-12&&A<7||f(/木屋|风车|雪夜/)&&Math.hypot(W-2.5,A+6)<5||ot.push([W,X(W,A)-.2,A,G])}vt(z,I,ot.length,(O,W)=>{const[A,G,et,P]=ot[W];O.position.set(A,G+P*.26,et),O.scale.set(.16,P*.9,.16)}),vt(h?new Ts(1):B,h?y(f(/枫叶|秋天|落叶/)?15297323:16753103):M?y(13493758):ht,ot.length*3,(O,W)=>{const[A,G,et,P]=ot[Math.floor(W/3)],K=W%3;O.position.set(A,G+P*(.46+.22*K),et),O.scale.setScalar(P*(.28-K*.045)),O.scale.y=P*.56,h&&(O.position.x+=Math.sin(W*3.7)*.38*P,O.position.y=G+P*(.67+K*.13),O.scale.set(.37*P,.26*P,.34*P))})}const Rt=[],gt=[];let Mt=0;const Lt=f(/快乐|开心|温馨|温暖|喜悦|幸福|兴奋|愉悦/),Ht=f(/平静|宁静|安详|思念|想念|怀念/);Lt&&S.lerp(new qt("#ffc584"),.42),Ht&&T.lerp(new qt("#9fdfff"),.36);const Wt=[...a.people,...(l==null?void 0:l.people)||[]],Xt=S_({scene:r,group:D,shape:F,put:b,ball:C,ink:I,white:J,gold:H,glow:e,moving:Rt,rng:t,text:o,heights:X,flying:c,compact:s});f(/灯笼|提灯|灯盏|魔法瓶|花瓶|水晶瓶|愿灯|一盏|神灯/)&&Xt.relic(),g_({scene:r,group:D,shape:F,ball:C,box:z,cone:B,ink:I,gold:H,white:J,heights:X,material:y,lit:N,glow:e,moving:Rt,rng:t,text:o,art:Xt,compact:s,batch:vt,flying:c});for(const[O,W]of[...new Set(Wt)].filter(A=>A&&!/^(无|自己|我|没有|未知)$/.test(A)).slice(0,4).entries()){const A=a.action(W),G=/追逐|奔跑|跑步|追赶|逃跑/.test(A),et=/跳舞|起舞|旋转/.test(A),P=/跳跃|蹦跳|跳起来/.test(A),K=/低头|鞠躬|哭|点头/.test(A),it=D(r),{limbs:at,state:Et}=Xt.person(it,W);/小孩|孩子|小朋友/.test(W)&&it.scale.setScalar(.73);const yt=(O%2?1:-1)*((s?1.14:1.65)+Math.floor(O/2)*1.4),Ot=-1-O*.8;Rt.push(pt=>{const Bt=Math.sin(pt*(G?7:2)+O),wt=yt+(G?1.5*Math.sin(pt):0);it.position.set(wt,c?4.15+.32*Math.sin(pt+O):X(wt,Ot),Ot),(P||et)&&(it.position.y+=Math.abs(Math.sin(pt*3.1))*(P?.46:.15)),it.rotation.x=K?.27+.22*Math.sin(pt*2.5):0,it.rotation.z=et?.12*Math.sin(pt*3):0,it.rotation.y=et?pt*1.5:-yt*.23;for(const{arm:Ct,leg:Zt,sign:oe}of at)Ct.rotation.z=oe===1&&(/挥手|招手/.test(A)||Et.energy>.08)?2.54+.42*Math.sin(pt*5):oe*(c?1.42:et?1.8+Bt*.55:.27),Ct.rotation.x=oe*Bt*(G?.78:.1),Zt.rotation.x=-oe*Bt*(G?.76:.09)}),e(it,16768407,1.3,1.25,.22)}if(c){for(let G=0;G<7;G++){const et=G*ci/7,P=D(r,Math.sin(et)*12,5+Math.sin(et*.5)*6,-Math.cos(et)*12);P.rotation.y=-et,gt.push(P);for(const K of[1.86,2.01])b(P,new ue(new Ne(K,.022,8,80),K<2?H:J));for(let K=0;K<12;K++){const it=ci*K/12,at=F(P,new Me(.08),J,Math.sin(it)*1.935,Math.cos(it)*1.935,0,1,K%3?1:2.8,1);at.rotation.z=-it,(!s||K%3===0)&&e(at,T,.93,0,.63)}Rt.push(K=>P.rotation.z=K*.16+G)}const O=N(16772863);O.transparent=!0,O.opacity=.062,O.depthWrite=!1;const W=Array.from({length:24},()=>[t()*44-22,1+t()*10,t()*44-22]);vt(new Ze(1,9,6),O,120,(G,et)=>{const[P,K,it]=W[Math.floor(et/5)];G.position.set(P+et%5-2,K+t()*.6,it+t()),G.scale.set(1.3+t(),.5+t()*.48,1.2)});const A=D(r);for(let G=0;G<9;G++){const et=D(A,t()*11-5,6+t()*2,-7-t()*6);for(const P of[-1,1]){const K=D(et);F(K,C,J,P*.21,0,0,.245,.025,.091),Rt.push(it=>K.rotation.z=P*(.26+.7*Math.sin(it*4+G)))}}Rt.push(G=>{A.rotation.y=G*.12,A.position.y=Math.sin(G*.6)*1.4})}if(f(/灯|思念|心愿|愿望|怀念|庙|古镇|节日|烟火|烟花/))for(let O=0;O<24;O++){const W=D(r,t()*26-13,0,t()*26-13),A=t()*7+2;F(W,new De(.17,.11,.39,8),H,0,0,0,1),F(W,z,I,0,-.2,0,.21,.022,.21),e(W,16750402,2.4,0,.7),Rt.push(G=>W.position.y=A+Math.sin(G*.54+O)*.64)}if(f(/火车|列车|地铁|车厢|铁轨/)){const O=D(r);for(let W=0;W<5;W++){const A=D(O,(W-2)*3,0,0);F(A,z,y(8926030),0,.91,0,2.92,1.35,1.4),F(A,z,I,0,1.6,0,3.01,.14,1.53);for(const G of[-.95,0,.95])F(A,z,H,G,1.12,0,.57,.48,1.42);for(const G of[-.91,.91])F(A,C,I,G,.27,0,.29,.29,.77)}Rt.push(W=>O.position.set((W*2+25)%50-25,c?5:.4,-6))}function Y(O,W,A,G){if(c&&Math.hypot(O,A-4)<6)return;const et=D(r,O,W,A);F(et,B,Z,0,-G*.54,0,G,G*1.3,G).rotation.z=Math.PI,F(et,V,ht,0,0,0,G*1.06,G*.23,G*1.06),Rt.push(P=>et.position.y=W+.25*Math.sin(P*.5+O))}if(p||!_&&!d&&!m)for(let O=0;O<14;O++)Y((t()-.5)*38,4+t()*8,(t()-.5)*36,.65+t()*1.8);if(d)for(let O=0;O<15;O++)Xt.tower((O%2?1:-1)*(4+t()*5),12-O*1.9,2+t()*6,O);if(f(/城堡|宫殿|古堡/)){Xt.tower(0,-15,9,0);for(const O of[-1,1])Xt.tower(O*2.1,-14,6,1)}if(f(/鲸|鱼|海豚/)){const O=D(r),W=Xt.register(O,"星鲸"),A=new nn({color:8709887,emissive:3579903,emissiveIntensity:.8});for(let it=0;it<54;it++){const at=t()*3.45-1.75,Et=t()*2.4+.23,yt=Math.sqrt(1-(at/2.35)**2);F(O,C,A,at,.89*yt*Math.sin(Et),.939*yt*Math.cos(Et),.012+t()*.021)}const G=n(O,200,1.62,.84,10087167,.091,t);G.position.y=.26;const et=y(3701428),P=y(12774906);F(O,C,et,0,0,0,2.35,.88,.93),F(O,C,P,-.25,-.31,0,1.94,.61,.84),F(O,C,et,1.95,.14,0,1.54,.42,.44).rotation.z=.23;const K=D(O,3.25,.49,0);for(const it of[-1,1])F(K,C,et,.15,0,it*.66,.55,.12,1).rotation.y=it*.5,F(O,C,et,.1,-.37,it*.99,.53,.14,.94).rotation.z=-.37,F(O,C,I,-1.34,-.08,it*.764,.089),F(O,C,J,-1.37,-.06,it*.84,.024);for(let it=0;it<16;it++)F(O,C,J,t()*2-1,.87,t()*.13-.065,.023);Rt.push(it=>{O.position.set(Math.sin(it*.23)*5,(c?5.4:2.48)+W.energy+Math.sin(it*.65)*.68,-4+Math.cos(it*.23)),O.rotation.set(.27,it*.23+.35,.1*Math.cos(it)),K.rotation.z=.36*Math.sin(2*it)})}if(a.animals.forEach((O,W)=>Xt.animal(O,W,a.action(O))),f(/船|帆/)){const O=D(r,-3.5,0,-4);F(O,V,Z,0,.1,0,1.4,.42,.64),F(O,z,I,0,1.24,0,.07,2.5,.07),F(O,B,J,.35,1.48,0,.74,1.88,.1),Rt.push(W=>O.rotation.z=.09*Math.sin(W))}if(!m&&!M&&(_||f(/花|草|花园/))){let W=function(){return new nn({color:16757983,emissive:7481687})};const O=Array.from({length:840},()=>{const A=t()*32-16,G=t()*32-16;return[A,X(A,G),G,.14+t()*.29]});vt(new Bn(.014,1,4),ht,O.length,(A,G)=>{const[et,P,K,it]=O[G];A.position.set(et,P+it*.48,K),A.scale.set(1,it,1)}),vt(new Cs(1),W(),O.length*5,(A,G)=>{const[et,P,K,it]=O[Math.floor(G/5)],at=G*ci/5;A.position.set(et+Math.sin(at)*.048,P+it,K+Math.cos(at)*.048),A.scale.set(.036,.038,.064),A.rotation.set(-.38,at,0,"YXZ")}),vt(V,H,O.length,(A,G)=>{const[et,P,K,it]=O[G];A.position.set(et,P+it+.026,K),A.rotation.set(0,0,0),A.scale.setScalar(.032)}),vt(new Bn(1,1,3),ht,6200,A=>{const G=t()*32-16,et=t()*32-16,P=.06+t()*.23;A.position.set(G,X(G,et)+P*.4,et),A.rotation.set(0,t()*ci,.3),A.scale.set(.025,P,.024)})}const ee=n(r,1700,26,13,x?11787519:16770202,M?.17:.092,t);(x||M)&&Rt.push(O=>{const W=ee.geometry.attributes.position;for(let A=0;A<W.count;A++)W.setY(A,(A*1.618+13-O*(x?4:.67)%13)%13);W.needsUpdate=!0});const jt=i.text.split(/[，。！？、；,!?\n]+/).map(O=>O.trim()).filter(Boolean).flatMap(O=>O.match(/.{1,26}/gu)||[]).slice(0,8);jt.length||jt.push(i.title);function te(O){const W=b(O,new ue(new Ne(.25,.009,8,36),H));W.rotation.x=.56}let Tt=null;const ce=jt.map((O,W)=>{const A=W*ci/jt.length+.2,G=6+W%3*2,et=Math.sin(A)*G,P=4-Math.cos(A)*G,K=c?5+W%4*2.3:X(et,P)+1.35,it=F(r,new Me(.14),H,et,K,P);return it.scale.set(1,1.75,1),e(it,16760160,1.25,0,1),te(it),Rt.push(at=>{it.rotation.y=at,it.position.y=K+.15*Math.sin(at+W)}),it});if(r.traverse(O=>{!s&&O.isMesh&&O.material.isMeshStandardMaterial&&(O.castShadow=!0,O.receiveShadow=!0)}),s&&!m&&!c){const O=new mn({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 p;void main(){p=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 p;void main(){gl_FragColor=vec4(.015,.009,.065,.49*(1.-smoothstep(.0,.49,length(p))));}"}),W=new $n(1.5,1.2);for(const A of Xt.targets){if(/星鲸|夜枭|猫头鹰|星塔|灯塔|小屋|鸟居|星瓶|愿灯/.test(A.name))continue;const G=b(r,new ue(W,O));G.rotation.x=-Math.PI/2,Rt.push(()=>{const{x:et,z:P}=A.p.position;G.position.set(et,X(et,P)+.045,P),G.rotation.order="YXZ",G.rotation.x=-Math.PI/2-Math.atan(X(et,P+.5)-X(et,P-.5)),G.rotation.y=Math.atan(X(et+.5,P)-X(et-.5,P))})}}const zt=n(r,172,1,1,16768135,.16,t);zt.visible=!1;let Yt=-1/0,L=null;function E(O,W){Yt=W,zt.position.copy(O),Pt.position.copy(O),Pt.position.y+=.44}const nt=m_({d:i,story:a,art:Xt,scene:r,group:D,put:b,shape:F,glow:e,sparks:n,heights:X,flying:c,gold:H,white:J,burst:E}),St=new Set;let Q="",dt=0;return{scene:r,flying:c,quest:nt,touch(O,W,A){var P;const G=O.intersectObjects(Xt.targets.map(K=>K.p),!0).find(K=>K.object.isMesh);if(!G)return;let et=G.object;for(;et&&et.parent!==r;)et=et.parent;if(L=Xt.targets.find(K=>K.p===et),!!L){if(nt.nearby&&((P=nt.step)==null?void 0:P.target)===L){nt.act(A);return}!/塔|小屋|鸟居|灯|星瓶/.test(L.name)&&!nt.locked&&nt.talk.chat(L.name,nt.step),Q="✧ "+Ye(L.name)+" · Spark activated",dt=W+1900,E(G.point,W),A(920)}},get passed(){return Mt},get nearest(){return Tt},update(O,W,A,G,et=0){rt.value=O,At.position.copy(W),k.rotation.y=O*.009;const P=Math.max(0,(A-Yt)/1350),K=Math.max(0,1-P);for(const pt of Xt.targets)pt.energy=Math.max(pt===L?K:0,Math.min(1,Math.max(0,((pt.reaction||0)-A)/1800)));zt.visible=P<1,zt.visible&&(zt.scale.setScalar(.12+P*1.7),zt.material.opacity=K,zt.rotation.y=P*2),Pt.intensity=K*3,!x&&!M&&(ee.rotation.y=O*.026,ee.position.y=.31*Math.sin(O*.64)),Rt.forEach(pt=>pt(O));const it=W.y;W.y=0,W.clampLength(0,20);const at=X(W.x,W.z)+1.6;W.y=c?Es.clamp(it,at,16):at,nt.update(O,W,A,et);for(const pt of gt){if(!pt.visible)continue;const Bt=pt.worldToLocal(W.clone());if(Math.abs(Bt.z)<.46&&Math.hypot(Bt.x,Bt.y)<1.86){pt.visible=!1,E(pt.position,A),Mt++,G(550+60*Mt),Q=Mt===7?"All seven gates lit":"Star gates · "+Mt+" / 7";const wt=Ta(i,"gate"+gt.indexOf(pt));wt&&(Q+=" · "+wt),dt=A+1800}}let Et=1/0;Tt=null,ce.forEach((pt,Bt)=>{if(St.has(Bt))return;const wt=W.distanceTo(pt.position);wt<1.85?(E(pt.position,A),St.add(Bt),pt.visible=!1,Q=[jt[Bt],Ta(i,"piece"+Bt)].filter(Boolean).join(" · "),dt=A+5500,G(680+Bt*50)):wt<Et&&(Et=wt,Tt=pt.position)});const yt=Tt?Math.atan2(Tt.x-W.x,W.z-Tt.z)+et:0,Ot="↑↗→↘↓↙←↖"[(Math.round(yt*8/ci)%8+8)%8];return[A<dt?"「"+Q+"」":St.size===jt.length?"All fragments found":Ot+"  Find a spark · "+Math.ceil(Et)+" m",St.size+" / "+jt.length]},dispose(){r.traverse(O=>{var W,A;(W=O.geometry)==null||W.dispose(),(A=O.material)==null||A.dispose(),O.isInstancedMesh&&O.dispose()}),ct.shadow.dispose(),$.dispose(),bt.dispose()}}}const b_=""+new URL("atlas-small-1HOPauSb.webp",import.meta.url).href,E_=""+new URL("atlas-CKfR4c88.webp",import.meta.url).href,Kn=Math.PI*2,Ie=i=>document.querySelector(i);function Ac(i){let t=17;for(const e of i)t=Math.imul(t,31)+e.charCodeAt(0)>>>0;return()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296}function T_(i,t,e,n,s,r,a){const o=new Qg({canvas:i,antialias:!0}),l=new Do,c=new qe(68,1,.04,65);l.background=new qt(1381440),l.fog=new As(2170960,.055);const u=c.position;u.set(0,1.56,t.length?-1:2);let f=(e==null?void 0:e.yaw)||0,h=(e==null?void 0:e.pitch)??(t.length?0:.28),m=(e==null?void 0:e.idx)||0,_=null;e&&u.copy(e.pos);const M=new AbortController,d=(A,G,et)=>A.addEventListener(G,et,{signal:M.signal}),p=matchMedia("(pointer:coarse), (max-width:700px)").matches;let x=p?1.25:1.6;function w(){o.setPixelRatio(Math.min(devicePixelRatio,x)),o.setSize(innerWidth,innerHeight),c.aspect=innerWidth/innerHeight,c.updateProjectionMatrix()}w(),d(window,"resize",w);function v(A,G,et,P=0,K=0,it=0){const at=new ue(G,et);return A.add(at),at.position.set(P,K,it),at}const T=A=>new Ae(A),S=new nn({color:16761964,metalness:.48,roughness:.25}),g=new nn({color:2433086});l.add(new Wo(16772607,11638271,1.6));const y=new Dr(16768687,2.6);y.position.set(3,5,3),l.add(y);function N(A,G,et,P=.015,K=S){const it=v(A,new Ne(G,P,8,80),K,0,et);return it.rotation.x=Math.PI/2,it}const b=new Jf().load(p?b_:E_,()=>{D[1].needsUpdate=!0}),D=[0,1].map(A=>{const G=A?b.clone():b;return G.colorSpace=Qe,G.repeat.x=.497,G.offset.x=A*.5+.001,G.anisotropy=4,G}),z=new $n(4.31,8.58),C=new De(.14,.19,8.6,12);for(let A=0;A<12;A++){const G=new Le;l.add(G),G.rotation.y=Kn*A/12;const et=D[+(A%3===0)];v(G,z,T({map:et,color:13024746}),0,4.29,-8),v(G,z,T({map:et,color:8879817}),0,-4.29,-8).scale.y=-1,v(G,C,g,2.14,4.3,-7.89);for(const P of[.22,7.98,8.4])v(G,new De(.25,.26,.12,12),S,2.14,P,-7.89)}v(l,new Wi(8.5,100),T({color:593193,transparent:!0,opacity:.77}),0,0).rotation.x=-Math.PI/2;for(const A of[1.2,1.32,3.21,3.28,4.75,4.83,7.5])N(l,A,.012,.01);for(let A=0;A<48;A++){const G=Kn*A/48,et=v(l,new Me(.08),S,Math.sin(G)*3.06,.018,Math.cos(G)*3.06);et.rotation.y=G,et.scale.set(.48,.12,A%4?1:3)}for(const A of[5.8,6.1,8.48])N(l,A===8.48?8:2.7,A,.045);const V=document.createElement("canvas");V.width=V.height=128;const B=V.getContext("2d"),F=B.createRadialGradient(64,64,0,64,64,64);F.addColorStop(0,"white"),F.addColorStop(.28,"#ffffff60"),F.addColorStop(1,"#ffffff00"),B.fillStyle=F,B.fillRect(0,0,128,128);const H=new bf(V);function J(A,G,et,P,K){const it=new vf(new nu({map:H,color:G,transparent:!0,opacity:K,blending:xs,depthWrite:!1}));return it.scale.setScalar(et),it.position.y=P,A.add(it),it}function I(A,G,et,P,K,it,at=Math.random){const Et=[];for(let pt=0;pt<G;pt++){const Bt=at()*Kn,wt=Math.sqrt(at())*et;Et.push(Math.sin(Bt)*wt,at()*P,Math.cos(Bt)*wt)}const yt=new be;yt.setAttribute("position",new re(Et,3));const Ot=new ru(yt,new Uo({color:K,size:it,map:H,transparent:!0,depthWrite:!1,blending:xs}));return A.add(Ot),Ot}const Z=I(l,2600,8,11,16768415,.073);I(l,2600,14,3,11656703,.12).position.y=8.5;const ht=[];for(let A=0;A<3;A++)N(l,1.25+A*.28,4.8,.019).rotation.set(.55+A*.9,A*1.7,.4);const ct=v(l,new Ze(.44,36,24),T({color:16772541}),0,4.8);J(ct,16759912,4,0,.83);for(let A=0;A<12;A++){const G=A*Kn/12,et=v(l,new Me(.1),T({color:16766090}),Math.sin(G)*2.7,5.94,Math.cos(G)*2.7);et.scale.y=1.7}function Pt(A,G){const et=Ac(A.id+A.text),P=G*Kn/12,K=new Le;l.add(K),K.position.set(Math.sin(P)*4,0,-Math.cos(P)*4);const it=new qt(A.hue).offsetHSL((et()-.5)*.12,0,-.09);for(const[Xe,gn,ti,gi,An]of[[.47,.56,.08,.16,g],[.22,.37,.48,.68,g],[.44,.22,.87,.17,S],[.46,.46,.98,.09,g]])v(K,new De(Xe,gn,gi,32),An,0,ti);for(const[Xe,gn]of[[.55,.065],[.47,.16],[.32,.4],[.245,.74],[.46,1.025]])N(K,Xe,gn);N(K,.34,1.03,.012,T({color:it}));const at=new Le;K.add(at),at.position.y=1.56;const Et=.24+et()*.105,yt=.85+et()*.42,Ot=et()*.13,pt=[[0,-.31],[.16,-.3],[Et,-.21],[Et+.028,-Ot],[Et,.08],[.12,.24],[.085,.29],[.09,.39]],Bt=new Bo(pt.map(([Xe,gn])=>new Nt(Xe,gn*yt))),wt=new zo(Bt.getPoints(44),48),Ct=new mn({transparent:!0,depthWrite:!1,uniforms:{tint:{value:it}},vertexShader:`
 varying vec3 N,V;
 void main(){vec4 p=modelViewMatrix*vec4(position,1.);N=normalMatrix*normal;V=-p.xyz;gl_Position=projectionMatrix*p;}`,fragmentShader:`
 varying vec3 N,V;uniform vec3 tint;
 void main(){vec3 n=normalize(N),v=normalize(V);float f=pow(1.-abs(dot(n,v)),2.);
 float s=pow(max(0.,dot(reflect(-v,n),normalize(vec3(-.6,.7,.3)))),28.);
 gl_FragColor=vec4(tint*(.52+f)+vec3(f*.85+s),.23+.73*f+.68*s);
 #include <colorspace_fragment>
 }`});v(at,wt,Ct);const Zt=v(at,new Cs(.084+et()*.04,0),new Wf({color:it,emissive:it,emissiveIntensity:.65,flatShading:!0})),oe=N(at,.177,0,.005);oe.rotation.z=et()*3,oe.rotation.x=et()*2,I(at,85,Et*.74,.34,16777215,.026,et).position.y=-.18,J(at,it,1.6,0,.48),J(at,it,.68,0,.95);const Ee=.39*yt;for(const Xe of[Ee,Ee-.085])N(at,.104,Xe,.019);v(at,new De(.083,.07,.112,20),S,0,Ee+.052),v(at,new Me(.058),T({color:it}),0,Ee+.15),N(at,.161,-.298*yt,.014);const sn=v(at,new Ze(.43,12,8),T({visible:!1}));sn.userData.i=G,ht.push({base:K,body:at,core:Zt,hit:sn,phase:et()*Kn})}const rt=Math.floor(m/12)*12;t.slice(rt,rt+12).forEach(Pt);const ft=new Le;l.add(ft);for(let A=0;A<36;A++){const G=Kn*A/36,et=2.5+Math.sin(7*G)*1.3,P=v(ft,new Me(.06),T({color:A%2?16768161:10091263}),Math.sin(G)*et,3.4+Math.cos(G*5)*.64,Math.cos(G)*et);P.scale.y=1.8,J(P,P.material.color,.78,0,.7)}const At=Ie("#help"),k=Ie("#focusDream"),U=Ie("#stick"),X=new Set,st=new Nt,tt=new gu,$=getComputedStyle(U).display!=="none";function bt(A){if(m=(A+t.length)%t.length,Math.floor(m/12)*12!==rt){a({idx:m,pos:new q(0,1.56,0),yaw:-m%12*Kn/12,pitch:0});return}_=ht[m-rt].base.position.clone().multiplyScalar(.51),_.y=1.56,s(460+m%12*24)}let _t=!1,vt,ot=null,Rt=null,gt,Mt=0;const Lt=Ie("#room"),Ht=Ie("#back");let Wt=null;const Xt=document.createElement("button");Xt.id="gate",Xt.textContent=Ye("✧ 伙伴家园");const Y=ju(Lt,Xt,t.length>0);function ee(){Wt==null||Wt.dispose(),Wt=null,Lt.classList.remove("visiting")}Xt.onclick=()=>{ot||Wt||Rt||(zt(),Y.close(),Lt.classList.add("visiting"),Wt=r_(Lt,o,J,I,n,s,ee,X,st,zt))};function jt(A){Y.close();const G=t[A],et=ht[A-rt];gt={idx:A,pos:u.clone(),yaw:f,pitch:h},_=null,zt(),L=null,o.shadowMap.enabled=!p,o.shadowMap.type=hs,ot=y_(G,Ac(G.id+G.text),J,I,p),vt=a_(Lt,ot.quest,s,()=>_t=!1);const P=et.body.getWorldPosition(new q),K=new qe(68,c.aspect,.04,80);if(K.position.set(0,ot.flying?5:1.6,c.aspect<.6?5.35:4),ot.flying){const yt=document.createElement("div");yt.id="flight",yt.innerHTML='<button aria-label="Up">↑</button><button aria-label="Down">↓</button>',Lt.append(yt);for(const[Ot,pt]of[...yt.children].entries()){const Bt=Ot?"lower":"raise";pt.onpointerdown=wt=>{pt.setPointerCapture(wt.pointerId),X.add(Bt)},pt.onlostpointercapture=()=>X.delete(Bt)}}const it=new dn(p?384:640,p?384:640),at=v(l,new Wi(1,64),T({map:it.texture,transparent:!0,depthTest:!1,fog:!1}));at.renderOrder=100,at.position.copy(P),Rt={begin:performance.now(),center:P,view:K,rt:it,portal:at,from:c.quaternion.clone(),to:null};const Et=c.clone();Et.lookAt(P),Rt.to=Et.quaternion,Lt.className="entering",Ht.textContent="‹ Museum",Ht.onclick=()=>a(gt),Ie("#add").textContent="Journal",Ie("#add").onclick=()=>r(G,gt),Ie(".heading").firstChild.textContent="✧　"+Ye(G.title)+"　✧",Ie(".heading div").textContent="",k.textContent="Follow light",k.onclick=()=>{if(G.id==="SKY"&&(ot.passed>=7||!ot.nearest))return a(gt);ot.quest.stop(),_t=!_t},i.setAttribute("aria-label","Dream world")}function te(){if(!Rt)return;const{rt:A,portal:G}=Rt;l.remove(G),G.geometry.dispose(),G.material.dispose(),A.dispose(),Rt=null}function Tt(A){const{begin:G,center:et,view:P,rt:K,portal:it,from:at,to:Et}=Rt,yt=n?1:Math.min(1,Math.max(0,(A-G)/2700)),Ot=yt*yt*(3-2*yt);u.lerpVectors(gt.pos,et,Ot*.982),c.quaternion.slerpQuaternions(at,Et,Math.min(1,Ot*3)),it.quaternion.copy(c.quaternion),it.scale.setScalar(.105+.32*Ot),it.material.opacity=Math.min(1,yt*4);const pt=c.aspect;P.aspect=pt,P.updateProjectionMatrix();const Bt=2*u.distanceTo(et)*Math.tan(c.fov*Math.PI/360),wt=it.scale.x*2/Bt;K.texture.repeat.set(wt/pt,wt),K.texture.offset.set(.5-wt/pt/2,.5-wt/2),ot.update(n?0:yt,P.position,A,s),o.setRenderTarget(K),o.render(ot.scene,P),o.setRenderTarget(null),o.render(l,c),(wt>Math.hypot(1,pt)||yt===1)&&(te(),f=h=0,u.copy(P.position),Mt=n?0:yt,Lt.className="dreaming",zt(),s(1046))}function ce(A){if(ot)return;const G=ht[A-rt];if(Math.hypot(u.x-G.base.position.x,u.z-G.base.position.z)>2.65){bt(A);return}s(880),jt(A)}Ie("#prev").onclick=()=>bt(m-1),Ie("#next").onclick=()=>bt(m+1),k.onclick=()=>t.length?ce(m):Ie("#add").click();for(const A of["#prev","#next"])Ie(A).hidden=t.length<2;d(window,"keydown",A=>{if(!document.querySelector("#friends,#islandLife[open]")){if(Wt){A.code==="Escape"?ee():X.add(A.code);return}if(A.code==="KeyE"&&t.length&&!A.repeat){ot&&!Rt?vt.activate():ce(m);return}if(ot&&A.code==="Escape"){a(gt);return}ot!=null&&ot.flying&&A.code==="Space"&&A.preventDefault(),X.add(A.code)}}),d(window,"keyup",A=>X.delete(A.code));function zt(){X.clear(),st.set(0,0),U.firstChild.style.transform=""}d(window,"blur",zt);function Yt(A){const G=U.getBoundingClientRect();st.set(A.clientX-G.left-48,A.clientY-G.top-48).clampLength(0,34),U.firstChild.style.transform="translate("+st.x+"px,"+st.y+"px)",st.divideScalar(34)}U.onpointerdown=A=>{U.setPointerCapture(A.pointerId),Yt(A)},U.onpointermove=A=>{U.hasPointerCapture(A.pointerId)&&Yt(A)},U.onlostpointercapture=()=>{st.set(0,0),U.firstChild.style.transform=""};let L;i.onpointerdown=A=>{L||(i.setPointerCapture(A.pointerId),Wt==null||Wt.start(A),L={x:A.clientX,y:A.clientY,id:A.pointerId,total:0})},i.onpointermove=A=>{if((L==null?void 0:L.id)!==A.pointerId)return;const G=A.clientX-L.x,et=A.clientY-L.y;if(L.total+=Math.hypot(G,et),L.x=A.clientX,L.y=A.clientY,Wt)return Wt.move(A,G,et,L.total);L.total>5&&(_=null,f-=G*.005,h=Es.clamp(h-et*.004,-1.18,1.4))},i.onpointercancel=A=>{A.pointerId===(L==null?void 0:L.id)&&(Wt==null||Wt.finish(!0),L=null)},i.onpointerup=A=>{if((L==null?void 0:L.id)!==A.pointerId)return;const G=L.total<6;if(L=null,Wt==null||Wt.finish(G),!G||Rt)return;if(Wt)return Wt.tap(A);if(tt.setFromCamera(new Nt(2*A.clientX/innerWidth-1,1-2*A.clientY/innerHeight),c),ot){ot.touch(tt,performance.now(),s);return}const et=tt.intersectObjects(ht.map(P=>P.hit),!1)[0];et&&ce(rt+et.object.userData.i)};let E=performance.now();const nt=new q,St=new q,Q=new q(0,1,0);let dt=0,O=0;function W(A){var Bt;const G=Math.min(.075,(A-E)/1e3);if(E=A,Wt)return Wt.frame(A);if(Rt){Tt(A);return}if(p&&!document.hidden&&(dt++,O+=G,dt===60)){const wt=O>2.25?Math.max(.85,x-.2):O<1.25?Math.min(1.25,x+.1):x;wt!==x&&(x=wt,w()),dt=O=0}const et=n?0:A*.001;Z.rotation.y=et*.018,ft.rotation.y=et*.038;const P=wt=>Number(X.has(wt)),K=P("ArrowLeft")-P("ArrowRight");if(f+=K*G*1.8,nt.set(P("KeyD")-P("KeyA")+st.x,0,P("KeyS")-P("KeyW")+P("ArrowDown")-P("ArrowUp")+st.y).clampLength(0,1),ot!=null&&ot.quest.talk.current){_t=!1,zt(),vt.update();const wt=u.clone(),Ct=c.quaternion.clone();ot.quest.frameSpeaker(c),o.render(ot.scene,c),u.copy(wt),c.quaternion.copy(Ct);return}if(ot){const wt=ot.flying?Math.sign(P("Space")+P("raise")-P("ShiftLeft")-P("ShiftRight")-P("lower")):0;(nt.lengthSq()||K||L||wt)&&(_t=!1,ot.quest.stop());const Ct=ot.quest.destination||(_t?ot.nearest:null);if(Ct){nt.subVectors(Ct,u),ot.flying||(nt.y=0);const gn=Math.atan2(-nt.x,-nt.z)-f;f+=Math.atan2(Math.sin(gn),Math.cos(gn))*(n?1:1-Math.exp(-G*5)),h*=Math.exp(-G*5);const ti=nt.length(),gi=ot.quest.destination?ot.quest.stopDistance:.6;u.addScaledVector(nt.normalize(),n?Math.max(0,ti-gi):Math.min(ti,G*4.4*ot.quest.boost))}else ot.flying&&(nt.applyAxisAngle(new q(1,0,0),h),wt&&(nt.y=wt)),u.addScaledVector(nt.applyAxisAngle(Q,f),G*(ot.flying?6.4:4.2));c.rotation.set(h,f,0,"YXZ"),Mt+=n?0:G;const[Zt,oe]=ot.update(Mt,u,A,s,f);vt.update(),(Zt.startsWith("「")||!ot.nearest)&&(_t=!1);const Ee=((Bt=t[m])==null?void 0:Bt.id)==="SKY"&&(ot.passed>=7||!ot.nearest);k.hidden=!Ee&&(!ot.nearest||Zt.startsWith("「"));const sn=Ee?"✧ My museum":_t?"Stop":"Follow light";k.textContent!==sn&&(k.textContent=sn),At.textContent!==Zt&&(At.textContent=Zt);const Xe=ot.flying?($?"Hold ↑ ↓ to fly":"Space up · Shift down")+"　"+u.y.toFixed(1)+" m　✦ "+oe+"　◎ "+ot.passed+"/7":"Fragments　"+oe;Ie(".heading div").textContent!==Xe&&(Ie(".heading div").textContent=Xe),o.render(ot.scene,c);return}if((nt.lengthSq()||K)&&(_=null),_){const wt=n?1:1-Math.exp(-G*5);u.lerp(_,wt);const Ct=Math.atan2(-_.x,-_.z)-f;f+=Math.atan2(Math.sin(Ct),Math.cos(Ct))*wt,h*=1-wt,u.distanceTo(_)<.01&&Math.cos(Ct)>.999&&(_=null)}else u.addScaledVector(nt.applyAxisAngle(Q,f),G*2.9);u.y=0,u.clampLength(0,7.35);for(const wt of ht)nt.subVectors(u,wt.base.position),nt.length()<.83&&u.copy(wt.base.position).add(nt.setLength(.83));u.y=1.56,c.rotation.set(h,f,0,"YXZ"),c.getWorldDirection(St);let it=.86;ht.forEach(({body:wt,base:Ct,core:Zt,phase:oe},Ee)=>{wt.position.y=1.56+.053*Math.sin(et*1.45+oe),wt.rotation.y=et*.47+oe,Zt.rotation.x=et+oe,nt.subVectors(Ct.position,u),nt.y=0;const sn=nt.normalize().dot(St);!_&&sn>it&&(it=sn,m=rt+Ee)});const at=ht[m-rt],Et=at&&Math.hypot(u.x-at.base.position.x,u.z-at.base.position.z)<=2.65,yt=at?(Et?"Visit":"Approach")+" · "+Ye(t[m].title):"Write a dream",Ot=t[m],pt=Ot?(t.length>12?"Room "+(rt/12+1)+" · ":"")+Ot.date+"　·　"+Ot.symbols.split(" · ")[0]+"　·　"+(m+1)+" / "+t.length:"Write a dream to light a bottle";Ie(".heading div").textContent!==pt&&(Ie(".heading div").textContent=pt),k.textContent!==yt&&(k.textContent=yt,At.textContent=$?"Move with joystick · Drag to look · Tap a bottle":"WASD to move · Drag to look · Press E"),o.render(l,c)}return e!=null&&e.direct&&(c.rotation.set(h,f,0,"YXZ"),jt(m)),e!=null&&e.direct||Y.start(),o.setAnimationLoop(W),()=>{te(),ee(),ot==null||ot.dispose(),M.abort(),o.setAnimationLoop(null),l.traverse(A=>{var G,et;(G=A.geometry)==null||G.dispose(),(et=A.material)==null||et.dispose()}),D.forEach(A=>A.dispose()),H.dispose(),o.dispose(),o.forceContextLoss()}}export{T_ as explore};
