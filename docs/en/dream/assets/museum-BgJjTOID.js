import{s as C,j as ls,c as Sn,l as In,t as sr,p as cn,a as Te,f as Vn,i as Fs,b as Qo,d as jc,e as Hr,g as Qr,r as uf,h as go,k as ff,m as Oi,n as bi,o as hf,q as df,u as Il,v as pf,w as Vr,x as mf,y as jo,z as gf,A as xo,B as xf,C as zs,D as _f,E as ta,F as vf,G as Mf}from"./index-DuZKysPC.js";const ni={fish:["银鳞鱼","Silverscale",4,2],ore:["星矿","Star ore",5,3],wood:["星木","Wood",4,2],dew:["月露","Dew",3,1],dust:["星砂","Dust",6,3],stew:["月露鱼汤","Moon soup",0,8],grill:["星火烤鱼","Star roast",0,12],tank:["星海鱼缸","Star aquarium",0,17],clock:["潮汐钟","Tide clock",0,21],spring:["樱花灯","Bloom lantern"],summer:["珊瑚灯","Coral lantern"],fall:["枫叶灯","Maple lantern"],winter:["冰晶灯","Frost lantern"],coin:["月币","Coins"]},ea={stew:{fish:1,dew:1},grill:{fish:2,dust:1},tank:{fish:1,ore:2,wood:1},clock:{ore:3,wood:2,dust:1}},Sf=[["winter","冰湖星祭","Frozen Lake Festival",{ore:3,stew:1}],["spring","花朝集会","Blossom Fair",{wood:2,fish:2}],["summer","潮汐夜市","Summer Tides",{fish:3,dew:1}],["fall","丰收晚宴","Harvest Feast",{grill:1,wood:2}]],Mn=i=>C(...ni[i]),Pi=(i,t)=>{var n;const e=["wood","dew","dust"].indexOf(t);return e>=0?i.bag[e]:((n=i.life)==null?void 0:n.stock[t])||0},na=(i,t)=>Object.entries(t).every(([e,n])=>Pi(i,e)>=n);function Je(i,t,e){if(["tank","clock","spring","summer","fall","winter"].includes(t)&&(e>0||Pi(i,t)>0)){const s=i.keepsakes??(i.keepsakes=[]);s.includes(t)||s.push(t)}const n=["wood","dew","dust"].indexOf(t);n>=0?i.bag[n]+=e:i.life.stock[t]=Pi(i,t)+e}function Li(i){const t=new Date(i),e=t.getMonth(),n=t.getFullYear(),s=Math.floor(Date.UTC(n,e,t.getDate())/864e5),r=Sf[Math.floor((e+1)%12/3)];return{serial:s,season:r,festival:r[0]+(n+(e===11?1:0)),tasks:["fish","ore",["cook","sell","craft"][s%3]]}}function yn(i,t){const e=i.life??(i.life={stock:{coin:10},jobs:{},festivals:[],thanks:{},boost:0}),{serial:n}=Li(t);return(!e.day||e.day.serial!==n)&&(e.day={serial:n,progress:{},claimed:[],wishes:[]}),e}function tu(i){return Array.from(i).reduce((t,e)=>t+e.codePointAt(0),0)}const eu=(i,t)=>["fish","ore","stew","grill"][(tu(i)+t)%4],ks=(i,t)=>["fish","ore","wood"][(tu(i)+t)%3];function yf(i,t,e){var r;const n=yn(i,e),s=[];for(const o of t){const a=(r=n.jobs)[o]??(r[o]={since:e}),c=Math.max(0,Math.floor((e-a.since)/9e4));if(!c)continue;const l=ks(o,Li(a.since).serial),u=Math.min(c,6)*(1+Math.min(2,Math.floor((n.thanks[o]||0)/3)));Je(i,l,u),s.push({who:o,id:l,n:u}),a.since+=c*9e4}return s}function bf(i,t,e,n=[],s=Date.now()){var d,x;const r=yn(i,s),o=r.day,{festival:a,season:c,tasks:l}=Li(s);let u={},f={},p=t;if(t==="catch"&&["fish","ore"].includes(e)){i.gathers=Math.min(2,(i.gathers||0)+1);const v=n.some(m=>ks(m,o.serial)===e);f[e]=1+Number(v)+ +(r.boost>0),r.boost&&r.boost--,p=e}else if(t==="make"&&Object.hasOwn(ea,e))u=ea[e],f[e]=1,p=["stew","grill"].includes(e)?"cook":"craft";else if(t==="eat"&&["stew","grill"].includes(e)){if(r.boost||!Pi(i,e))return;u[e]=1,r.boost=e==="stew"?3:5}else if(t==="buy"&&((d=ni[e])!=null&&d[2]))u.coin=ni[e][2],f[e]=1;else if(t==="sell"&&((x=ni[e])!=null&&x[3]))u[e]=1,f.coin=ni[e][3];else if(t==="wish"&&n.includes(e)){if(o.wishes.includes(e))return;u[eu(e,o.serial)]=1,f={coin:12,dust:1}}else if(t==="daily"&&l.includes(e)){if(o.claimed.includes(e)||!o.progress[e])return;f={coin:6,wood:1}}else if(t==="season"&&e===a){if(r.festivals.includes(a))return;u=c[3],f={[c[0]]:1,coin:15}}else return;if(na(i,u)){t==="wish"&&(o.wishes.push(e),r.thanks[e]=(r.thanks[e]||0)+1),t==="daily"&&o.claimed.push(e),t==="season"&&r.festivals.push(a),o.progress[p]=(o.progress[p]||0)+1;for(const[v,m]of Object.entries(u))Je(i,v,-m);for(const[v,m]of Object.entries(f))Je(i,v,m);return f}}const ia=[["风羽","Wind feather","狮鹫说，第五座岛从海图上消失的那天，风里只剩半句歌。","The griffin heard half a song the day a fifth island vanished from the chart."],["潮珠","Tide pearl","水母从鲸歌里捞出后半句：有人替我们守着被遗忘的梦。","The medusa finds the missing verse in a whale song. Someone still guards our forgotten dreams."],["月种","Moon seed","古树根下埋着守梦人的信：我快忘了自己的名字。","A letter lies beneath the roots. “I guard your dreams, but my own name is fading.”"],["霜钥","Frost key","冰镜浮现一个名字：织夜。四枚信物能唤醒它，谁来接过它的长夜？","A name appears in the ice. Nightweaver. Four seals can wake it, but who will take its watch?"]];function Ks(i){const t=i.voyage;return ia.map((e,n)=>{var s,r,o,a,c,l,u;return!!((r=(s=i.saga)==null?void 0:s.tokens)!=null&&r.includes(n)||(a=(o=i.album)==null?void 0:o.chapters)!=null&&a.includes(n)||(l=n?(c=t==null?void 0:t.islands)==null?void 0:c[n]:t==null?void 0:t.ruins)!=null&&l.won||!n&&((u=i.album)!=null&&u.lore)&&!i.album.chapters)})}function nu(i){var e,n;const t=Ks(i).flatMap((s,r)=>s?[r]:[]);return!t.length||t.length===((n=(e=i.saga)==null?void 0:e.tokens)==null?void 0:n.length)?!1:((i.saga??(i.saga={})).tokens=t,!0)}const Ef=[["长夜的灯","Lamp of night","你接过灯，织夜第一次入睡。天亮时，窗边多了一封它写给你的梦。","You take the lamp. Nightweaver sleeps for the first time and leaves a dream on your sill."],["流星归海","Starfall","你打开星门，旧梦化作流星。织夜跟着最后一颗星，走进了你的家园。","You open the gate. Dreams fall like stars. Nightweaver follows the last one to your home."],["轮值星河","Shared watch","伙伴把灯分成四盏。四岛从此轮流守夜，你和织夜终于能一起做梦。","Your companions split the lamp in four. The islands take turns keeping watch. You and Nightweaver dream together."],["第五个黎明","The fifth dawn","伙伴唤出织夜的名字。梦群循声归来，在你们脚下织出永不消失的第五岛。","Your friends call Nightweaver by name. Returning dreams weave a fifth island that will never fade."]];function wf(i,t,e){var o;if(!((o=i.saga)!=null&&o.victory)||!Ks(i).every(Boolean)||![0,1].includes(t))return!1;const n=i.saga,s=t+(e>=5?2:0);n.last=s;const r=n.endings??(n.endings=[]);if(r.includes(s)||(yn(i,Date.now()),Je(i,"dust",10),r.push(s)),!n.reward){const a=i.visitors??(i.visitors=[]);a.includes("织夜")||a.push("织夜"),Je(i,"coin",300),n.reward=!0}return!0}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ja="188",Tf=0,Nl=1,Af=2,Gs=1,Rf=2,Os=3,Di=0,un=1,Pn=2,os=0,Hs=1,Zs=2,Ul=3,Fl=4,Cf=5,is=100,Pf=101,Lf=102,Df=103,If=104,Nf=200,Uf=201,Ff=202,Of=203,iu=204,su=205,Bf=206,zf=207,kf=208,Gf=209,Hf=210,Vf=211,Wf=212,Xf=213,qf=214,sa=0,ra=1,oa=2,Js=3,aa=4,la=5,ca=6,ua=7,$a=0,Yf=1,Kf=2,si=0,ru=1,ou=2,au=3,lu=4,cu=5,uu=6,fu=7,hu=300,mi=301,Ii=302,Wr=303,Xr=304,fa=1e3,ii=1001,ha=1002,Ge=1003,_o=1004,Ol=1005,hn=1006,Zf=1007,cs=1008,xn=1009,du=1010,pu=1011,$s=1012,Qa=1013,Xn=1014,_n=1015,qn=1016,ja=1017,tl=1018,us=1020,mu=35902,gu=35899,xu=1021,_u=1022,Wn=1023,oi=1026,ti=1027,el=1028,nl=1029,Ni=1030,il=1031,sl=1033,qr=33776,Yr=33777,Kr=33778,Zr=33779,da=35840,pa=35841,ma=35842,ga=35843,xa=36196,_a=37492,va=37496,Ma=37488,Sa=37489,jr=37490,ya=37491,ba=37808,Ea=37809,wa=37810,Ta=37811,Aa=37812,Ra=37813,Ca=37814,Pa=37815,La=37816,Da=37817,Ia=37818,Na=37819,Ua=37820,Fa=37821,Oa=36492,Ba=36494,za=36495,ka=36283,Ga=36284,to=36285,Ha=36286,Jf=3200,eo=0,$f=1,pi="",gn="srgb",no="srgb-linear",io="linear",Ae="srgb",vo=7680,Qf=519,jf=512,th=513,eh=514,vu=515,nh=516,ih=517,Mu=518,Su=519,yu=35044,Bl="300 es",Ln=2e3,Qs=2001;function sh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function js(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function rh(){const i=js("canvas");return i.style.display="block",i}const zl={};function so(...i){const t="THREE."+i.shift();console.log(t,...i)}function bu(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function le(...i){i=bu(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function be(...i){i=bu(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Dn(...i){const t=i.join(" ");t in zl||(zl[t]=!0,le(...i))}function oh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const ah={[sa]:sa,[oa]:ca,[aa]:aa,[Js]:la,[ra]:ra,[ca]:oa,[ua]:ua,[la]:Js};class Ui{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let kl=1234567;const Vs=Math.PI/180,tr=180/Math.PI;function xi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]+"-"+en[t&255]+en[t>>8&255]+"-"+en[t>>16&15|64]+en[t>>24&255]+"-"+en[e&63|128]+en[e>>8&255]+"-"+en[e>>16&255]+en[e>>24&255]+en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]).toLowerCase()}function he(i,t,e){return Math.max(t,Math.min(e,i))}function rl(i,t){return(i%t+t)%t}function lh(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function ch(i,t,e){return i!==t?(e-i)/(t-i):0}function Ws(i,t,e){return(1-e)*i+e*t}function uh(i,t,e,n){return Ws(i,t,1-Math.exp(-e*n))}function fh(i,t=1){return t-Math.abs(rl(i,t*2)-t)}function hh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function dh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function ph(i,t){return i+Math.floor(Math.random()*(t-i+1))}function mh(i,t){return i+Math.random()*(t-i)}function gh(i){return i*(.5-Math.random())}function xh(i){i!==void 0&&(kl=i);let t=kl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function _h(i){return i*Vs}function vh(i){return i*tr}function Mh(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Sh(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function ro(i){return Math.pow(2,Math.floor(Math.log2(i)))}function yh(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),u=o((t+n)/2),f=r((t-n)/2),p=o((t-n)/2),d=r((n-t)/2),x=o((n-t)/2);switch(s){case"XYX":i.set(a*u,c*f,c*p,a*l);break;case"YZY":i.set(c*p,a*u,c*f,a*l);break;case"ZXZ":i.set(c*f,c*p,a*u,a*l);break;case"XZX":i.set(a*u,c*x,c*d,a*l);break;case"YXY":i.set(c*d,a*u,c*x,a*l);break;case"ZYZ":i.set(c*x,c*d,a*u,a*l);break;default:le("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function fo(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ol(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;const e=fo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function al(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;const e=fo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}const fs={DEG2RAD:Vs,RAD2DEG:tr,generateUUID:xi,clamp:he,euclideanModulo:rl,mapLinear:lh,inverseLerp:ch,lerp:Ws,damp:uh,pingpong:fh,smoothstep:hh,smootherstep:dh,randInt:ph,randFloat:mh,randFloatSpread:gh,seededRandom:xh,degToRad:_h,radToDeg:vh,isPowerOfTwo:Mh,ceilPowerOfTwo:Sh,floorPowerOfTwo:ro,setQuaternionFromProperEuler:yh,normalize:al,denormalize:ol},Tl=class Tl{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Tl.prototype.isVector2=!0;let Vt=Tl;class vs{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],f=n[s+3],p=r[o+0],d=r[o+1],x=r[o+2],v=r[o+3];if(f!==v||c!==p||l!==d||u!==x){let m=c*p+l*d+u*x+f*v;m<0&&(p=-p,d=-d,x=-x,v=-v,m=-m);let h=1-a;if(m<.9995){const _=Math.acos(m),S=Math.sin(_);h=Math.sin(h*_)/S,a=Math.sin(a*_)/S,c=c*h+p*a,l=l*h+d*a,u=u*h+x*a,f=f*h+v*a}else{c=c*h+p*a,l=l*h+d*a,u=u*h+x*a,f=f*h+v*a;const _=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=_,l*=_,u*=_,f*=_}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],f=r[o],p=r[o+1],d=r[o+2],x=r[o+3];return t[e]=a*x+u*f+c*d-l*p,t[e+1]=c*x+u*p+l*f-a*d,t[e+2]=l*x+u*d+a*p-c*f,t[e+3]=u*x-a*f-c*p-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),f=a(r/2),p=c(n/2),d=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=p*u*f+l*d*x,this._y=l*d*f-p*u*x,this._z=l*u*x+p*d*f,this._w=l*u*f-p*d*x;break;case"YXZ":this._x=p*u*f+l*d*x,this._y=l*d*f-p*u*x,this._z=l*u*x-p*d*f,this._w=l*u*f+p*d*x;break;case"ZXY":this._x=p*u*f-l*d*x,this._y=l*d*f+p*u*x,this._z=l*u*x+p*d*f,this._w=l*u*f-p*d*x;break;case"ZYX":this._x=p*u*f-l*d*x,this._y=l*d*f+p*u*x,this._z=l*u*x-p*d*f,this._w=l*u*f+p*d*x;break;case"YZX":this._x=p*u*f+l*d*x,this._y=l*d*f+p*u*x,this._z=l*u*x-p*d*f,this._w=l*u*f-p*d*x;break;case"XZY":this._x=p*u*f-l*d*x,this._y=l*d*f-p*u*x,this._z=l*u*x+p*d*f,this._w=l*u*f+p*d*x;break;default:le("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],f=e[10],p=n+a+f;if(p>0){const d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>f){const d=2*Math.sqrt(1+n-a-f);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>f){const d=2*Math.sqrt(1+a-n-f);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{const d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(he(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){const l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,e=Math.sin(e*l)/u,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Al=class Al{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Gl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Gl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),u=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+c*l+o*f-a*u,this.y=n+c*u+a*l-r*f,this.z=s+c*f+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Mo.copy(this).projectOnVector(t),this.sub(Mo)}reflect(t){return this.sub(Mo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Al.prototype.isVector3=!0;let K=Al;const Mo=new K,Gl=new vs,Rl=class Rl{constructor(t,e,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){const u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],f=n[7],p=n[2],d=n[5],x=n[8],v=s[0],m=s[3],h=s[6],_=s[1],S=s[4],M=s[7],b=s[2],y=s[5],g=s[8];return r[0]=o*v+a*_+c*b,r[3]=o*m+a*S+c*y,r[6]=o*h+a*M+c*g,r[1]=l*v+u*_+f*b,r[4]=l*m+u*S+f*y,r[7]=l*h+u*M+f*g,r[2]=p*v+d*_+x*b,r[5]=p*m+d*S+x*y,r[8]=p*h+d*M+x*g,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],f=u*o-a*l,p=a*c-u*r,d=l*r-o*c,x=e*f+n*p+s*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/x;return t[0]=f*v,t[1]=(s*l-u*n)*v,t[2]=(a*n-s*o)*v,t[3]=p*v,t[4]=(u*e-s*c)*v,t[5]=(s*r-a*e)*v,t[6]=d*v,t[7]=(n*c-l*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return Dn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(So.makeScale(t,e)),this}rotate(t){return Dn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(So.makeRotation(-t)),this}translate(t,e){return Dn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(So.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Rl.prototype.isMatrix3=!0;let ue=Rl;const So=new ue,Hl=new ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vl=new ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bh(){const i={enabled:!0,workingColorSpace:no,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ae&&(s.r=ri(s.r),s.g=ri(s.g),s.b=ri(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ae&&(s.r=as(s.r),s.g=as(s.g),s.b=as(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===pi?io:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[no]:{primaries:t,whitePoint:n,transfer:io,toXYZ:Hl,fromXYZ:Vl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:gn},outputColorSpaceConfig:{drawingBufferColorSpace:gn}},[gn]:{primaries:t,whitePoint:n,transfer:Ae,toXYZ:Hl,fromXYZ:Vl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:gn}}}),i}const Me=bh();function ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function as(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Bi;class Eh{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Bi===void 0&&(Bi=js("canvas")),Bi.width=t.width,Bi.height=t.height;const s=Bi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Bi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=js("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ri(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ri(e[n]/255)*255):e[n]=ri(e[n]);return{data:e,width:t.width,height:t.height}}else return le("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let wh=0;class ll{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:wh++}),this.uuid=xi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(yo(s[o].image)):r.push(yo(s[o]))}else r=yo(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function yo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Eh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(le("Texture: Unable to serialize Texture."),{})}let Th=0;const bo=new K;class $e extends Ui{constructor(t=$e.DEFAULT_IMAGE,e=$e.DEFAULT_MAPPING,n=ii,s=ii,r=hn,o=cs,a=Wn,c=xn,l=$e.DEFAULT_ANISOTROPY,u=pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Th++}),this.uuid=xi(),this.name="",this.source=new ll(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Vt(0,0),this.repeat=new Vt(1,1),this.center=new Vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ue,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(bo).x}get height(){return this.source.getSize(bo).y}get depth(){return this.source.getSize(bo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){le(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){le(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==hu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case fa:t.x=t.x-Math.floor(t.x);break;case ii:t.x=t.x<0?0:1;break;case ha:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case fa:t.y=t.y-Math.floor(t.y);break;case ii:t.y=t.y<0?0:1;break;case ha:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}$e.DEFAULT_IMAGE=null;$e.DEFAULT_MAPPING=hu;$e.DEFAULT_ANISOTROPY=1;const Cl=class Cl{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){const e=he(t.w,-1,1);this.w=2*Math.acos(e);const n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],u=c[4],f=c[8],p=c[1],d=c[5],x=c[9],v=c[2],m=c[6],h=c[10];if(Math.abs(u-p)<.01&&Math.abs(f-v)<.01&&Math.abs(x-m)<.01){if(Math.abs(u+p)<.1&&Math.abs(f+v)<.1&&Math.abs(x+m)<.1&&Math.abs(l+d+h-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(l+1)/2,M=(d+1)/2,b=(h+1)/2,y=(u+p)/4,g=(f+v)/4,E=(x+m)/4;return S>M&&S>b?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=y/n,r=g/n):M>b?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=y/s,r=E/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=g/r,s=E/r),this.set(n,s,r,e),this}let _=Math.sqrt((m-x)*(m-x)+(f-v)*(f-v)+(p-u)*(p-u));return Math.abs(_)<.001&&(_=1),this.x=(m-x)/_,this.y=(f-v)/_,this.z=(p-u)/_,this.w=Math.acos((l+d+h-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this.w=he(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this.w=he(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Cl.prototype.isVector4=!0;let Ne=Cl;class Ah extends Ui{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ne(0,0,t,e),this.scissorTest=!1,this.viewport=new Ne(0,0,t,e),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new $e({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:hn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){const a=this.textures[r],c=a.images?a.images[0]:a.image;c.width=t,c.height=e,c.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new ll(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Nn extends Ah{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Eu extends $e{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Rh extends $e{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const uo=class uo{constructor(t,e,n,s,r,o,a,c,l,u,f,p,d,x,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,u,f,p,d,x,v,m)}set(t,e,n,s,r,o,a,c,l,u,f,p,d,x,v,m){const h=this.elements;return h[0]=t,h[4]=e,h[8]=n,h[12]=s,h[1]=r,h[5]=o,h[9]=a,h[13]=c,h[2]=l,h[6]=u,h[10]=f,h[14]=p,h[3]=d,h[7]=x,h[11]=v,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new uo().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,s=1/zi.setFromMatrixColumn(t,0).length(),r=1/zi.setFromMatrixColumn(t,1).length(),o=1/zi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const p=o*u,d=o*f,x=a*u,v=a*f;e[0]=c*u,e[4]=-c*f,e[8]=l,e[1]=d+x*l,e[5]=p-v*l,e[9]=-a*c,e[2]=v-p*l,e[6]=x+d*l,e[10]=o*c}else if(t.order==="YXZ"){const p=c*u,d=c*f,x=l*u,v=l*f;e[0]=p+v*a,e[4]=x*a-d,e[8]=o*l,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=d*a-x,e[6]=v+p*a,e[10]=o*c}else if(t.order==="ZXY"){const p=c*u,d=c*f,x=l*u,v=l*f;e[0]=p-v*a,e[4]=-o*f,e[8]=x+d*a,e[1]=d+x*a,e[5]=o*u,e[9]=v-p*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const p=o*u,d=o*f,x=a*u,v=a*f;e[0]=c*u,e[4]=x*l-d,e[8]=p*l+v,e[1]=c*f,e[5]=v*l+p,e[9]=d*l-x,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const p=o*c,d=o*l,x=a*c,v=a*l;e[0]=c*u,e[4]=v-p*f,e[8]=x*f+d,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=d*f+x,e[10]=p-v*f}else if(t.order==="XZY"){const p=o*c,d=o*l,x=a*c,v=a*l;e[0]=c*u,e[4]=-f,e[8]=l*u,e[1]=p*f+v,e[5]=o*u,e[9]=d*f-x,e[2]=x*f-d,e[6]=a*u,e[10]=v*f+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ch,t,Ph)}lookAt(t,e,n){const s=this.elements;return pn.subVectors(t,e),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),ui.crossVectors(n,pn),ui.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),ui.crossVectors(n,pn)),ui.normalize(),cr.crossVectors(pn,ui),s[0]=ui.x,s[4]=cr.x,s[8]=pn.x,s[1]=ui.y,s[5]=cr.y,s[9]=pn.y,s[2]=ui.z,s[6]=cr.z,s[10]=pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],f=n[5],p=n[9],d=n[13],x=n[2],v=n[6],m=n[10],h=n[14],_=n[3],S=n[7],M=n[11],b=n[15],y=s[0],g=s[4],E=s[8],D=s[12],w=s[1],I=s[5],F=s[9],A=s[13],H=s[2],z=s[6],B=s[10],G=s[14],k=s[3],P=s[7],Z=s[11],ut=s[15];return r[0]=o*y+a*w+c*H+l*k,r[4]=o*g+a*I+c*z+l*P,r[8]=o*E+a*F+c*B+l*Z,r[12]=o*D+a*A+c*G+l*ut,r[1]=u*y+f*w+p*H+d*k,r[5]=u*g+f*I+p*z+d*P,r[9]=u*E+f*F+p*B+d*Z,r[13]=u*D+f*A+p*G+d*ut,r[2]=x*y+v*w+m*H+h*k,r[6]=x*g+v*I+m*z+h*P,r[10]=x*E+v*F+m*B+h*Z,r[14]=x*D+v*A+m*G+h*ut,r[3]=_*y+S*w+M*H+b*k,r[7]=_*g+S*I+M*z+b*P,r[11]=_*E+S*F+M*B+b*Z,r[15]=_*D+S*A+M*G+b*ut,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],f=t[6],p=t[10],d=t[14],x=t[3],v=t[7],m=t[11],h=t[15],_=c*d-l*p,S=a*d-l*f,M=a*p-c*f,b=o*d-l*u,y=o*p-c*u,g=o*f-a*u;return e*(v*_-m*S+h*M)-n*(x*_-m*b+h*y)+s*(x*S-v*b+h*g)-r*(x*M-v*y+m*g)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],u=t[10];return e*(o*u-a*l)-n*(r*u-a*c)+s*(r*l-o*c)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],f=t[9],p=t[10],d=t[11],x=t[12],v=t[13],m=t[14],h=t[15],_=e*a-n*o,S=e*c-s*o,M=e*l-r*o,b=n*c-s*a,y=n*l-r*a,g=s*l-r*c,E=u*v-f*x,D=u*m-p*x,w=u*h-d*x,I=f*m-p*v,F=f*h-d*v,A=p*h-d*m,H=_*A-S*F+M*I+b*w-y*D+g*E;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/H;return t[0]=(a*A-c*F+l*I)*z,t[1]=(s*F-n*A-r*I)*z,t[2]=(v*g-m*y+h*b)*z,t[3]=(p*y-f*g-d*b)*z,t[4]=(c*w-o*A-l*D)*z,t[5]=(e*A-s*w+r*D)*z,t[6]=(m*M-x*g-h*S)*z,t[7]=(u*g-p*M+d*S)*z,t[8]=(o*F-a*w+l*E)*z,t[9]=(n*w-e*F-r*E)*z,t[10]=(x*y-v*M+h*_)*z,t[11]=(f*M-u*y-d*_)*z,t[12]=(a*D-o*I-c*E)*z,t[13]=(e*I-n*D+s*E)*z,t[14]=(v*S-x*b-m*_)*z,t[15]=(u*b-f*S+p*_)*z,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,f=a+a,p=r*l,d=r*u,x=r*f,v=o*u,m=o*f,h=a*f,_=c*l,S=c*u,M=c*f,b=n.x,y=n.y,g=n.z;return s[0]=(1-(v+h))*b,s[1]=(d+M)*b,s[2]=(x-S)*b,s[3]=0,s[4]=(d-M)*y,s[5]=(1-(p+h))*y,s[6]=(m+_)*y,s[7]=0,s[8]=(x+S)*g,s[9]=(m-_)*g,s[10]=(1-(p+v))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=zi.set(s[0],s[1],s[2]).length();const a=zi.set(s[4],s[5],s[6]).length(),c=zi.set(s[8],s[9],s[10]).length();r<0&&(o=-o),wn.copy(this);const l=1/o,u=1/a,f=1/c;return wn.elements[0]*=l,wn.elements[1]*=l,wn.elements[2]*=l,wn.elements[4]*=u,wn.elements[5]*=u,wn.elements[6]*=u,wn.elements[8]*=f,wn.elements[9]*=f,wn.elements[10]*=f,e.setFromRotationMatrix(wn),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,s,r,o,a=Ln,c=!1){const l=this.elements,u=2*r/(e-t),f=2*r/(n-s),p=(e+t)/(e-t),d=(n+s)/(n-s);let x,v;if(c)x=r/(o-r),v=o*r/(o-r);else if(a===Ln)x=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Qs)x=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Ln,c=!1){const l=this.elements,u=2/(e-t),f=2/(n-s),p=-(e+t)/(e-t),d=-(n+s)/(n-s);let x,v;if(c)x=1/(o-r),v=o/(o-r);else if(a===Ln)x=-2/(o-r),v=-(o+r)/(o-r);else if(a===Qs)x=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=x,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};uo.prototype.isMatrix4=!0;let Ee=uo;const zi=new K,wn=new Ee,Ch=new K(0,0,0),Ph=new K(1,1,1),ui=new K,cr=new K,pn=new K,Wl=new Ee,Xl=new vs;class ai{constructor(t=0,e=0,n=0,s=ai.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],f=s[2],p=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(he(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-he(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(he(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-he(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(he(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-he(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:le("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Wl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Wl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Xl.setFromEuler(this),this.setFromQuaternion(Xl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ai.DEFAULT_ORDER="XYZ";class cl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Lh=0;const ql=new K,ki=new vs,Kn=new Ee,ur=new K,Es=new K,Dh=new K,Ih=new vs,Yl=new K(1,0,0),Kl=new K(0,1,0),Zl=new K(0,0,1),Jl={type:"added"},Nh={type:"removed"},Gi={type:"childadded",child:null},Eo={type:"childremoved",child:null};let wo=!0,To=!0;class Qe extends Ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lh++}),this.uuid=xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Qe.DEFAULT_UP.clone();const t=new K,e=new ai,n=new vs,s=new K(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ee},normalMatrix:{value:new ue}}),this.matrix=new Ee,this.matrixWorld=new Ee,this.matrixAutoUpdate=wo,this.matrixWorldAutoUpdate=To,this.matrixWorldNeedsUpdate=!1,this.layers=new cl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ki.setFromAxisAngle(t,e),this.quaternion.multiply(ki),this}rotateOnWorldAxis(t,e){return ki.setFromAxisAngle(t,e),this.quaternion.premultiply(ki),this}rotateX(t){return this.rotateOnAxis(Yl,t)}rotateY(t){return this.rotateOnAxis(Kl,t)}rotateZ(t){return this.rotateOnAxis(Zl,t)}translateOnAxis(t,e){return ql.copy(t).applyQuaternion(this.quaternion),this.position.add(ql.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Yl,t)}translateY(t){return this.translateOnAxis(Kl,t)}translateZ(t){return this.translateOnAxis(Zl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Kn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ur.copy(t):ur.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Es.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Kn.lookAt(Es,ur,this.up):Kn.lookAt(ur,Es,this.up),this.quaternion.setFromRotationMatrix(Kn),s&&(Kn.extractRotation(s.matrixWorld),ki.setFromRotationMatrix(Kn),this.quaternion.premultiply(ki.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(be("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Jl),Gi.child=t,this.dispatchEvent(Gi),Gi.child=null):be("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Nh),Eo.child=t,this.dispatchEvent(Eo),Eo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Kn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Kn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Kn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Jl),Gi.child=t,this.dispatchEvent(Gi),Gi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,t,Dh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,Ih,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),f=o(t.shapes),p=o(t.skeletons),d=o(t.animations),x=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),p.length>0&&(n.skeletons=p),d.length>0&&(n.animations=d),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Dn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wo}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Dn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wo=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Dn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),To}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Dn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),To=t}}Qe.DEFAULT_UP=new K(0,1,0);class Ue extends Qe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Uh={type:"move"};class Ao{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ue,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ue,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ue,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),h=this._getHandJoint(l,v);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}const u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],p=u.position.distanceTo(f.position),d=.02,x=.005;l.inputState.pinching&&p>d+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&p<=d-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Uh)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ue;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const wu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Tn={h:0,s:0,l:0},Ei={h:0,s:0,l:0};function Ro(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class te{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=gn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Me.workingColorSpace){return this.r=t,this.g=e,this.b=n,Me.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Me.workingColorSpace){if(t=rl(t,1),e=he(e,0,1),n=he(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ro(o,r,t+1/3),this.g=Ro(o,r,t),this.b=Ro(o,r,t-1/3)}return Me.colorSpaceToWorking(this,s),this}setStyle(t,e=gn){function n(r){r!==void 0&&parseFloat(r)<1&&le("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:le("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);le("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=gn){const n=wu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):le("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ri(t.r),this.g=ri(t.g),this.b=ri(t.b),this}copyLinearToSRGB(t){return this.r=as(t.r),this.g=as(t.g),this.b=as(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=gn){return Me.workingToColorSpace(nn.copy(this),t),Math.round(he(nn.r*255,0,255))*65536+Math.round(he(nn.g*255,0,255))*256+Math.round(he(nn.b*255,0,255))}getHexString(t=gn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Me.workingColorSpace){Me.workingToColorSpace(nn.copy(this),e);const n=nn.r,s=nn.g,r=nn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const f=o-a;switch(l=u<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=Me.workingColorSpace){return Me.workingToColorSpace(nn.copy(this),e),t.r=nn.r,t.g=nn.g,t.b=nn.b,t}getStyle(t=gn){Me.workingToColorSpace(nn.copy(this),t);const e=nn.r,n=nn.g,s=nn.b;return t!==gn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Tn),this.setHSL(Tn.h+t,Tn.s+e,Tn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Tn),t.getHSL(Ei),Tn.s===0&&(Tn.h=Ei.h),Ei.s===0&&(Ei.h=Tn.h);const n=Ws(Tn.h,Ei.h,e),s=Ws(Tn.s,Ei.s,e),r=Ws(Tn.l,Ei.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const nn=new te;te.NAMES=wu;class Ms{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new te(t),this.density=e}clone(){return new Ms(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class rr extends Qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ai,this.environmentIntensity=1,this.environmentRotation=new ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const An=new K,Zn=new K,Co=new K,Jn=new K,Hi=new K,Vi=new K,$l=new K,Po=new K,Lo=new K,Do=new K,Io=new Ne,No=new Ne,Uo=new Ne;class ei{constructor(t=new K,e=new K,n=new K){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),An.subVectors(t,e),s.cross(An);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){An.subVectors(s,e),Zn.subVectors(n,e),Co.subVectors(t,e);const o=An.dot(An),a=An.dot(Zn),c=An.dot(Co),l=Zn.dot(Zn),u=Zn.dot(Co),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;const p=1/f,d=(l*c-a*u)*p,x=(o*u-a*c)*p;return r.set(1-d-x,x,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Jn)===null?!1:Jn.x>=0&&Jn.y>=0&&Jn.x+Jn.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Jn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Jn.x),c.addScaledVector(o,Jn.y),c.addScaledVector(a,Jn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Io.setScalar(0),No.setScalar(0),Uo.setScalar(0),Io.fromBufferAttribute(t,e),No.fromBufferAttribute(t,n),Uo.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Io,r.x),o.addScaledVector(No,r.y),o.addScaledVector(Uo,r.z),o}static isFrontFacing(t,e,n,s){return An.subVectors(n,e),Zn.subVectors(t,e),An.cross(Zn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return An.subVectors(this.c,this.b),Zn.subVectors(this.a,this.b),An.cross(Zn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ei.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ei.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return ei.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return ei.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ei.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Hi.subVectors(s,n),Vi.subVectors(r,n),Po.subVectors(t,n);const c=Hi.dot(Po),l=Vi.dot(Po);if(c<=0&&l<=0)return e.copy(n);Lo.subVectors(t,s);const u=Hi.dot(Lo),f=Vi.dot(Lo);if(u>=0&&f<=u)return e.copy(s);const p=c*f-u*l;if(p<=0&&c>=0&&u<=0&&c-u>0)return o=c/(c-u),e.copy(n).addScaledVector(Hi,o);Do.subVectors(t,r);const d=Hi.dot(Do),x=Vi.dot(Do);if(x>=0&&d<=x)return e.copy(r);const v=d*l-c*x;if(v<=0&&l>=0&&x<=0)return a=l/(l-x),e.copy(n).addScaledVector(Vi,a);const m=u*x-d*f;if(m<=0&&f-u>=0&&d-x>=0)return $l.subVectors(r,s),a=(f-u)/(f-u+(d-x)),e.copy(s).addScaledVector($l,a);const h=1/(m+v+p);return o=v*h,a=p*h,e.copy(n).addScaledVector(Hi,o).addScaledVector(Vi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Fi{constructor(t=new K(1/0,1/0,1/0),e=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Rn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Rn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Rn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Rn):Rn.fromBufferAttribute(r,o),Rn.applyMatrix4(t.matrixWorld),this.expandByPoint(Rn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),fr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),fr.copy(n.boundingBox)),fr.applyMatrix4(t.matrixWorld),this.union(fr)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Rn),Rn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ws),hr.subVectors(this.max,ws),Wi.subVectors(t.a,ws),Xi.subVectors(t.b,ws),qi.subVectors(t.c,ws),!Fo(Fh,Wi,Xi,qi,hr)))return!1;fi.subVectors(Xi,Wi),hi.subVectors(qi,Xi),wi.subVectors(Wi,qi);let e=[0,-fi.z,fi.y,0,-hi.z,hi.y,0,-wi.z,wi.y,fi.z,0,-fi.x,hi.z,0,-hi.x,wi.z,0,-wi.x,-fi.y,fi.x,0,-hi.y,hi.x,0,-wi.y,wi.x,0];return Fo(e,Wi,Xi,qi,hr)?(dr.crossVectors(fi,hi),e=[dr.x,dr.y,dr.z],Fo(e,Wi,Xi,qi,hr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Rn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Rn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:($n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),$n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),$n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),$n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),$n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),$n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),$n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),$n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints($n),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const $n=[new K,new K,new K,new K,new K,new K,new K,new K],Rn=new K,fr=new Fi,Wi=new K,Xi=new K,qi=new K,fi=new K,hi=new K,wi=new K,ws=new K,hr=new K,dr=new K,Ti=new K,Fh=[1,0,0,0,1,0,0,0,1];function Fo(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ti.fromArray(i,r);const a=s.x*Math.abs(Ti.x)+s.y*Math.abs(Ti.y)+s.z*Math.abs(Ti.z),c=t.dot(Ti),l=e.dot(Ti),u=n.dot(Ti);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const Ve=new K,pr=new Vt;let Oh=0;class Un extends Ui{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Oh++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=yu,this.updateRanges=[],this.gpuType=_n,this.version=0,this._normalizationScale=t!==void 0?fo(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)pr.fromBufferAttribute(this,e),pr.applyMatrix3(t),this.setXY(e,pr.x,pr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix3(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ol(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):al(t,this.array)}}class Tu extends Un{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Au extends Un{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class xe extends Un{constructor(t,e,n){super(new Float32Array(t),e,n)}}const Bh=new Fi,Ts=new K,Oo=new K;class Ss{constructor(t=new K,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Bh.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ts.subVectors(t,this.center);const e=Ts.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ts,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Oo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ts.copy(t.center).add(Oo)),this.expandByPoint(Ts.copy(t.center).sub(Oo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let zh=0;const vn=new Ee,Bo=new Qe,Yi=new K,mn=new Fi,As=new Fi,Bn=new K,mr=new K,gr=new K;class He extends Ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zh++}),this.uuid=xi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(sh(t)?Au:Tu)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ue().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return vn.makeRotationFromQuaternion(t),this.applyMatrix4(vn),this}rotateX(t){return vn.makeRotationX(t),this.applyMatrix4(vn),this}rotateY(t){return vn.makeRotationY(t),this.applyMatrix4(vn),this}rotateZ(t){return vn.makeRotationZ(t),this.applyMatrix4(vn),this}translate(t,e,n){return vn.makeTranslation(t,e,n),this.applyMatrix4(vn),this}scale(t,e,n){return vn.makeScale(t,e,n),this.applyMatrix4(vn),this}lookAt(t){return Bo.lookAt(t),Bo.updateMatrix(),this.applyMatrix4(Bo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yi).negate(),this.translate(Yi.x,Yi.y,Yi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new xe(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&le("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){be("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];mn.setFromBufferAttribute(r),this.morphTargetsRelative?(mr.addVectors(this.boundingBox.min,mn.min),gr.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(mr),this.boundingBox.expandByPoint(gr)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&be('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ss);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){be("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(t){const n=this.boundingSphere.center;if(mn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];As.setFromBufferAttribute(a),this.morphTargetsRelative?(mr.addVectors(mn.min,As.min),gr.addVectors(mn.max,As.max),mn.expandByPoint(mr),mn.expandByPoint(gr)):(mn.expandByPoint(As.min),mn.expandByPoint(As.max))}mn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Bn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Bn));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Bn.fromBufferAttribute(a,l),c&&(Yi.fromBufferAttribute(t,l),Bn.add(Yi)),s=Math.max(s,n.distanceToSquared(Bn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&be('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){be("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Un(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));const a=[],c=[],l=new Uint8Array(n.count);for(let D=0;D<n.count;D++)a[D]=new K,c[D]=new K;const u=new K,f=new K,p=new K,d=new Vt,x=new Vt,v=new Vt,m=new K,h=new K;function _(D,w,I){l[D]=l[w]=l[I]=1,u.fromBufferAttribute(n,D),f.fromBufferAttribute(n,w),p.fromBufferAttribute(n,I),d.fromBufferAttribute(r,D),x.fromBufferAttribute(r,w),v.fromBufferAttribute(r,I),f.sub(u),p.sub(u),x.sub(d),v.sub(d);const F=1/(x.x*v.y-v.x*x.y);isFinite(F)&&(m.copy(f).multiplyScalar(v.y).addScaledVector(p,-x.y).multiplyScalar(F),h.copy(p).multiplyScalar(x.x).addScaledVector(f,-v.x).multiplyScalar(F),a[D].add(m),a[w].add(m),a[I].add(m),c[D].add(h),c[w].add(h),c[I].add(h))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let D=0,w=S.length;D<w;++D){const I=S[D],F=I.start,A=I.count;for(let H=F,z=Math.min(t.count,F+A);H<z;H+=3)_(t.getX(H+0),t.getX(H+1),t.getX(H+2))}const M=new K,b=new K,y=new K,g=new K;function E(D){y.fromBufferAttribute(s,D),g.copy(y);const w=a[D];M.copy(w),M.sub(y.multiplyScalar(y.dot(w))).normalize(),M.lengthSq()===0&&(Math.abs(g.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(g,M).normalize()),b.crossVectors(g,w);const F=b.dot(c[D])<0?-1:1;o.setXYZW(D,M.x,M.y,M.z,F)}for(let D=0,w=n.count;D<w;++D)l[D]&&E(D);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Un(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,d=n.count;p<d;p++)n.setXYZ(p,0,0,0);const s=new K,r=new K,o=new K,a=new K,c=new K,l=new K,u=new K,f=new K;if(t)for(let p=0,d=t.count;p<d;p+=3){const x=t.getX(p+0),v=t.getX(p+1),m=t.getX(p+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let p=0,d=e.count;p<d;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Bn.fromBufferAttribute(t,e),Bn.normalize(),t.setXYZ(e,Bn.x,Bn.y,Bn.z)}toNonIndexed(){function t(a,c){const l=a.array,u=a.itemSize,f=a.normalized,p=new l.constructor(c.length*u);let d=0,x=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*u;for(let h=0;h<u;h++)p[x++]=l[d++]}return new Un(p,u,f)}if(this.index===null)return le("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new He,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let u=0,f=l.length;u<f;u++){const p=l[u],d=t(p,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let f=0,p=l.length;f<p;f++){const d=l[f];u.push(d.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(e))}const r=t.morphAttributes;for(const l in r){const u=[],f=r[l];for(let p=0,d=f.length;p<d;p++)u.push(f[p].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,u=o.length;l<u;l++){const f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class kh{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=yu,this.updateRanges=[],this.version=0,this.uuid=xi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Ql(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Ql(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Ql(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=xi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const on=new K;class oo{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?fo(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyMatrix4(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyNormalMatrix(t),this.setXYZ(e,on.x,on.y,on.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.transformDirection(t),this.setXYZ(e,on.x,on.y,on.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){so("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Un(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new oo(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){so("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ol(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):al(t,this.data.array)}}const zo=new K,Gh=new K,Hh=new ue;class Cn{constructor(t=new K(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=zo.subVectors(n,e).cross(Gh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const s=t.delta(zo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Hh.getNormalMatrix(t),s=this.coplanarPoint(zo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let Vh=0;class _i extends Ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vh++}),this.uuid=xi(),this.name="",this.type="Material",this.blending=Hs,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=iu,this.blendDst=su,this.blendEquation=is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=Js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vo,this.stencilZFail=vo,this.stencilZPass=vo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){le(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){le(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new te().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Cn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Vt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Vt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Ru extends _i{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new te(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ki;const Rs=new K,Zi=new K,Ji=new K,$i=new Vt,Cs=new Vt,Cu=new Ee,xr=new K,Ps=new K,_r=new K,jl=new Vt,ko=new Vt,tc=new Vt;class Wh extends Qe{constructor(t=new Ru){if(super(),this.isSprite=!0,this.type="Sprite",Ki===void 0){Ki=new He;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new kh(e,5);Ki.setIndex([0,1,2,0,2,3]),Ki.setAttribute("position",new oo(n,3,0,!1)),Ki.setAttribute("uv",new oo(n,2,3,!1))}this.geometry=Ki,this.material=t,this.center=new Vt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&be('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Zi.setFromMatrixScale(this.matrixWorld),Cu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ji.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Zi.multiplyScalar(-Ji.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;vr(xr.set(-.5,-.5,0),Ji,o,Zi,s,r),vr(Ps.set(.5,-.5,0),Ji,o,Zi,s,r),vr(_r.set(.5,.5,0),Ji,o,Zi,s,r),jl.set(0,0),ko.set(1,0),tc.set(1,1);let a=t.ray.intersectTriangle(xr,Ps,_r,!1,Rs);if(a===null&&(vr(Ps.set(-.5,.5,0),Ji,o,Zi,s,r),ko.set(0,1),a=t.ray.intersectTriangle(xr,_r,Ps,!1,Rs),a===null))return;const c=t.ray.origin.distanceTo(Rs);c<t.near||c>t.far||e.push({distance:c,point:Rs.clone(),uv:ei.getInterpolation(Rs,xr,Ps,_r,jl,ko,tc,new Vt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}}function vr(i,t,e,n,s,r){$i.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Cs.x=r*$i.x-s*$i.y,Cs.y=s*$i.x+r*$i.y):Cs.copy($i),i.copy(t),i.x+=Cs.x,i.y+=Cs.y,i.applyMatrix4(Cu)}const Qn=new K,Go=new K,Mr=new K,Sr=new K;class ul{constructor(t=new K,e=new K(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Qn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Qn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Qn.copy(this.origin).addScaledVector(this.direction,e),Qn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Go.copy(t).add(e).multiplyScalar(.5),Mr.copy(e).sub(t).normalize(),Sr.copy(this.origin).sub(Go);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Mr),a=Sr.dot(this.direction),c=-Sr.dot(Mr),l=Sr.lengthSq(),u=Math.abs(1-o*o);let f,p,d,x;if(u>0)if(f=o*c-a,p=o*a-c,x=r*u,f>=0)if(p>=-x)if(p<=x){const v=1/u;f*=v,p*=v,d=f*(f+o*p+2*a)+p*(o*f+p+2*c)+l}else p=r,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*c)+l;else p=-r,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*c)+l;else p<=-x?(f=Math.max(0,-(-o*r+a)),p=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+p*(p+2*c)+l):p<=x?(f=0,p=Math.min(Math.max(-r,-c),r),d=p*(p+2*c)+l):(f=Math.max(0,-(o*r+a)),p=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+p*(p+2*c)+l);else p=o>0?-r:r,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Go).addScaledVector(Mr,p),d}intersectSphere(t,e){if(t.radius<0)return null;Qn.subVectors(t.center,this.origin);const n=Qn.dot(this.direction),s=Qn.dot(Qn)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,p=this.origin;return l>=0?(n=(t.min.x-p.x)*l,s=(t.max.x-p.x)*l):(n=(t.max.x-p.x)*l,s=(t.min.x-p.x)*l),u>=0?(r=(t.min.y-p.y)*u,o=(t.max.y-p.y)*u):(r=(t.max.y-p.y)*u,o=(t.min.y-p.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-p.z)*f,c=(t.max.z-p.z)*f):(a=(t.max.z-p.z)*f,c=(t.min.z-p.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Qn)!==null}intersectTriangle(t,e,n,s,r){const o=this.origin,a=this.direction,c=a.x,l=a.y,u=a.z,f=t.x-o.x,p=t.y-o.y,d=t.z-o.z,x=e.x-o.x,v=e.y-o.y,m=e.z-o.z,h=n.x-o.x,_=n.y-o.y,S=n.z-o.z,M=Math.abs(c),b=Math.abs(l),y=Math.abs(u);let g,E,D,w,I,F,A,H,z,B,G,k;if(M>=b&&M>=y?(D=c,F=f,z=x,k=h,c>=0?(g=l,E=u,w=p,I=d,A=v,H=m,B=_,G=S):(g=u,E=l,w=d,I=p,A=m,H=v,B=S,G=_)):b>=y?(D=l,F=p,z=v,k=_,l>=0?(g=u,E=c,w=d,I=f,A=m,H=x,B=S,G=h):(g=c,E=u,w=f,I=d,A=x,H=m,B=h,G=S)):(D=u,F=d,z=m,k=S,u>=0?(g=c,E=l,w=f,I=p,A=x,H=v,B=h,G=_):(g=l,E=c,w=p,I=f,A=v,H=x,B=_,G=h)),D===0)return null;const P=g/D,Z=E/D,ut=1/D,pt=w-P*F,bt=I-Z*F,it=A-P*z,lt=H-Z*z,Tt=B-P*k,J=G-Z*k,tt=Tt*lt-J*it,Y=pt*J-bt*Tt,mt=it*bt-lt*pt;if(s){if(tt<0||Y<0||mt<0)return null}else if((tt<0||Y<0||mt<0)&&(tt>0||Y>0||mt>0))return null;const q=tt+Y+mt;if(q===0)return null;const $=ut*(tt*F+Y*z+mt*k);return(q>0?$<0:$>0)?null:this.at($/q,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ie extends _i{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=$a,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ec=new Ee,Ai=new ul,yr=new Ss,nc=new K,br=new K,Er=new K,wr=new K,ic=new K,sc=new K,rc=new K,Tr=new Vt,Ar=new Vt,Rr=new Vt,Ho=new Ne,Cr=new Ne,oc=new K,Pr=new K;class de extends Qe{constructor(t=new He,e=new Ie){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){const s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);const c=this.morphTargetInfluences;if(o&&c){Cr.setScalar(0);for(let l=0,u=o.length;l<u;l++){const f=c[l];f!==0&&(Ho.fromBufferAttribute(o[l],e),a?Cr.addScaledVector(Ho,f):Cr.addScaledVector(Ho.sub(n),f))}n.add(Cr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),yr.copy(n.boundingSphere),yr.applyMatrix4(r),Ai.copy(t.ray).recast(t.near),!(yr.containsPoint(Ai.origin)===!1&&(Ai.intersectSphere(yr,nc)===null||Ai.origin.distanceToSquared(nc)>(t.far-t.near)**2))&&(ec.copy(r).invert(),Ai.copy(t.ray).applyMatrix4(ec),!(n.boundingBox!==null&&Ai.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ai)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,p=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,v=p.length;x<v;x++){const m=p[x],h=o[m.materialIndex],_=Math.max(m.start,d.start),S=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let M=_,b=S;M<b;M+=3){const y=a.getX(M),g=a.getX(M+1),E=a.getX(M+2);s=Lr(this,h,t,n,l,u,f,y,g,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const x=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=x,h=v;m<h;m+=3){const _=a.getX(m),S=a.getX(m+1),M=a.getX(m+2);s=Lr(this,o,t,n,l,u,f,_,S,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,v=p.length;x<v;x++){const m=p[x],h=o[m.materialIndex],_=Math.max(m.start,d.start),S=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let M=_,b=S;M<b;M+=3){const y=M,g=M+1,E=M+2;s=Lr(this,h,t,n,l,u,f,y,g,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const x=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let m=x,h=v;m<h;m+=3){const _=m,S=m+1,M=m+2;s=Lr(this,o,t,n,l,u,f,_,S,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Xh(i,t,e,n,s,r,o,a){let c;if(t.side===un?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Di,a),c===null)return null;Pr.copy(a),Pr.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Pr);return l<e.near||l>e.far?null:{distance:l,point:Pr.clone(),object:i}}function Lr(i,t,e,n,s,r,o,a,c,l){i.getVertexAttribute("position",a,br),i.getVertexAttribute("position",c,Er),i.getVertexAttribute("position",l,wr);const u=Xh(i,t,e,n,br,Er,wr,oc);if(u){const f=new K;ei.getBarycoord(oc,br,Er,wr,f),s&&(i.getVertexAttribute("uv",a,Tr),i.getVertexAttribute("uv",c,Ar),i.getVertexAttribute("uv",l,Rr),u.uv=new Vt().addScaledVector(Tr,f.x).addScaledVector(Ar,f.y).addScaledVector(Rr,f.z)),r&&(i.getVertexAttribute("uv1",a,Tr),i.getVertexAttribute("uv1",c,Ar),i.getVertexAttribute("uv1",l,Rr),u.uv1=new Vt().addScaledVector(Tr,f.x).addScaledVector(Ar,f.y).addScaledVector(Rr,f.z)),o&&(i.getVertexAttribute("normal",a,ic),i.getVertexAttribute("normal",c,sc),i.getVertexAttribute("normal",l,rc),u.normal=new K().addScaledVector(ic,f.x).addScaledVector(sc,f.y).addScaledVector(rc,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const p={a,b:c,c:l,normal:new K,materialIndex:0};ei.getNormal(br,Er,wr,p.normal),u.face=p,u.barycoord=f}return u}class Pu extends $e{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Ge,u=Ge,f,p){super(null,o,a,c,l,u,s,r,f,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ac extends Un{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Qi=new Ee,lc=new Ee,Dr=[],cc=new Fi,qh=new Ee,Ls=new de,Ds=new Ss;class hs extends de{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ac(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,qh)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Fi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Qi),cc.copy(t.boundingBox).applyMatrix4(Qi),this.boundingBox.union(cc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ss),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Qi),Ds.copy(t.boundingSphere).applyMatrix4(Qi),this.boundingSphere.union(Ds)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Ls.geometry=this.geometry,Ls.material=this.material,Ls.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ds.copy(this.boundingSphere),Ds.applyMatrix4(n),t.ray.intersectsSphere(Ds)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Qi),lc.multiplyMatrices(n,Qi),Ls.matrixWorld=lc,Ls.raycast(t,Dr);for(let o=0,a=Dr.length;o<a;o++){const c=Dr[o];c.instanceId=r,c.object=this,e.push(c)}Dr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ac(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Pu(new Float32Array(s*this.count),s,this.count,el,_n));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const Ri=new Ss,Yh=new Vt(.5,.5),Ir=new K;class er{constructor(t=new Cn,e=new Cn,n=new Cn,s=new Cn,r=new Cn,o=new Cn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ln,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],f=r[5],p=r[6],d=r[7],x=r[8],v=r[9],m=r[10],h=r[11],_=r[12],S=r[13],M=r[14],b=r[15];if(s[0].setComponents(l-o,d-u,h-x,b-_).normalize(),s[1].setComponents(l+o,d+u,h+x,b+_).normalize(),s[2].setComponents(l+a,d+f,h+v,b+S).normalize(),s[3].setComponents(l-a,d-f,h-v,b-S).normalize(),n)s[4].setComponents(c,p,m,M).normalize(),s[5].setComponents(l-c,d-p,h-m,b-M).normalize();else if(s[4].setComponents(l-c,d-p,h-m,b-M).normalize(),e===Ln)s[5].setComponents(l+c,d+p,h+m,b+M).normalize();else if(e===Qs)s[5].setComponents(c,p,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ri.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ri.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ri)}intersectsSprite(t){Ri.center.set(0,0,0);const e=Yh.distanceTo(t.center);return Ri.radius=.7071067811865476+e,Ri.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ri)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Ir.x=s.normal.x>0?t.max.x:t.min.x,Ir.y=s.normal.y>0?t.max.y:t.min.y,Ir.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ir)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const uc=new Ee;class fl{constructor(){this.coordinateSystem=Ln,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){const r=e[s];uc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new er),n[s].setFromProjectionMatrix(uc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new er),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new fl().copy(this)}}class hl extends _i{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const fc=new Ee,Va=new ul,Nr=new Ss,Ur=new K;class Lu extends Qe{constructor(t=new He,e=new hl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Nr.copy(n.boundingSphere),Nr.applyMatrix4(s),Nr.radius+=r,t.ray.intersectsSphere(Nr)===!1)return;fc.copy(s).invert(),Va.copy(t.ray).applyMatrix4(fc);const a=r/s.getMaxScaleOnAxis(),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){const p=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let x=p,v=d;x<v;x++){const m=l.getX(x);Ur.fromBufferAttribute(f,m),hc(Ur,m,c,s,t,e,this)}}else{const p=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let x=p,v=d;x<v;x++)Ur.fromBufferAttribute(f,x),hc(Ur,x,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function hc(i,t,e,n,s,r,o){const a=Va.distanceSqToPoint(i);if(a<e){const c=new K;Va.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Du extends $e{constructor(t=[],e=mi,n,s,r,o,a,c,l,u){super(t,e,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Kh extends $e{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ds extends $e{constructor(t,e,n=Xn,s,r,o,a=Ge,c=Ge,l,u=oi,f=1){if(u!==oi&&u!==ti)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const p={width:t,height:e,depth:f};super(p,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ll(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Iu extends ds{constructor(t,e=Xn,n=mi,s,r,o=Ge,a=Ge,c,l=oi){const u={width:t,height:t,depth:1},f=[u,u,u,u,u,u];super(t,t,e,n,s,r,o,a,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Nu extends $e{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class sn extends He{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],u=[],f=[];let p=0,d=0;x("z","y","x",-1,-1,n,e,t,o,r,0),x("z","y","x",1,-1,n,e,-t,o,r,1),x("x","z","y",1,1,t,n,e,s,o,2),x("x","z","y",1,-1,t,n,-e,s,o,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new xe(l,3)),this.setAttribute("normal",new xe(u,3)),this.setAttribute("uv",new xe(f,2));function x(v,m,h,_,S,M,b,y,g,E,D){const w=M/g,I=b/E,F=M/2,A=b/2,H=y/2,z=g+1,B=E+1;let G=0,k=0;const P=new K;for(let Z=0;Z<B;Z++){const ut=Z*I-A;for(let pt=0;pt<z;pt++){const bt=pt*w-F;P[v]=bt*_,P[m]=ut*S,P[h]=H,l.push(P.x,P.y,P.z),P[v]=0,P[m]=0,P[h]=y>0?1:-1,u.push(P.x,P.y,P.z),f.push(pt/g),f.push(1-Z/E),G+=1}}for(let Z=0;Z<E;Z++)for(let ut=0;ut<g;ut++){const pt=p+ut+z*Z,bt=p+ut+z*(Z+1),it=p+(ut+1)+z*(Z+1),lt=p+(ut+1)+z*Z;c.push(pt,bt,lt),c.push(bt,it,lt),k+=6}a.addGroup(d,k,D),d+=k,p+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class dl extends He{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const o=[],a=[],c=[],l=[],u=e/2,f=Math.PI/2*t,p=e,d=2*f+p,x=n*2+r,v=s+1,m=new K,h=new K;for(let _=0;_<=x;_++){let S=0,M=0,b=0,y=0;if(_<=n){const D=_/n,w=D*Math.PI/2;M=-u-t*Math.cos(w),b=t*Math.sin(w),y=-t*Math.cos(w),S=D*f}else if(_<=n+r){const D=(_-n)/r;M=-u+D*e,b=t,y=0,S=f+D*p}else{const D=(_-n-r)/n,w=D*Math.PI/2;M=u+t*Math.sin(w),b=t*Math.cos(w),y=t*Math.sin(w),S=f+p+D*f}const g=Math.max(0,Math.min(1,S/d));let E=0;_===0?E=-.5/s:_===x&&(E=.5/s);for(let D=0;D<=s;D++){const w=D/s,I=w*Math.PI*2,F=Math.sin(I),A=Math.cos(I);h.x=-b*A,h.y=M,h.z=b*F,a.push(h.x,h.y,h.z),m.set(-b*A,y,b*F),m.normalize(),c.push(m.x,m.y,m.z),l.push(w+E,g)}if(_>0){const D=(_-1)*v;for(let w=0;w<s;w++){const I=D+w,F=D+w+1,A=_*v+w,H=_*v+w+1;o.push(I,F,A),o.push(F,H,A)}}}this.setIndex(o),this.setAttribute("position",new xe(a,3)),this.setAttribute("normal",new xe(c,3)),this.setAttribute("uv",new xe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dl(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class ps extends He{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new K,u=new Vt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,p=3;f<=e;f++,p+=3){const d=n+f/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[p]/t+1)/2,u.y=(o[p+1]/t+1)/2,c.push(u.x,u.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new xe(o,3)),this.setAttribute("normal",new xe(a,3)),this.setAttribute("uv",new xe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ps(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Fe extends He{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const u=[],f=[],p=[],d=[];let x=0;const v=[],m=n/2;let h=0;_(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new xe(f,3)),this.setAttribute("normal",new xe(p,3)),this.setAttribute("uv",new xe(d,2));function _(){const M=new K,b=new K;let y=0;const g=(e-t)/n;for(let E=0;E<=r;E++){const D=[],w=E/r,I=w*(e-t)+t;for(let F=0;F<=s;F++){const A=F/s,H=A*c+a,z=Math.sin(H),B=Math.cos(H);b.x=I*z,b.y=-w*n+m,b.z=I*B,f.push(b.x,b.y,b.z),M.set(z,g,B).normalize(),p.push(M.x,M.y,M.z),d.push(A,1-w),D.push(x++)}v.push(D)}for(let E=0;E<s;E++)for(let D=0;D<r;D++){const w=v[D][E],I=v[D+1][E],F=v[D+1][E+1],A=v[D][E+1];(t>0||D!==0)&&(u.push(w,I,A),y+=3),(e>0||D!==r-1)&&(u.push(I,F,A),y+=3)}l.addGroup(h,y,0),h+=y}function S(M){const b=x,y=new Vt,g=new K;let E=0;const D=M===!0?t:e,w=M===!0?1:-1;for(let F=1;F<=s;F++)f.push(0,m*w,0),p.push(0,w,0),d.push(.5,.5),x++;const I=x;for(let F=0;F<=s;F++){const H=F/s*c+a,z=Math.cos(H),B=Math.sin(H);g.x=D*B,g.y=m*w,g.z=D*z,f.push(g.x,g.y,g.z),p.push(0,w,0),y.x=z*.5+.5,y.y=B*.5*w+.5,d.push(y.x,y.y),x++}for(let F=0;F<s;F++){const A=b+F,H=I+F;M===!0?u.push(H,H+1,A):u.push(H+1,H,A),E+=3}l.addGroup(h,E,M===!0?1:2),h+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fe(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class bn extends Fe{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new bn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class or extends He{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new xe(r,3)),this.setAttribute("normal",new xe(r.slice(),3)),this.setAttribute("uv",new xe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){const S=new K,M=new K,b=new K;for(let y=0;y<e.length;y+=3)d(e[y+0],S),d(e[y+1],M),d(e[y+2],b),c(S,M,b,_)}function c(_,S,M,b){const y=b+1,g=[];for(let E=0;E<=y;E++){g[E]=[];const D=_.clone().lerp(M,E/y),w=S.clone().lerp(M,E/y),I=y-E;for(let F=0;F<=I;F++)F===0&&E===y?g[E][F]=D:g[E][F]=D.clone().lerp(w,F/I)}for(let E=0;E<y;E++)for(let D=0;D<2*(y-E)-1;D++){const w=Math.floor(D/2);D%2===0?(p(g[E][w+1]),p(g[E+1][w]),p(g[E][w])):(p(g[E][w+1]),p(g[E+1][w+1]),p(g[E+1][w]))}}function l(_){const S=new K;for(let M=0;M<r.length;M+=3)S.x=r[M+0],S.y=r[M+1],S.z=r[M+2],S.normalize().multiplyScalar(_),r[M+0]=S.x,r[M+1]=S.y,r[M+2]=S.z}function u(){const _=new K;for(let S=0;S<r.length;S+=3){_.x=r[S+0],_.y=r[S+1],_.z=r[S+2];const M=m(_)/2/Math.PI+.5,b=h(_)/Math.PI+.5;o.push(M,1-b)}x(),f()}function f(){for(let _=0;_<o.length;_+=6){const S=o[_+0],M=o[_+2],b=o[_+4],y=Math.max(S,M,b),g=Math.min(S,M,b);y>.9&&g<.1&&(S<.2&&(o[_+0]+=1),M<.2&&(o[_+2]+=1),b<.2&&(o[_+4]+=1))}}function p(_){r.push(_.x,_.y,_.z)}function d(_,S){const M=_*3;S.x=t[M+0],S.y=t[M+1],S.z=t[M+2]}function x(){const _=new K,S=new K,M=new K,b=new K,y=new Vt,g=new Vt,E=new Vt;for(let D=0,w=0;D<r.length;D+=9,w+=6){_.set(r[D+0],r[D+1],r[D+2]),S.set(r[D+3],r[D+4],r[D+5]),M.set(r[D+6],r[D+7],r[D+8]),y.set(o[w+0],o[w+1]),g.set(o[w+2],o[w+3]),E.set(o[w+4],o[w+5]),b.copy(_).add(S).add(M).divideScalar(3);const I=m(b);v(y,w+0,_,I),v(g,w+2,S,I),v(E,w+4,M,I)}}function v(_,S,M,b){b<0&&_.x===1&&(o[S]=_.x-1),M.x===0&&M.z===0&&(o[S]=b/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function h(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new or(t.vertices,t.indices,t.radius,t.detail)}}class nr extends or{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new nr(t.radius,t.detail)}}class li{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){le("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const u=n[s],p=n[s+1]-u,d=(o-u)/p;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Vt:new K);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new K,s=[],r=[],o=[],a=new K,c=new Ee;for(let d=0;d<=t;d++){const x=d/t;s[d]=this.getTangentAt(x,new K)}r[0]=new K,o[0]=new K;let l=Number.MAX_VALUE;const u=Math.abs(s[0].x),f=Math.abs(s[0].y),p=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),p<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const x=Math.acos(he(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,x))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(he(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let x=1;x<=t;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],d*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class Uu extends li{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Vt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=c-this.aX,d=l-this.aY;c=p*u-d*f+this.aX,l=p*f+d*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Zh extends Uu{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function pl(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,f){let p=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+f)+(c-a)/f;p*=u,d*=u,s(o,a,p,d)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const dc=new K,pc=new K,Vo=new pl,Wo=new pl,Xo=new pl;class Fu extends li{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new K){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(pc.subVectors(s[0],s[1]).add(s[0]),l=pc);const f=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(dc.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=dc),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let x=Math.pow(l.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(p),d),m=Math.pow(p.distanceToSquared(u),d);v<1e-4&&(v=1),x<1e-4&&(x=v),m<1e-4&&(m=v),Vo.initNonuniformCatmullRom(l.x,f.x,p.x,u.x,x,v,m),Wo.initNonuniformCatmullRom(l.y,f.y,p.y,u.y,x,v,m),Xo.initNonuniformCatmullRom(l.z,f.z,p.z,u.z,x,v,m)}else this.curveType==="catmullrom"&&(Vo.initCatmullRom(l.x,f.x,p.x,u.x,this.tension),Wo.initCatmullRom(l.y,f.y,p.y,u.y,this.tension),Xo.initCatmullRom(l.z,f.z,p.z,u.z,this.tension));return n.set(Vo.calc(c),Wo.calc(c),Xo.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new K().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function mc(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Jh(i,t){const e=1-i;return e*e*t}function $h(i,t){return 2*(1-i)*i*t}function Qh(i,t){return i*i*t}function Xs(i,t,e,n){return Jh(i,t)+$h(i,e)+Qh(i,n)}function jh(i,t){const e=1-i;return e*e*e*t}function td(i,t){const e=1-i;return 3*e*e*i*t}function ed(i,t){return 3*(1-i)*i*i*t}function nd(i,t){return i*i*i*t}function qs(i,t,e,n,s){return jh(i,t)+td(i,e)+ed(i,n)+nd(i,s)}class id extends li{constructor(t=new Vt,e=new Vt,n=new Vt,s=new Vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Vt){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(qs(t,s.x,r.x,o.x,a.x),qs(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class sd extends li{constructor(t=new K,e=new K,n=new K,s=new K){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new K){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(qs(t,s.x,r.x,o.x,a.x),qs(t,s.y,r.y,o.y,a.y),qs(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class rd extends li{constructor(t=new Vt,e=new Vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Vt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Vt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class od extends li{constructor(t=new K,e=new K){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new K){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new K){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ad extends li{constructor(t=new Vt,e=new Vt,n=new Vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Vt){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Xs(t,s.x,r.x,o.x),Xs(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ou extends li{constructor(t=new K,e=new K,n=new K){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new K){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Xs(t,s.x,r.x,o.x),Xs(t,s.y,r.y,o.y),Xs(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ml extends li{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Vt){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(mc(a,c.x,l.x,u.x,f.x),mc(a,c.y,l.y,u.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new Vt().fromArray(s))}return this}}var ld=Object.freeze({__proto__:null,ArcCurve:Zh,CatmullRomCurve3:Fu,CubicBezierCurve:id,CubicBezierCurve3:sd,EllipseCurve:Uu,LineCurve:rd,LineCurve3:od,QuadraticBezierCurve:ad,QuadraticBezierCurve3:Ou,SplineCurve:ml});class vi extends or{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new vi(t.radius,t.detail)}}class gl extends He{constructor(t=[new Vt(0,-.5),new Vt(.5,0),new Vt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=he(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],u=1/e,f=new K,p=new Vt,d=new K,x=new K,v=new K;let m=0,h=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,h=t[_+1].y-t[_].y,d.x=h*1,d.y=-m,d.z=h*0,v.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:v.normalize(),c.push(v.x,v.y,v.z);break;default:m=t[_+1].x-t[_].x,h=t[_+1].y-t[_].y,d.x=h*1,d.y=-m,d.z=h*0,x.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),c.push(d.x,d.y,d.z),v.copy(x)}for(let _=0;_<=e;_++){const S=n+_*u*s,M=Math.sin(S),b=Math.cos(S);for(let y=0;y<=t.length-1;y++){f.x=t[y].x*M,f.y=t[y].y,f.z=t[y].x*b,o.push(f.x,f.y,f.z),p.x=_/e,p.y=y/(t.length-1),a.push(p.x,p.y);const g=c[3*y+0]*M,E=c[3*y+1],D=c[3*y+0]*b;l.push(g,E,D)}}for(let _=0;_<e;_++)for(let S=0;S<t.length-1;S++){const M=S+_*t.length,b=M,y=M+t.length,g=M+t.length+1,E=M+1;r.push(b,y,E),r.push(g,E,y)}this.setIndex(r),this.setAttribute("position",new xe(o,3)),this.setAttribute("uv",new xe(a,2)),this.setAttribute("normal",new xe(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gl(t.points,t.segments,t.phiStart,t.phiLength)}}class Se extends or{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Se(t.radius,t.detail)}}class gi extends He{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,f=t/a,p=e/c,d=[],x=[],v=[],m=[];for(let h=0;h<u;h++){const _=h*p-o;for(let S=0;S<l;S++){const M=S*f-r;x.push(M,-_,0),v.push(0,0,1),m.push(S/a),m.push(1-h/c)}}for(let h=0;h<c;h++)for(let _=0;_<a;_++){const S=_+l*h,M=_+l*(h+1),b=_+1+l*(h+1),y=_+1+l*h;d.push(S,M,y),d.push(M,b,y)}this.setIndex(d),this.setAttribute("position",new xe(x,3)),this.setAttribute("normal",new xe(v,3)),this.setAttribute("uv",new xe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gi(t.width,t.height,t.widthSegments,t.heightSegments)}}class xl extends He{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],u=[];let f=t;const p=(e-t)/s,d=new K,x=new Vt;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){const h=r+m/n*o;d.x=f*Math.cos(h),d.y=f*Math.sin(h),c.push(d.x,d.y,d.z),l.push(0,0,1),x.x=(d.x/e+1)/2,x.y=(d.y/e+1)/2,u.push(x.x,x.y)}f+=p}for(let v=0;v<s;v++){const m=v*(n+1);for(let h=0;h<n;h++){const _=h+m,S=_,M=_+n+1,b=_+n+2,y=_+1;a.push(S,M,y),a.push(M,b,y)}}this.setIndex(a),this.setAttribute("position",new xe(c,3)),this.setAttribute("normal",new xe(l,3)),this.setAttribute("uv",new xe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xl(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Xe extends He{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const u=[],f=new K,p=new K,d=[],x=[],v=[],m=[];for(let h=0;h<=n;h++){const _=[],S=h/n,M=o+S*a,b=t*Math.cos(M),y=Math.sqrt(t*t-b*b);let g=0;h===0&&o===0?g=.5/e:h===n&&c===Math.PI&&(g=-.5/e);for(let E=0;E<=e;E++){const D=E/e,w=s+D*r;f.x=-y*Math.cos(w),f.y=b,f.z=y*Math.sin(w),x.push(f.x,f.y,f.z),p.copy(f).normalize(),v.push(p.x,p.y,p.z),m.push(D+g,1-S),_.push(l++)}u.push(_)}for(let h=0;h<n;h++)for(let _=0;_<e;_++){const S=u[h][_+1],M=u[h][_],b=u[h+1][_],y=u[h+1][_+1];(h!==0||o>0)&&d.push(S,M,y),(h!==n-1||c<Math.PI)&&d.push(M,b,y)}this.setIndex(d),this.setAttribute("position",new xe(x,3)),this.setAttribute("normal",new xe(v,3)),this.setAttribute("uv",new xe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xe(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Pe extends He{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);const c=[],l=[],u=[],f=[],p=new K,d=new K,x=new K;for(let v=0;v<=n;v++){const m=o+v/n*a;for(let h=0;h<=s;h++){const _=h/s*r;d.x=(t+e*Math.cos(m))*Math.cos(_),d.y=(t+e*Math.cos(m))*Math.sin(_),d.z=e*Math.sin(m),l.push(d.x,d.y,d.z),p.x=t*Math.cos(_),p.y=t*Math.sin(_),x.subVectors(d,p).normalize(),u.push(x.x,x.y,x.z),f.push(h/s),f.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){const h=(s+1)*v+m-1,_=(s+1)*(v-1)+m-1,S=(s+1)*(v-1)+m,M=(s+1)*v+m;c.push(h,_,M),c.push(_,S,M)}this.setIndex(c),this.setAttribute("position",new xe(l,3)),this.setAttribute("normal",new xe(u,3)),this.setAttribute("uv",new xe(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pe(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class _l extends He{constructor(t=new Ou(new K(-1,-1,0),new K(-1,1,0),new K(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new K,c=new K,l=new Vt;let u=new K;const f=[],p=[],d=[],x=[];v(),this.setIndex(x),this.setAttribute("position",new xe(f,3)),this.setAttribute("normal",new xe(p,3)),this.setAttribute("uv",new xe(d,2));function v(){for(let S=0;S<e;S++)m(S);m(r===!1?e:0),_(),h()}function m(S){u=t.getPointAt(S/e,u);const M=o.normals[S],b=o.binormals[S];for(let y=0;y<=s;y++){const g=y/s*Math.PI*2,E=Math.sin(g),D=-Math.cos(g);c.x=D*M.x+E*b.x,c.y=D*M.y+E*b.y,c.z=D*M.z+E*b.z,c.normalize(),p.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,f.push(a.x,a.y,a.z)}}function h(){for(let S=1;S<=e;S++)for(let M=1;M<=s;M++){const b=(s+1)*(S-1)+(M-1),y=(s+1)*S+(M-1),g=(s+1)*S+M,E=(s+1)*(S-1)+M;x.push(b,y,E),x.push(y,g,E)}}function _(){for(let S=0;S<=e;S++)for(let M=0;M<=s;M++)l.x=S/e,l.y=M/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new _l(new ld[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function ms(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];if(gc(s))s.isRenderTargetTexture?(le("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(gc(s[0])){const r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function an(i){const t={};for(let e=0;e<i.length;e++){const n=ms(i[e]);for(const s in n)t[s]=n[s]}return t}function gc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function cd(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Bu(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Me.workingColorSpace}const ud={clone:ms,merge:an};var fd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Fn extends _i{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fd,this.fragmentShader=hd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ms(t.uniforms),this.uniformsGroups=cd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new te().setHex(s.value);break;case"v2":this.uniforms[n].value=new Vt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new K().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ne().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ue().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ee().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class dd extends Fn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class fn extends _i{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=eo,this.normalScale=new Vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class pd extends fn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Vt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new te(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new te(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new te(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return he(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Dn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Dn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class md extends _i{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new te(16777215),this.specular=new te(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=eo,this.normalScale=new Vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=$a,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class gd extends _i{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class xd extends _i{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const qo={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(xc(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!xc(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function xc(i){try{const t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}class _d{constructor(t,e,n){const s=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){const f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,p=l.length;f<p;f+=2){const d=l[f],x=l[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const vd=new _d;class vl{constructor(t){this.manager=t!==void 0?t:vd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}vl.DEFAULT_MATERIAL_NAME="__DEFAULT";const ji=new WeakMap;class Md extends vl{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=qo.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let f=ji.get(o);f===void 0&&(f=[],ji.set(o,f)),f.push({onLoad:e,onError:s})}return o}const a=js("img");function c(){u(),e&&e(this);const f=ji.get(this)||[];for(let p=0;p<f.length;p++){const d=f[p];d.onLoad&&d.onLoad(this)}ji.delete(this),r.manager.itemEnd(t)}function l(f){u(),s&&s(f),qo.remove(`image:${t}`);const p=ji.get(this)||[];for(let d=0;d<p.length;d++){const x=p[d];x.onError&&x.onError(f)}ji.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),qo.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}}class Sd extends vl{constructor(t){super(t)}load(t,e,n,s){const r=new $e,o=new Md(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class Ml extends Qe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new te(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class ar extends Ml{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new te(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const Yo=new Ee,_c=new K,vc=new K;class zu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Vt(512,512),this.mapType=xn,this.map=null,this.mapPass=null,this.matrix=new Ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new er,this._frameExtents=new Vt(1,1),this._viewportCount=1,this._viewports=[new Ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;_c.setFromMatrixPosition(t.matrixWorld),e.position.copy(_c),vc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(vc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Yo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Yo,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Qs||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(Yo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Fr=new K,Or=new vs,zn=new K;class ku extends Qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ee,this.projectionMatrix=new Ee,this.projectionMatrixInverse=new Ee,this.coordinateSystem=Ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Fr,Or,zn),zn.x===1&&zn.y===1&&zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fr,Or,zn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){const s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Fr,Or,zn),zn.x===1&&zn.y===1&&zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fr,Or,zn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const di=new K,Mc=new Vt,Sc=new Vt;class ln extends ku{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=tr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Vs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return tr*2*Math.atan(Math.tan(Vs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(di.x,di.y).multiplyScalar(-t/di.z),di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(di.x,di.y).multiplyScalar(-t/di.z)}getViewSize(t,e){return this.getViewBounds(t,Mc,Sc),e.subVectors(Sc,Mc)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Vs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class yd extends zu{constructor(){super(new ln(90,1,.5,500)),this.isPointLightShadow=!0}}class Gu extends Ml{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new yd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class Sl extends ku{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class bd extends zu{constructor(){super(new Sl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class gs extends Ml{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.target=new Qe,this.shadow=new bd}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const ts=-90,es=1;class yl extends Qe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new ln(ts,es,t,e);s.layers=this.layers,this.add(s);const r=new ln(ts,es,t,e);r.layers=this.layers,this.add(r);const o=new ln(ts,es,t,e);o.layers=this.layers,this.add(o);const a=new ln(ts,es,t,e);a.layers=this.layers,this.add(a);const c=new ln(ts,es,t,e);c.layers=this.layers,this.add(c);const l=new ln(ts,es,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Qs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,u]=this.children,f=t.getRenderTarget(),p=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(f,p,d),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}}class Ed extends ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}const yc=new Ee;class bl{constructor(t,e,n=0,s=1/0){this.ray=new ul(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new cl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):be("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return yc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(yc),this}intersectObject(t,e=!0,n=[]){return Wa(t,this,n,e),n.sort(bc),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Wa(t[s],this,n,e);return n.sort(bc),n}}function bc(i,t){return i.distance-t.distance}function Wa(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)Wa(r[o],t,e,!0)}}function Ec(i,t,e,n){const s=wd(n);switch(e){case xu:return i*t;case el:return i*t/s.components*s.byteLength;case nl:return i*t/s.components*s.byteLength;case Ni:return i*t*2/s.components*s.byteLength;case il:return i*t*2/s.components*s.byteLength;case _u:return i*t*3/s.components*s.byteLength;case Wn:return i*t*4/s.components*s.byteLength;case sl:return i*t*4/s.components*s.byteLength;case qr:case Yr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Kr:case Zr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case pa:case ga:return Math.max(i,16)*Math.max(t,8)/4;case da:case ma:return Math.max(i,8)*Math.max(t,8)/2;case xa:case _a:case Ma:case Sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case va:case jr:case ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ba:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ea:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case wa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ta:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Aa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ra:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ca:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Pa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case La:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Da:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ia:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Na:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ua:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Fa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Oa:case Ba:case za:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ka:case Ga:return Math.ceil(i/4)*Math.ceil(t/4)*8;case to:case Ha:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function wd(i){switch(i){case xn:case du:return{byteLength:1,components:1};case $s:case pu:case qn:return{byteLength:2,components:1};case ja:case tl:return{byteLength:2,components:4};case Xn:case Qa:case _n:return{byteLength:4,components:1};case mu:case gu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ja}}));typeof window<"u"&&(window.__THREE__?le("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ja);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Hu(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Td(i){const t=new WeakMap;function e(c,l){const u=c.array,f=c.usage,p=u.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,u,f),c.onUploadCallback();let x;if(u instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)x=i.HALF_FLOAT;else if(u instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=i.SHORT;else if(u instanceof Uint32Array)x=i.UNSIGNED_INT;else if(u instanceof Int32Array)x=i.INT;else if(u instanceof Int8Array)x=i.BYTE;else if(u instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:p}}function n(c,l,u){const f=l.array,p=l.updateRanges;if(i.bindBuffer(u,c),p.length===0)i.bufferSubData(u,0,f);else{p.sort(s);let d=0;for(let x=1;x<p.length;x++){const v=p[d],m=p[x];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++d,p[d]=m)}p.length=d+1;for(let x=0,v=p.length;x<v;x++){const m=p[x];i.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);const l=t.get(c);l&&(i.deleteBuffer(l.buffer),t.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){const f=t.get(c);(!f||f.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}const u=t.get(c);if(u===void 0)t.set(c,e(c,l));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,c,l),u.version=c.version}}return{get:r,remove:o,update:a}}var Ad=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rd=`#ifdef USE_ALPHAHASH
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
#endif`,Cd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Pd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ld=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Dd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Id=`#ifdef USE_AOMAP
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
#endif`,Nd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ud=`#ifdef USE_BATCHING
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
#endif`,Fd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Od=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,kd=`#ifdef USE_IRIDESCENCE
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
#endif`,Gd=`#ifdef USE_BUMPMAP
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
#endif`,Hd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Yd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Kd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Zd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Jd=`#define PI 3.141592653589793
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
} // validated`,$d=`vec3 transformedNormal = objectNormal;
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
#endif`,Qd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ep=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,np="gl_FragColor = linearToOutputTexel( gl_FragColor );",ip=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sp=`#ifdef USE_ENVMAP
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
#endif`,rp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,op=`#ifdef USE_ENVMAP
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
#endif`,ap=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lp=`#ifdef USE_ENVMAP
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
#endif`,cp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,up=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dp=`#ifdef USE_GRADIENTMAP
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
}`,pp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,_p=`#ifdef USE_ANISOTROPY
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
#endif`,vp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bp=`PhysicalMaterial material;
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
#endif`,Ep=`uniform sampler2D dfgLUT;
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
}`,wp=`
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
#endif`,Tp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ap=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Cp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Pp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ip=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Np=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Up=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Fp=`#if defined( USE_POINTS_UV )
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
#endif`,Op=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Gp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hp=`#ifdef USE_MORPHTARGETS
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
#endif`,Vp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Xp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Zp=`#ifdef USE_NORMALMAP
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
#endif`,Jp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$p=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,t0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,e0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,n0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,i0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,s0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,r0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,o0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,a0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,l0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,c0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,u0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,f0=`float getShadowMask() {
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
}`,h0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,d0=`#ifdef USE_SKINNING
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
#endif`,p0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,m0=`#ifdef USE_SKINNING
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
#endif`,g0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,x0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,v0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,M0=`#ifdef USE_TRANSMISSION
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
#endif`,S0=`#ifdef USE_TRANSMISSION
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
#endif`,y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const T0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,A0=`uniform sampler2D t2D;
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
}`,R0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C0=`uniform float backgroundBlurriness;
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
}`,P0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D0=`#include <common>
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
}`,I0=`#if DEPTH_PACKING == 3200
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
}`,N0=`#define DISTANCE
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
}`,U0=`#define DISTANCE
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
}`,F0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,O0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B0=`uniform float scale;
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
}`,z0=`uniform vec3 diffuse;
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
}`,k0=`#include <common>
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
}`,G0=`uniform vec3 diffuse;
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
}`,H0=`#define LAMBERT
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
}`,V0=`#define LAMBERT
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
}`,W0=`#define MATCAP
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
}`,X0=`#define MATCAP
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
}`,q0=`#define NORMAL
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
}`,Y0=`#define NORMAL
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
}`,K0=`#define PHONG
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
}`,Z0=`#define PHONG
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
}`,J0=`#define STANDARD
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
}`,$0=`#define STANDARD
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
}`,Q0=`#define TOON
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
}`,j0=`#define TOON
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
}`,tm=`uniform float size;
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
}`,em=`uniform vec3 diffuse;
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
}`,nm=`#include <common>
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
}`,im=`uniform vec3 color;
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
}`,sm=`uniform float rotation;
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
}`,rm=`uniform vec3 diffuse;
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
}`,pe={alphahash_fragment:Ad,alphahash_pars_fragment:Rd,alphamap_fragment:Cd,alphamap_pars_fragment:Pd,alphatest_fragment:Ld,alphatest_pars_fragment:Dd,aomap_fragment:Id,aomap_pars_fragment:Nd,batching_pars_vertex:Ud,batching_vertex:Fd,begin_vertex:Od,beginnormal_vertex:Bd,bsdfs:zd,iridescence_fragment:kd,bumpmap_pars_fragment:Gd,clipping_planes_fragment:Hd,clipping_planes_pars_fragment:Vd,clipping_planes_pars_vertex:Wd,clipping_planes_vertex:Xd,color_fragment:qd,color_pars_fragment:Yd,color_pars_vertex:Kd,color_vertex:Zd,common:Jd,defaultnormal_vertex:$d,displacementmap_pars_vertex:Qd,displacementmap_vertex:jd,emissivemap_fragment:tp,emissivemap_pars_fragment:ep,colorspace_fragment:np,colorspace_pars_fragment:ip,envmap_fragment:sp,envmap_common_pars_fragment:rp,envmap_pars_fragment:op,envmap_pars_vertex:ap,envmap_physical_pars_fragment:_p,envmap_vertex:lp,fog_vertex:cp,fog_pars_vertex:up,fog_fragment:fp,fog_pars_fragment:hp,gradientmap_pars_fragment:dp,lightmap_pars_fragment:pp,lights_lambert_fragment:mp,lights_lambert_pars_fragment:gp,lights_pars_begin:xp,lights_toon_fragment:vp,lights_toon_pars_fragment:Mp,lights_phong_fragment:Sp,lights_phong_pars_fragment:yp,lights_physical_fragment:bp,lights_physical_pars_fragment:Ep,lights_fragment_begin:wp,lights_fragment_maps:Tp,lights_fragment_end:Ap,lightprobes_pars_fragment:Rp,logdepthbuf_fragment:Cp,logdepthbuf_pars_fragment:Pp,logdepthbuf_pars_vertex:Lp,logdepthbuf_vertex:Dp,map_fragment:Ip,map_pars_fragment:Np,map_particle_fragment:Up,map_particle_pars_fragment:Fp,metalnessmap_fragment:Op,metalnessmap_pars_fragment:Bp,morphinstance_vertex:zp,morphcolor_vertex:kp,morphnormal_vertex:Gp,morphtarget_pars_vertex:Hp,morphtarget_vertex:Vp,normal_fragment_begin:Wp,normal_fragment_maps:Xp,normal_pars_fragment:qp,normal_pars_vertex:Yp,normal_vertex:Kp,normalmap_pars_fragment:Zp,clearcoat_normal_fragment_begin:Jp,clearcoat_normal_fragment_maps:$p,clearcoat_pars_fragment:Qp,iridescence_pars_fragment:jp,opaque_fragment:t0,packing:e0,premultiplied_alpha_fragment:n0,project_vertex:i0,dithering_fragment:s0,dithering_pars_fragment:r0,roughnessmap_fragment:o0,roughnessmap_pars_fragment:a0,shadowmap_pars_fragment:l0,shadowmap_pars_vertex:c0,shadowmap_vertex:u0,shadowmask_pars_fragment:f0,skinbase_vertex:h0,skinning_pars_vertex:d0,skinning_vertex:p0,skinnormal_vertex:m0,specularmap_fragment:g0,specularmap_pars_fragment:x0,tonemapping_fragment:_0,tonemapping_pars_fragment:v0,transmission_fragment:M0,transmission_pars_fragment:S0,uv_pars_fragment:y0,uv_pars_vertex:b0,uv_vertex:E0,worldpos_vertex:w0,background_vert:T0,background_frag:A0,backgroundCube_vert:R0,backgroundCube_frag:C0,cube_vert:P0,cube_frag:L0,depth_vert:D0,depth_frag:I0,distance_vert:N0,distance_frag:U0,equirect_vert:F0,equirect_frag:O0,linedashed_vert:B0,linedashed_frag:z0,meshbasic_vert:k0,meshbasic_frag:G0,meshlambert_vert:H0,meshlambert_frag:V0,meshmatcap_vert:W0,meshmatcap_frag:X0,meshnormal_vert:q0,meshnormal_frag:Y0,meshphong_vert:K0,meshphong_frag:Z0,meshphysical_vert:J0,meshphysical_frag:$0,meshtoon_vert:Q0,meshtoon_frag:j0,points_vert:tm,points_frag:em,shadow_vert:nm,shadow_frag:im,sprite_vert:sm,sprite_frag:rm};class El extends Nn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Du(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new sn(5,5,5),r=new Fn({name:"CubemapFromEquirect",uniforms:ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:un,blending:os});r.uniforms.tEquirect.value=e;const o=new de(s,r),a=e.minFilter;return e.minFilter===cs&&(e.minFilter=hn),new yl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class Vu{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new yl(1,10,null),this._boxMesh=new de(new sn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===mi||t.mapping===Ii?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tc(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=wc(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;const o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tc(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wc(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function ao(i,t,e){return new El(i,{minFilter:cs,generateMipmaps:t,type:qn,colorSpace:no,depthBuffer:e})}function ys(i,t,e){return new Fn({name:i,uniforms:t,vertexShader:pe.cube_vert,fragmentShader:e,side:un,blending:os,depthTest:!1,depthWrite:!1})}function wc(i){return ys(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Tc(i){return ys(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const om=256,Ac=256,am=512;class lm{constructor(t){this._cubeMapGenerator=new Vu(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){const s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(ro(6/r),16),om),a=Math.min(2*o,Ac),c=2/a,l=2/o,u=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=ao(o,!1,!1),n.texture.minFilter=hn);const f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=cm());const p=this._blurMaterial.uniforms;return p.envMap.value=f.texture,p.falloff.value=-.5/(u*u),p.level.value=Math.log2(f.width/a),p.sourceSize.value=a,p.radius.value=o>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){const e=t.image,s=t.mapping===mi||t.mapping===Ii?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(ro(s),Ac),am);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ao(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function cm(){return ys("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const qt={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ue}},envmap:{envMap:{value:null},envMapRotation:{value:new ue},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ue},normalScale:{value:new Vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0},uvTransform:{value:new ue}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new Vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}}},Hn={basic:{uniforms:an([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:an([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,qt.lights,{emissive:{value:new te(0)},envMapIntensity:{value:1}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:an([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,qt.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:an([qt.common,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.roughnessmap,qt.metalnessmap,qt.fog,qt.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:an([qt.common,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.gradientmap,qt.fog,qt.lights,{emissive:{value:new te(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:an([qt.common,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:an([qt.points,qt.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:an([qt.common,qt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:an([qt.common,qt.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:an([qt.common,qt.bumpmap,qt.normalmap,qt.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:an([qt.sprite,qt.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ue}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distance:{uniforms:an([qt.common,qt.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distance_vert,fragmentShader:pe.distance_frag},shadow:{uniforms:an([qt.lights,qt.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};Hn.physical={uniforms:an([Hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ue},clearcoatNormalScale:{value:new Vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ue},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ue},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ue},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ue},transmissionSamplerSize:{value:new Vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ue},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ue},anisotropyVector:{value:new Vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ue}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};const Br={r:0,b:0,g:0},um=new Ee,Wu=new ue;Wu.set(-1,0,0,0,1,0,0,0,1);function fm(i,t,e,n,s,r){const o=new te(0);let a=s===!0?0:1,c,l,u=null,f=0,p=null,d=new WeakMap,x=null;function v(b){let y=b.isScene===!0?b.background:null;if(y&&y.isTexture){const g=y.mapping;(g===mi||g===Ii||g===Wr||g===Xr)&&b.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=m(b):y=t.get(y)}return y}function m(b){const y=b.background;let g=d.get(b);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},d.set(b,g));const E=b.backgroundBlurriness;if(g.texture!==y||g.version!==y.pmremVersion||g.blurriness!==E){const D=y.image;if(!(D&&(y.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;x===null&&(x=new lm(i)),g.renderTarget=x.fromTexture(y,E,g.renderTarget),g.texture!==y&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),y.addEventListener("dispose",g.onTextureDispose),g.texture=y),g.version=y.pmremVersion,g.blurriness=E}return g.renderTarget.texture}function h(b){let y=!1;const g=v(b);g===null?S(o,a):g&&g.isColor&&(S(g,1),y=!0);const E=i.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(b,y){const g=v(y);g&&g.isCubeTexture?(l===void 0&&(l=new de(new sn(1,1,1),new Fn({name:"BackgroundCubeMaterial",uniforms:ms(Hn.backgroundCube.uniforms),vertexShader:Hn.backgroundCube.vertexShader,fragmentShader:Hn.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,D,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=g,l.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(um.makeRotationFromEuler(y.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Wu),l.material.toneMapped=Me.getTransfer(g.colorSpace)!==Ae,(u!==g||f!==g.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=g,f=g.version,p=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null)):g&&g.isTexture&&(c===void 0&&(c=new de(new gi(2,2),new Fn({name:"BackgroundMaterial",uniforms:ms(Hn.background.uniforms),vertexShader:Hn.background.vertexShader,fragmentShader:Hn.background.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=g,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Me.getTransfer(g.colorSpace)!==Ae,g.matrixAutoUpdate===!0&&g.updateMatrix(),c.material.uniforms.uvTransform.value.copy(g.matrix),(u!==g||f!==g.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=g,f=g.version,p=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function S(b,y){b.getRGB(Br,Bu(i)),e.buffers.color.setClear(Br.r,Br.g,Br.b,y,r)}function M(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return o},setClearColor:function(b,y=1){o.set(b),a=y,S(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,S(o,a)},render:h,addToRenderList:_,dispose:M}}function hm(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null);let r=s,o=!1;function a(I,F,A,H,z){let B=!1;const G=f(I,H,A,F);r!==G&&(r=G,l(r.object)),B=d(I,H,A,z),B&&x(I,H,A,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,M(I,F,A,H),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function c(){return i.createVertexArray()}function l(I){return i.bindVertexArray(I)}function u(I){return i.deleteVertexArray(I)}function f(I,F,A,H){const z=H.wireframe===!0;let B=n[F.id];B===void 0&&(B={},n[F.id]=B);const G=I.isInstancedMesh===!0?I.id:0;let k=B[G];k===void 0&&(k={},B[G]=k);let P=k[A.id];P===void 0&&(P={},k[A.id]=P);let Z=P[z];return Z===void 0&&(Z=p(c()),P[z]=Z),Z}function p(I){const F=[],A=[],H=[];for(let z=0;z<e;z++)F[z]=0,A[z]=0,H[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:A,attributeDivisors:H,object:I,attributes:{},index:null}}function d(I,F,A,H){const z=r.attributes,B=F.attributes;let G=0;const k=A.getAttributes();for(const P in k)if(k[P].location>=0){const ut=z[P];let pt=B[P];if(pt===void 0&&(P==="instanceMatrix"&&I.instanceMatrix&&(pt=I.instanceMatrix),P==="instanceColor"&&I.instanceColor&&(pt=I.instanceColor)),ut===void 0||ut.attribute!==pt||pt&&ut.data!==pt.data)return!0;G++}return r.attributesNum!==G||r.index!==H}function x(I,F,A,H){const z={},B=F.attributes;let G=0;const k=A.getAttributes();for(const P in k)if(k[P].location>=0){let ut=B[P];ut===void 0&&(P==="instanceMatrix"&&I.instanceMatrix&&(ut=I.instanceMatrix),P==="instanceColor"&&I.instanceColor&&(ut=I.instanceColor));const pt={};pt.attribute=ut,ut&&ut.data&&(pt.data=ut.data),z[P]=pt,G++}r.attributes=z,r.attributesNum=G,r.index=H}function v(){const I=r.newAttributes;for(let F=0,A=I.length;F<A;F++)I[F]=0}function m(I){h(I,0)}function h(I,F){const A=r.newAttributes,H=r.enabledAttributes,z=r.attributeDivisors;A[I]=1,H[I]===0&&(i.enableVertexAttribArray(I),H[I]=1),z[I]!==F&&(i.vertexAttribDivisor(I,F),z[I]=F)}function _(){const I=r.newAttributes,F=r.enabledAttributes;for(let A=0,H=F.length;A<H;A++)F[A]!==I[A]&&(i.disableVertexAttribArray(A),F[A]=0)}function S(I,F,A,H,z,B,G){G===!0?i.vertexAttribIPointer(I,F,A,z,B):i.vertexAttribPointer(I,F,A,H,z,B)}function M(I,F,A,H){v();const z=H.attributes,B=A.getAttributes(),G=F.defaultAttributeValues;for(const k in B){const P=B[k];if(P.location>=0){let Z=z[k];if(Z===void 0&&(k==="instanceMatrix"&&I.instanceMatrix&&(Z=I.instanceMatrix),k==="instanceColor"&&I.instanceColor&&(Z=I.instanceColor)),Z!==void 0){const ut=Z.normalized,pt=Z.itemSize,bt=t.get(Z);if(bt===void 0)continue;const it=bt.buffer,lt=bt.type,Tt=bt.bytesPerElement,J=lt===i.INT||lt===i.UNSIGNED_INT||Z.gpuType===Qa;if(Z.isInterleavedBufferAttribute){const tt=Z.data,Y=tt.isInterleavedBuffer===!0?tt.stride:tt.itemSize,mt=Z.offset;if(tt.isInstancedInterleavedBuffer||tt.isInstancedBufferAttribute){for(let q=0;q<P.locationSize;q++)h(P.location+q,tt.meshPerAttribute);I.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let q=0;q<P.locationSize;q++)m(P.location+q);i.bindBuffer(i.ARRAY_BUFFER,it);for(let q=0;q<P.locationSize;q++)S(P.location+q,pt/P.locationSize,lt,ut,Y*Tt,(mt+pt/P.locationSize*q)*Tt,J)}else{if(Z.isInstancedBufferAttribute){for(let tt=0;tt<P.locationSize;tt++)h(P.location+tt,Z.meshPerAttribute);I.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let tt=0;tt<P.locationSize;tt++)m(P.location+tt);i.bindBuffer(i.ARRAY_BUFFER,it);for(let tt=0;tt<P.locationSize;tt++)S(P.location+tt,pt/P.locationSize,lt,ut,pt*Tt,pt/P.locationSize*tt*Tt,J)}}else if(G!==void 0){const ut=G[k];if(ut!==void 0)switch(ut.length){case 2:i.vertexAttrib2fv(P.location,ut);break;case 3:i.vertexAttrib3fv(P.location,ut);break;case 4:i.vertexAttrib4fv(P.location,ut);break;default:i.vertexAttrib1fv(P.location,ut)}}}}_()}function b(){D();for(const I in n){const F=n[I];for(const A in F){const H=F[A];for(const z in H){const B=H[z];for(const G in B)u(B[G].object),delete B[G];delete H[z]}}delete n[I]}}function y(I){if(n[I.id]===void 0)return;const F=n[I.id];for(const A in F){const H=F[A];for(const z in H){const B=H[z];for(const G in B)u(B[G].object),delete B[G];delete H[z]}}delete n[I.id]}function g(I){for(const F in n){const A=n[F];for(const H in A){const z=A[H];if(z[I.id]===void 0)continue;const B=z[I.id];for(const G in B)u(B[G].object),delete B[G];delete z[I.id]}}}function E(I){for(const F in n){const A=n[F],H=I.isInstancedMesh===!0?I.id:0,z=A[H];if(z!==void 0){for(const B in z){const G=z[B];for(const k in G)u(G[k].object),delete G[k];delete z[B]}delete A[H],Object.keys(A).length===0&&delete n[F]}}}function D(){w(),o=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:w,dispose:b,releaseStatesOfGeometry:y,releaseStatesOfObject:E,releaseStatesOfProgram:g,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function dm(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),e.update(l,n,u))}function a(c,l,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let p=0;for(let d=0;d<u;d++)p+=l[d];e.update(p,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function pm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==Wn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){const E=g===qn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==xn&&g!==_n&&!E&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const u=c(l);u!==l&&(le("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&le("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&le("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:p,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:M,maxSamples:b,samples:y}}function mm(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new Cn,a=new ue,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){const d=f.length!==0||p||n!==0||s;return s=p,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){e=u(f,p,0)},this.setState=function(f,p,d){const x=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,h=i.get(f);if(!s||x===null||x.length===0||r&&!m)r?u(null):l();else{const _=r?0:n,S=_*4;let M=h.clippingState||null;c.value=M,M=u(x,p,S,d);for(let b=0;b!==S;++b)M[b]=e[b];h.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,p,d,x){const v=f!==null?f.length:0;let m=null;if(v!==0){if(m=c.value,x!==!0||m===null){const h=d+v*4,_=p.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<h)&&(m=new Float32Array(h));for(let S=0,M=d;S!==v;++S,M+=4)o.copy(f[S]).applyMatrix4(_,a),o.normal.toArray(m,M),m[M+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}const Rc=256,gm=3,xm=20,Xu=256,qu=16,_m=3,vm=new K,Mm=new te;class lo{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Vu(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=vm}=r,c=this._renderer;this._setSize(o);const l=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);const f=c.autoClear,p=c.autoClearColor,d=c.autoClearDepth,x=c.autoClearStencil,v=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(t.background=c.getClearColor(Mm));const m=new yl(n,s,u);return m.position.copy(a),m.update(c,t),c.autoClear=f,c.autoClearColor=p,c.autoClearDepth=d,c.autoClearStencil=x,t.background=v,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Rc,ro(t))}_fromTexture(t,e){t.mapping===mi||t.mapping===Ii?this._setSize(t.image.length===0?Rc:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=ao(t,!1,!1),n=Math.log2(t)-gm;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ao(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Sm(),this._integrationMaterial=ym());const e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/qu);for(let o=0;o<=n;o++){const a=lo.lodToRoughness(o,n);if(o>n-_m)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{const c=a>0?Math.log2(e)+.5*Math.log2(6/(Xu*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=bm());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}}function Sm(){return ys("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Xu}u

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
	`)}function ym(){return ys("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:qu}},`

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
	`)}function bm(){return ys("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${xm}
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
	`)}function Em(i){let t=new WeakMap,e=new WeakMap,n=null;function s(p,d=!1){return p==null?null:d?o(p):r(p)}function r(p){if(p&&p.isTexture){const d=p.mapping;if(d===Wr||d===Xr)if(t.has(p)){const x=t.get(p).texture;return a(x,p.mapping)}else{const x=p.image;if(x&&x.height>0){const v=new El(x.height);return v.fromEquirectangularTexture(i,p),t.set(p,v),p.addEventListener("dispose",l),a(v.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){const d=p.mapping,x=d===Wr||d===Xr,v=d===mi||d===Ii;if(x||v){let m=e.get(p);const h=m!==void 0?m.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==h)return n===null&&(n=new lo(i)),m=x?n.fromEquirectangular(p,m):n.fromCubemap(p,m),m.texture.pmremVersion=p.pmremVersion,e.set(p,m),m.texture;if(m!==void 0)return m.texture;{const _=p.image;return x&&_&&_.height>0||v&&_&&c(_)?(n===null&&(n=new lo(i)),m=x?n.fromEquirectangular(p):n.fromCubemap(p),m.texture.pmremVersion=p.pmremVersion,e.set(p,m),p.addEventListener("dispose",u),m.texture):null}}}return p}function a(p,d){return d===Wr?p.mapping=mi:d===Xr&&(p.mapping=Ii),p}function c(p){let d=0;const x=6;for(let v=0;v<x;v++)p[v]!==void 0&&d++;return d===x}function l(p){const d=p.target;d.removeEventListener("dispose",l);const x=t.get(d);x!==void 0&&(t.delete(d),x.dispose())}function u(p){const d=p.target;d.removeEventListener("dispose",u);const x=e.get(d);x!==void 0&&(e.delete(d),x.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function wm(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Dn("WebGLRenderer: "+n+" extension not supported."),s}}}function Tm(i,t,e,n){const s={},r=new WeakMap,o=new FinalizationRegistry(x=>delete s[x]);function a(x){c(x.target)}function c(x){x.index!==null&&t.remove(x.index);for(const m in x.attributes)t.remove(x.attributes[m]);x.removeEventListener("dispose",a),delete s[x.id],o.unregister(x);const v=r.get(x);v&&(t.remove(v),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function l(x,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function u(x){const v=x.attributes;for(const m in v)t.update(v[m],i.ARRAY_BUFFER)}function f(x){const v=x.index,m=x.attributes.position;let h=0;if(m===void 0)return;const _=v!==null?v.count:m.count-1,S=m.count>=65535?Au:Tu,M=new S(Math.ceil(_/3)*6,1),b=M.array;if(v!==null){const g=v.array;h=v.version;for(let E=0,D=0;E<_;E+=3){const w=g[E+0],I=g[E+1],F=g[E+2];b[D++]=w,b[D++]=I,b[D++]=I,b[D++]=F,b[D++]=F,b[D++]=w}}else{h=m.version;for(let g=0,E=0;g<_;g+=3){const D=g+0,w=g+1,I=g+2;b[E++]=D,b[E++]=w,b[E++]=w,b[E++]=I,b[E++]=I,b[E++]=D}}M.version=h;const y=r.get(x);y&&t.remove(y),r.set(x,M)}function p(x){const v=r.get(x);if(v){const m=x.index;m!==null&&v.version<m.version&&f(x)}else f(x);return r.get(x)}function d(){for(const x in s){const v=s[x].deref();v!==void 0&&c(v)}}return{get:l,update:u,getWireframeAttribute:p,dispose:d}}function Am(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,p){i.drawElements(n,p,r,f*o),e.update(p,n,1)}function l(f,p,d){d!==0&&(i.drawElementsInstanced(n,p,r,f*o,d),e.update(p,n,d))}function u(f,p,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,d);let v=0;for(let m=0;m<d;m++)v+=p[m];e.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Rm(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:be("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Cm(i,t,e){const n=new WeakMap,s=new Ne;function r(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0;let p=n.get(a);if(p===void 0||p.count!==f){let D=function(){g.dispose(),n.delete(a),a.removeEventListener("dispose",D)};p!==void 0&&p.texture.dispose();const d=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],h=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let S=0;d===!0&&(S=1),x===!0&&(S=2),v===!0&&(S=3);let M=a.attributes.position.count*S,b=1;M>t.maxTextureSize&&(b=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const y=new Float32Array(M*b*4*f),g=new Eu(y,M,b,f);g.type=_n,g.needsUpdate=!0;const E=S*4;for(let w=0;w<f;w++){const I=m[w],F=h[w],A=_[w],H=M*b*4*w;for(let z=0;z<I.count;z++){const B=z*E;d===!0&&(s.fromBufferAttribute(I,z),y[H+B+0]=s.x,y[H+B+1]=s.y,y[H+B+2]=s.z,y[H+B+3]=0),x===!0&&(s.fromBufferAttribute(F,z),y[H+B+4]=s.x,y[H+B+5]=s.y,y[H+B+6]=s.z,y[H+B+7]=0),v===!0&&(s.fromBufferAttribute(A,z),y[H+B+8]=s.x,y[H+B+9]=s.y,y[H+B+10]=s.z,y[H+B+11]=A.itemSize===4?s.w:1)}}p={count:f,texture:g,size:new Vt(M,b)},n.set(a,p),a.addEventListener("dispose",D)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];const x=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function Pm(i,t,e,n,s){let r=new WeakMap;function o(l){const u=s.render.frame,f=l.geometry,p=t.get(l,f);if(r.get(p)!==u&&(t.update(p),r.set(p,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){const d=l.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return p}function a(){r=new WeakMap}function c(l){const u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}const Lm={[ru]:"LINEAR_TONE_MAPPING",[ou]:"REINHARD_TONE_MAPPING",[au]:"CINEON_TONE_MAPPING",[lu]:"ACES_FILMIC_TONE_MAPPING",[uu]:"AGX_TONE_MAPPING",[fu]:"NEUTRAL_TONE_MAPPING",[cu]:"CUSTOM_TONE_MAPPING"};function Dm(i,t,e,n,s,r){const o=new Nn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,c=null,l=null;const u=new He;u.setAttribute("position",new xe([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new xe([0,2,0,0,2,0],2));const f=new dd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new de(u,f),d=new Sl(-1,1,1,-1,0,1);let x=null,v=null,m=!1,h,_=null,S=[],M=!1,b=performance.now();this.setSize=function(y,g){o.setSize(y,g),a!==null&&a.setSize(y,g),c!==null&&c.setSize(y,g);for(let E=0;E<S.length;E++){const D=S[E];D.setSize&&D.setSize(y,g)}},this.setEffects=function(y){S=y,M=S.length>0&&S[0].isRenderPass===!0;const g=o.width,E=o.height;S.length>0&&a===null&&(a=new Nn(g,E,{type:qn,depthBuffer:!1,stencilBuffer:!1}),c=new Nn(g,E,{type:qn,depthBuffer:!1,stencilBuffer:!1}));const D=s===!0&&S.some(w=>w.needsDepthTexture===!0);D!==(o.depthTexture!==null)&&(D===!0&&l===null&&(l=new ds(g,E),r===!0&&(l.format=ti,l.type=us)),o.dispose(),o.depthTexture=D?l:null,o.resolveDepthBuffer=D,o.storeMultisampledDepthBuffer=D);for(let w=0;w<S.length;w++){const I=S[w];I.setSize&&I.setSize(g,E),D&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(l)}},this.begin=function(y,g){if(m||y.toneMapping===si&&S.length===0)return!1;if(_=g,g!==null){const E=g.width,D=g.height;(o.width!==E||o.height!==D)&&this.setSize(E,D)}return M===!1&&y.setRenderTarget(o),h=y.toneMapping,y.toneMapping=si,!0},this.hasRenderPass=function(){return M},this.end=function(y){y.toneMapping=h,m=!0;const g=performance.now(),E=(g-b)/1e3;b=g;let D=o,w=a;for(let I=0;I<S.length;I++){const F=S[I];F.enabled!==!1&&(F.render(y,w,D,E),F.needsSwap!==!1&&(D=w,w=w===a?c:a))}if(x!==y.outputColorSpace||v!==y.toneMapping){x=y.outputColorSpace,v=y.toneMapping,f.defines={},Me.getTransfer(x)===Ae&&(f.defines.SRGB_TRANSFER="");const I=Lm[v];I&&(f.defines[I]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=D.texture,y.setRenderTarget(_),y.render(p,d),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),f.dispose()}}const Yu=new $e,Ku=new ds(1,1),Zu=new Iu(1),Ju=new Eu,$u=new Rh,Qu=new Du,Cc=[],Pc=[],Lc=new Float32Array(16),Dc=new Float32Array(9),Ic=new Float32Array(4);function bs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Cc[s];if(r===void 0&&(r=new Float32Array(s),Cc[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function qe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ye(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ho(i,t){let e=Pc[t];e===void 0&&(e=new Int32Array(t),Pc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Im(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Nm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2fv(this.addr,t),Ye(e,t)}}function Um(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(qe(e,t))return;i.uniform3fv(this.addr,t),Ye(e,t)}}function Fm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4fv(this.addr,t),Ye(e,t)}}function Om(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;Ic.set(n),i.uniformMatrix2fv(this.addr,!1,Ic),Ye(e,n)}}function Bm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;Dc.set(n),i.uniformMatrix3fv(this.addr,!1,Dc),Ye(e,n)}}function zm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;Lc.set(n),i.uniformMatrix4fv(this.addr,!1,Lc),Ye(e,n)}}function km(i,t){const e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Gm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2iv(this.addr,t),Ye(e,t)}}function Hm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;i.uniform3iv(this.addr,t),Ye(e,t)}}function Vm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4iv(this.addr,t),Ye(e,t)}}function Wm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Xm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2uiv(this.addr,t),Ye(e,t)}}function qm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;i.uniform3uiv(this.addr,t),Ye(e,t)}}function Ym(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4uiv(this.addr,t),Ye(e,t)}}function po(i){return i.version===0&&(i.compareFunction=Su,i.needsUpdate=!0),i}function Km(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=po(Ku):r=Yu,e.setTexture2D(t||r,s)}function Zm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||$u,s)}function Jm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=po(Zu):r=Qu,e.setTextureCube(t||r,s)}function $m(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ju,s)}function Qm(i){switch(i){case 5126:return Im;case 35664:return Nm;case 35665:return Um;case 35666:return Fm;case 35674:return Om;case 35675:return Bm;case 35676:return zm;case 5124:case 35670:return km;case 35667:case 35671:return Gm;case 35668:case 35672:return Hm;case 35669:case 35673:return Vm;case 5125:return Wm;case 36294:return Xm;case 36295:return qm;case 36296:return Ym;case 35678:case 36198:case 36298:case 36306:case 35682:return Km;case 35679:case 36299:case 36307:return Zm;case 35680:case 36300:case 36308:case 36293:return Jm;case 36289:case 36303:case 36311:case 36292:return $m}}function jm(i,t){i.uniform1fv(this.addr,t)}function tg(i,t){const e=bs(t,this.size,2);i.uniform2fv(this.addr,e)}function eg(i,t){const e=bs(t,this.size,3);i.uniform3fv(this.addr,e)}function ng(i,t){const e=bs(t,this.size,4);i.uniform4fv(this.addr,e)}function ig(i,t){const e=bs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function sg(i,t){const e=bs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function rg(i,t){const e=bs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function og(i,t){i.uniform1iv(this.addr,t)}function ag(i,t){i.uniform2iv(this.addr,t)}function lg(i,t){i.uniform3iv(this.addr,t)}function cg(i,t){i.uniform4iv(this.addr,t)}function ug(i,t){i.uniform1uiv(this.addr,t)}function fg(i,t){i.uniform2uiv(this.addr,t)}function hg(i,t){i.uniform3uiv(this.addr,t)}function dg(i,t){i.uniform4uiv(this.addr,t)}function pg(i,t,e){const n=this.cache,s=t.length,r=ho(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=po(Ku):o=Yu;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function mg(i,t,e){const n=this.cache,s=t.length,r=ho(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||$u,r[o])}function gg(i,t,e){const n=this.cache,s=t.length,r=ho(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=po(Zu):o=Qu;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function xg(i,t,e){const n=this.cache,s=t.length,r=ho(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Ju,r[o])}function _g(i){switch(i){case 5126:return jm;case 35664:return tg;case 35665:return eg;case 35666:return ng;case 35674:return ig;case 35675:return sg;case 35676:return rg;case 5124:case 35670:return og;case 35667:case 35671:return ag;case 35668:case 35672:return lg;case 35669:case 35673:return cg;case 5125:return ug;case 36294:return fg;case 36295:return hg;case 36296:return dg;case 35678:case 36198:case 36298:case 36306:case 35682:return pg;case 35679:case 36299:case 36307:return mg;case 35680:case 36300:case 36308:case 36293:return gg;case 36289:case 36303:case 36311:case 36292:return xg}}class vg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Qm(e.type)}}class Mg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=_g(e.type)}}class Sg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const Ko=/(\w+)(\])?(\[|\.)?/g;function Nc(i,t){i.seq.push(t),i.map[t.id]=t}function yg(i,t,e){const n=i.name,s=n.length;for(Ko.lastIndex=0;;){const r=Ko.exec(n),o=Ko.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Nc(e,l===void 0?new vg(a,i,t):new Mg(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Sg(a),Nc(e,f)),e=f}}}class Jr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);yg(a,c,this)}const s=[],r=[];for(const o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function Uc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const bg=37297;let Eg=0;function wg(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Fc=new ue;function Tg(i){Me._getMatrix(Fc,Me.workingColorSpace,i);const t=`mat3( ${Fc.elements.map(e=>e.toFixed(4))} )`;switch(Me.getTransfer(i)){case io:return[t,"LinearTransferOETF"];case Ae:return[t,"sRGBTransferOETF"];default:return le("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Oc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+wg(i.getShaderSource(t),a)}else return r}function Ag(i,t){const e=Tg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Rg={[ru]:"Linear",[ou]:"Reinhard",[au]:"Cineon",[lu]:"ACESFilmic",[uu]:"AgX",[fu]:"Neutral",[cu]:"Custom"};function Cg(i,t){const e=Rg[t];return e===void 0?(le("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const zr=new K;function Pg(){Me.getLuminanceCoefficients(zr);const i=zr.x.toFixed(4),t=zr.y.toFixed(4),e=zr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Lg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Bs).join(`
`)}function Dg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ig(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Bs(i){return i!==""}function Bc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function zc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Ng=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xa(i){return i.replace(Ng,Ug)}function Ug(i,t){const e=pe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Xa(e)}const Fg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kc(i){return i.replace(Fg,Og)}function Og(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Gc(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}const Bg={[Gs]:"SHADOWMAP_TYPE_PCF",[Os]:"SHADOWMAP_TYPE_VSM"};function zg(i){return Bg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const kg={[Ii]:"ENVMAP_MODE_REFRACTION"};function Gg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":kg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Hg={[$a]:"ENVMAP_BLENDING_MULTIPLY",[Yf]:"ENVMAP_BLENDING_MIX",[Kf]:"ENVMAP_BLENDING_ADD"};function Vg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Hg[i.combine]||"ENVMAP_BLENDING_NONE"}function Wg(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=zg(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Gg(e),f=Vg(e),p=Lg(e),d=Dg(r),x=s.createProgram();let v,m,h=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Bs).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Bs).join(`
`),m.length>0&&(m+=`
`)):(v=[Gc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bs).join(`
`),m=[Gc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==si?"#define TONE_MAPPING":"",e.toneMapping!==si?pe.tonemapping_pars_fragment:"",e.toneMapping!==si?Cg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,Ag("linearToOutputTexel",e.outputColorSpace),Pg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Bs).join(`
`)),o=Xa(o),o=Bc(o,e),o=zc(o,e),a=Xa(a),a=Bc(a,e),a=zc(a,e),o=kc(o),a=kc(a),e.isRawShaderMaterial!==!0&&(h=`#version 300 es
`,v=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===Bl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Bl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const _=h+v+o,S=h+m+a,M=Uc(s,s.VERTEX_SHADER,_),b=Uc(s,s.FRAGMENT_SHADER,S);s.attachShader(x,M),s.attachShader(x,b),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function y(w){if(i.debug.checkShaderErrors){const I=s.getProgramInfoLog(x)||"",F=s.getShaderInfoLog(M)||"",A=s.getShaderInfoLog(b)||"",H=I.trim(),z=F.trim(),B=A.trim();let G=!0,k=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,M,b);else{const P=Oc(s,M,"vertex"),Z=Oc(s,b,"fragment");be("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+H+`
`+P+`
`+Z)}else H!==""?le("WebGLProgram: Program Info Log:",H):(z===""||B==="")&&(k=!1);k&&(w.diagnostics={runnable:G,programLog:H,vertexShader:{log:z,prefix:v},fragmentShader:{log:B,prefix:m}})}s.deleteShader(M),s.deleteShader(b),g=new Jr(s,x),E=Ig(s,x)}let g;this.getUniforms=function(){return g===void 0&&y(this),g};let E;this.getAttributes=function(){return E===void 0&&y(this),E};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(x,bg)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Eg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=b,this}let Xg=0;class qg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Yg(t),e.set(t,n)),n}}class Yg{constructor(t){this.id=Xg++,this.code=t,this.usedTimes=0}}function Kg(i){return i===Ni||i===jr||i===to}function Zg(i,t,e,n,s,r){const o=new cl,a=new qg,c=new Set,l=[],u=new Map,f=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(g){return c.add(g),g===0?"uv":`uv${g}`}function x(g,E,D,w,I,F){const A=w.fog,H=I.geometry,z=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?w.environment:null,B=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,G=t.get(g.envMap||z,B),k=p[g.type];let P=n.precision;g.precision!==null&&(P=n.getMaxPrecision(g.precision),P!==g.precision&&le("WebGLProgram.getParameters:",g.precision,"not supported, using",P,"instead."));const Z=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ut=Z!==void 0?Z.length:0;let pt=0;H.morphAttributes.position!==void 0&&(pt=1),H.morphAttributes.normal!==void 0&&(pt=2),H.morphAttributes.color!==void 0&&(pt=3);let bt,it,lt,Tt;if(k){const Dt=Hn[k];bt=Dt.vertexShader,it=Dt.fragmentShader}else{bt=g.vertexShader,it=g.fragmentShader;const Dt=a.getVertexShaderStage(g),Qt=a.getFragmentShaderStage(g);a.update(g,Dt,Qt),lt=Dt.id,Tt=Qt.id}const J=i.getRenderTarget(),tt=i.state.buffers.depth.getReversed(),Y=I.isInstancedMesh===!0,mt=I.isBatchedMesh===!0,q=!!g.map,$=!!g.matcap,ft=!!G,vt=ft&&G.isPMREMTexture===!0,At=!!g.aoMap,rt=!!g.lightMap,Nt=!!g.bumpMap&&g.wireframe===!1,wt=!!g.normalMap,Pt=!!g.displacementMap,Lt=!!g.emissiveMap,St=!!g.metalnessMap,et=!!g.roughnessMap,Mt=g.anisotropy>0,O=g.clearcoat>0,Xt=g.diffuseRoughness>0,zt=g.dispersion>0,Wt=g.retroreflectivity>0,Ct=g.iridescence>0,ie=g.sheen>0,kt=g.transmission>0,Kt=Mt&&!!g.anisotropyMap,N=O&&!!g.clearcoatMap,T=O&&!!g.clearcoatNormalMap,at=O&&!!g.clearcoatRoughnessMap,Rt=Xt&&!!g.diffuseRoughnessMap,j=Ct&&!!g.iridescenceMap,ct=Ct&&!!g.iridescenceThicknessMap,V=ie&&!!g.sheenColorMap,W=ie&&!!g.sheenRoughnessMap,X=!!g.specularMap,ot=!!g.specularColorMap,xt=!!g.specularIntensityMap,L=kt&&!!g.transmissionMap,st=kt&&!!g.thicknessMap,U=!!g.gradientMap,Q=!!g.alphaMap,gt=g.alphaTest>0,Et=!!g.alphaHash,It=!!g.extensions;let ht=si;g.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(ht=i.toneMapping);const Ft=vt?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Bt={shaderID:k,shaderType:g.type,shaderName:g.name,vertexShader:bt,fragmentShader:it,defines:g.defines,customVertexShaderID:lt,customFragmentShaderID:Tt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:P,batching:mt,batchingColor:mt&&I._colorsTexture!==null,instancing:Y,instancingColor:Y&&I.instanceColor!==null,instancingMorph:Y&&I.morphTexture!==null,outputColorSpace:J===null?i.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Me.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:q,matcap:$,envMap:ft,envMapMode:ft&&G.mapping,envMapPMREM:vt,envMapMaxLod:vt?Ft.length-1:null,envMapSize:vt?Ft[0].width:null,aoMap:At,lightMap:rt,bumpMap:Nt,normalMap:wt,displacementMap:Pt,emissiveMap:Lt,normalMapObjectSpace:wt&&g.normalMapType===$f,normalMapTangentSpace:wt&&g.normalMapType===eo,packedNormalMap:wt&&g.normalMapType===eo&&Kg(g.normalMap.format),metalnessMap:St,roughnessMap:et,anisotropy:Mt,anisotropyMap:Kt,clearcoat:O,clearcoatMap:N,clearcoatNormalMap:T,clearcoatRoughnessMap:at,diffuseRoughness:Xt,diffuseRoughnessMap:Rt,dispersion:zt,retroreflection:Wt,iridescence:Ct,iridescenceMap:j,iridescenceThicknessMap:ct,sheen:ie,sheenColorMap:V,sheenRoughnessMap:W,specularMap:X,specularColorMap:ot,specularIntensityMap:xt,transmission:kt,transmissionMap:L,thicknessMap:st,gradientMap:U,opaque:g.transparent===!1&&g.blending===Hs&&g.alphaToCoverage===!1,alphaMap:Q,alphaTest:gt,alphaHash:Et,combine:g.combine,mapUv:q&&d(g.map.channel),aoMapUv:At&&d(g.aoMap.channel),lightMapUv:rt&&d(g.lightMap.channel),bumpMapUv:Nt&&d(g.bumpMap.channel),normalMapUv:wt&&d(g.normalMap.channel),displacementMapUv:Pt&&d(g.displacementMap.channel),emissiveMapUv:Lt&&d(g.emissiveMap.channel),metalnessMapUv:St&&d(g.metalnessMap.channel),roughnessMapUv:et&&d(g.roughnessMap.channel),anisotropyMapUv:Kt&&d(g.anisotropyMap.channel),clearcoatMapUv:N&&d(g.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&d(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Rt&&d(g.diffuseRoughnessMap.channel),iridescenceMapUv:j&&d(g.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&d(g.iridescenceThicknessMap.channel),sheenColorMapUv:V&&d(g.sheenColorMap.channel),sheenRoughnessMapUv:W&&d(g.sheenRoughnessMap.channel),specularMapUv:X&&d(g.specularMap.channel),specularColorMapUv:ot&&d(g.specularColorMap.channel),specularIntensityMapUv:xt&&d(g.specularIntensityMap.channel),transmissionMapUv:L&&d(g.transmissionMap.channel),thicknessMapUv:st&&d(g.thicknessMap.channel),alphaMapUv:Q&&d(g.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(wt||Mt),vertexNormals:!!H.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!H.attributes.uv&&(q||Q),fog:!!A,useFog:g.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||H.attributes.normal===void 0&&wt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:tt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:pt,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(Dt=>Dt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:ht,decodeVideoTexture:q&&g.map.isVideoTexture===!0&&Me.getTransfer(g.map.colorSpace)===Ae,decodeVideoTextureEmissive:Lt&&g.emissiveMap.isVideoTexture===!0&&Me.getTransfer(g.emissiveMap.colorSpace)===Ae,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Pn,flipSided:g.side===un,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:It&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(It&&g.extensions.multiDraw===!0||mt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Bt.vertexUv1s=c.has(1),Bt.vertexUv2s=c.has(2),Bt.vertexUv3s=c.has(3),c.clear(),Bt}function v(g){const E=[];if(g.shaderID?E.push(g.shaderID):(E.push(g.customVertexShaderID),E.push(g.customFragmentShaderID)),g.defines!==void 0)for(const D in g.defines)E.push(D),E.push(g.defines[D]);return g.isRawShaderMaterial===!1&&(m(E,g),h(E,g)),E.push(g.customProgramCacheKey),E.join()}function m(g,E){g.push(E.precision),g.push(E.outputColorSpace),g.push(E.envMapMode),g.push(E.envMapPMREM),g.push(E.envMapMaxLod),g.push(E.envMapSize),g.push(E.mapUv),g.push(E.alphaMapUv),g.push(E.lightMapUv),g.push(E.aoMapUv),g.push(E.bumpMapUv),g.push(E.normalMapUv),g.push(E.displacementMapUv),g.push(E.emissiveMapUv),g.push(E.metalnessMapUv),g.push(E.roughnessMapUv),g.push(E.anisotropyMapUv),g.push(E.clearcoatMapUv),g.push(E.clearcoatNormalMapUv),g.push(E.clearcoatRoughnessMapUv),g.push(E.diffuseRoughnessMapUv),g.push(E.iridescenceMapUv),g.push(E.iridescenceThicknessMapUv),g.push(E.sheenColorMapUv),g.push(E.sheenRoughnessMapUv),g.push(E.specularMapUv),g.push(E.specularColorMapUv),g.push(E.specularIntensityMapUv),g.push(E.transmissionMapUv),g.push(E.thicknessMapUv),g.push(E.combine),g.push(E.fogExp2),g.push(E.sizeAttenuation),g.push(E.morphTargetsCount),g.push(E.numSunLights),g.push(E.numDirLights),g.push(E.numPointLights),g.push(E.numSpotLights),g.push(E.numSpotLightMaps),g.push(E.numHemiLights),g.push(E.numRectAreaLights),g.push(E.numSunLightShadows),g.push(E.numDirLightShadows),g.push(E.numPointLightShadows),g.push(E.numSpotLightShadows),g.push(E.numSpotLightShadowsWithMaps),g.push(E.numLightProbeGrids),g.push(E.shadowMapType),g.push(E.toneMapping),g.push(E.numClippingPlanes),g.push(E.numClipIntersection),g.push(E.depthPacking)}function h(g,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function _(g){const E=p[g.type];let D;if(E){const w=Hn[E];D=ud.clone(w.uniforms)}else D=g.uniforms;return D}function S(g,E){let D=u.get(E);return D!==void 0?++D.usedTimes:(D=new Wg(i,E,g,s),l.push(D),u.set(E,D)),D}function M(g){if(--g.usedTimes===0){const E=l.indexOf(g);l[E]=l[l.length-1],l.pop(),u.delete(g.cacheKey),g.destroy()}}function b(g){a.remove(g)}function y(){a.dispose()}return{getParameters:x,getProgramCacheKey:v,getUniforms:_,acquireProgram:S,releaseProgram:M,releaseShaderCache:b,programs:l,dispose:y}}function Jg(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function $g(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Hc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Vc(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(p){let d=0;return p.isInstancedMesh&&(d+=2),p.isSkinnedMesh&&(d+=1),d}function a(p,d,x,v,m,h){let _=i[t];return _===void 0?(_={id:p.id,object:p,geometry:d,material:x,materialVariant:o(p),groupOrder:v,renderOrder:p.renderOrder,z:m,group:h},i[t]=_):(_.id=p.id,_.object=p,_.geometry=d,_.material=x,_.materialVariant=o(p),_.groupOrder=v,_.renderOrder=p.renderOrder,_.z=m,_.group=h),t++,_}function c(p,d,x,v,m,h,_){_.reversedDepth===!0&&(m=-m);const S=a(p,d,x,v,m,h);x.transmission>0?n.push(S):x.transparent===!0?s.push(S):e.push(S)}function l(p,d,x,v,m,h){const _=a(p,d,x,v,m,h);x.transmission>0?n.unshift(_):x.transparent===!0?s.unshift(_):e.unshift(_)}function u(p,d){e.length>1&&e.sort(p||$g),n.length>1&&n.sort(d||Hc),s.length>1&&s.sort(d||Hc)}function f(){for(let p=t,d=i.length;p<d;p++){const x=i[p];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:f,sort:u}}function Qg(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new Vc,i.set(n,[o])):s>=r.length?(o=new Vc,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function jg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new K,color:new te};break;case"SpotLight":e={position:new K,direction:new K,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new K,color:new te,distance:0,decay:0};break;case"HemisphereLight":e={direction:new K,skyColor:new te,groundColor:new te};break;case"RectAreaLight":e={color:new te,position:new K,halfWidth:new K,halfHeight:new K};break}return i[t.id]=e,e}}}function tx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let ex=0;function nx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function ix(i){const t=new jg,e=tx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new K,r=new Ee,o=new Ee;function a(l){let u=0,f=0,p=0,d=0,x=0,v=0,m=0,h=0,_=0,S=0,M=0,b=0,y=0,g=0,E=0,D=0;l.sort(nx);for(let I=0,F=l.length;I<F;I++){const A=l[I],H=A.color,z=A.intensity,B=A.distance;let G=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===Ni?G=A.shadow.map.texture:G=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)u+=H.r*z,f+=H.g*z,p+=H.b*z;else if(A.isSunLight){const k=t.get(A);if(k.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const P=A.shadow,Z=e.get(A);Z.shadowIntensity=P.intensity,Z.shadowBias=P.bias,Z.shadowNormalBias=P.normalBias,Z.shadowRadius=P.radius,Z.shadowMapSize.copy(P.mapSize).multiply(P.getFrameExtents()),n.sunShadow[x]=Z,n.sunShadowMap[x]=G;const ut=P.getViewportCount();for(let pt=0;pt<ut;pt++)n.sunShadowMatrix[v+pt]=P.getMatrix(pt),n.sunShadowCascade[v+pt]=P._cascadeData[pt];v+=ut,x++}n.sun[d]=k,d++}else if(A.isDirectionalLight){const k=t.get(A);if(k.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const P=A.shadow,Z=e.get(A);Z.shadowIntensity=P.intensity,Z.shadowBias=P.bias,Z.shadowNormalBias=P.normalBias,Z.shadowRadius=P.radius,Z.shadowMapSize=P.mapSize,n.directionalShadow[m]=Z,n.directionalShadowMap[m]=G,n.directionalShadowMatrix[m]=A.shadow.matrix,b++}n.directional[m]=k,m++}else if(A.isSpotLight){const k=t.get(A);k.position.setFromMatrixPosition(A.matrixWorld),k.color.copy(H).multiplyScalar(z),k.distance=B,k.coneCos=Math.cos(A.angle),k.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),k.decay=A.decay,n.spot[_]=k;const P=A.shadow;if(A.map&&(n.spotLightMap[E]=A.map,E++,P.updateMatrices(A),A.castShadow&&D++),n.spotLightMatrix[_]=P.matrix,A.castShadow){const Z=e.get(A);Z.shadowIntensity=P.intensity,Z.shadowBias=P.bias,Z.shadowNormalBias=P.normalBias,Z.shadowRadius=P.radius,Z.shadowMapSize=P.mapSize,n.spotShadow[_]=Z,n.spotShadowMap[_]=G,g++}_++}else if(A.isRectAreaLight){const k=t.get(A);k.color.copy(H).multiplyScalar(z),k.halfWidth.set(A.width*.5,0,0),k.halfHeight.set(0,A.height*.5,0),n.rectArea[S]=k,S++}else if(A.isPointLight){const k=t.get(A);if(k.color.copy(A.color).multiplyScalar(A.intensity),k.distance=A.distance,k.decay=A.decay,A.castShadow){const P=A.shadow,Z=e.get(A);Z.shadowIntensity=P.intensity,Z.shadowBias=P.bias,Z.shadowNormalBias=P.normalBias,Z.shadowRadius=P.radius,Z.shadowMapSize=P.mapSize,Z.shadowCameraNear=P.camera.near,Z.shadowCameraFar=P.camera.far,n.pointShadow[h]=Z,n.pointShadowMap[h]=G,n.pointShadowMatrix[h]=A.shadow.matrix,y++}n.point[h]=k,h++}else if(A.isHemisphereLight){const k=t.get(A);k.skyColor.copy(A.color).multiplyScalar(z),k.groundColor.copy(A.groundColor).multiplyScalar(z),n.hemi[M]=k,M++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=qt.LTC_FLOAT_1,n.rectAreaLTC2=qt.LTC_FLOAT_2):(n.rectAreaLTC1=qt.LTC_HALF_1,n.rectAreaLTC2=qt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=p;const w=n.hash;(w.sunLength!==d||w.directionalLength!==m||w.pointLength!==h||w.spotLength!==_||w.rectAreaLength!==S||w.hemiLength!==M||w.numSunShadows!==x||w.numDirectionalShadows!==b||w.numPointShadows!==y||w.numSpotShadows!==g||w.numSpotMaps!==E)&&(n.sun.length=d,n.directional.length=m,n.spot.length=_,n.rectArea.length=S,n.point.length=h,n.hemi.length=M,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+E-D,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=D,w.sunLength=d,w.directionalLength=m,w.pointLength=h,w.spotLength=_,w.rectAreaLength=S,w.hemiLength=M,w.numSunShadows=x,w.numDirectionalShadows=b,w.numPointShadows=y,w.numSpotShadows=g,w.numSpotMaps=E,n.version=ex++)}function c(l,u){let f=0,p=0,d=0,x=0,v=0,m=0;const h=u.matrixWorldInverse;for(let _=0,S=l.length;_<S;_++){const M=l[_];if(M.isSunLight){const b=n.sun[f];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(h),f++}else if(M.isDirectionalLight){const b=n.directional[p];b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(h),p++}else if(M.isSpotLight){const b=n.spot[x];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(h),b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(h),x++}else if(M.isRectAreaLight){const b=n.rectArea[v];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(h),o.identity(),r.copy(M.matrixWorld),r.premultiply(h),o.extractRotation(r),b.halfWidth.set(M.width*.5,0,0),b.halfHeight.set(0,M.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),v++}else if(M.isPointLight){const b=n.point[d];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(h),d++}else if(M.isHemisphereLight){const b=n.hemi[m];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(h),m++}}}return{setup:a,setupView:c,state:n}}function Wc(i){const t=new ix(i),e=[],n=[],s=[];function r(f){u.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function c(){t.setup(e),s.sort((f,p)=>f.priority-p.priority||f.id-p.id)}function l(f){t.setupView(e,f)}const u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function sx(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Wc(i),t.set(s,[a])):r>=o.length?(a=new Wc(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const rx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ox=`uniform sampler2D shadow_pass;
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
}`,ax=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],lx=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],Xc=new Ee,Is=new K,Zo=new K;function cx(i,t,e){let n=new er;const s=new Vt,r=new Vt,o=new Ne,a=new gd,c=new xd,l={},u=e.maxTextureSize,f={[Di]:un,[un]:Di,[Pn]:Pn},p=new Fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Vt},radius:{value:4}},vertexShader:rx,fragmentShader:ox}),d=p.clone();d.defines.HORIZONTAL_PASS=1;const x=new He;x.setAttribute("position",new Un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new de(x,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gs;let h=this.type;this.render=function(y,g,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;this.type===Rf&&(le("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Gs);const D=i.getRenderTarget(),w=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),F=i.state;F.setBlending(os),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const A=h!==this.type;A&&g.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(z=>z.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,z=y.length;H<z;H++){const B=y[H],G=B.shadow;if(G===void 0){le("WebGLShadowMap:",B,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);const k=G.getFrameExtents();s.multiply(k),r.copy(G.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/k.x),s.x=r.x*k.x,G.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/k.y),s.y=r.y*k.y,G.mapSize.y=r.y));const P=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=P,G.map===null||A===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Os){if(B.isPointLight){le("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Nn(s.x,s.y,{format:Ni,type:qn,minFilter:hn,magFilter:hn,generateMipmaps:!1}),G.map.texture.name=B.name+".shadowMap",G.map.depthTexture=new ds(s.x,s.y,_n),G.map.depthTexture.name=B.name+".shadowMapDepth",G.map.depthTexture.format=oi,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Ge,G.map.depthTexture.magFilter=Ge}else B.isPointLight?(G.map=new El(s.x),G.map.depthTexture=new Iu(s.x,Xn)):(G.map=new Nn(s.x,s.y),G.map.depthTexture=new ds(s.x,s.y,Xn)),G.map.depthTexture.name=B.name+".shadowMap",G.map.depthTexture.format=oi,this.type===Gs?(G.map.depthTexture.compareFunction=P?Mu:vu,G.map.depthTexture.minFilter=hn,G.map.depthTexture.magFilter=hn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Ge,G.map.depthTexture.magFilter=Ge);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);const Z=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();B.isPointLight!==!0&&G.updateMatrices(B,E);const ut=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:E.layers;for(let pt=0;pt<Z;pt++){const bt=G.getCamera(pt);if(B.isPointLight){const it=G.camera,lt=G.matrix,Tt=B.distance||it.far;Tt!==it.far&&(it.far=Tt,it.updateProjectionMatrix()),Is.setFromMatrixPosition(B.matrixWorld),it.position.copy(Is),Zo.copy(it.position),Zo.add(ax[pt]),it.up.copy(lx[pt]),it.lookAt(Zo),it.updateMatrixWorld(),lt.makeTranslation(-Is.x,-Is.y,-Is.z),Xc.multiplyMatrices(it.projectionMatrix,it.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Xc,it.coordinateSystem,it.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,pt),i.clear();else{pt===0&&(i.setRenderTarget(G.map),i.clear());const it=G.getViewport(pt);o.set(r.x*it.x,r.y*it.y,r.x*it.z,r.y*it.w),F.viewport(o)}n=G.getFrustum(pt),M(g,E,bt,B,ut,this.type)}G.isPointLightShadow!==!0&&this.type===Os&&_(G,E),G.needsUpdate=!1}h=this.type,m.needsUpdate=!1,i.setRenderTarget(D,w,I)};function _(y,g){const E=t.update(v);p.defines.VSM_SAMPLES!==y.blurSamples&&(p.defines.VSM_SAMPLES=y.blurSamples,d.defines.VSM_SAMPLES=y.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),y.mapPass===null?y.mapPass=new Nn(s.x,s.y,{format:Ni,type:qn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),p.uniforms.shadow_pass.value=y.map.depthTexture,p.uniforms.resolution.value.set(y.map.width,y.map.height),p.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(g,null,E,p,v,null),d.uniforms.shadow_pass.value=y.mapPass.texture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(g,null,E,d,v,null)}function S(y,g,E,D){let w=null;const I=E.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(I!==void 0)w=I;else if(w=E.isPointLight===!0?c:a,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){const F=w.uuid,A=g.uuid;let H=l[F];H===void 0&&(H={},l[F]=H);let z=H[A];z===void 0&&(z=w.clone(),H[A]=z,g.addEventListener("dispose",b)),w=z}if(w.visible=g.visible,w.wireframe=g.wireframe,D===Os?w.side=g.shadowSide!==null?g.shadowSide:g.side:w.side=g.shadowSide!==null?g.shadowSide:f[g.side],w.alphaMap=g.alphaMap,w.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,w.map=g.map,w.clipShadows=g.clipShadows,w.clippingPlanes=g.clippingPlanes,w.clipIntersection=g.clipIntersection,w.displacementMap=g.displacementMap,w.displacementScale=g.displacementScale,w.displacementBias=g.displacementBias,w.wireframeLinewidth=g.wireframeLinewidth,w.linewidth=g.linewidth,E.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const F=i.properties.get(w);F.light=E}return w}function M(y,g,E,D,w,I){if(y.visible===!1)return;if(y.layers.test(w)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&I===Os)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,y.matrixWorld);const H=t.update(y),z=y.material;if(Array.isArray(z)){const B=H.groups;for(let G=0,k=B.length;G<k;G++){const P=B[G],Z=z[P.materialIndex];if(Z&&Z.visible){const ut=S(y,Z,D,I);y.onBeforeShadow(i,y,g,E,H,ut,P),i.renderBufferDirect(E,null,H,ut,y,P),y.onAfterShadow(i,y,g,E,H,ut,P)}}}else if(z.visible){const B=S(y,z,D,I);y.onBeforeShadow(i,y,g,E,H,B,null),i.renderBufferDirect(E,null,H,B,y,null),y.onAfterShadow(i,y,g,E,H,B,null)}}const A=y.children;for(let H=0,z=A.length;H<z;H++)M(A[H],g,E,D,w,I)}function b(y){y.target.removeEventListener("dispose",b);for(const E in l){const D=l[E],w=y.target.uuid;w in D&&(D[w].dispose(),delete D[w])}}}function ux(i,t){function e(){let L=!1;const st=new Ne;let U=null;const Q=new Ne(0,0,0,0);return{setMask:function(gt){U!==gt&&!L&&(i.colorMask(gt,gt,gt,gt),U=gt)},setLocked:function(gt){L=gt},setClear:function(gt,Et,It,ht,Ft){Ft===!0&&(gt*=ht,Et*=ht,It*=ht),st.set(gt,Et,It,ht),Q.equals(st)===!1&&(i.clearColor(gt,Et,It,ht),Q.copy(st))},reset:function(){L=!1,U=null,Q.set(-1,0,0,0)}}}function n(){let L=!1,st=!1,U=null,Q=null,gt=null;return{setReversed:function(Et){if(st!==Et){const It=t.get("EXT_clip_control");Et?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT),st=Et;const ht=gt;gt=null,this.setClear(ht)}},getReversed:function(){return st},setTest:function(Et){Et?tt(i.DEPTH_TEST):Y(i.DEPTH_TEST)},setMask:function(Et){U!==Et&&!L&&(i.depthMask(Et),U=Et)},setFunc:function(Et){if(st&&(Et=ah[Et]),Q!==Et){switch(Et){case sa:i.depthFunc(i.NEVER);break;case ra:i.depthFunc(i.ALWAYS);break;case oa:i.depthFunc(i.LESS);break;case Js:i.depthFunc(i.LEQUAL);break;case aa:i.depthFunc(i.EQUAL);break;case la:i.depthFunc(i.GEQUAL);break;case ca:i.depthFunc(i.GREATER);break;case ua:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Q=Et}},setLocked:function(Et){L=Et},setClear:function(Et){gt!==Et&&(gt=Et,st&&(Et=1-Et),i.clearDepth(Et))},reset:function(){L=!1,U=null,Q=null,gt=null,st=!1}}}function s(){let L=!1,st=null,U=null,Q=null,gt=null,Et=null,It=null,ht=null,Ft=null;return{setTest:function(Bt){L||(Bt?tt(i.STENCIL_TEST):Y(i.STENCIL_TEST))},setMask:function(Bt){st!==Bt&&!L&&(i.stencilMask(Bt),st=Bt)},setFunc:function(Bt,Dt,Qt){(U!==Bt||Q!==Dt||gt!==Qt)&&(i.stencilFunc(Bt,Dt,Qt),U=Bt,Q=Dt,gt=Qt)},setOp:function(Bt,Dt,Qt){(Et!==Bt||It!==Dt||ht!==Qt)&&(i.stencilOp(Bt,Dt,Qt),Et=Bt,It=Dt,ht=Qt)},setLocked:function(Bt){L=Bt},setClear:function(Bt){Ft!==Bt&&(i.clearStencil(Bt),Ft=Bt)},reset:function(){L=!1,st=null,U=null,Q=null,gt=null,Et=null,It=null,ht=null,Ft=null}}}const r=new e,o=new n,a=new s;let c={};const l=new WeakMap;let u={},f={},p={},d=new WeakMap,x=[],v=null,m=!1,h=null,_=null,S=null,M=null,b=null,y=null,g=null,E=new te(0,0,0),D=0,w=!1,I=null,F=null,A=null,H=null,z=null;const B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,k=0;const P=i.getParameter(i.VERSION);P.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(P)[1]),G=k>=1):P.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),G=k>=2);let Z=null,ut={};const pt=i.getParameter(i.SCISSOR_BOX),bt=i.getParameter(i.VIEWPORT),it=new Ne().fromArray(pt),lt=new Ne().fromArray(bt);function Tt(L,st,U,Q){const gt=new Uint8Array(4),Et=i.createTexture();i.bindTexture(L,Et),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let It=0;It<U;It++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(st,0,i.RGBA,1,1,Q,0,i.RGBA,i.UNSIGNED_BYTE,gt):i.texImage2D(st+It,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,gt);return Et}const J={};J[i.TEXTURE_2D]=Tt(i.TEXTURE_2D,i.TEXTURE_2D,1),J[i.TEXTURE_CUBE_MAP]=Tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[i.TEXTURE_2D_ARRAY]=Tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),J[i.TEXTURE_3D]=Tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),tt(i.DEPTH_TEST),o.setFunc(Js),wt(!1),Pt(Nl),tt(i.CULL_FACE),rt(os);function tt(L){u[L]!==!0&&(i.enable(L),u[L]=!0)}function Y(L){u[L]!==!1&&(i.disable(L),u[L]=!1)}function mt(L,st){return L===i.FRAMEBUFFER?p[i.DRAW_FRAMEBUFFER]===st&&p[i.READ_FRAMEBUFFER]===st?!1:(i.bindFramebuffer(i.FRAMEBUFFER,st),p[i.DRAW_FRAMEBUFFER]=st,p[i.READ_FRAMEBUFFER]=st,!0):p[L]===st?!1:(i.bindFramebuffer(L,st),p[L]=st,!0)}function q(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),p[L]||null}function $(L,st){let U=x,Q=!1;if(L){U=d.get(st),U===void 0&&(U=[],d.set(st,U));const gt=L.textures;if(U.length!==gt.length||U[0]!==i.COLOR_ATTACHMENT0){for(let Et=0,It=gt.length;Et<It;Et++)U[Et]=i.COLOR_ATTACHMENT0+Et;U.length=gt.length,Q=!0}}else U[0]!==i.BACK&&(U[0]=i.BACK,Q=!0);Q&&i.drawBuffers(U)}function ft(L){return v!==L?(i.useProgram(L),v=L,!0):!1}const vt={[is]:i.FUNC_ADD,[Pf]:i.FUNC_SUBTRACT,[Lf]:i.FUNC_REVERSE_SUBTRACT};vt[Df]=i.MIN,vt[If]=i.MAX;const At={[Nf]:i.ZERO,[Uf]:i.ONE,[Ff]:i.SRC_COLOR,[iu]:i.SRC_ALPHA,[Hf]:i.SRC_ALPHA_SATURATE,[kf]:i.DST_COLOR,[Bf]:i.DST_ALPHA,[Of]:i.ONE_MINUS_SRC_COLOR,[su]:i.ONE_MINUS_SRC_ALPHA,[Gf]:i.ONE_MINUS_DST_COLOR,[zf]:i.ONE_MINUS_DST_ALPHA,[Vf]:i.CONSTANT_COLOR,[Wf]:i.ONE_MINUS_CONSTANT_COLOR,[Xf]:i.CONSTANT_ALPHA,[qf]:i.ONE_MINUS_CONSTANT_ALPHA};function rt(L,st,U,Q,gt,Et,It,ht,Ft,Bt){if(L===os){m===!0&&(Y(i.BLEND),m=!1);return}if(m===!1&&(tt(i.BLEND),m=!0),L!==Cf){if(L!==h||Bt!==w){if((_!==is||b!==is)&&(i.blendEquation(i.FUNC_ADD),_=is,b=is),Bt)switch(L){case Hs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zs:i.blendFunc(i.ONE,i.ONE);break;case Ul:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Fl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:be("WebGLState: Invalid blending: ",L);break}else switch(L){case Hs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ul:be("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fl:be("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:be("WebGLState: Invalid blending: ",L);break}S=null,M=null,y=null,g=null,E.set(0,0,0),D=0,h=L,w=Bt}return}gt=gt||st,Et=Et||U,It=It||Q,(st!==_||gt!==b)&&(i.blendEquationSeparate(vt[st],vt[gt]),_=st,b=gt),(U!==S||Q!==M||Et!==y||It!==g)&&(i.blendFuncSeparate(At[U],At[Q],At[Et],At[It]),S=U,M=Q,y=Et,g=It),(ht.equals(E)===!1||Ft!==D)&&(i.blendColor(ht.r,ht.g,ht.b,Ft),E.copy(ht),D=Ft),h=L,w=!1}function Nt(L,st){L.side===Pn?Y(i.CULL_FACE):tt(i.CULL_FACE);let U=L.side===un;st&&(U=!U),wt(U),L.blending===Hs&&L.transparent===!1?rt(os):rt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);const Q=L.stencilWrite;a.setTest(Q),Q&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),St(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?tt(i.SAMPLE_ALPHA_TO_COVERAGE):Y(i.SAMPLE_ALPHA_TO_COVERAGE)}function wt(L){I!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),I=L)}function Pt(L){L!==Tf?(tt(i.CULL_FACE),L!==F&&(L===Nl?i.cullFace(i.BACK):L===Af?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Y(i.CULL_FACE),F=L}function Lt(L){L!==A&&(G&&i.lineWidth(L),A=L)}function St(L,st,U){L?(tt(i.POLYGON_OFFSET_FILL),(H!==st||z!==U)&&(H=st,z=U,o.getReversed()&&(st=-st,U=-U),i.polygonOffset(st,U))):Y(i.POLYGON_OFFSET_FILL)}function et(L){L?tt(i.SCISSOR_TEST):Y(i.SCISSOR_TEST)}function Mt(L){L===void 0&&(L=i.TEXTURE0+B-1),Z!==L&&(i.activeTexture(L),Z=L)}function O(L,st,U){U===void 0&&(Z===null?U=i.TEXTURE0+B-1:U=Z);let Q=ut[U];Q===void 0&&(Q={type:void 0,texture:void 0},ut[U]=Q),(Q.type!==L||Q.texture!==st)&&(Z!==U&&(i.activeTexture(U),Z=U),i.bindTexture(L,st||J[L]),Q.type=L,Q.texture=st)}function Xt(){const L=ut[Z];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function zt(){try{i.compressedTexImage2D(...arguments)}catch(L){be("WebGLState:",L)}}function Wt(){try{i.compressedTexImage3D(...arguments)}catch(L){be("WebGLState:",L)}}function Ct(){try{i.texSubImage2D(...arguments)}catch(L){be("WebGLState:",L)}}function ie(){try{i.texSubImage3D(...arguments)}catch(L){be("WebGLState:",L)}}function kt(){try{i.compressedTexSubImage2D(...arguments)}catch(L){be("WebGLState:",L)}}function Kt(){try{i.compressedTexSubImage3D(...arguments)}catch(L){be("WebGLState:",L)}}function N(){try{i.texStorage2D(...arguments)}catch(L){be("WebGLState:",L)}}function T(){try{i.texStorage3D(...arguments)}catch(L){be("WebGLState:",L)}}function at(){try{i.texImage2D(...arguments)}catch(L){be("WebGLState:",L)}}function Rt(){try{i.texImage3D(...arguments)}catch(L){be("WebGLState:",L)}}function j(L){return f[L]!==void 0?f[L]:i.getParameter(L)}function ct(L,st){f[L]!==st&&(i.pixelStorei(L,st),f[L]=st)}function V(L){it.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),it.copy(L))}function W(L){lt.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),lt.copy(L))}function X(L,st){let U=l.get(st);U===void 0&&(U=new WeakMap,l.set(st,U));let Q=U.get(L);Q===void 0&&(Q=i.getUniformBlockIndex(st,L.name),i.uniformBlockBinding(st,Q,Q),U.set(L,Q))}function ot(L,st,U){const gt=l.get(st).get(L);c[gt]!==U&&(i.bindBufferBase(i.UNIFORM_BUFFER,gt,U),c[gt]=U)}function xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},Z=null,ut={},p={},c={},d=new WeakMap,x=[],v=null,m=!1,h=null,_=null,S=null,M=null,b=null,y=null,g=null,E=new te(0,0,0),D=0,w=!1,I=null,F=null,A=null,H=null,z=null,it.set(0,0,i.canvas.width,i.canvas.height),lt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:tt,disable:Y,bindFramebuffer:mt,getBoundFramebuffer:q,drawBuffers:$,useProgram:ft,setBlending:rt,setMaterial:Nt,setFlipSided:wt,setCullFace:Pt,setLineWidth:Lt,setPolygonOffset:St,setScissorTest:et,activeTexture:Mt,bindTexture:O,unbindTexture:Xt,compressedTexImage2D:zt,compressedTexImage3D:Wt,texImage2D:at,texImage3D:Rt,pixelStorei:ct,getParameter:j,updateUBOMapping:X,uniformBlockBinding:ot,texStorage2D:N,texStorage3D:T,texSubImage2D:Ct,texSubImage3D:ie,compressedTexSubImage2D:kt,compressedTexSubImage3D:Kt,scissor:V,viewport:W,reset:xt}}function fx(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Vt,u=new WeakMap,f=new Set;let p;const d=new WeakMap,x=new Set,v=new FinalizationRegistry(N=>x.delete(N));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(N,T){return m?new OffscreenCanvas(N,T):js("canvas")}function _(N,T,at){let Rt=1;const j=Kt(N);if((j.width>at||j.height>at)&&(Rt=at/Math.max(j.width,j.height)),Rt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const ct=Math.floor(Rt*j.width),V=Math.floor(Rt*j.height);p===void 0&&(p=h(ct,V));const W=T?h(ct,V):p;return W.width=ct,W.height=V,W.getContext("2d").drawImage(N,0,0,ct,V),le("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+ct+"x"+V+")."),W}else return"data"in N&&le("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),N;return N}function S(N){return N.type===_n&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function M(N){i.generateMipmap(N)}function b(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(N,T,at,Rt,j,ct=!1){if(N!==null){if(i[N]!==void 0)return i[N];le("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let V;Rt&&(V=t.get("EXT_texture_norm16"),V||le("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let W=T;if(T===i.RED&&(at===i.FLOAT&&(W=i.R32F),at===i.HALF_FLOAT&&(W=i.R16F),at===i.UNSIGNED_BYTE&&(W=i.R8),at===i.UNSIGNED_SHORT&&V&&(W=V.R16_EXT),at===i.SHORT&&V&&(W=V.R16_SNORM_EXT)),T===i.RED_INTEGER&&(at===i.UNSIGNED_BYTE&&(W=i.R8UI),at===i.UNSIGNED_SHORT&&(W=i.R16UI),at===i.UNSIGNED_INT&&(W=i.R32UI),at===i.BYTE&&(W=i.R8I),at===i.SHORT&&(W=i.R16I),at===i.INT&&(W=i.R32I)),T===i.RG&&(at===i.FLOAT&&(W=i.RG32F),at===i.HALF_FLOAT&&(W=i.RG16F),at===i.UNSIGNED_BYTE&&(W=i.RG8),at===i.UNSIGNED_SHORT&&V&&(W=V.RG16_EXT),at===i.SHORT&&V&&(W=V.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(at===i.UNSIGNED_BYTE&&(W=i.RG8UI),at===i.UNSIGNED_SHORT&&(W=i.RG16UI),at===i.UNSIGNED_INT&&(W=i.RG32UI),at===i.BYTE&&(W=i.RG8I),at===i.SHORT&&(W=i.RG16I),at===i.INT&&(W=i.RG32I)),T===i.RGB_INTEGER&&(at===i.UNSIGNED_BYTE&&(W=i.RGB8UI),at===i.UNSIGNED_SHORT&&(W=i.RGB16UI),at===i.UNSIGNED_INT&&(W=i.RGB32UI),at===i.BYTE&&(W=i.RGB8I),at===i.SHORT&&(W=i.RGB16I),at===i.INT&&(W=i.RGB32I)),T===i.RGBA_INTEGER&&(at===i.UNSIGNED_BYTE&&(W=i.RGBA8UI),at===i.UNSIGNED_SHORT&&(W=i.RGBA16UI),at===i.UNSIGNED_INT&&(W=i.RGBA32UI),at===i.BYTE&&(W=i.RGBA8I),at===i.SHORT&&(W=i.RGBA16I),at===i.INT&&(W=i.RGBA32I)),T===i.RGB&&(at===i.UNSIGNED_SHORT&&V&&(W=V.RGB16_EXT),at===i.SHORT&&V&&(W=V.RGB16_SNORM_EXT),at===i.UNSIGNED_INT_5_9_9_9_REV&&(W=i.RGB9_E5),at===i.UNSIGNED_INT_10F_11F_11F_REV&&(W=i.R11F_G11F_B10F)),T===i.RGBA){const X=ct?io:Me.getTransfer(j);at===i.FLOAT&&(W=i.RGBA32F),at===i.HALF_FLOAT&&(W=i.RGBA16F),at===i.UNSIGNED_BYTE&&(W=X===Ae?i.SRGB8_ALPHA8:i.RGBA8),at===i.UNSIGNED_SHORT&&V&&(W=V.RGBA16_EXT),at===i.SHORT&&V&&(W=V.RGBA16_SNORM_EXT),at===i.UNSIGNED_SHORT_4_4_4_4&&(W=i.RGBA4),at===i.UNSIGNED_SHORT_5_5_5_1&&(W=i.RGB5_A1)}return(W===i.R16F||W===i.R32F||W===i.RG16F||W===i.RG32F||W===i.RGBA16F||W===i.RGBA32F)&&t.get("EXT_color_buffer_float"),W}function g(N,T){let at;return N?T===null||T===Xn||T===us?at=i.DEPTH24_STENCIL8:T===_n?at=i.DEPTH32F_STENCIL8:T===$s&&(at=i.DEPTH24_STENCIL8,le("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Xn||T===us?at=i.DEPTH_COMPONENT24:T===_n?at=i.DEPTH_COMPONENT32F:T===$s&&(at=i.DEPTH_COMPONENT16),at}function E(N,T){return S(N)===!0||N.isFramebufferTexture&&N.minFilter!==Ge&&N.minFilter!==hn?Math.log2(Math.max(T.width,T.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?T.mipmaps.length:1}function D(N){const T=new WeakRef(N);n.get(N).__ref=T,x.add(T),v.register(N,T,T)}function w(N){const T=n.get(N).__ref;T!==void 0&&(x.delete(T),v.unregister(T))}function I(N){A(N.target)}function F(N){H(N.target)}function A(N){N.removeEventListener("dispose",I),w(N),B(N),N.isVideoTexture&&u.delete(N),N.isHTMLTexture&&f.delete(N)}function H(N){N.removeEventListener("dispose",F),w(N),k(N)}function z(){for(const N of x){const T=N.deref();T!==void 0&&(T.isRenderTarget===!0?H(T):A(T))}x.clear(),f.clear()}function B(N){const T=n.get(N);if(T.__webglInit===void 0)return;const at=N.source,Rt=d.get(at);if(Rt){const j=Rt[T.__cacheKey];j.usedTimes--,j.usedTimes===0&&G(N),Object.keys(Rt).length===0&&d.delete(at)}n.remove(N)}function G(N){const T=n.get(N);i.deleteTexture(T.__webglTexture);const at=N.source,Rt=d.get(at);delete Rt[T.__cacheKey],o.memory.textures--}function k(N){const T=n.get(N);T.__depthDisposeCallback&&T.__depthDisposeCallback();const at=N.depthTexture;if(at&&at.renderTarget===N&&A(at),N.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(T.__webglFramebuffer[j]))for(let ct=0;ct<T.__webglFramebuffer[j].length;ct++)i.deleteFramebuffer(T.__webglFramebuffer[j][ct]);else i.deleteFramebuffer(T.__webglFramebuffer[j]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[j])}else{if(Array.isArray(T.__webglFramebuffer))for(let j=0;j<T.__webglFramebuffer.length;j++)i.deleteFramebuffer(T.__webglFramebuffer[j]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let j=0;j<T.__webglColorRenderbuffer.length;j++)T.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[j]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const Rt=N.textures;for(let j=0,ct=Rt.length;j<ct;j++){const V=n.get(Rt[j]);V.__webglTexture&&(i.deleteTexture(V.__webglTexture),o.memory.textures--),n.remove(Rt[j])}n.remove(N)}let P=0;function Z(){P=0}function ut(){return P}function pt(N){P=N}function bt(){const N=P;return N>=s.maxTextures&&le("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),P+=1,N}function it(N){const T=[];return T.push(N.wrapS),T.push(N.wrapT),T.push(N.wrapR||0),T.push(N.magFilter),T.push(N.minFilter),T.push(N.anisotropy),T.push(N.internalFormat),T.push(N.format),T.push(N.type),T.push(N.generateMipmaps),T.push(N.mipmapsAutoUpdate),T.push(N.premultiplyAlpha),T.push(N.flipY),T.push(N.unpackAlignment),T.push(N.colorSpace),T.join()}function lt(N,T){const at=n.get(N);if(N.isVideoTexture&&ie(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&at.__version!==N.version){const Rt=N.image;if(Rt===null)le("WebGLRenderer: Texture marked for update but no image data found.");else if(Rt.complete===!1)le("WebGLRenderer: Texture marked for update but image is incomplete");else{rt(at,N,T);return}}else N.isExternalTexture&&(at.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,at.__webglTexture,i.TEXTURE0+T)}function Tt(N,T){const at=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&at.__version!==N.version){rt(at,N,T);return}else N.isExternalTexture&&(at.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,at.__webglTexture,i.TEXTURE0+T)}function J(N,T){const at=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&at.__version!==N.version){rt(at,N,T);return}e.bindTexture(i.TEXTURE_3D,at.__webglTexture,i.TEXTURE0+T)}function tt(N,T){const at=n.get(N);if(N.version>0&&at.__version!==N.version){Nt(at,N,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture,i.TEXTURE0+T)}const Y={[fa]:i.REPEAT,[ii]:i.CLAMP_TO_EDGE,[ha]:i.MIRRORED_REPEAT},mt={[Ge]:i.NEAREST,[_o]:i.NEAREST_MIPMAP_NEAREST,[Ol]:i.NEAREST_MIPMAP_LINEAR,[hn]:i.LINEAR,[Zf]:i.LINEAR_MIPMAP_NEAREST,[cs]:i.LINEAR_MIPMAP_LINEAR},q={[jf]:i.NEVER,[Su]:i.ALWAYS,[th]:i.LESS,[vu]:i.LEQUAL,[eh]:i.EQUAL,[Mu]:i.GEQUAL,[nh]:i.GREATER,[ih]:i.NOTEQUAL};function $(N,T){let at=T.magFilter,Rt=T.minFilter;if(T.type===_n&&T.format!==oi&&T.format!==ti&&t.has("OES_texture_float_linear")===!1&&((at!==Ge||Rt!==Ge&&Rt!==_o)&&Dn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),at=Ge,Rt=Rt!==Ge&&Rt!==hn&&T.mipmaps.length>0?_o:Ge),i.texParameteri(N,i.TEXTURE_WRAP_S,Y[T.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,Y[T.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,Y[T.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,mt[at]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,mt[Rt]),T.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,q[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Ge||T.minFilter!==Ol&&T.minFilter!==cs||T.type===_n&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const j=t.get("EXT_texture_filter_anisotropic");i.texParameterf(N,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function ft(N,T){let at=!1;N.__webglInit===void 0&&(N.__webglInit=!0,T.addEventListener("dispose",I),D(T));const Rt=T.source;let j=d.get(Rt);j===void 0&&(j={},d.set(Rt,j));const ct=it(T);if(ct!==N.__cacheKey){j[ct]===void 0&&(j[ct]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,at=!0),j[ct].usedTimes++;const V=j[N.__cacheKey];V!==void 0&&(j[N.__cacheKey].usedTimes--,V.usedTimes===0&&G(T)),N.__cacheKey=ct,N.__webglTexture=j[ct].texture}return at}function vt(N,T,at){return Math.floor(Math.floor(N/at)/T)}function At(N,T,at,Rt){const ct=N.updateRanges;if(ct.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,at,Rt,T.data);else{ct.sort((xt,L)=>xt.start-L.start);let V=0;for(let xt=1;xt<ct.length;xt++){const L=ct[V],st=ct[xt],U=L.start+L.count,Q=vt(st.start,T.width,4),gt=vt(L.start,T.width,4);st.start<=U+1&&Q===gt&&vt(st.start+st.count-1,T.width,4)===Q?L.count=Math.max(L.count,st.start+st.count-L.start):(++V,ct[V]=st)}ct.length=V+1;const W=e.getParameter(i.UNPACK_ROW_LENGTH),X=e.getParameter(i.UNPACK_SKIP_PIXELS),ot=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let xt=0,L=ct.length;xt<L;xt++){const st=ct[xt],U=Math.floor(st.start/4),Q=Math.ceil(st.count/4),gt=U%T.width,Et=Math.floor(U/T.width),It=Q,ht=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Et),e.texSubImage2D(i.TEXTURE_2D,0,gt,Et,It,ht,at,Rt,T.data)}N.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,W),e.pixelStorei(i.UNPACK_SKIP_PIXELS,X),e.pixelStorei(i.UNPACK_SKIP_ROWS,ot)}}function rt(N,T,at){let Rt=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Rt=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Rt=i.TEXTURE_3D);const j=ft(N,T),ct=T.source;e.bindTexture(Rt,N.__webglTexture,i.TEXTURE0+at);const V=n.get(ct);if(ct.version!==V.__version||j===!0){if(e.activeTexture(i.TEXTURE0+at),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const ht=Me.getPrimaries(Me.workingColorSpace),Ft=T.colorSpace===pi?null:Me.getPrimaries(T.colorSpace),Bt=T.colorSpace===pi||ht===Ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let X=_(T.image,!1,s.maxTextureSize);X=kt(T,X);const ot=r.convert(T.format,T.colorSpace),xt=r.convert(T.type);let L=y(T.internalFormat,ot,xt,T.normalized,T.colorSpace,T.isVideoTexture);$(Rt,T);let st;const U=T.mipmaps,Q=T.isVideoTexture!==!0,gt=V.__version===void 0||j===!0,Et=ct.dataReady,It=E(T,X);if(T.isDepthTexture)L=g(T.format===ti,T.type),gt&&(Q?e.texStorage2D(i.TEXTURE_2D,1,L,X.width,X.height):e.texImage2D(i.TEXTURE_2D,0,L,X.width,X.height,0,ot,xt,null));else if(T.isDataTexture)if(U.length>0){Q&&gt&&e.texStorage2D(i.TEXTURE_2D,It,L,U[0].width,U[0].height);for(let ht=0,Ft=U.length;ht<Ft;ht++)st=U[ht],Q?Et&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,st.width,st.height,ot,xt,st.data):e.texImage2D(i.TEXTURE_2D,ht,L,st.width,st.height,0,ot,xt,st.data);T.generateMipmaps=!1}else Q?(gt&&e.texStorage2D(i.TEXTURE_2D,It,L,X.width,X.height),Et&&At(T,X,ot,xt)):e.texImage2D(i.TEXTURE_2D,0,L,X.width,X.height,0,ot,xt,X.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Q&&gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,It,L,U[0].width,U[0].height,X.depth);for(let ht=0,Ft=U.length;ht<Ft;ht++)if(st=U[ht],T.format!==Wn)if(ot!==null)if(Q){if(Et)if(T.layerUpdates.size>0){const Bt=Ec(st.width,st.height,T.format,T.type);for(const Dt of T.layerUpdates){const Qt=st.data.subarray(Dt*Bt/st.data.BYTES_PER_ELEMENT,(Dt+1)*Bt/st.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,Dt,st.width,st.height,1,ot,Qt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,st.width,st.height,X.depth,ot,st.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ht,L,st.width,st.height,X.depth,0,st.data,0,0);else le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Q?Et&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,st.width,st.height,X.depth,ot,xt,st.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ht,L,st.width,st.height,X.depth,0,ot,xt,st.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Q&&gt&&e.texStorage2D(i.TEXTURE_2D,It,L,U[0].width,U[0].height);for(let ht=0,Ft=U.length;ht<Ft;ht++)st=U[ht],T.format!==Wn?ot!==null?Q?Et&&e.compressedTexSubImage2D(i.TEXTURE_2D,ht,0,0,st.width,st.height,ot,st.data):e.compressedTexImage2D(i.TEXTURE_2D,ht,L,st.width,st.height,0,st.data):le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Q?Et&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,st.width,st.height,ot,xt,st.data):e.texImage2D(i.TEXTURE_2D,ht,L,st.width,st.height,0,ot,xt,st.data)}else if(T.isDataArrayTexture)if(Q){if(gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,It,L,X.width,X.height,X.depth),Et)if(T.layerUpdates.size>0){const ht=Ec(X.width,X.height,T.format,T.type);for(const Ft of T.layerUpdates){const Bt=X.data.subarray(Ft*ht/X.data.BYTES_PER_ELEMENT,(Ft+1)*ht/X.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ft,X.width,X.height,1,ot,xt,Bt)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,X.width,X.height,X.depth,ot,xt,X.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,L,X.width,X.height,X.depth,0,ot,xt,X.data);else if(T.isData3DTexture)Q?(gt&&e.texStorage3D(i.TEXTURE_3D,It,L,X.width,X.height,X.depth),Et&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,X.width,X.height,X.depth,ot,xt,X.data)):e.texImage3D(i.TEXTURE_3D,0,L,X.width,X.height,X.depth,0,ot,xt,X.data);else if(T.isFramebufferTexture){if(gt)if(Q)e.texStorage2D(i.TEXTURE_2D,It,L,X.width,X.height);else{let ht=X.width,Ft=X.height;for(let Bt=0;Bt<It;Bt++)e.texImage2D(i.TEXTURE_2D,Bt,L,ht,Ft,0,ot,xt,null),ht>>=1,Ft>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){const ht=i.canvas;if(ht.getAttribute("content")!=="drawable"&&ht.setAttribute("content","drawable"),X.hasAttribute("drawable")||X.setAttribute("drawable",""),X.parentNode!==ht){ht.appendChild(X),f.add(T),ht.onpaint=Qt=>{const ce=Qt.changedElements;for(const se of f)ce.includes(se.image)&&(se.needsUpdate=!0)},ht.requestPaint();return}let Ft;try{Ft=ht.getElementImageDefaultSize(X)}catch(Qt){if(Qt.name!=="InvalidStateError")throw Qt;ht.requestPaint();return}const Bt=Math.ceil(Ft.width),Dt=Math.ceil(Ft.height);if(Bt===0||Dt===0)return;(gt||N.__width!==Bt||N.__height!==Dt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Bt,Dt,0,i.RGBA,i.UNSIGNED_BYTE,null),N.__width=Bt,N.__height=Dt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,X,{width:Bt,height:Dt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(U.length>0){if(Q&&gt){const ht=Kt(U[0]);e.texStorage2D(i.TEXTURE_2D,It,L,ht.width,ht.height)}for(let ht=0,Ft=U.length;ht<Ft;ht++)st=U[ht],Q?Et&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,ot,xt,st):e.texImage2D(i.TEXTURE_2D,ht,L,ot,xt,st);T.generateMipmaps=!1}else if(Q){if(gt){const ht=Kt(X);e.texStorage2D(i.TEXTURE_2D,It,L,ht.width,ht.height)}Et&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ot,xt,X)}else e.texImage2D(i.TEXTURE_2D,0,L,ot,xt,X);S(T)&&T.mipmapsAutoUpdate===!0&&M(Rt),V.__version=ct.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function Nt(N,T,at){if(T.image.length!==6)return;const Rt=ft(N,T),j=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+at);const ct=n.get(j);if(j.version!==ct.__version||Rt===!0){e.activeTexture(i.TEXTURE0+at);const V=Me.getPrimaries(Me.workingColorSpace),W=T.colorSpace===pi?null:Me.getPrimaries(T.colorSpace),X=T.colorSpace===pi||V===W?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,X);const ot=T.isCompressedTexture||T.image[0].isCompressedTexture,xt=T.image[0]&&T.image[0].isDataTexture,L=[];for(let Dt=0;Dt<6;Dt++)!ot&&!xt?L[Dt]=_(T.image[Dt],!0,s.maxCubemapSize):L[Dt]=xt?T.image[Dt].image:T.image[Dt],L[Dt]=kt(T,L[Dt]);const st=L[0],U=r.convert(T.format,T.colorSpace),Q=r.convert(T.type);let gt=y(T.internalFormat,U,Q,T.normalized,T.colorSpace);const Et=T.isVideoTexture!==!0,It=ct.__version===void 0||Rt===!0,ht=j.dataReady;let Ft=E(T,st);$(i.TEXTURE_CUBE_MAP,T);let Bt;if(T.isDepthTexture){if(gt=g(T.format===ti,T.type),It)if(Et)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,gt,st.width,st.height);else for(let Dt=0;Dt<6;Dt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,gt,st.width,st.height,0,U,Q,null)}else if(ot){Et&&It&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ft,gt,st.width,st.height);for(let Dt=0;Dt<6;Dt++){Bt=L[Dt].mipmaps;for(let Qt=0;Qt<Bt.length;Qt++){const ce=Bt[Qt];T.format!==Wn?U!==null?Et?ht&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Qt,0,0,ce.width,ce.height,U,ce.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Qt,gt,ce.width,ce.height,0,ce.data):le("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Et?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Qt,0,0,ce.width,ce.height,U,Q,ce.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Qt,gt,ce.width,ce.height,0,U,Q,ce.data)}}}else{if(Bt=T.mipmaps,Et&&It){Bt.length>0&&Ft++;const Dt=Kt(L[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ft,gt,Dt.width,Dt.height)}for(let Dt=0;Dt<6;Dt++)if(xt){Et?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,L[Dt].width,L[Dt].height,U,Q,L[Dt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,gt,L[Dt].width,L[Dt].height,0,U,Q,L[Dt].data);for(let Qt=0;Qt<Bt.length;Qt++){const se=Bt[Qt].image[Dt].image;Et?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Qt+1,0,0,se.width,se.height,U,Q,se.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Qt+1,gt,se.width,se.height,0,U,Q,se.data)}}else{Et?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,U,Q,L[Dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,gt,U,Q,L[Dt]);for(let Qt=0;Qt<Bt.length;Qt++){const ce=Bt[Qt];Et?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Qt+1,0,0,U,Q,ce.image[Dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Qt+1,gt,U,Q,ce.image[Dt])}}}S(T)&&T.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),ct.__version=j.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function wt(N,T,at,Rt,j,ct){const V=r.convert(at.format,at.colorSpace),W=r.convert(at.type),X=y(at.internalFormat,V,W,at.normalized,at.colorSpace),ot=n.get(T),xt=n.get(at);if(xt.__renderTarget=T,!ot.__hasExternalTextures){const L=Math.max(1,T.width>>ct),st=Math.max(1,T.height>>ct);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,ct,X,L,st,T.depth,0,V,W,null):e.texImage2D(j,ct,X,L,st,0,V,W,null)}e.bindFramebuffer(i.FRAMEBUFFER,N),Ct(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Rt,j,xt.__webglTexture,0,Wt(T)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Rt,j,xt.__webglTexture,ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Pt(N,T,at){if(i.bindRenderbuffer(i.RENDERBUFFER,N),T.depthBuffer){const Rt=T.depthTexture,j=Rt&&Rt.isDepthTexture?Rt.type:null,ct=g(T.stencilBuffer,j),V=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ct(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Wt(T),ct,T.width,T.height):at?i.renderbufferStorageMultisample(i.RENDERBUFFER,Wt(T),ct,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ct,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,V,i.RENDERBUFFER,N)}else{const Rt=T.textures;for(let j=0;j<Rt.length;j++){const ct=Rt[j],V=r.convert(ct.format,ct.colorSpace),W=r.convert(ct.type),X=y(ct.internalFormat,V,W,ct.normalized,ct.colorSpace);Ct(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Wt(T),X,T.width,T.height):at?i.renderbufferStorageMultisample(i.RENDERBUFFER,Wt(T),X,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,X,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Lt(N,T,at){const Rt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,N),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const j=n.get(T.depthTexture);j.__renderTarget=T;const ct=Rt?T.depthTexture.image[0]:T.depthTexture.image;(!j.__webglTexture||ct.width!==T.width||ct.height!==T.height)&&(ct.width=T.width,ct.height=T.height,T.depthTexture.needsUpdate=!0),Rt?tt(T.depthTexture,0):lt(T.depthTexture,0);const V=j.__webglTexture,W=Wt(T),X=Rt?i.TEXTURE_CUBE_MAP_POSITIVE_X+at:i.TEXTURE_2D,ot=T.depthTexture.format===ti?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===oi)Ct(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,X,V,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,ot,X,V,0);else if(T.depthTexture.format===ti)Ct(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,X,V,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,ot,X,V,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function St(N){const T=n.get(N),at=N.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==N.depthTexture){const Rt=N.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Rt){const j=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Rt.removeEventListener("dispose",j)};Rt.addEventListener("dispose",j),T.__depthDisposeCallback=j}T.__boundDepthTexture=Rt}if(N.depthTexture&&!T.__autoAllocateDepthBuffer)if(at)for(let Rt=0;Rt<6;Rt++)Lt(T.__webglFramebuffer[Rt],N,Rt);else N.texture.mipmaps.length>0?Lt(T.__webglFramebuffer[0],N,0):Lt(T.__webglFramebuffer,N,0);else if(at){T.__webglDepthbuffer=[];for(let Rt=0;Rt<6;Rt++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[Rt]),T.__webglDepthbuffer[Rt]===void 0)T.__webglDepthbuffer[Rt]=i.createRenderbuffer(),Pt(T.__webglDepthbuffer[Rt],N,!1);else{const j=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=T.__webglDepthbuffer[Rt];i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ct)}}else if(N.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Pt(T.__webglDepthbuffer,N,!1);else{const j=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ct)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function et(N,T,at){const Rt=n.get(N);T!==void 0&&wt(Rt.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),at!==void 0&&St(N)}function Mt(N){const T=N.texture,at=n.get(N),Rt=n.get(T);N.addEventListener("dispose",F),D(N);const j=N.textures,ct=N.isWebGLCubeRenderTarget===!0,V=j.length>1;if(V||(Rt.__webglTexture===void 0&&(Rt.__webglTexture=i.createTexture()),Rt.__version=T.version,o.memory.textures++),ct){at.__webglFramebuffer=[];for(let W=0;W<6;W++)if(T.mipmaps.length>0){at.__webglFramebuffer[W]=[];for(let X=0;X<T.mipmaps.length;X++)at.__webglFramebuffer[W][X]=i.createFramebuffer()}else at.__webglFramebuffer[W]=i.createFramebuffer()}else{if(T.mipmaps.length>0){at.__webglFramebuffer=[];for(let W=0;W<T.mipmaps.length;W++)at.__webglFramebuffer[W]=i.createFramebuffer()}else at.__webglFramebuffer=i.createFramebuffer();if(V)for(let W=0,X=j.length;W<X;W++){const ot=n.get(j[W]);ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture(),o.memory.textures++)}if(N.samples>0&&Ct(N)===!1){at.__webglMultisampledFramebuffer=i.createFramebuffer(),at.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,at.__webglMultisampledFramebuffer);for(let W=0;W<j.length;W++){const X=j[W];at.__webglColorRenderbuffer[W]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,at.__webglColorRenderbuffer[W]);const ot=r.convert(X.format,X.colorSpace),xt=r.convert(X.type),L=y(X.internalFormat,ot,xt,X.normalized,X.colorSpace,N.isXRRenderTarget===!0),st=Wt(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,st,L,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+W,i.RENDERBUFFER,at.__webglColorRenderbuffer[W])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(at.__webglDepthRenderbuffer=i.createRenderbuffer(),Pt(at.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ct){e.bindTexture(i.TEXTURE_CUBE_MAP,Rt.__webglTexture),$(i.TEXTURE_CUBE_MAP,T);for(let W=0;W<6;W++)if(T.mipmaps.length>0)for(let X=0;X<T.mipmaps.length;X++)wt(at.__webglFramebuffer[W][X],N,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+W,X);else wt(at.__webglFramebuffer[W],N,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0);S(T)?M(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(V){for(let W=0,X=j.length;W<X;W++){const ot=j[W],xt=n.get(ot);let L=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(L=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(L,xt.__webglTexture),$(L,ot),wt(at.__webglFramebuffer,N,ot,i.COLOR_ATTACHMENT0+W,L,0),S(ot)&&M(L)}e.unbindTexture()}else{let W=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(W=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(W,Rt.__webglTexture),$(W,T),T.mipmaps.length>0)for(let X=0;X<T.mipmaps.length;X++)wt(at.__webglFramebuffer[X],N,T,i.COLOR_ATTACHMENT0,W,X);else wt(at.__webglFramebuffer,N,T,i.COLOR_ATTACHMENT0,W,0);S(T)?M(W):T.mipmaps.length>0&&i.texParameteri(W,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}N.depthBuffer&&St(N)}function O(N){const T=N.textures;for(let at=0,Rt=T.length;at<Rt;at++){const j=T[at];if(S(j)&&j.mipmapsAutoUpdate===!0){const ct=b(N),V=n.get(j).__webglTexture;e.bindTexture(ct,V),M(ct),e.unbindTexture()}}}const Xt=[];function zt(N){if(N.samples>0){if(Ct(N)===!1){const T=N.textures,at=N.width,Rt=N.height;let j=i.COLOR_BUFFER_BIT;const ct=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,V=n.get(N),W=T.length>1;if(W)for(let ot=0;ot<T.length;ot++)e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,V.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,V.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,V.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,V.__webglFramebuffer);for(let ot=0;ot<T.length;ot++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),W){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,V.__webglColorRenderbuffer[ot]);const xt=n.get(T[ot]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,xt,0)}i.blitFramebuffer(0,0,at,Rt,0,0,at,Rt,j,i.NEAREST),c===!0&&(Xt.length=0,Xt.push(i.COLOR_ATTACHMENT0+ot),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&Xt.push(ct),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Xt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),W)for(let ot=0;ot<T.length;ot++){e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,V.__webglColorRenderbuffer[ot]);const xt=n.get(T[ot]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,V.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,xt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,V.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&c){const T=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Wt(N){return Math.min(s.maxSamples,N.samples)}function Ct(N){const T=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ie(N){const T=o.render.frame;u.get(N)!==T&&(u.set(N,T),N.update())}function kt(N,T){const at=N.colorSpace,Rt=N.format,j=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||at!==no&&at!==pi&&(Me.getTransfer(at)===Ae?(Rt!==Wn||j!==xn)&&le("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):be("WebGLTextures: Unsupported texture color space:",at)),T}function Kt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=bt,this.resetTextureUnits=Z,this.getTextureUnits=ut,this.setTextureUnits=pt,this.setTexture2D=lt,this.setTexture2DArray=Tt,this.setTexture3D=J,this.setTextureCube=tt,this.rebindTextures=et,this.setupRenderTarget=Mt,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=zt,this.setupDepthRenderbuffer=St,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=Ct,this.dispose=z}function hx(i,t){function e(n,s=pi){let r;const o=Me.getTransfer(s);if(n===xn)return i.UNSIGNED_BYTE;if(n===ja)return i.UNSIGNED_SHORT_4_4_4_4;if(n===tl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===mu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===gu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===du)return i.BYTE;if(n===pu)return i.SHORT;if(n===$s)return i.UNSIGNED_SHORT;if(n===Qa)return i.INT;if(n===Xn)return i.UNSIGNED_INT;if(n===_n)return i.FLOAT;if(n===qn)return i.HALF_FLOAT;if(n===xu)return i.ALPHA;if(n===_u)return i.RGB;if(n===Wn)return i.RGBA;if(n===oi)return i.DEPTH_COMPONENT;if(n===ti)return i.DEPTH_STENCIL;if(n===el)return i.RED;if(n===nl)return i.RED_INTEGER;if(n===Ni)return i.RG;if(n===il)return i.RG_INTEGER;if(n===sl)return i.RGBA_INTEGER;if(n===qr||n===Yr||n===Kr||n===Zr)if(o===Ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===qr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===qr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Yr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Kr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Zr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===da||n===pa||n===ma||n===ga)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===da)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===pa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ma)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ga)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===xa||n===_a||n===va||n===Ma||n===Sa||n===jr||n===ya)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===xa||n===_a)return o===Ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===va)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ma)return r.COMPRESSED_R11_EAC;if(n===Sa)return r.COMPRESSED_SIGNED_R11_EAC;if(n===jr)return r.COMPRESSED_RG11_EAC;if(n===ya)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ba||n===Ea||n===wa||n===Ta||n===Aa||n===Ra||n===Ca||n===Pa||n===La||n===Da||n===Ia||n===Na||n===Ua||n===Fa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ba)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ea)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===wa)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ta)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Aa)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ra)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ca)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Pa)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===La)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Da)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ia)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Na)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ua)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fa)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Oa||n===Ba||n===za)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Oa)return o===Ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ba)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===za)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ka||n===Ga||n===to||n===Ha)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ka)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ga)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===to)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ha)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===us?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const dx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,px=`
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

}`;class mx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Nu(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Fn({vertexShader:dx,fragmentShader:px,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new de(new gi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class gx extends Ui{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,f=null,p=null,d=null,x=null;const v=typeof XRWebGLBinding<"u",m=new mx,h={},_=e.getContextAttributes();let S=null,M=null;const b=[],y=[],g=new Vt;let E=null,D=null;const w=new ln;w.viewport=new Ne;const I=new ln;I.viewport=new Ne;const F=[w,I],A=new Ed;let H=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(it){let lt=b[it];return lt===void 0&&(lt=new Ao,b[it]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(it){let lt=b[it];return lt===void 0&&(lt=new Ao,b[it]=lt),lt.getGripSpace()},this.getHand=function(it){let lt=b[it];return lt===void 0&&(lt=new Ao,b[it]=lt),lt.getHandSpace()};function B(it){const lt=y.indexOf(it.inputSource);if(lt===-1)return;const Tt=b[lt];Tt!==void 0&&(Tt.update(it.inputSource,it.frame,l||o),Tt.dispatchEvent({type:it.type,data:it.inputSource}))}function G(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",k);for(let it=0;it<b.length;it++){const lt=y[it];lt!==null&&(y[it]=null,b[it].disconnect(lt))}H=null,z=null,m.reset();for(const it in h)delete h[it];if(t.setRenderTarget(S),d=null,p=null,f=null,s=null,M=null,bt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(g.width,g.height,!1),D!==null){const it=D.camera;it.fov=D.fov,it.zoom=D.zoom,it.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(it){r=it,n.isPresenting===!0&&le("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(it){a=it,n.isPresenting===!0&&le("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(it){l=it},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(it){if(s=it,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",G),s.addEventListener("inputsourceschange",k),_.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(g),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Tt=null,J=null,tt=null;_.depth&&(tt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Tt=_.stencil?ti:oi,J=_.stencil?us:Xn);const Y={colorFormat:e.RGBA8,depthFormat:tt,scaleFactor:r};f=this.getBinding(),p=f.createProjectionLayer(Y),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),M=new Nn(p.textureWidth,p.textureHeight,{format:Wn,type:xn,depthTexture:new ds(p.textureWidth,p.textureHeight,J,void 0,void 0,void 0,void 0,void 0,void 0,Tt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{const Tt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Tt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Nn(d.framebufferWidth,d.framebufferHeight,{format:Wn,type:xn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),bt.setContext(s),bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function k(it){for(let lt=0;lt<it.removed.length;lt++){const Tt=it.removed[lt],J=y.indexOf(Tt);J>=0&&(y[J]=null,b[J].disconnect(Tt))}for(let lt=0;lt<it.added.length;lt++){const Tt=it.added[lt];let J=y.indexOf(Tt);if(J===-1){for(let Y=0;Y<b.length;Y++)if(Y>=y.length){y.push(Tt),J=Y;break}else if(y[Y]===null){y[Y]=Tt,J=Y;break}if(J===-1)break}const tt=b[J];tt&&tt.connect(Tt)}}function P(it,lt){lt===null?it.matrixWorld.copy(it.matrix):it.matrixWorld.multiplyMatrices(lt.matrixWorld,it.matrix),it.matrixWorldInverse.copy(it.matrixWorld).invert()}this.updateCamera=function(it){if(s===null)return;let lt=it.near,Tt=it.far;m.texture!==null&&(m.depthNear>0&&(lt=m.depthNear),m.depthFar>0&&(Tt=m.depthFar)),A.near=I.near=w.near=lt,A.far=I.far=w.far=Tt,(H!==A.near||z!==A.far)&&(s.updateRenderState({depthNear:A.near,depthFar:A.far}),H=A.near,z=A.far),A.layers.mask=it.layers.mask|6,w.layers.mask=A.layers.mask&-5,I.layers.mask=A.layers.mask&-3;const J=it.parent,tt=A.cameras;P(A,J);for(let Y=0;Y<tt.length;Y++)P(tt[Y],J);A.projectionMatrix.copy(w.projectionMatrix),A.projectionMatrixInverse.copy(w.projectionMatrixInverse),D===null&&it.isPerspectiveCamera&&(D={camera:it,fov:it.fov,zoom:it.zoom}),Z(it,A,J)};function Z(it,lt,Tt){Tt===null?it.matrix.copy(lt.matrixWorld):(it.matrix.copy(Tt.matrixWorld),it.matrix.invert(),it.matrix.multiply(lt.matrixWorld)),it.matrix.decompose(it.position,it.quaternion,it.scale),it.updateMatrixWorld(!0),it.projectionMatrix.copy(lt.projectionMatrix),it.projectionMatrixInverse.copy(lt.projectionMatrixInverse),it.isPerspectiveCamera&&(it.fov=tr*2*Math.atan(1/it.projectionMatrix.elements[5]),it.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(p===null&&d===null))return c},this.setFoveation=function(it){c=it,p!==null&&(p.fixedFoveation=it),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=it)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(A)},this.getCameraTexture=function(it){return h[it]};let ut=null;function pt(it,lt){if(u=lt.getViewerPose(l||o),x=lt,u!==null){const Tt=u.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let J=!1;Tt.length!==A.cameras.length&&(A.cameras.length=0,J=!0);for(let q=0;q<Tt.length;q++){const $=Tt[q];let ft=null;if(d!==null)ft=d.getViewport($);else{const At=f.getViewSubImage(p,$);ft=At.viewport,q===0&&(t.setRenderTargetTextures(M,At.colorTexture,At.depthStencilTexture),t.setRenderTarget(M))}let vt=F[q];vt===void 0&&(vt=new ln,vt.layers.enable(q),vt.viewport=new Ne,F[q]=vt),vt.matrix.fromArray($.transform.matrix),vt.matrix.decompose(vt.position,vt.quaternion,vt.scale),vt.projectionMatrix.fromArray($.projectionMatrix),vt.projectionMatrixInverse.copy(vt.projectionMatrix).invert(),vt.viewport.set(ft.x,ft.y,ft.width,ft.height),q===0&&(A.matrix.copy(vt.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),J===!0&&A.cameras.push(vt)}const tt=s.enabledFeatures;if(tt&&tt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();const q=f.getDepthInformation(Tt[0]);q&&q.isValid&&q.texture&&m.init(q,s.renderState)}if(tt&&tt.includes("camera-access")&&v){t.state.unbindTexture(),f=n.getBinding();for(let q=0;q<Tt.length;q++){const $=Tt[q].camera;if($){let ft=h[$];ft||(ft=new Nu,h[$]=ft);const vt=f.getCameraImage($);ft.sourceTexture=vt}}}}for(let Tt=0;Tt<b.length;Tt++){const J=y[Tt],tt=b[Tt];J!==null&&tt!==void 0&&tt.update(J,lt,l||o)}ut&&ut(it,lt),lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lt}),x=null}const bt=new Hu;bt.setAnimationLoop(pt),this.setAnimationLoop=function(it){ut=it},this.dispose=function(){}}}const xx=new Ee,ju=new ue;ju.set(-1,0,0,0,1,0,0,0,1);function _x(i,t){function e(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function n(m,h){h.color.getRGB(m.fogColor.value,Bu(i)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function s(m,h,_,S,M){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?r(m,h):h.isMeshLambertMaterial?(r(m,h),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(r(m,h),f(m,h)):h.isMeshPhongMaterial?(r(m,h),u(m,h),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(r(m,h),p(m,h),h.isMeshPhysicalMaterial&&d(m,h,M)):h.isMeshMatcapMaterial?(r(m,h),x(m,h)):h.isMeshDepthMaterial?r(m,h):h.isMeshDistanceMaterial?(r(m,h),v(m,h)):h.isMeshNormalMaterial?r(m,h):h.isLineBasicMaterial?(o(m,h),h.isLineDashedMaterial&&a(m,h)):h.isPointsMaterial?c(m,h,_,S):h.isSpriteMaterial?l(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,e(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,e(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,e(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===un&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,e(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===un&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,e(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,e(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,e(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);const _=t.get(h),S=_.envMap,M=_.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(xx.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(ju),m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,e(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,e(h.aoMap,m.aoMapTransform))}function o(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,e(h.map,m.mapTransform))}function a(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function c(m,h,_,S){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*_,m.scale.value=S*.5,h.map&&(m.map.value=h.map,e(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,e(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function l(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,e(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,e(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function u(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function f(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function p(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function d(m,h,_){m.ior.value=h.ior,h.diffuseRoughness>0&&(m.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=h.diffuseRoughnessMap,e(h.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===un&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.retroreflectivity>0&&(m.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,h){h.matcap&&(m.matcap.value=h.matcap)}function v(m,h){const _=t.get(h).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function vx(i,t,e,n){let s={},r={};function o(_,S){const M=S.program;n.uniformBlockBinding(_,M,s[_.id])}function a(_,S){let M=s[_.id];M===void 0&&(x(_),M=c(_),s[_.id]=M,_.addEventListener("dispose",m));const b=S.program;n.updateUBOMapping(_,b);const y=t.render.frame;r[_.id]!==y&&(l(_),r[_.id]=y)}function c(_){const S=i.createBuffer(),M=_.__size,b=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,M,b),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function l(_){const S=s[_.id],M=_.uniforms,b=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let y=0,g=M.length;y<g;y++){const E=M[y];if(Array.isArray(E))for(let D=0,w=E.length;D<w;D++)u(E[D],y,D,b);else u(E,y,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(_,S,M,b){if(p(_,S,M,b)===!0){const y=_.__offset,g=_.value;if(Array.isArray(g)){let E=0;for(let D=0;D<g.length;D++){const w=g[D],I=v(w,!0);f(w,_.__data,E),E+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else f(g,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,_.__data)}}function f(_,S,M){typeof _=="number"||typeof _=="boolean"?S[M]=_:_.isMatrix3?(S[M]=_.elements[0],S[M+1]=_.elements[1],S[M+2]=_.elements[2],S[M+3]=0,S[M+4]=_.elements[3],S[M+5]=_.elements[4],S[M+6]=_.elements[5],S[M+7]=0,S[M+8]=_.elements[6],S[M+9]=_.elements[7],S[M+10]=_.elements[8],S[M+11]=0):ArrayBuffer.isView(_)?S.set(_.subarray(0,S.length-M),M):_.toArray(S,M)}function p(_,S,M,b){const y=_.value,g=S+"_"+M;if(Array.isArray(y)){b[g]===void 0&&(b[g]=[]);const E=b[g];let D=!1;for(let w=0;w<y.length;w++)d(y[w],E,w)===!0&&(D=!0);return D}return d(y,b,g)}function d(_,S,M){if(S[M]===void 0)return typeof _=="number"||typeof _=="boolean"?S[M]=_:ArrayBuffer.isView(_)?S[M]=_.slice():S[M]=_.clone(),!0;{const b=S[M];if(typeof _=="number"||typeof _=="boolean"){if(b!==_)return S[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(b.equals(_)===!1)return b.copy(_),!0}}return!1}function x(_){const S=_.uniforms;let M=0;const b=16;for(let g=0,E=S.length;g<E;g++){const D=Array.isArray(S[g])?S[g]:[S[g]];for(let w=0,I=D.length;w<I;w++){const F=D[w],A=Array.isArray(F.value)?F.value:[F.value],H=Array.isArray(S[g])||Array.isArray(F.value);let z=M;for(let G=0,k=A.length;G<k;G++){const P=A[G],Z=v(P,H),ut=M%b,pt=ut%Z.boundary,bt=ut+pt;M+=pt,bt!==0&&b-bt<Z.storage&&(M+=b-bt),G===0&&(z=M),M+=Z.storage}const B=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new B((M-z)/Float32Array.BYTES_PER_ELEMENT),F.__offset=z}}const y=M%b;return y>0&&(M+=b-y),_.__size=M,_.__cache={},this}function v(_,S){const M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?le("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):le("WebGLRenderer: Unsupported uniform value type.",_),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(_){const S=_.target;S.removeEventListener("dispose",m),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function h(){for(const _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:h}}const Mx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let kn=null;function Sx(){return kn===null&&(kn=new Pu(Mx,16,16,Ni,qn),kn.name="DFG_LUT",kn.minFilter=hn,kn.magFilter=hn,kn.wrapS=ii,kn.wrapT=ii,kn.generateMipmaps=!1,kn.needsUpdate=!0),kn}class yx{constructor(t={}){const{canvas:e=rh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1,outputBufferType:d=xn}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=o;const v=d,m=new Set([sl,il,nl]),h=new Set([xn,Xn,$s,us,ja,tl]),_=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]};let b=null,y=null;const g=[],E=[];let D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const w=this;let I=!1,F=null,A=null,H=null,z=null;this._outputColorSpace=gn;let B=0,G=0,k=null,P=-1,Z=null;const ut=new Ne,pt=new Ne;let bt=null;const it=new te(0);let lt=0,Tt=e.width,J=e.height,tt=1,Y=null,mt=null;const q=new Ne(0,0,Tt,J),$=new Ne(0,0,Tt,J);let ft=!1;const vt=new er,At=new fl;let rt=!1,Nt=!1;const wt=new Ee,Pt=new K,Lt=new Ne,St={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let et=!1;function Mt(){return k===null?tt:1}let O=n;function Xt(R,nt){return e.getContext(R,nt)}let zt,Wt,Ct,ie,kt,Kt,N,T,at,Rt,j,ct,V,W,X,ot,xt,L,st,U,Q,gt,Et;try{const R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ja}`),e.addEventListener("webglcontextlost",Ft,!1),e.addEventListener("webglcontextrestored",Bt,!1),e.addEventListener("webglcontextcreationerror",Dt,!1),O===null){const nt="webgl2";if(O=Xt(nt,R),O===null)throw Xt(nt)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}It()}catch(R){throw e.removeEventListener("webglcontextlost",Ft,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),be("WebGLRenderer: "+R.message),R}function It(){zt=new wm(O),zt.init(),Q=new hx(O,zt),Wt=new pm(O,zt,t,Q),Ct=new ux(O,zt),Wt.reversedDepthBuffer&&p&&Ct.buffers.depth.setReversed(!0),A=O.createFramebuffer(),H=O.createFramebuffer(),z=O.createFramebuffer(),ie=new Rm(O),kt=new Jg,Kt=new fx(O,zt,Ct,kt,Wt,Q,ie),N=new Em(w),T=new Td(O),gt=new hm(O,T),at=new Tm(O,T,ie,gt),Rt=new Pm(O,at,T,gt,ie),L=new Cm(O,Wt,Kt),X=new mm(kt),j=new Zg(w,N,zt,Wt,gt,X),ct=new _x(w,kt),V=new Qg,W=new sx(zt),xt=new fm(w,N,Ct,Rt,x,c),ot=new cx(w,Rt,Wt),Et=new vx(O,ie,Wt,Ct),st=new dm(O,zt,ie),U=new Am(O,zt,ie),ie.programs=j.programs,w.capabilities=Wt,w.extensions=zt,w.properties=kt,w.renderLists=V,w.shadowMap=ot,w.state=Ct,w.info=ie}v!==xn&&(D=new Dm(v,e.width,e.height,a,s,r));const ht=new gx(w,O);this.xr=ht,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const R=zt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=zt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return tt},this.setPixelRatio=function(R){R===void 0||R===tt||(tt=R,this.setSize(Tt,J,!1))},this.getSize=function(R){return R.set(Tt,J)},this.setSize=function(R,nt,yt=!0){if(ht.isPresenting){le("WebGLRenderer: Can't change size while VR device is presenting.");return}Tt=R,J=nt,e.width=Math.floor(R*tt),e.height=Math.floor(nt*tt),yt===!0&&(e.style.width=R+"px",e.style.height=nt+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,R,nt)},this.getDrawingBufferSize=function(R){return R.set(Tt*tt,J*tt).floor()},this.setDrawingBufferSize=function(R,nt,yt){Tt=R,J=nt,tt=yt,e.width=Math.floor(R*yt),e.height=Math.floor(nt*yt),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,R,nt)},this.setEffects=function(R){if(v===xn){be("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let nt=0;nt<R.length;nt++)if(R[nt].isOutputPass===!0){le("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(ut)},this.getViewport=function(R){return R.copy(q)},this.setViewport=function(R,nt,yt,dt){R.isVector4?q.set(R.x,R.y,R.z,R.w):q.set(R,nt,yt,dt),Ct.viewport(ut.copy(q).multiplyScalar(Mt()).round())},this.getScissor=function(R){return R.copy($)},this.setScissor=function(R,nt,yt,dt){R.isVector4?$.set(R.x,R.y,R.z,R.w):$.set(R,nt,yt,dt),Ct.scissor(pt.copy($).multiplyScalar(Mt()).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(R){Ct.setScissorTest(ft=R)},this.setOpaqueSort=function(R){Y=R},this.setTransparentSort=function(R){mt=R},this.getClearColor=function(R){return R.copy(xt.getClearColor())},this.setClearColor=function(){xt.setClearColor(...arguments)},this.getClearAlpha=function(){return xt.getClearAlpha()},this.setClearAlpha=function(){xt.setClearAlpha(...arguments)},this.clear=function(R=!0,nt=!0,yt=!0){let dt=0;if(R){let _t=!1;if(k!==null){const Gt=k.texture.format;_t=m.has(Gt)}if(_t){const Gt=k.texture.type,Jt=h.has(Gt),Ht=xt.getClearColor(),Yt=xt.getClearAlpha(),ne=Ht.r,ae=Ht.g,ve=Ht.b;Jt?(_[0]=ne,_[1]=ae,_[2]=ve,_[3]=Yt,O.clearBufferuiv(O.COLOR,0,_)):(S[0]=ne,S[1]=ae,S[2]=ve,S[3]=Yt,O.clearBufferiv(O.COLOR,0,S))}else dt|=O.COLOR_BUFFER_BIT}nt&&(dt|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),yt&&(dt|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),dt!==0&&O.clear(dt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),F=R},this.dispose=function(){e.removeEventListener("webglcontextlost",Ft,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),D!==null&&D.dispose(),xt.dispose(),V.dispose(),W.dispose(),Kt.dispose(),kt.dispose(),N.dispose(),Rt.dispose(),at.dispose(),gt.dispose(),Et.dispose(),j.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",Ut),ht.removeEventListener("sessionend",Ot),Zt.stop()};function Ft(R){R.preventDefault(),so("WebGLRenderer: Context Lost."),I=!0}function Bt(){so("WebGLRenderer: Context Restored."),I=!1;const R=ie.autoReset,nt=ot.enabled,yt=ot.autoUpdate,dt=ot.needsUpdate,_t=ot.type;It(),ie.autoReset=R,ot.enabled=nt,ot.autoUpdate=yt,ot.needsUpdate=dt,ot.type=_t}function Dt(R){be("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Qt(R){const nt=R.target;nt.removeEventListener("dispose",Qt),ce(nt)}function ce(R){se(R),kt.remove(R)}function se(R){const nt=kt.get(R).programs;nt!==void 0&&(nt.forEach(function(yt){j.releaseProgram(yt)}),(R.isShaderMaterial||R.isNodeMaterial)&&j.releaseShaderCache(R))}this.renderBufferDirect=function(R,nt,yt,dt,_t,Gt){nt===null&&(nt=St);const Jt=_t.isMesh&&_t.matrixWorld.determinantAffine()<0,Ht=af(R,nt,yt,dt,_t);Ct.setMaterial(dt,Jt);let Yt=yt.index,ne=1;if(dt.wireframe===!0){if(Yt=at.getWireframeAttribute(yt),Yt===void 0)return;ne=2}const ae=yt.drawRange,ve=yt.attributes.position;let jt=ae.start*ne,ge=(ae.start+ae.count)*ne;Gt!==null&&(jt=Math.max(jt,Gt.start*ne),ge=Math.min(ge,(Gt.start+Gt.count)*ne)),Yt!==null?(jt=Math.max(jt,0),ge=Math.min(ge,Yt.count)):ve!=null&&(jt=Math.max(jt,0),ge=Math.min(ge,ve.count));const ze=ge-jt;if(ze<0||ze===1/0)return;gt.setup(_t,dt,Ht,yt,Yt);let Ce,Re=st;if(Yt!==null&&(Ce=T.get(Yt),Re=U,Re.setIndex(Ce)),_t.isMesh)dt.wireframe===!0?(Ct.setLineWidth(dt.wireframeLinewidth*Mt()),Re.setMode(O.LINES)):Re.setMode(O.TRIANGLES);else if(_t.isLine){let je=dt.linewidth;je===void 0&&(je=1),Ct.setLineWidth(je*Mt()),_t.isLineSegments?Re.setMode(O.LINES):_t.isLineLoop?Re.setMode(O.LINE_LOOP):Re.setMode(O.LINE_STRIP)}else _t.isPoints?Re.setMode(O.POINTS):_t.isSprite&&Re.setMode(O.TRIANGLES);if(_t.isBatchedMesh)if(zt.get("WEBGL_multi_draw"))Re.renderMultiDraw(_t._multiDrawStarts,_t._multiDrawCounts,_t._multiDrawCount);else{const je=_t._multiDrawStarts,$t=_t._multiDrawCounts,rn=_t._multiDrawCount,we=Yt?T.get(Yt).bytesPerElement:1,Si=kt.get(dt).currentProgram.getUniforms();for(let tn=0;tn<rn;tn++)Si.setValue(O,"_gl_DrawID",tn),Re.render(je[tn]/we,$t[tn])}else if(_t.isInstancedMesh)Re.renderInstances(jt,ze,_t.count);else if(yt.isInstancedBufferGeometry){const je=yt._maxInstanceCount!==void 0?yt._maxInstanceCount:1/0,$t=Math.min(yt.instanceCount,je);Re.renderInstances(jt,ze,$t)}else Re.render(jt,ze)};function me(R,nt,yt,dt){F!==null&&R.isNodeMaterial&&F.setObject(dt,R),rt===!0&&X.setState(R,yt,!1),R.transparent===!0&&R.side===Pn&&R.forceSinglePass===!1?(R.side=un,R.needsUpdate=!0,Be(R,nt,dt),R.side=Di,R.needsUpdate=!0,Be(R,nt,dt),R.side=Pn):Be(R,nt,dt)}this.compile=function(R,nt,yt=null){yt===null&&(yt=R),F!==null&&F.renderStart(R,nt,yt),y=W.get(yt),y.init(nt),E.push(y),yt.traverseVisible(function(_t){_t.isLight&&_t.layers.test(nt.layers)&&(y.pushLight(_t),_t.castShadow&&y.pushShadow(_t))}),R!==yt&&R.traverseVisible(function(_t){_t.isLight&&_t.layers.test(nt.layers)&&(y.pushLight(_t),_t.castShadow&&y.pushShadow(_t))}),y.setupLights(),F!==null&&F.updateLights(y.state.lightsArray),Nt=this.localClippingEnabled,rt=X.init(this.clippingPlanes,Nt),rt===!0&&X.setGlobalState(this.clippingPlanes,nt),F!==null&&ot.render(y.state.shadowsArray,yt,nt);const dt=new Set;return R.traverse(function(_t){if(!(_t.isMesh||_t.isPoints||_t.isLine||_t.isSprite))return;const Gt=_t.material;if(Gt)if(Array.isArray(Gt))for(let Jt=0;Jt<Gt.length;Jt++){const Ht=Gt[Jt];me(Ht,yt,nt,_t),dt.add(Ht)}else me(Gt,yt,nt,_t),dt.add(Gt)}),y=E.pop(),F!==null&&F.renderEnd(),dt},this.compileAsync=function(R,nt,yt=null){const dt=this.compile(R,nt,yt);return new Promise(_t=>{function Gt(){if(dt.forEach(function(Jt){const Yt=kt.get(Jt).currentProgram;(Yt===void 0||Yt.isReady())&&dt.delete(Jt)}),dt.size===0){_t(R);return}setTimeout(Gt,10)}zt.get("KHR_parallel_shader_compile")!==null?Gt():setTimeout(Gt,10)})};let Oe=null;function dn(R){Oe&&Oe(R)}function Ut(){Zt.stop()}function Ot(){Zt.start()}const Zt=new Hu;Zt.setAnimationLoop(dn),typeof self<"u"&&Zt.setContext(self),this.setAnimationLoop=function(R){Oe=R,ht.setAnimationLoop(R),R===null?Zt.stop():Zt.start()},ht.addEventListener("sessionstart",Ut),ht.addEventListener("sessionend",Ot),this.render=function(R,nt){if(nt!==void 0&&nt.isCamera!==!0){be("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;F!==null&&F.renderStart(R,nt);const yt=ht.enabled===!0&&ht.isPresenting===!0,dt=D!==null&&(k===null||yt)&&D.begin(w,k);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),nt.parent===null&&nt.matrixWorldAutoUpdate===!0&&nt.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(nt),nt=ht.getCamera()),R.isScene===!0&&R.onBeforeRender(w,R,nt,k),y=W.get(R,E.length),y.init(nt),y.state.textureUnits=Kt.getTextureUnits(),E.push(y),wt.multiplyMatrices(nt.projectionMatrix,nt.matrixWorldInverse),nt.isArrayCamera?At.setFromArrayCamera(nt):vt.setFromProjectionMatrix(wt,Ln,nt.reversedDepth),Nt=this.localClippingEnabled,rt=X.init(this.clippingPlanes,Nt),b=V.get(R,g.length),b.init(),g.push(b),this.info.render.frame++,ht.enabled===!0&&ht.isPresenting===!0){const Jt=w.xr.getDepthSensingMesh();Jt!==null&&ee(Jt,nt,-1/0,w.sortObjects)}ee(R,nt,0,w.sortObjects),b.finish(),F!==null&&F.updateLights(y.state.lightsArray),w.sortObjects===!0&&b.sort(Y,mt),et=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,et&&xt.addToRenderList(b,R),this.info.autoReset===!0&&this.info.reset(),rt===!0&&X.beginShadows();const _t=y.state.shadowsArray;if(ot.render(_t,R,nt),rt===!0&&X.endShadows(),(dt&&D.hasRenderPass())===!1){const Jt=b.opaque,Ht=b.transmissive;if(y.setupLights(),nt.isArrayCamera){const Yt=nt.cameras;if(Ht.length>0)for(let ne=0,ae=Yt.length;ne<ae;ne++){const ve=Yt[ne];re(Jt,Ht,R,ve)}et&&xt.render(R);for(let ne=0,ae=Yt.length;ne<ae;ne++){const ve=Yt[ne];oe(b,R,ve,ve.viewport)}}else Ht.length>0&&re(Jt,Ht,R,nt),et&&xt.render(R),oe(b,R,nt)}k!==null&&G===0&&(Kt.updateMultisampleRenderTarget(k),Kt.updateRenderTargetMipmap(k)),dt&&D.end(w),R.isScene===!0&&R.onAfterRender(w,R,nt),gt.resetDefaultState(),P=-1,Z=null,E.pop(),E.length>0?(y=E[E.length-1],Kt.setTextureUnits(y.state.textureUnits),rt===!0&&X.setGlobalState(w.clippingPlanes,y.state.camera)):y=null,g.pop(),g.length>0?b=g[g.length-1]:b=null,F!==null&&F.renderEnd()};function ee(R,nt,yt,dt){if(R.visible===!1)return;if(R.layers.test(nt.layers)){if(R.isGroup)yt=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(nt);else if(R.isLight)y.pushLight(R),R.castShadow&&y.pushShadow(R);else if(R.isSprite){const Jt=nt.isArrayCamera?At:vt;if(!R.frustumCulled||R.intersectsFrustum(Jt)){dt&&Lt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(wt);const Ht=Rt.update(R),Yt=R.material;Yt.visible&&b.push(R,Ht,Yt,yt,Lt.z,null,nt)}}else if(R.isMesh||R.isLine||R.isPoints){const Jt=nt.isArrayCamera?At:vt;if(!R.frustumCulled||R.intersectsFrustum(Jt)){const Ht=Rt.update(R),Yt=R.material;if(dt&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Lt.copy(R.boundingSphere.center)):(Ht.boundingSphere===null&&Ht.computeBoundingSphere(),Lt.copy(Ht.boundingSphere.center)),Lt.applyMatrix4(R.matrixWorld).applyMatrix4(wt)),Array.isArray(Yt)){const ne=Ht.groups;for(let ae=0,ve=ne.length;ae<ve;ae++){const jt=ne[ae],ge=Yt[jt.materialIndex];ge&&ge.visible&&b.push(R,Ht,ge,yt,Lt.z,jt,nt)}}else Yt.visible&&b.push(R,Ht,Yt,yt,Lt.z,null,nt)}}}const Gt=R.children;for(let Jt=0,Ht=Gt.length;Jt<Ht;Jt++)ee(Gt[Jt],nt,yt,dt)}function oe(R,nt,yt,dt){const{opaque:_t,transmissive:Gt,transparent:Jt}=R;y.setupLightsView(yt),rt===!0&&X.setGlobalState(w.clippingPlanes,yt),dt&&Ct.viewport(ut.copy(dt)),_t.length>0&&fe(_t,nt,yt),Gt.length>0&&fe(Gt,nt,yt),Jt.length>0&&fe(Jt,nt,yt),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function re(R,nt,yt,dt){if((yt.isScene===!0?yt.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[dt.id]===void 0){const jt=zt.has("EXT_color_buffer_half_float")||zt.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[dt.id]=new Nn(1,1,{generateMipmaps:!0,type:jt?qn:xn,minFilter:cs,samples:Math.max(4,Wt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Me.workingColorSpace})}const Gt=y.state.transmissionRenderTarget[dt.id],Jt=dt.viewport||ut;Gt.setSize(Jt.z*w.transmissionResolutionScale,Jt.w*w.transmissionResolutionScale);const Ht=w.getRenderTarget(),Yt=w.getActiveCubeFace(),ne=w.getActiveMipmapLevel();w.setRenderTarget(Gt),w.getClearColor(it),lt=w.getClearAlpha(),lt<1&&w.setClearColor(16777215,.5),w.clear(),et&&xt.render(yt);const ae=w.toneMapping;w.toneMapping=si;const ve=dt.viewport;if(dt.viewport!==void 0&&(dt.viewport=void 0),y.setupLightsView(dt),rt===!0&&X.setGlobalState(w.clippingPlanes,dt),fe(R,yt,dt),Kt.updateMultisampleRenderTarget(Gt),Kt.updateRenderTargetMipmap(Gt),zt.has("WEBGL_multisampled_render_to_texture")===!1){let jt=!1;for(let ge=0,ze=nt.length;ge<ze;ge++){const Ce=nt[ge],{object:Re,geometry:je,material:$t,group:rn}=Ce;if($t.side===Pn&&Re.layers.test(dt.layers)){const we=$t.side;$t.side=un,$t.needsUpdate=!0,_e(Re,yt,dt,je,$t,rn),$t.side=we,$t.needsUpdate=!0,jt=!0}}jt===!0&&(Kt.updateMultisampleRenderTarget(Gt),Kt.updateRenderTargetMipmap(Gt))}w.setRenderTarget(Ht,Yt,ne),w.setClearColor(it,lt),ve!==void 0&&(dt.viewport=ve),w.toneMapping=ae}function fe(R,nt,yt){const dt=nt.isScene===!0?nt.overrideMaterial:null;for(let _t=0,Gt=R.length;_t<Gt;_t++){const Jt=R[_t],{object:Ht,geometry:Yt,group:ne}=Jt;let ae=Jt.material;ae.allowOverride===!0&&dt!==null&&(ae=dt),Ht.layers.test(yt.layers)&&_e(Ht,nt,yt,Yt,ae,ne)}}function _e(R,nt,yt,dt,_t,Gt){F!==null&&_t.isNodeMaterial&&F.setObject(R,_t),R.onBeforeRender(w,nt,yt,dt,_t,Gt),R.modelViewMatrix.multiplyMatrices(yt.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),_t.onBeforeRender(w,nt,yt,dt,R,Gt),_t.transparent===!0&&_t.side===Pn&&_t.forceSinglePass===!1?(_t.side=un,_t.needsUpdate=!0,w.renderBufferDirect(yt,nt,dt,_t,R,Gt),_t.side=Di,_t.needsUpdate=!0,w.renderBufferDirect(yt,nt,dt,_t,R,Gt),_t.side=Pn):w.renderBufferDirect(yt,nt,dt,_t,R,Gt),R.onAfterRender(w,nt,yt,dt,_t,Gt)}function Le(R){let nt=0;for(const yt of R)yt.texture!==null&&nt++;return nt}function Be(R,nt,yt){nt.isScene!==!0&&(nt=St);const dt=kt.get(R),_t=y.state.lights,Gt=y.state.shadowsArray,Jt=_t.state.version,Ht=j.getParameters(R,_t.state,Gt,nt,yt,y.state.lightProbeGridArray),Yt=j.getProgramCacheKey(Ht);let ne=dt.programs;dt.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?nt.environment:null,dt.fog=nt.fog;const ae=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;dt.envMap=N.get(R.envMap||dt.environment,ae),dt.envMapRotation=dt.environment!==null&&R.envMap===null?nt.environmentRotation:R.envMapRotation,ne===void 0&&(R.addEventListener("dispose",Qt),ne=new Map,dt.programs=ne,dt.programVariants=new Map);let ve=ne.get(Yt);if(ve!==void 0){if(dt.currentProgram===ve&&dt.lightsStateVersion===Jt)return Pl(R,Ht),ve}else Ht.uniforms=j.getUniforms(R),F!==null&&R.isNodeMaterial&&F.build(R,yt,Ht),R.onBeforeCompile(Ht,w),ve=j.acquireProgram(Ht,Yt),ne.set(Yt,ve),dt.uniforms=Ht.uniforms;const jt=dt.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(jt.clippingPlanes=X.uniform),Pl(R,Ht),dt.needsLights=cf(R),dt.lightsStateVersion=Jt,dt.needsLights&&(jt.ambientLightColor.value=_t.state.ambient,jt.sunLights.value=_t.state.sun,jt.sunLightShadows.value=_t.state.sunShadow,jt.directionalLights.value=_t.state.directional,jt.directionalLightShadows.value=_t.state.directionalShadow,jt.spotLights.value=_t.state.spot,jt.spotLightShadows.value=_t.state.spotShadow,jt.rectAreaLights.value=_t.state.rectArea,jt.ltc_1.value=_t.state.rectAreaLTC1,jt.ltc_2.value=_t.state.rectAreaLTC2,jt.pointLights.value=_t.state.point,jt.pointLightShadows.value=_t.state.pointShadow,jt.hemisphereLights.value=_t.state.hemi,jt.sunShadowMatrix.value=_t.state.sunShadowMatrix,jt.sunShadowCascade.value=_t.state.sunShadowCascade,jt.directionalShadowMatrix.value=_t.state.directionalShadowMatrix,jt.spotLightMatrix.value=_t.state.spotLightMatrix,jt.spotLightMap.value=_t.state.spotLightMap,jt.pointShadowMatrix.value=_t.state.pointShadowMatrix),dt.numLightProbeGrids=Le(y.state.lightProbeGridArray),dt.currentProgram=ve,dt.uniformsList=null,ve}function Yn(R,nt,yt,dt,_t){const Gt=kt.get(R),Jt=Gt.currentProgram.id+","+dt+","+_t;let Ht=Gt.programVariants.get(Jt);return Ht===void 0?(Ht=Be(R,nt,yt),Gt.programVariants.set(Jt,Ht)):(Gt.currentProgram=Ht,Gt.uniformsList=null,Gt.outputColorSpace=dt,Gt.toneMapping=_t),Ht}function Mi(R){if(R.uniformsList===null){const nt=R.currentProgram.getUniforms();R.uniformsList=Jr.seqWithValue(nt.seq,R.uniforms)}return R.uniformsList}function Pl(R,nt){const yt=kt.get(R);yt.outputColorSpace=nt.outputColorSpace,yt.batching=nt.batching,yt.batchingColor=nt.batchingColor,yt.instancing=nt.instancing,yt.instancingColor=nt.instancingColor,yt.instancingMorph=nt.instancingMorph,yt.skinning=nt.skinning,yt.morphTargets=nt.morphTargets,yt.morphNormals=nt.morphNormals,yt.morphColors=nt.morphColors,yt.morphTargetsCount=nt.morphTargetsCount,yt.numClippingPlanes=nt.numClippingPlanes,yt.numIntersection=nt.numClipIntersection,yt.vertexAlphas=nt.vertexAlphas,yt.vertexTangents=nt.vertexTangents,yt.toneMapping=nt.toneMapping}function af(R,nt,yt,dt,_t){nt.isScene!==!0&&(nt=St),Kt.resetTextureUnits();const Gt=nt.fog,Jt=dt.isMeshStandardMaterial||dt.isMeshLambertMaterial||dt.isMeshPhongMaterial?nt.environment:null,Ht=k===null?w.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Me.workingColorSpace,Yt=dt.isMeshStandardMaterial||dt.isMeshLambertMaterial&&!dt.envMap||dt.isMeshPhongMaterial&&!dt.envMap,ne=N.get(dt.envMap||Jt,Yt),ae=dt.vertexColors===!0&&!!yt.attributes.color&&yt.attributes.color.itemSize===4,ve=!!yt.attributes.tangent&&(!!dt.normalMap||dt.anisotropy>0),jt=!!yt.morphAttributes.position,ge=!!yt.morphAttributes.normal,ze=!!yt.morphAttributes.color;let Ce=si;dt.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Ce=w.toneMapping);const Re=yt.morphAttributes.position||yt.morphAttributes.normal||yt.morphAttributes.color,je=Re!==void 0?Re.length:0,$t=kt.get(dt),rn=y.state.lights;if(rt===!0&&(Nt===!0||R!==Z)){const De=R===Z&&dt.id===P;X.setState(dt,R,De)}let we=!1,Si=!1;dt.version===$t.__version?$t.needsLights&&$t.lightsStateVersion!==rn.state.version||_t.isBatchedMesh&&$t.batching===!1||!_t.isBatchedMesh&&$t.batching===!0||_t.isBatchedMesh&&$t.batchingColor===!0&&_t._colorsTexture===null||_t.isBatchedMesh&&$t.batchingColor===!1&&_t._colorsTexture!==null||_t.isInstancedMesh&&$t.instancing===!1||!_t.isInstancedMesh&&$t.instancing===!0||_t.isSkinnedMesh&&$t.skinning===!1||!_t.isSkinnedMesh&&$t.skinning===!0||_t.isInstancedMesh&&$t.instancingColor===!0&&_t.instanceColor===null||_t.isInstancedMesh&&$t.instancingColor===!1&&_t.instanceColor!==null||_t.isInstancedMesh&&$t.instancingMorph===!0&&_t.morphTexture===null||_t.isInstancedMesh&&$t.instancingMorph===!1&&_t.morphTexture!==null||$t.envMap!==ne||dt.fog===!0&&$t.fog!==Gt||$t.numClippingPlanes!==void 0&&($t.numClippingPlanes!==X.numPlanes||$t.numIntersection!==X.numIntersection)||$t.vertexAlphas!==ae||$t.vertexTangents!==ve||$t.morphTargets!==jt||$t.morphNormals!==ge||$t.morphColors!==ze||$t.morphTargetsCount!==je||$t.numLightProbeGrids!==Le(y.state.lightProbeGridArray)?we=!0:($t.outputColorSpace!==Ht||$t.toneMapping!==Ce)&&(Si=!0):(we=!0,$t.__version=dt.version);let tn=$t.currentProgram;(we===!0||Si===!0)&&(tn=Si===!0?Yn(dt,nt,_t,Ht,Ce):Be(dt,nt,_t),F&&dt.isNodeMaterial&&F.onUpdateProgram(dt,tn,$t));let lr=!1,ci=!1,yi=!1;const ye=tn.getUniforms(),Ke=$t.uniforms;if(Ct.useProgram(tn.program)&&(lr=!0,ci=!0,yi=!0),dt.id!==P&&(P=dt.id,ci=!0),lr||Z!==R){Ct.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),ye.setValue(O,"projectionMatrix",R.projectionMatrix),ye.setValue(O,"viewMatrix",R.matrixWorldInverse);const We=ye.map.cameraPosition;We!==void 0&&We.setValue(O,Pt.setFromMatrixPosition(R.matrixWorld)),Wt.logarithmicDepthBuffer&&ye.setValue(O,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(dt.isMeshPhongMaterial||dt.isMeshToonMaterial||dt.isMeshLambertMaterial||dt.isMeshBasicMaterial||dt.isMeshStandardMaterial||dt.isShaderMaterial)&&ye.setValue(O,"isOrthographic",R.isOrthographicCamera===!0),Z!==R&&(Z=R,ci=!0,yi=!0)}if($t.needsLights&&(rn.state.sunShadowMap.length>0&&ye.setValue(O,"sunShadowMap",rn.state.sunShadowMap,Kt),rn.state.directionalShadowMap.length>0&&ye.setValue(O,"directionalShadowMap",rn.state.directionalShadowMap,Kt),rn.state.spotShadowMap.length>0&&ye.setValue(O,"spotShadowMap",rn.state.spotShadowMap,Kt),rn.state.pointShadowMap.length>0&&ye.setValue(O,"pointShadowMap",rn.state.pointShadowMap,Kt)),_t.isSkinnedMesh){ye.setOptional(O,_t,"bindMatrix"),ye.setOptional(O,_t,"bindMatrixInverse");const De=_t.skeleton;De&&(De.boneTexture===null&&De.computeBoneTexture(),ye.setValue(O,"boneTexture",De.boneTexture,Kt))}_t.isBatchedMesh&&(ye.setOptional(O,_t,"batchingTexture"),ye.setValue(O,"batchingTexture",_t._matricesTexture,Kt),ye.setOptional(O,_t,"batchingIdTexture"),ye.setValue(O,"batchingIdTexture",_t._indirectTexture,Kt),ye.setOptional(O,_t,"batchingColorTexture"),_t._colorsTexture!==null&&ye.setValue(O,"batchingColorTexture",_t._colorsTexture,Kt));const En=yt.morphAttributes;if((En.position!==void 0||En.normal!==void 0||En.color!==void 0)&&L.update(_t,yt,tn),(ci||$t.receiveShadow!==_t.receiveShadow)&&($t.receiveShadow=_t.receiveShadow,ye.setValue(O,"receiveShadow",_t.receiveShadow)),(dt.isMeshStandardMaterial||dt.isMeshLambertMaterial||dt.isMeshPhongMaterial)&&dt.envMap===null&&nt.environment!==null&&(Ke.envMapIntensity.value=nt.environmentIntensity),Ke.dfgLUT!==void 0&&(Ke.dfgLUT.value=Sx()),ci){if(ye.setValue(O,"toneMappingExposure",w.toneMappingExposure),$t.needsLights&&lf(Ke,yi),Gt&&dt.fog===!0&&ct.refreshFogUniforms(Ke,Gt),ct.refreshMaterialUniforms(Ke,dt,tt,J,y.state.transmissionRenderTarget[R.id]),$t.needsLights&&$t.numLightProbeGrids>0){const De=M;let We=0;for(const On of y.state.lightProbeGridArray)On.texture!==null&&(De.textures[We]=On.texture,De.min[We]=On.boundingBox.min,De.max[We]=On.boundingBox.max,De.resolution[We]=On.resolution,De.intensity[We]=On.intensity,We++);for(const On in De)De[On].length=We;Ke.probesSH.value=De.textures,Ke.probesMin.value=De.min,Ke.probesMax.value=De.max,Ke.probesResolution.value=De.resolution,Ke.probesIntensity.value=De.intensity}Jr.upload(O,Mi($t),Ke,Kt)}if(dt.isShaderMaterial&&dt.uniformsNeedUpdate===!0&&(Jr.upload(O,Mi($t),Ke,Kt),dt.uniformsNeedUpdate=!1),dt.isSpriteMaterial&&ye.setValue(O,"center",_t.center),ye.setValue(O,"modelViewMatrix",_t.modelViewMatrix),ye.setValue(O,"normalMatrix",_t.normalMatrix),ye.setValue(O,"modelMatrix",_t.matrixWorld),dt.uniformsGroups!==void 0){const De=dt.uniformsGroups;for(let We=0,On=De.length;We<On;We++){const Dl=De[We];Et.update(Dl,tn),Et.bind(Dl,tn)}}return tn}function lf(R,nt){R.ambientLightColor.needsUpdate=nt,R.sunLights.needsUpdate=nt,R.sunLightShadows.needsUpdate=nt,R.directionalLights.needsUpdate=nt,R.directionalLightShadows.needsUpdate=nt,R.pointLights.needsUpdate=nt,R.pointLightShadows.needsUpdate=nt,R.spotLights.needsUpdate=nt,R.spotLightShadows.needsUpdate=nt,R.rectAreaLights.needsUpdate=nt,R.hemisphereLights.needsUpdate=nt}function cf(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(R,nt,yt){const dt=kt.get(R);dt.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,dt.__autoAllocateDepthBuffer===!1&&(dt.__useRenderToTexture=!1),kt.get(R.texture).__webglTexture=nt,kt.get(R.depthTexture).__webglTexture=dt.__autoAllocateDepthBuffer?void 0:yt,dt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,nt){const yt=kt.get(R);yt.__webglFramebuffer=nt,yt.__useDefaultFramebuffer=nt===void 0},this.setRenderTarget=function(R,nt=0,yt=0){k=R,B=nt,G=yt;let dt=null,_t=!1,Gt=!1;if(R){const Ht=kt.get(R);if(Ht.__useDefaultFramebuffer!==void 0){Ct.bindFramebuffer(O.FRAMEBUFFER,Ht.__webglFramebuffer),ut.copy(R.viewport),pt.copy(R.scissor),bt=R.scissorTest,Ct.viewport(ut),Ct.scissor(pt),Ct.setScissorTest(bt),P=-1;return}else if(Ht.__webglFramebuffer===void 0)Kt.setupRenderTarget(R);else if(Ht.__hasExternalTextures)Kt.rebindTextures(R,kt.get(R.texture).__webglTexture,kt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const ae=R.depthTexture;if(Ht.__boundDepthTexture!==ae){if(ae!==null&&kt.has(ae)&&(R.width!==ae.image.width||R.height!==ae.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Kt.setupDepthRenderbuffer(R)}}const Yt=R.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(Gt=!0);const ne=kt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ne[nt])?dt=ne[nt][yt]:dt=ne[nt],_t=!0):R.samples>0&&Kt.useMultisampledRTT(R)===!1?dt=kt.get(R).__webglMultisampledFramebuffer:Array.isArray(ne)?dt=ne[yt]:dt=ne,ut.copy(R.viewport),pt.copy(R.scissor),bt=R.scissorTest}else ut.copy(q).multiplyScalar(tt).round(),pt.copy($).multiplyScalar(tt).round(),bt=ft;if(yt!==0&&(dt=A),Ct.bindFramebuffer(O.FRAMEBUFFER,dt)&&Ct.drawBuffers(R,dt),Ct.viewport(ut),Ct.scissor(pt),Ct.setScissorTest(bt),_t){const Ht=kt.get(R.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ht.__webglTexture,yt)}else if(Gt){const Ht=nt;for(let Yt=0;Yt<R.textures.length;Yt++){const ne=kt.get(R.textures[Yt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Yt,ne.__webglTexture,yt,Ht)}}else if(R!==null&&yt!==0){const Ht=kt.get(R.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ht.__webglTexture,yt)}P=-1};function Ll(R){const nt=kt.get(R);return(nt.__readFormat!==R.format||nt.__readType!==R.type)&&(nt.__readFormat=R.format,nt.__readType=R.type,nt.__formatReadable=Wt.textureFormatReadable(R.format),nt.__typeReadable=Wt.textureTypeReadable(R.type)),nt}this.readRenderTargetPixels=function(R,nt,yt,dt,_t,Gt,Jt,Ht=0){if(!(R&&R.isWebGLRenderTarget)){be("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Yt=kt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Jt!==void 0&&(Yt=Yt[Jt]),Array.isArray(Yt)&&(Yt=Yt[0]),Yt){const ne=Ct.getBoundFramebuffer(O.READ_FRAMEBUFFER);Ct.bindFramebuffer(O.READ_FRAMEBUFFER,Yt);try{const ae=R.textures[Ht],ve=ae.format,jt=ae.type;R.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ht);const ge=Ll(ae);if(ge.__formatReadable===!1){be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ge.__typeReadable===!1){be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}nt>=0&&nt<=R.width-dt&&yt>=0&&yt<=R.height-_t&&O.readPixels(nt,yt,dt,_t,Q.convert(ve),Q.convert(jt),Gt)}finally{Ct.bindFramebuffer(O.READ_FRAMEBUFFER,ne)}}},this.readRenderTargetPixelsAsync=async function(R,nt,yt,dt,_t,Gt,Jt,Ht=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Yt=kt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Jt!==void 0&&(Yt=Yt[Jt]),Array.isArray(Yt)&&(Yt=Yt[0]),Yt)if(nt>=0&&nt<=R.width-dt&&yt>=0&&yt<=R.height-_t){const ne=Ct.getBoundFramebuffer(O.READ_FRAMEBUFFER);Ct.bindFramebuffer(O.READ_FRAMEBUFFER,Yt);const ae=R.textures[Ht],ve=ae.format,jt=ae.type;R.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ht);const ge=Ll(ae);if(ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ze=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,ze),O.bufferData(O.PIXEL_PACK_BUFFER,Gt.byteLength,O.STREAM_READ),O.readPixels(nt,yt,dt,_t,Q.convert(ve),Q.convert(jt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),Ct.bindFramebuffer(O.READ_FRAMEBUFFER,ne);const Ce=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await oh(O,Ce,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,ze),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Gt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(ze),O.deleteSync(Ce),Gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,nt=null,yt=0){const dt=Math.pow(2,-yt),_t=Math.floor(R.image.width*dt),Gt=Math.floor(R.image.height*dt),Jt=nt!==null?nt.x:0,Ht=nt!==null?nt.y:0;Kt.setTexture2D(R,0),Ct.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,yt,0,0,Jt,Ht,_t,Gt),Ct.unbindTexture()},this.copyTextureToTexture=function(R,nt,yt=null,dt=null,_t=0,Gt=0){let Jt,Ht,Yt,ne,ae,ve,jt,ge,ze;const Ce=R.isCompressedTexture?R.mipmaps[Gt]:R.image;if(yt!==null)Jt=yt.max.x-yt.min.x,Ht=yt.max.y-yt.min.y,Yt=yt.isBox3?yt.max.z-yt.min.z:1,ne=yt.min.x,ae=yt.min.y,ve=yt.isBox3?yt.min.z:0;else{const ye=Math.pow(2,-_t);Jt=Math.floor(R.width*ye),Ht=Math.floor(R.height*ye),R.isDataArrayTexture?Yt=Ce.depth:R.isData3DTexture?Yt=Math.floor(Ce.depth*ye):Yt=1,ne=0,ae=0,ve=0}dt!==null?(jt=dt.x,ge=dt.y,ze=dt.z):(jt=0,ge=0,ze=0);const Re=Q.convert(nt.format),je=Q.convert(nt.type);let $t;nt.isData3DTexture?(Kt.setTexture3D(nt,0),$t=O.TEXTURE_3D):nt.isDataArrayTexture||nt.isCompressedArrayTexture?(Kt.setTexture2DArray(nt,0),$t=O.TEXTURE_2D_ARRAY):(Kt.setTexture2D(nt,0),$t=O.TEXTURE_2D),Ct.activeTexture(O.TEXTURE0),Ct.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,nt.flipY),Ct.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,nt.premultiplyAlpha),Ct.pixelStorei(O.UNPACK_ALIGNMENT,nt.unpackAlignment);const rn=Ct.getParameter(O.UNPACK_ROW_LENGTH),we=Ct.getParameter(O.UNPACK_IMAGE_HEIGHT),Si=Ct.getParameter(O.UNPACK_SKIP_PIXELS),tn=Ct.getParameter(O.UNPACK_SKIP_ROWS),lr=Ct.getParameter(O.UNPACK_SKIP_IMAGES);Ct.pixelStorei(O.UNPACK_ROW_LENGTH,Ce.width),Ct.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ce.height),Ct.pixelStorei(O.UNPACK_SKIP_PIXELS,ne),Ct.pixelStorei(O.UNPACK_SKIP_ROWS,ae),Ct.pixelStorei(O.UNPACK_SKIP_IMAGES,ve);const ci=R.isDataArrayTexture||R.isData3DTexture,yi=nt.isDataArrayTexture||nt.isData3DTexture;if(R.isDepthTexture){const ye=kt.get(R),Ke=kt.get(nt),En=kt.get(ye.__renderTarget),De=kt.get(Ke.__renderTarget);Ct.bindFramebuffer(O.READ_FRAMEBUFFER,En.__webglFramebuffer),Ct.bindFramebuffer(O.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let We=0;We<Yt;We++)ci&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,kt.get(R).__webglTexture,_t,ve+We),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,kt.get(nt).__webglTexture,Gt,ze+We)),O.blitFramebuffer(ne,ae,ne+Jt,ae+Ht,jt,ge,jt+Jt,ge+Ht,O.DEPTH_BUFFER_BIT,O.NEAREST);Ct.bindFramebuffer(O.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(_t!==0||R.isRenderTargetTexture||kt.has(R)){const ye=kt.get(R),Ke=kt.get(nt);Ct.bindFramebuffer(O.READ_FRAMEBUFFER,H),Ct.bindFramebuffer(O.DRAW_FRAMEBUFFER,z);for(let En=0;En<Yt;En++)ci?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ye.__webglTexture,_t,ve+En):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ye.__webglTexture,_t),yi?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ke.__webglTexture,Gt,ze+En):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ke.__webglTexture,Gt),_t!==0?O.blitFramebuffer(ne,ae,ne+Jt,ae+Ht,jt,ge,jt+Jt,ge+Ht,O.COLOR_BUFFER_BIT,O.NEAREST):yi?O.copyTexSubImage3D($t,Gt,jt,ge,ze+En,ne,ae,Jt,Ht):O.copyTexSubImage2D($t,Gt,jt,ge,ne,ae,Jt,Ht);Ct.bindFramebuffer(O.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else yi?R.isDataTexture||R.isData3DTexture?O.texSubImage3D($t,Gt,jt,ge,ze,Jt,Ht,Yt,Re,je,Ce.data):nt.isCompressedArrayTexture?O.compressedTexSubImage3D($t,Gt,jt,ge,ze,Ce.width,Ce.height,Yt,Re,Ce.data):O.texSubImage3D($t,Gt,jt,ge,ze,Jt,Ht,Yt,Re,je,Ce):R.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Gt,jt,ge,Jt,Ht,Re,je,Ce.data):R.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Gt,jt,ge,Ce.width,Ce.height,Re,Ce.data):O.texSubImage2D(O.TEXTURE_2D,Gt,jt,ge,Jt,Ht,Re,je,Ce);Ct.pixelStorei(O.UNPACK_ROW_LENGTH,rn),Ct.pixelStorei(O.UNPACK_IMAGE_HEIGHT,we),Ct.pixelStorei(O.UNPACK_SKIP_PIXELS,Si),Ct.pixelStorei(O.UNPACK_SKIP_ROWS,tn),Ct.pixelStorei(O.UNPACK_SKIP_IMAGES,lr),Gt===0&&nt.generateMipmaps===!0&&nt.mipmapsAutoUpdate===!0&&O.generateMipmap($t),Ct.unbindTexture()},this.initRenderTarget=function(R){kt.get(R).__webglFramebuffer===void 0&&Kt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Kt.setTextureCube(R,0):R.isData3DTexture?Kt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Kt.setTexture2DArray(R,0):Kt.setTexture2D(R,0),Ct.unbindTexture()},this.resetState=function(){B=0,G=0,k=null,Ct.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Me._getDrawingBufferColorSpace(t),e.unpackColorSpace=Me._getUnpackColorSpace()}}const wl=[["霜晶湾","Frost Bay","霜铃兔","Frost Hare","霜羽","Frost plume",10481663,4678030,"❄"],["樱雾岛","Bloom Isle","樱羽雀","Bloom Finch","花羽","Bloom plume",16755928,5600377,"✿"],["珊瑚礁","Coral Reef","潮汐鲸","Tide Whale","海羽","Tide plume",5832676,2124160,"≈"],["琥珀林","Amber Grove","枫灯狐","Maple Fox","枫羽","Maple plume",16759396,8409690,"❖"]];function xs(i=Date.now()){const{serial:t}=Li(i),e=Math.floor((t+3)/7),n=e*7-3,s=Math.floor((new Date(n*864e5).getUTCMonth()+1)%12/3);let r=e;function o(){return r=Math.imul(r,1664525)+1013904223>>>0,r/4294967296}function a(p){for(let d=p.length-1;d>0;d--){const x=Math.floor(o()*(d+1));[p[d],p[x]]=[p[x],p[d]]}return p}const c=a([0,1,2,3]),l=a([0,1,2,3]),u=a([0,1,2,3]).concat(e%4),f=new Date((n+7)*864e5);return{week:e,season:s,order:c,layout:l,echo:u,pattern:e%4,end:f.getUTCMonth()+1+"/"+f.getUTCDate(),angle:(o()-.5)*.55}}const mo=(i,t)=>{var e;return((e=i.voyage)==null?void 0:e.week)===t?i.voyage:{week:t,lit:0,petals:[],chest:!1,echo:0}};function bx(i,t,e,n=Date.now()){var o,a;const s=xs(n);if(t!==s.week||((o=i.voyage)==null?void 0:o.week)>t)return!1;const r=mo(i,t);if(e==="chest"){if(r.chest||r.lit!==4)return!1;r.chest=!0;const c=i.beacons??(i.beacons=[]);c.includes(s.season)||c.push(s.season),yn(i,n),Je(i,"beacon"+s.season,1),Je(i,"coin",20)}else if(Number.isInteger(e)&&e>=4&&e<=6){if(r.petals.includes(e))return!1;if(r.petals.push(e),r.petals.length===3){const c=i.visitors??(i.visitors=[]),l=wl[s.season][2];c.includes(l)||c.push(l),yn(i,n),Je(i,"dust",3)}}else if(Number.isInteger(e)&&e>=0&&e<4)if(r.chest){if(r.echo>=5)return!1;if(r.echo=s.echo[r.echo]===e?r.echo+1:0,r.echo===5){const c=(a=i.album??(i.album={})).plumes??(a.plumes=[]);c.includes(s.season)||c.push(s.season),yn(i,n),Je(i,"coin",35)}}else{if(r.lit===4)return!1;r.lit=s.order[r.lit]===e?r.lit+1:0}else return!1;return i.voyage=r,!0}const Ze=6,rs=32,Ex=[3,7,14,12],qc=i=>/鹿|鲸|狗/.test(i)?"ward":/狐|猫(?!头鹰)/.test(i)?"track":/鸟|雀|猫头鹰/.test(i)?"insight":"swift";function wx(i){let t=i*1987;const e=d=>(t=Math.imul(t,1664525)+1013904223>>>0,Math.floor(t/4294967296*d)),n=Array.from({length:Ze*Ze},()=>[]),s=[rs],r=new Set(s);for(;s.length;){const d=s.at(-1),x=[d-1,d+1,d-Ze,d+Ze].filter(m=>m>=0&&m<Ze*Ze&&!r.has(m)&&(Math.abs(d-m)===Ze||Math.floor(d/Ze)===Math.floor(m/Ze)));if(!x.length){s.pop();continue}const v=x[e(x.length)];n[d].push(v),n[v].push(d),r.add(v),s.push(v)}function o(d,x){const v=[d],m=new Map([[d,null]]);for(const _ of v)for(const S of n[_])m.has(S)||(m.set(S,_),v.push(S));const h=[];for(let _=x;_!=null&&_!==d;_=m.get(_))h.unshift(_);return h}const a=n.map((d,x)=>x).sort((d,x)=>o(rs,d).length-o(rs,x).length),c=a.at(-1),l=[a[9+e(5)],a[21+e(6)]],u=a.filter(d=>d!==c&&d!==rs&&!l.includes(d)&&n[d].length===1).at(-1)??a[18],f=l.map(()=>1+e(13)),p=[e(3),e(3),e(3),e(3)];return{links:n,guardian:c,locks:l,secret:u,path:o,lamps:f,strikes:p}}function qa(i,t,e=0){var s;const n=mo(i,t);return(e?(s=n.islands)==null?void 0:s[e]:n.ruins)||{lit:[],chest:!1,won:!1}}function Tx(i,t,e,n=Date.now(),s=0){var a;if(!Number.isInteger(s)||s<0||s>4||s===4&&!Ks(i).every(Boolean)||xs(n).week!==t||((a=i.voyage)==null?void 0:a.week)>t)return!1;const r=mo(i,t),o=qa(i,t,s);if(e===0||e===1){if(o.lit.includes(e))return!1;o.lit.push(e)}else if(e==="chest"){if(o.chest)return!1;o.chest=!0,yn(i,n),Je(i,"relic",1),Je(i,"dust",5)}else if(e==="won"){if(o.won||o.lit.length!==2)return!1;o.won=!0,yn(i,n),Je(i,"coin",60),(i.album??(i.album={})).aegis=!0}else return!1;return o.chest&&o.won&&tf(i,s,n),s?(r.islands??(r.islands={}))[s]=o:r.ruins=o,i.voyage=r,nu(i),s===4&&o.won&&(i.saga.victory=!0),!0}function tf(i,t,e){const n=i.album??(i.album={});n.lore=!0;const s=n.chapters??(n.chapters=[]);return s.includes(t)?!1:(s.push(t),yn(i,e),Je(i,"totem"+t,1),!0)}function Ax(i){var t;return!((t=i.album)!=null&&t.lore)||i.album.chapters?!1:tf(i,0,Date.now())}const ir=[{name:["天空之城","Sky City"],boss:["风翼狮鹫","Wind griffin"],story:["狮鹫把城里最后一阵风藏在钥匙中。钟声响起，沉睡百年的浮岛终于再次起航。","The griffin hid the last wind inside the key. As the bells ring, the city sails again after a century asleep."],colors:[9549805,8551332,14600089,16768393,15723519],signs:["☀","☾","✦"]},{name:["海底遗迹","Sunken Ruins"],boss:["潮汐水母","Tide medusa"],story:["钥匙是一枚鲸歌音叉。水母点亮珊瑚，失散的鲸群循着歌声找到了回家的路。","The key hums like a whale. The medusa lights the coral, and a lost pod follows the song home."],colors:[342360,1267047,3115401,7208946,16748214],signs:["≈","◇","☾"]},{name:["魔法森林","Enchanted Grove"],boss:["古树鹿灵","Elder stag"],story:["鹿灵用钥匙打开树洞，里面藏着每个离家孩子的笑声。风吹过时，整片森林都笑了。","The stag unlocks a hollow full of laughter left by children who grew up. A breeze sets the whole forest laughing."],colors:[1262142,2380359,5804118,14286733,16753883],signs:["♧","✿","☀"]},{name:["冰雪城堡","Ice Castle"],boss:["霜晶王后","Frost queen"],story:["王后把最后一场春雨冻成了钥匙。你们把它捧暖，城堡的每一扇窗都开出了花。","The queen froze the last spring rain into a key. Warmed in your hands, it makes flowers bloom in every castle window."],colors:[3491457,5732268,10081789,12255231,13347839],signs:["❄","♢","✦"]},{name:["永夜星环","Midnight Halo"],boss:["终焉守护者 · 织夜","Nightweaver"],story:["星匣里是织夜守护的第一场梦：四座小岛第一次点灯。","Inside lies the first dream Nightweaver kept. Four islands light their lamps for the first time."],colors:[2298947,4732014,16760689,7733215,15052287],signs:["☀","☾","✦"]}];function Rx(i,t){if(i===4){const n=Array.from({length:4},(o,a)=>(t+a*(t%2?1:3))%4),s=["羽","珠","种","钥"].map((o,a)=>C(o,["Wind","Tide","Seed","Key"][a]));let r=0;return{view:()=>[C("逆流星轨","Rewind")+" "+r+"/4",C("从右向左触碰信物 ","Tap right to left ")+n.map(o=>s[o]).join(" · "),s],press(o){return r=o===n[3-r]?r+1:0,r===4}}}if(i===1){let n=0,s=0;const r=t%2?4:2;return{view:()=>[C("潮汐池","Tide pools")+" "+n+"/3 · "+s+"/5",C("让右池恰好有 "+r+" 格水。倒水直到满或空。","Leave "+r+" units on the right. Pour until full or empty."),[C("满左","Fill L"),C("满右","Fill R"),"→","←",C("清左","Drain L"),C("清右","Drain R")]],press(o){if(o===0&&(n=3),o===1&&(s=5),o===2){const a=Math.min(n,5-s);n-=a,s+=a}if(o===3){const a=Math.min(s,3-n);s-=a,n+=a}return o===4&&(n=0),o===5&&(s=0),s===r}}}if(i===2){const n=[0,1,2,3],s=["✿","♧","❀","✾"];for(let o=3;o>0;o--){const a=t%(o+1);[n[a],n[o]]=[n[o],n[a]],t=Math.floor(t/2)}let r=0;return{view:()=>[C("花径 ","Bloom ")+r+"/4",C("按花瓣数从少到多授粉，点错重来。","Pollinate from fewest petals to most. Mistakes reset."),n.map((o,a)=>s[a]+" "+(o+3))],press(o){return r=n[o]===r?r+1:0,r===4}}}const e=[1+t%3,t%4,(t+1)%4];return{view:()=>[C("冰轮 ","Ice dials ")+e.map(n=>"↑→↓←"[n]).join("　"),C("全部转向上。转一格，右邻也会转。","Point all arrows up. Each dial turns its right neighbor too."),["1 ↻","2 ↻","3 ↻"]],press(n){for(let s=n;s<Math.min(3,n+2);s++)e[s]=(e[s]+1)%4;return e.every(s=>s===0)}}}function Cx(i,t,e){return(t+[2,0,1,e%2?2:0,[2,0,1][e%3]][i])%3}function Px(i,t,e,n,s){const[r,o,a,c,l]=ir[i].colors,u=new vi(1,0),f=new bn(1,1,8),p=new Fe(1,1,1,8),d=new Pe(1,.07,5,24),x=new Map;function v(h,_,S,M,b,y,g,E=s,D=!1,w=0){const I=e(t,h,_,S,M,b,y,g,E,D);I.rotation.z=w;const F=E.uuid+I.material.uuid;x.has(F)||x.set(F,[]),x.get(F).push(I)}function m(h,_,S,M){v(h,S/2,_,M,S,M,o,p);for(const b of[.5,S-.42,S])v(h,b,_,M*1.16,.18,M*1.16,a,p);v(h,S+M,_,M*1.15,M*2,M*1.15,i===3?c:l,f),v(h,S+M*2+.25,_,.14,.42,.14,c,n,!0);for(let b=0;b<6;b++)v(h+Math.sin(b*1.047)*M*.95,S*.65,_+Math.cos(b*1.047)*M*.95,.14,.75,.14,c,s,!0)}for(let h=0;h<32;h++){const _=h*Math.PI/16,S=19+3*(h%3),M=S*Math.sin(_),b=S*Math.cos(_),y=3+h%6;if(i===4)v(M,y,b,2,2,2,a,d,!0),v(M,y,b,.8,1.65,.8,h%2?c:l,n,!0),v(M,y-4,b,1.15,2,1.15,o,n);else if(i===0)m(M,b,y,1.35),v(M,-1,b,3.6,1.1,2.3,16512767,u),v(M-1.8,-.65,b,1.8,1.5,1.6,16512767,u);else if(i===1){v(M,y/2,b,.72,y,.72,a,p),v(M,y,b,2,.42,2,o);for(let g=-2;g<=2;g++)v(M+g*.46,1.1,b+1.4,.14,2.8-Math.abs(g)*.5,.14,l,p,!1,-g*.32);for(let g=0;g<3;g++)v(M+.44*g,y+g*.8,b,.17,.17,.17,c,u,!0)}else if(i===2){v(M,2,b,.74,5,.74,5452871,p);for(let g=-1;g<=1;g++)v(M+g*1.3,y*.7+1-Math.abs(g),b,2.6,2,2.6,g===0?a:o,u);v(M,2.3,b+1,.32,.52,.32,l,n,!0)}else m(M,b,y+2,1.9),v(M,0,b,3.7,2,3.7,15268607,u)}for(let h=0;h<36;h++){const _=h%6*4-12,S=Math.floor(h/6)*4-12;if(i===0)v(_,2.1,S,.48,.08,.48,c,p),h%3===0&&v(_,2.47,S,.56,.56,.56,c,d,!0);else if(i===1){for(let M=-1;M<=1;M++)v(_+M*.2,1.96,S,.065,.86-Math.abs(M)*.18,.065,l,p,!1,-M*.58);v(_,2.52,S,.085,.085,.085,c,u,!0)}else if(i===2){v(_,1.78,S,.68,.37,.68,a,u),v(_,2.08,S,.26,.26,.26,l,u,!0);for(let M=0;M<3;M++)v(_+.3+M*.34,.17,S+.46,.16,.22,.16,M%2?c:l,u)}else for(let M=-1;M<=1;M++)v(_+.24*M,1.94,S,.24,1.65-Math.abs(M)*.7,.24,M?l:c,f,!1,-M*.36)}for(let h=-10;h<=10;h+=4)for(let _=-10;_<=10;_+=4){const S=(_+h)%8===0?1:-1,M=_+S*1.4,b=h-1.38;if(i===0){for(let y=0;y<3;y++)v(M+y*.22,.3+y*.16,b,.34,.17,.32,16773091,u);v(M,.83,b,.29,.29,.29,c,d,!0)}else if(i===1){for(let y=0;y<4;y++)v(M+.18*Math.cos(y*3),.33+y*.34,b,.1,.1,.1,c,d,!0);for(let y=-1;y<=1;y++)v(M+y*.17,.25,b+.22,.08,.54,.08,l,p,!1,-y*.44)}else if(i===2){v(M,.38,b,.13,.83,.13,16766622,p),v(M,.79,b,.45,.28,.45,l,u);for(let y=-1;y<=1;y++)v(M+y*.19,.99-Math.abs(y)*.055,b,.056,.056,.056,c,u,!0)}else for(let y=-1;y<=1;y++)v(M+y*.2,.52,b,.16,.78-Math.abs(y)*.25,.16,y?l:c,n,!1,-y*.43)}for(const h of x.values()){const _=new hs(h[0].geometry,h[0].material,h.length);h.forEach((S,M)=>{S.updateMatrix(),_.setMatrixAt(M,S.matrix),t.remove(S)}),t.add(_)}}function Lx(i,t,e,n){const[,s,r,o,a]=ir[i].colors,c=new vi(1,1),l=(u,f,p,d,x,v,m,h=c,_=0)=>{const S=e(t,u,f,p,d,x,v,m,h,m===o);S.rotation.z=_};l(0,1.62,0,.79,i===1?.55:.97,.74,i===1?a:s);for(const u of[-1,1])if(l(.32*u,1.72,.68,.105,.17,.085,o,n),i===4){l(u*.95,1.85,-.2,1,1.7,1,r,new Pe(1,.05,5,28),-u*.48);for(let f=0;f<4;f++)l(u*(1+f*.34),2.7-f*.44,-.2,.24,.55,.24,f%2?o:a,n,-u*.8)}else if(i===0){l(0,1.42,.85,.23,.26,.36,r,n);for(let f=0;f<5;f++)l(u*(.85+f*.21),1.7+f*.12,0,.24,.95-f*.08,.14,f%2?o:a,n,-u*.6)}else if(i===1)for(let f=0;f<4;f++)l(u*(.11+f*.18),.88,0,.055,.63+f*.025,.055,f%2?o:r,c,u*.16);else if(i===2){l(u*.65,2.65,0,.085,.84,.095,r,c,-u*.44);for(let f=0;f<3;f++)l(u*(.76+f*.23),2.54+f*.3,0,.065,.36,.065,o,n,-u*.72)}else{l(u*.6,1.12,0,.47,.98,.47,r,n,u*.55);for(let f=0;f<3;f++)l(u*f*.22,2.55,0,.16,.64-f*.1,.16,o,n,-u*f*.25)}}function _s(i,t,e,n,s){let r=7;for(const _ of i)r=r*31+_.charCodeAt(0)>>>0;const o=new Ue;t.add(o);const a=new te().setHSL(r%360/360,.83,.73),c=s.form;c&&a.lerp(new te(c.color),.72);const l=s.skin;l&&a.setHex({aegis:16760180,plume0:10481663,plume1:16755928,plume2:5832676,plume3:16759396,rose:16749254,aqua:6220543,star:11901439}[l]);const u=new fn({color:a,emissive:a,emissiveIntensity:.47,roughness:.18}),f=new Ie({color:16770471}),p=new Ie({color:1188675}),d=new Xe(1,14,10);function x(_,S,M,b,y,g,E,D=d){const w=new de(D,_);return w.position.set(S,M,b),w.scale.set(y,g,E),o.add(w),w}if(i==="织夜"){const _=new Pe(.19,.009,5,24);for(const S of[-1,1])x(f,0,.06,-.085,1,1.45,1,_).rotation.z=.65*S;x(u,0,.31,0,.034,.062,.034,new Se)}x(u,0,0,0,.155,.142,.14);const v=[];for(const _ of[-1,1])x(p,_*.054,0,.13,.013,.023,.012),v.push(x(f,_*.182,.035,-.022,.111,.035,.046)),/狐|猫|兔|狗|鹿/.test(i)&&(x(u,_*.095,.128,0,.062,/兔/.test(i)?.225:.124,.055,new bn(1,1,6)).rotation.z=-_*.24);x(f,0,.238,0,1,1,1,new Pe(.12,.009,6,26)).rotation.x=1.3;const m=new Ue;if(o.add(m),c){const _=new Se(1);for(let S=0;S<6;S++){const M=S*Math.PI/3;if(c.id==="wind"){const b=S%2?1:-1,y=Math.floor(S/2);x(u,b*(.26-y*.025),.1-y*.06,-.04,.165-y*.02,.028,.03,_).rotation.z=b*(.65-y*.32)}else{const b=c.id==="bloom",y=x(S%2?f:u,Math.cos(M)*.19,b?.22:Math.sin(M)*.24,b?Math.sin(M)*.19:-.08,.04,b?.074:.038,.035,_);m.add(y)}}c.id==="moon"&&m.add(x(f,0,0,-.08,1,1,1,new Pe(.24,.007,5,32))),s.master&&x(f,0,.36,0,.05,.085,.05,_)}if(l!=null&&l.startsWith("plume")||/霜铃兔|樱羽雀|潮汐鲸|枫灯狐/.test(i))for(const _ of[-1,1])for(let S=0;S<4;S++){const M=x(S===3?f:u,_*(.16+S*.034),.13-S*.042,-.09,.034,.15-S*.014,.035,new Se(1));M.rotation.z=-_*(.55+S*.24)}if(l==="aqua")for(const _ of[-1,1])for(let S=0;S<3;S++){const M=x(u,_*(.21+S*.017),.105-S*.065,-.06,.165,.036,.02);M.rotation.z=_*(.6-S*.33)}if(l==="rose")for(let _=0;_<8;_++){const S=_*Math.PI/4;x(_%2?f:u,Math.cos(S)*.15,.155,Math.sin(S)*.15,.048,.06,.038,new Se(1))}if(l==="star"){const _=x(u,0,-.09,0,1,1,1,new Pe(.235,.012,6,32));_.rotation.x=1.2;for(let S=-2;S<=2;S++)x(f,.075*S,-.18-.03*(2-Math.abs(S)),-.07,.025,.06,.025,new Se(1))}if(l==="aegis"){for(let _=-2;_<=2;_++)x(f,_*.067,.22+.024*(2-Math.abs(_)),.09,.044,.085,.035,new Se(1));x(u,0,.31,.11,.035,.07,.035,new Se(1))}if(n(o,a,1.24,0,.67),!e)return o;const h=e.register(o,i);return h.spirit=!0,(_,S,M,b,y,g=1)=>{const E=g*(innerWidth<620?.48:1.28);o.position.set(_.x+E*Math.cos(S)-2.15*Math.sin(S),_.y+.36+.09*Math.sin(M*2),_.z-E*Math.sin(S)-2.15*Math.cos(S)),b&&o.position.lerp(y,.22),u.emissiveIntensity=b?1.2+.4*Math.sin(M*7):.47,m.rotation[(c==null?void 0:c.id)==="moon"?"z":"y"]=M*.7,o.rotation.y=S-g*.22,v.forEach((D,w)=>D.rotation.z=(w?1:-1)*(.45+.53*Math.sin(M*6)))}}function Dx({room:i,renderer:t,glow:e,sparks:n,keys:s,joy:r,reset:o,exit:a,chart:c,id:l,swap:u,still:f,ping:p}){const d=xs(),x=ir[l],[v,m,h,_]=x.colors,S=wx(d.week+l*7919),M=ls();l===4&&S.strikes.push((S.strikes[1]+1)%3,(S.strikes[0]+2)%3);let b=Sn(Ut=>{const Ot=Ax(Ut);return nu(Ut)||Ot})||In(),y=Ks(b),g=qa(b,d.week,l);const E=[...new Set([...sr(M),...Object.keys(M.friends).filter(Ut=>cn(Ut,M).unlocked)])],D=new rr,w=new ln(68,innerWidth/innerHeight,.04,125);D.background=new te(v),D.fog=new Ms(v,.035),D.add(new ar(16772351,9924257,1.8));const I=new gs(16770732,2.3);I.position.set(-8,14,6),D.add(I);const F=n(D,innerWidth<900?480:980,44,20,_,.18),A=Ut=>new K((Ut%Ze-2.5)*4,0,(Math.floor(Ut/Ze)-2.5)*4),H=Ut=>Math.floor((Ut.z+12)/4)*Ze+Math.floor((Ut.x+12)/4),z=new sn(1,1,1),B=new Se(1),G=new Map;function k(Ut,Ot,Zt,ee,oe,re,fe,_e,Le=z,Be=!1){const Yn=_e+":"+Be;G.has(Yn)||G.set(Yn,Be?new Ie({color:_e}):new fn({color:_e,flatShading:!0}));const Mi=new de(Le,G.get(Yn));return Ut.add(Mi),Mi.position.set(Ot,Zt,ee),Mi.scale.set(oe,re,fe),Mi}k(D,0,-1,0,19,1.9,19,3289173,new Fe(1,.77,1,18)),k(D,0,-.23,0,18,.3,18,m,new Fe(1,1,1,18)),k(D,0,-2.5,0,120,.1,120,1656427);const P=k(D,-10,11,-27,3,3,3,16770988,new Xe(1,24,16),!0);e(P,16767634,4,0,.6),Px(l,D,k,B,z);const Z=k(D,0,-2.42,0,22,22,22,_,new Pe(1,.001,4,64),!0);Z.rotation.x=Math.PI/2;const ut=[],pt=[];function bt(Ut,Ot,Zt){const ee=Zt?4.22:.28,oe=Zt?.28:4.22;ut.push([Ut,Ot,ee/2+.235,oe/2+.235]),pt.push(k(D,Ut,.61,Ot,ee,1.22,oe,m),k(D,Ut,1.25,Ot,ee+.04,.09,oe+.04,h),k(D,Ut,.96,Ot,ee+.02,.038,oe+.02,_,z,!0))}for(let Ut=0;Ut<Ze*Ze;Ut++){const{x:Ot,z:Zt}=A(Ut);pt.push(k(D,Ot,-.09,Zt,3.98,.18,3.98,Ut%2?m:v));for(const ee of S.links[Ut]){const oe=A(ee).sub(A(Ut)).normalize();for(let re=0;re<3;re++){const fe=.7+re*.48;pt.push(k(D,Ot+oe.x*fe,.012,Zt+oe.z*fe,.13,.018,.13,9156794))}}if(Ut%3===1){const ee=k(D,Ot-1.6,.45,Zt-1.6,.08,.36,.08,16768902,B,!0);e(ee,16756050,7,0,.52)}S.links[Ut].includes(Ut+1)||bt(Ot+2,Zt,!1),S.links[Ut].includes(Ut+Ze)||bt(Ot,Zt+2,!0),Ut%Ze===0&&bt(Ot-2,Zt,!1),Ut<Ze&&bt(Ot,Zt-2,!0),pt.push(k(D,Ot-2,.8,Zt-2,.48,1.65,.48,3748703),k(D,Ot-2,1.84,Zt-2,.16,.29,.16,_,B,!0))}for(const Ut of G.values()){const Ot=pt.filter(ee=>ee.material===Ut);if(!Ot.length)continue;const Zt=new hs(Ot[0].geometry,Ut,Ot.length);Ot.forEach((ee,oe)=>{ee.updateMatrix(),Zt.setMatrixAt(oe,ee.matrix),D.remove(ee)}),D.add(Zt)}const it=Ut=>{const Ot=new Ue;return Ot.position.copy(A(Ut)),D.add(Ot),Ot},lt=S.locks.map(Ut=>{const Ot=it(Ut);k(Ot,0,.22,0,.72,.44,.72,4338519,new Fe(1,1,1,8));const Zt=k(Ot,0,1.1,0,.44,.65,.44,16759410,B,!0);return e(Ot,16760420,3,1,.85),Zt}),Tt=it(S.secret);k(Tt,0,.36,0,1.36,.72,.87,11687235);for(const Ut of[-.48,.48])k(Tt,Ut,.4,0,.12,.86,.99,16762717);k(Tt,0,.85,0,1.45,.18,.96,16702322),e(Tt,16761960,3,1,.8);const J=it(S.guardian);Lx(l,J,k,B),e(J,_,5,1.5,.6);const tt=A(rs),Y=new Ue;D.add(Y),k(Y,0,.45,0,.24,.39,.24,16772004,B,!0),e(Y,16762209,1.15,.47,.76);const mt=new Gu(16763522,5,6);mt.position.y=1.55,Y.add(mt);const q=n(D,400,17,3,16768392,.14),$=new Map;let ft,vt,At,rt=0,Nt=.4,wt=performance.now(),Pt=[],Lt=-1,St=-1,et="",Mt=0,O=!1,Xt=!1,zt=!1,Wt=0;const Ct=[...S.lamps],ie=Ct.map((Ut,Ot)=>Rx(l,Ut+Ot));let kt,Kt,N=0;const T=[],at=n(D,100,1.6,2,_,.28);at.visible=!1;const Rt=document.createElement("div");Rt.id="ruins",i.append(Rt),i.classList.add("islandWalk","inRuins");const j=(Ut,Ot,Zt,ee)=>{const oe=document.createElement(Ot);return oe.textContent=Zt,ee&&(oe.onclick=ee),Ut.append(oe),oe},ct=j(Rt,"div","");ct.className="rBar",j(ct,"button",C("回馆","Exit"),a),j(ct,"button",C("海图","Chart"),c);const V=j(ct,"button",C("换岛","Islands"),()=>u((l+1)%(y.every(Boolean)?5:4)));function W(){et="saga",o(),Pt=[],se()}const X=j(ct,"button","",W);X.id="sagaOpen",V.id="swapIsland";const ot=j(ct,"button","",()=>ht((E.indexOf(ft)+1)%E.length)),xt=j(Rt,"canvas","");xt.width=xt.height=264,xt.id="rMap";const L=xt.getContext("2d"),st=j(Rt,"div","");st.className="rPanel";const U=j(st,"strong",""),Q=j(st,"div",""),gt=j(st,"div","");Q.setAttribute("aria-live","polite");const Et=j(Rt,"output","");Et.hidden=!0;function It(Ut,Ot,Zt){const ee=j(gt,"button",Ot,Zt);return ee.dataset.ruin=Ut,ee}function ht(Ut){if(ft=E[Ut],Kt&&(Kt.visible=!1),kt=E.length>1?E[(Ut+1)%E.length]:null,kt&&!$.has(kt)){const Ot=_s(kt,D,null,e,cn(kt,M));Ot.scale.setScalar(2),$.set(kt,Ot)}if(Kt=$.get(kt),Kt&&(Kt.visible=!0),At=qc(ft||""),vt&&vt!==Kt&&(vt.visible=!1),!$.has(ft)){const Ot=ft?_s(ft,D,null,e,cn(ft,M)):new Ue;ft||(D.add(Ot),e(Ot,_,1,0,1)),Ot.scale.setScalar(2),$.set(ft,Ot)}vt=$.get(ft),vt.visible=!0,ot.textContent=(ft?Te(ft):C("萤火","Firefly"))+" · "+{ward:C("守护","Shield"),track:C("寻宝","Scout"),insight:C("解锁","Insight"),swift:C("疾行","Dash")}[At]+(E.length>1?" ↻":""),kt&&(ot.textContent=Te(ft)+" × "+Te(kt)+" ↻"),ot.disabled=E.length<2,At==="track"&&(Xt=!0),et==="boss"&&At!=="ward"&&(O=!1),Ft(),se()}function Ft(){L.fillStyle="#071533e6",L.fillRect(0,0,264,264),L.strokeStyle="#a1bde2",L.lineWidth=4;for(const[Ot,Zt,ee,oe]of ut)L.beginPath(),L.moveTo(132+10*(Ot-(ee>oe?2:0)),132+10*(Zt-(ee<oe?2:0))),L.lineTo(132+10*(Ot+(ee>oe?2:0)),132+10*(Zt+(ee<oe?2:0))),L.stroke();L.lineWidth=3,L.strokeStyle="#91ffe7",L.beginPath(),L.moveTo(132+tt.x*10,132+tt.z*10);for(const Ot of Pt)L.lineTo(132+Ot.x*10,132+Ot.z*10);L.stroke();function Ut(Ot,Zt,ee){const oe=A(Ot);L.fillStyle=ee,L.font="bold 28px system-ui",L.textAlign="center",L.fillText(Zt,132+oe.x*10,142+oe.z*10)}S.locks.forEach((Ot,Zt)=>Ut(Ot,g.lit.includes(Zt)?"✓":String(Zt+1),"#ffdd87")),Ut(S.guardian,"♛","#ff97ca"),(Xt||g.chest)&&Ut(S.secret,"◆","#9bfdea"),L.save(),L.translate(132+tt.x*10,132+tt.z*10),L.rotate(-rt),L.fillStyle="white",L.beginPath(),L.moveTo(0,-12),L.lineTo(-9,10),L.lineTo(9,10),L.fill(),L.restore()}const Bt=Ut=>{et||zt||(Pt=[A(H(tt)),...S.path(H(tt),Ut).map(A)],se(),Ft())};xt.onclick=Ut=>{const Ot=xt.getBoundingClientRect(),Zt=ee=>Math.max(0,Math.min(5,Math.floor((ee*26.4-1.2)/4)));Bt(Zt((Ut.clientX-Ot.left)/Ot.width)+6*Zt((Ut.clientY-Ot.top)/Ot.height))};function Dt(Ut){const Ot=Sn(Zt=>Tx(Zt,d.week,Ut,Date.now(),l));return Ot?(b=Ot,y=Ks(Ot),g=qa(Ot,d.week,l),p(880),Ft(),!0):(se(C("请重新进岛，检查存档或活动时间。","Re-enter and check storage or the week.")),!1)}const Qt=x.signs;function ce(Ut){return performance.now()<N&&T.includes(Ut)}function se(Ut=""){var oe;if(gt.replaceChildren(),st.scrollTop=0,Tt.visible=!g.chest&&(Xt||St===S.secret),J.visible=!g.won,lt.forEach((re,fe)=>{re.visible=!g.lit.includes(fe)}),ot.disabled=E.length<2||et==="boss",st.classList.toggle("expanded",!!et),zt){U.textContent=C("新一周已开启","A new week begins"),Q.textContent=C("回馆后重新登岛。","Exit and re-enter.");return}const Ot=y.filter(Boolean).length;X.disabled=et==="boss",X.textContent=C("主线 ","Saga ")+Ot+"/4";const Zt=b.saga||{};function ee(){et="choice",se()}if(et==="saga")U.textContent=C("消失的第五岛","The lost fifth island")+" · "+Ot+"/4",Q.textContent=Ot===4?C("四枚信物拼成星门。去永夜星环唤醒织夜。","Four seals form a gate. Wake Nightweaver in Midnight Halo."):C("四岛曾共守一场梦。战胜各岛守护者，找回四枚永久信物。","Four islands shared one dream. Defeat their guardians to recover four permanent seals."),ia.forEach(([re,fe,_e,Le],Be)=>{It("chapter"+Be,(y[Be]?"✦ ":"◇ ")+C(...ir[Be].name)+" · "+C(re,fe),()=>{y[Be]?Q.textContent=C(_e,Le):l!==Be?u(Be):(et="",se())})}),Ot===4&&l!==4&&It("portal",C("进入永夜星环","Enter Midnight Halo"),()=>u(4)),Zt.victory&&It("replay",C("重选结局","Revisit ending")+" "+(((oe=Zt.endings)==null?void 0:oe.length)||0)+"/4",ee);else if(et==="choice"){const re=[ft,kt].filter(Boolean).reduce((fe,_e)=>{var Le,Be;return fe+cn(_e,M).score+(((Be=(Le=b.life)==null?void 0:Le.thanks)==null?void 0:Be[_e])||0)},0);U.textContent=C("织夜 · 谁来守梦？","Nightweaver · Who will watch?"),Q.textContent=Ut||C("队伍羁绊 "+re+" · 一起经历梦境或完成心愿，满 5 点伙伴就会参与抉择。","Party bond "+re+" · Share dreams or grant wishes. At 5 points your friends join the decision."),[C("接过星灯","Take the lamp"),C("放归旧梦","Free the dreams")].forEach((fe,_e)=>It("path"+_e,fe,()=>{const Le=Sn(Be=>wf(Be,_e,re));if(!Le)return se(C("存档失败，请重试","Could not save. Retry."));b=Le,et="ending",p(1175),se()}))}else if(et==="ending"){const[re,fe,_e,Le]=Ef[Zt.last];U.textContent=C(re,fe)+" · "+Zt.endings.length+"/4",Q.textContent=C(_e,Le)+C(" 首通：传说伙伴织夜、300 月币。每个新结局赠 10 星砂。"," First clear: legendary Nightweaver and 300 coins. Each new ending grants 10 dust."),It("replay",C("重选结局","Revisit ending"),ee)}else if(et==="lock"&&l){const re=ie[Lt],[fe,_e,Le]=re.view();U.textContent=fe,Q.textContent=_e,Le.forEach((Be,Yn)=>It("lamp"+Yn,Be,()=>{p(380+Yn*50),re.press(Yn)&&Dt(Lt)&&(et=""),se()})),(At==="insight"||ce("insight"))&&It("solve",C("星灵解锁","Unlock"),()=>{Dt(Lt)&&(et="",se())})}else if(et==="lock")U.textContent=C("共鸣机关 · ","Resonance · ")+Ct[Lt].toString(2).padStart(4,"0").split("").reverse().map(re=>re==="1"?"●":"○").join(" "),Q.textContent=C("点击会翻转自身和相邻灯。让四盏灯全亮。","Flip a lamp and its neighbors. Light all four."),Ex.forEach((re,fe)=>It("lamp"+fe,String(fe+1),()=>{Ct[Lt]^=re,p(430+fe*85),Ct[Lt]===15&&Dt(Lt)?(et="",se(C("机关解开了！","Seal released!"))):se()})),(At==="insight"||ce("insight"))&&It("solve",C("星灵解锁","Unlock"),()=>{Dt(Lt)&&(et="",se())});else if(et==="boss"){U.textContent=C(...x.boss)+" · "+(Mt+1)+"/"+S.strikes.length+"　"+Qt[S.strikes[Mt]]+(O?" ♡":"");const re=[C("☀ 克 ☾，☾ 克 ✦，✦ 克 ☀","☀ beats ☾, ☾ beats ✦, ✦ beats ☀"),C("模仿水母的潮汐符号。","Match the medusa’s sign."),C("跟随下一季：♧ → ✿ → ☀ → ♧","Next season: ♧ → ✿ → ☀ → ♧"),Mt%2?C("退一格：❄ ← ♢ ← ✦ ← ❄","Step back in ❄ → ♢ → ✦ → ❄"):C("镜像：选择相同符号。","Mirror the same sign.")];Q.textContent=(Ut||"")+" "+(l===4?[re[0],C("选择相同符号","Match the sign"),C("下一符号：☀ → ☾ → ✦ → ☀","Next: ☀ → ☾ → ✦ → ☀")][Mt%3]:re[l]),Qt.forEach((fe,_e)=>It("counter"+_e,fe,()=>{if(_e===Cx(l,S.strikes[Mt],Mt)){if(Mt===S.strikes.length-1){Dt("won")&&(et="story",se());return}Mt++,p(650),se()}else O?(O=!1,se(C("伙伴替你挡住了反击！","Your friend blocked the strike!"))):(Mt=0,se(C("重新挑战。","Retry.")))}))}else if(et==="story")if(U.textContent=C("守护者的誓言","The keeper’s oath"),Q.textContent=(g.chest?C(...x.story)+" ✦ "+C(...Vn["totem"+l]):C("「我在等一把钥匙。」去迷宫尽头的岔路找隐藏宝箱。","“I await a key.” Search a dead end for a hidden chest."))+C(" 已获守望星冠和 60 月币。"," Keeper crown and 60 coins earned."),l===4)It("decide",C("决定织夜的命运","Decide their fate"),ee);else{const[re,fe,_e,Le]=ia[l];U.textContent="✦ "+C(re,fe)+" · "+Ot+"/4",Q.textContent=C(_e,Le)+" "+Q.textContent,It("next",Ot===4?C("进入永夜星环","Enter Midnight Halo"):C("下一枚信物","Next seal"),()=>u(Ot===4?4:y.indexOf(!1)))}else{const re=S.locks.indexOf(St),fe=S.locks.find((_e,Le)=>!g.lit.includes(Le))??S.guardian;U.textContent=C(...x.name)+" · "+C("机关 ","Seals ")+g.lit.length+"/2",Q.textContent=Ut||(Pt.length?C("正在寻路，移动可中断","Following trail. Move to stop."):C("拖动环顾，点地图行走。","Drag to look. Tap map to walk.")),St===S.secret&&!g.chest?It("cache",C("开启暗箱","Open cache"),()=>{Dt("chest")&&(et=g.won?"story":"",se(C("古钥匙、星砂 ×5 和秘钥座！","Key, 5 dust and a key shrine!")))}):re>=0&&!g.lit.includes(re)?It("lock",C("解机关","Puzzle"),()=>{Lt=re,et="lock",o(),Pt=[],se()}):St===S.guardian&&g.lit.length===2&&!g.won?It("duel",C("挑战守护者","Challenge"),()=>{et="boss",Mt=0,O=At==="ward"||performance.now()<N,o(),Pt=[],se()}):g.won?It("story",C("重读誓言","Story"),()=>{et="story",se()}):It("guide",fe===S.guardian?C("去守护者","Guardian"):C("去机关","Find seal"),()=>Bt(fe)),!g.chest&&St!==S.secret&&It("seek",C("寻宝","Treasure"),()=>{if(At==="track"||ce("track"))Bt(S.secret);else{const _e=A(S.secret),Le=(_e.z<0?C("北","north"):C("南","south"))+(_e.x<0?C("西","west"):C("东","east"));Q.textContent=C("暗箱藏在"+(_e.x<0?"西":"东")+(_e.z<0?"北":"南")+"方的岔路尽头。","Search the "+Le+" dead ends.")}})}if(kt&&!g.won&&!et&&!zt){const re=[At,qc(kt)],fe=re.includes("track")?C("双星寻宝","Twin trail"):re.includes("insight")?C("共鸣解锁","Twin key"):C("星盾疾行","Star rush"),_e=It("combo",fe,()=>{T.splice(0,2,...re),N=performance.now()+15e3,re.includes("track")&&(Xt=!0),p(1046),Ft(),se(C("合击 15 秒，疾行和护盾","15s dash + shield")+(re.includes("insight")?C("、解锁"," + unlock"):""))});_e.disabled=performance.now()<N}et&&It("close","×",()=>{et="",se()})}St=rs,ht(0);const me=(Ut,Ot)=>!ut.some(([Zt,ee,oe,re])=>Math.abs(Ut-Zt)<oe&&Math.abs(Ot-ee)<re),Oe=new K;let dn=0;return{start(){},finish(){},tap(){},move(Ut,Ot,Zt){et||(rt-=Ot*.006,Nt=fs.clamp(Nt+Zt*.005,.25,1.18))},frame(Ut){const Ot=Math.max(0,Math.min(.075,(Ut-wt)/1e3));if(wt=Ut,Ut>Wt&&(Wt=Ut+1500,!zt&&xs().week!==d.week&&(zt=!0,et="",Pt=[],se())),!et&&!zt){const oe=r.x+Number(s.has("KeyD"))-Number(s.has("KeyA")),re=r.y+Number(s.has("KeyS"))-Number(s.has("KeyW"));rt+=Ot*2*(Number(s.has("ArrowLeft"))-Number(s.has("ArrowRight")));const fe=Ut<N?10:At==="swift"?7:4.6;if(oe||re)Pt=[],Oe.set(oe*Math.cos(rt)+re*Math.sin(rt),0,re*Math.cos(rt)-oe*Math.sin(rt)).clampLength(0,1).multiplyScalar(Ot*fe),me(tt.x+Oe.x,tt.z)&&(tt.x+=Oe.x),me(tt.x,tt.z+Oe.z)&&(tt.z+=Oe.z);else if(Pt.length){const _e=Pt[0],Le=tt.distanceTo(_e);tt.lerp(_e,f||Le<.04?1:Math.min(1,Ot*fe/Le)),tt.distanceTo(_e)<.03&&(Pt.shift(),Pt.length||se())}H(tt)!==St&&(St=H(tt),se())}if(Y.position.copy(tt),vt.position.set(tt.x+.52*Math.cos(rt),.94+(f?0:.13*Math.sin(Ut*.003)),tt.z-.52*Math.sin(rt)),vt.rotation.y=rt,Kt&&(Kt.position.set(tt.x-.56*Math.cos(rt),.88+(f?0:.1*Math.cos(Ut*.004)),tt.z+.56*Math.sin(rt)),Kt.rotation.y=rt),at.visible=Ut<N,f||(at.rotation.y=Ut*.004),Et.hidden=!at.visible,at.visible){const oe="✦ "+Math.ceil((N-Ut)/1e3)+"s";Et.textContent!==oe&&(Et.textContent=oe)}at.position.copy(tt),N&&Ut>=N&&(N=0,se()),J.rotation.y=Math.atan2(tt.x-J.position.x,tt.z-J.position.z);const Zt=innerHeight>innerWidth?8.2:7.5,ee=Math.cos(Nt)*Zt;w.aspect!==innerWidth/innerHeight&&(w.aspect=innerWidth/innerHeight,w.updateProjectionMatrix()),w.position.set(tt.x+ee*Math.sin(rt),1.15+Math.sin(Nt)*Zt,tt.z+ee*Math.cos(rt)),w.lookAt(tt.x,.62,tt.z),f||(q.rotation.y=Ut*7e-5),f||(F.rotation.y=Ut*25e-6,J.position.y=.2*Math.sin(Ut*.002),lt.forEach(oe=>oe.rotation.y=Ut*.001)),Ut-dn>75&&(Ft(),dn=Ut),t.render(D,w)},dispose(){i.classList.remove("islandWalk","inRuins"),Rt.remove(),D.traverse(Ut=>{var Ot,Zt;Ut.isInstancedMesh&&Ut.dispose(),(Ot=Ut.geometry)==null||Ot.dispose(),(Zt=Ut.material)==null||Zt.dispose()})}}}function Ix({room:i,chart:t,renderer:e,glow:n,sparks:s,keys:r,exit:o,still:a,ping:c}){const l=xs(),u=wl[l.season],f=u[6],p=["☾","✦","◇","☀"];let d=mo(In(),l.week);const x=ls(),v=sr(x)[0]||Object.keys(x.friends).find(St=>cn(St,x).unlocked),m=v?Te(v):C("引路萤火","Firefly"),h=new rr,_=new Sl(-7,7,7,-7,.1,80);_.position.set(0,15,13),_.lookAt(0,0,0);const S=new Ue;h.add(S,new ar(16772863,5461126,2.1));const M=new gs(16772305,2.2);M.position.set(-6,10,4),h.add(M);const b=s(h,360,10,6,f,.18),y=[C("从左往右 ","Left to right "),C("从右往左 ","Right to left "),C("先两端后中间 ","Outer pair first "),C("先中间后两端 ","Inner pair first ")],g=[[0,1,2,3],[3,2,1,0],[0,3,1,2],[1,2,0,3]][l.pattern],E=[];g.forEach((St,et)=>E[St]=l.order[et]);function D(St,et,Mt,O,Xt,zt=!1){const Wt=new de(St,zt?new Ie({color:et}):new fn({color:et,flatShading:!0}));return S.add(Wt),Wt.position.set(Mt,O,Xt),Wt}const w=(St,et,Mt,O,Xt,zt)=>D(new Fe(St,St*.91,et,12),zt,Mt,O,Xt);w(5.35,1.4,0,-.96,0,3421273);const I=w(5.2,.36,0,-.33,0,u[7]);w(5.12,.04,0,-.54,0,f);for(let St=0;St<3;St++){const et=D(new Pe(5.6+St*.55,.016,4,72),St===0?f:5462158,0,-1.15,0,!0);et.rotation.x=Math.PI/2}for(let St=0;St<26;St++){const et=St*2.4+l.angle,Mt=4.7+St%4*.12,O=Mt*Math.sin(et),Xt=Mt*Math.cos(et);St%4===0?(w(.08,.7,O,.18,Xt,5519705),D(l.season===0?new bn(.5,1.35,6):new vi(.49,0),f,O,.83,Xt)):D(new Se(.16+St%3*.06),St%3?u[7]:f,O,.04,Xt).scale.y=1+St%4*.5}const F=v?_s(v,h,null,n,cn(v,x)):new Ue;v||(h.add(F),n(F,16768902,1,0,1)),F.scale.setScalar(2.3),F.position.set(0,.8,1.35);const A=new Ue;h.add(A);const H=new de(new Xe(.19,14,10),new Ie({color:16772546}));A.add(H),n(A,16760156,1.4,0,.94),A.position.set(0,.34,1.5);const z=document.createElement("div");z.id="voyage",i.append(z);const B=(St,et,Mt,O)=>{const Xt=document.createElement(et);return Xt.textContent=Mt,O&&(Xt.onclick=O),St.append(Xt),Xt},G=B(z,"div","");G.className="vTop",B(G,"strong",C(u[0],u[1])+" · "+C("至 ","Until ")+l.end),B(G,"button",C("迷宫","Maze"),t),B(G,"button",C("回馆","Exit"),o);const k=B(z,"div","");k.className="vInfo";const P=B(k,"strong",""),Z=B(k,"div","");Z.setAttribute("aria-live","polite");const ut=B(k,"div",""),pt=B(ut,"button",m+" · "+C("引路","Guide"),At),bt=B(ut,"button","",()=>{const St=[4,5,6].find(et=>!d.petals.includes(et));St&&vt(St)}),it=new Map;D(new sn(1.25,.67,.85),12086321,0,.2,0);const lt=D(new sn(1.32,.18,.93),16767618,0,.61,0,!0);for(const St of[-.46,.46])D(new sn(.11,.86,.98),16761187,St,.28,0);D(new sn(.28,.31,.15),16765569,0,.35,.44,!0),D(new Se(.113),f,0,.35,.55,!0);for(let St=0;St<2;St++){const et=D(new Pe(1.16+St*.22,.022,4,48),f,0,-.11,0,!0);et.rotation.x=Math.PI/2}const Tt=[];let J=null,tt=null,Y=0,mt=performance.now(),q=0,$=!1;function ft(St,et,Mt,O){const Xt=new K(et,.34,Mt),zt=B(z,"button",O,()=>vt(St));zt.className="vMark",zt.dataset.rune=St;const Wt=D(new Se(St<4?.43:.24),St<4?16768420:f,et,.52,Mt,!0);n(Wt,f,1.5,0,.65),it.set(St,{pos:Xt,b:zt,stone:Wt})}for(let St=0;St<4;St++){const et=St*Math.PI/2+l.angle,Mt=3.4*Math.cos(et),O=3.4*Math.sin(et);w(.76,.4,Mt,.02,O,4340325),w(.64,.07,Mt,.25,O,f),ft(l.layout[St],Mt,O,p[l.layout[St]]);const Xt=D(new sn(1.65,.04,.085),f,Mt*.58,-.085,O*.58,!0);Xt.rotation.y=-et,Tt[l.layout[St]]=Xt;for(const zt of[-.32,.32]){const Wt=D(new sn(.32,.055,.28),9999799,Mt*.58+zt*Math.cos(et),-.09,O*.58+zt*Math.sin(et));Wt.rotation.y=-et}}for(let St=0;St<3;St++){const et=(St+l.week%4+.5)*Math.PI/2+l.angle;ft(St+4,3.35*Math.cos(et),3.35*Math.sin(et),u[8])}ft("chest",0,0,"✧");function vt(St){$||(d.chest&&St<4&&Y&&(Y=0,rt()),tt=St,J=it.get(St).pos.clone())}function At(){if(!$){if(d.chest&&d.echo<5){Y=performance.now()+4e3,rt();return}d.chest||vt(d.lit===4?"chest":l.order[d.lit])}}function rt(St=""){const et=d.chest&&d.echo<5;I.material.color.setHex(et?5320819:u[7]),b.material.color.setHex(et?16761087:f),h.background=new te(et?2298946:664647);for(const[O,{b:Xt,stone:zt}]of it){Xt.hidden=O==="chest"?d.lit!==4||d.chest:O>=4?d.petals.includes(O):d.echo===5,zt.visible=!Xt.hidden&&O!=="chest";const Wt=typeof O=="number"&&O<4&&!d.chest&&l.order.slice(0,d.lit).includes(O);O<4&&Tt[O].material.color.setHex((et?l.echo.slice(0,d.echo).includes(O):Wt||d.chest)?16771729:3222614),Xt.classList.toggle("lit",Wt),Xt.disabled=Wt||$}lt.rotation.x=d.chest?-1:0,lt.position.y=d.chest?.93:.61,pt.hidden=d.echo===5,pt.textContent=et?C("重看星序","Reveal code"):m+" · "+C("引路","Guide"),bt.textContent=u[8]+" "+d.petals.length+"/3 · "+Te(u[2]),bt.disabled=d.petals.length===3;const Mt=et?l.echo:E;P.textContent=d.echo===5?C("秘境通过 · ","Vault cleared · ")+C(u[4],u[5]):et?C("回声秘境 ","Echo vault ")+d.echo+"/5　"+Mt.map((O,Xt)=>Y>performance.now()||Xt<d.echo?p[O]:"·").join(" "):d.lit===4?C("✧ 打开中央宝箱","✧ Open the chest"):y[l.pattern]+Mt.map(O=>p[O]).join(" "),Z.textContent=St||(et?C("记住星序后依次点亮，解锁限定外观。","Repeat the code to unlock a look."):d.echo===5?C("在伙伴收藏册换装。","Equip in Collections → Friends."):C("按线索点石碑，收集三枚季节印记。","Tap runes in order. Gather 3 seasonal seals."))}function Nt(St){const et=Sn(O=>bx(O,l.week,St));if(!et){rt(C("进度已变化，请返回重进或检查存储。","Reopen the island or check storage."));return}d=et.voyage;let Mt="";St==="chest"?(Y=performance.now()+4800,Mt="✦ "+C(...Vn["beacon"+l.season])+C(" +20 月币 · 记住星序！"," +20 coins · Memorize!")):St>=4?Mt=d.petals.length===3?Te(u[2])+C(" 已入住！ +3 星砂"," joined! +3 dust"):C("季节印记 +1","Seasonal seal +1"):d.echo===5?Mt=C("外观已解锁 · 35 月币","Look unlocked · 35 coins"):(d.chest?d.echo:d.lit)===0&&(Mt=C("顺序不对，重新开始。","Wrong rune. Start again.")),c(Mt?520:760),rt(Mt)}function wt(){const St=innerWidth>innerHeight*1.4,et=Math.min(innerWidth*(St?.6:.96),innerHeight-(St?40:212)),Mt=Math.max(7,et/10.7),O=St?innerWidth*.32:innerWidth*.5,Xt=St?innerHeight*.52:(innerHeight-60)*.5;_.left=-O/Mt,_.right=(innerWidth-O)/Mt,_.top=Xt/Mt,_.bottom=-(innerHeight-Xt)/Mt,_.updateProjectionMatrix(),_.updateMatrixWorld();for(const{pos:zt,b:Wt}of it.values()){const Ct=zt.clone().project(_);Wt.style.left=(Ct.x+1)*50+"%",Wt.style.top=(1-Ct.y)*50+"%"}}wt(),d.chest&&d.echo<5&&(Y=performance.now()+4e3),rt(),window.addEventListener("resize",wt);const Pt=new bl,Lt=new Cn(new K(0,1,0),-.34);return{start(){},move(){},finish(){},tap(St){Pt.setFromCamera(new Vt(St.clientX/innerWidth*2-1,1-St.clientY/innerHeight*2),_);const et=Pt.ray.intersectPlane(Lt,new K);et&&Math.hypot(et.x,et.z)<5&&(tt=null,J=et)},frame(St){const et=Math.max(0,Math.min(.08,(St-mt)/1e3));mt=St,St>q&&(q=St+1500,!$&&xs().week!==l.week&&($=!0,Y=0,J=null,rt(C("新岛已开放，请回馆重新出发。","A new island awaits. Exit and re-enter.")),pt.disabled=bt.disabled=!0)),Y&&St>=Y&&(Y=0,d.echo<5&&rt());const Mt=Number(r.has("KeyD"))-Number(r.has("KeyA")),O=Number(r.has("KeyS"))-Number(r.has("KeyW"));if((Mt||O)&&(J=null,A.position.x+=Mt*et*4,A.position.z+=O*et*4,A.position.clampLength(0,5),A.position.y=.34),J){const Xt=A.position.distanceTo(J);A.position.lerp(J,a||Xt<.04?1:Math.min(1,et*7/Xt)),A.position.distanceTo(J)<.04&&(J=null,tt!==null&&Nt(tt),tt=null)}if(F.position.lerp(A.position.clone().add(new K(.58,.53+Math.sin(a?0:St*.003)*.11,.3)),a?1:.13),!a){b.rotation.y+=et*.03;for(const{stone:Xt}of it.values())Xt.rotation.y+=et}e.render(h,_)},dispose(){window.removeEventListener("resize",wt),z.remove(),h.traverse(St=>{var et,Mt;(et=St.geometry)==null||et.dispose(),(Mt=St.material)==null||Mt.dispose()})}}}const ef=[["#48dbff","潮汐来信","海浪","Waves"],["#63f6bc","林间秘语","森林","Forest"],["#c4a1ff","失重漫游","飞翔","Flight"],["#909cff","午夜迷宫","迷路","Getting lost"],["#ff9dbb","旧日放映厅","家人","Family"],["#ffcc72","奇遇手记","沙漠","Desert"],["#ffa7d0","樱雨回廊","樱花","Cherry blossoms"],["#a3eaff","雪灯夜话","雪村","Snow village"],["#64dcff","守灯人的海","灯塔","Lighthouse"],["#ff995f","风的信笺","风车","Windmill"]],co=["tank","clock","spring","summer","fall","winter"],Ns={aegis:["守望星冠","Keeper crown"],plume0:["霜羽","Frost plume"],plume1:["花羽","Bloom plume"],plume2:["海羽","Tide plume"],plume3:["枫羽","Maple plume"],aqua:["潮光羽","Tide wings"],rose:["绯樱冠","Petal crown"],star:["星环斗篷","Orbit mantle"]};function Nx(i){!i.id||i.id==="SKY"||Sn(t=>{const e=t.album??(t.album={}),n=e.seen??(e.seen=[]);return n.includes(i.id)?!1:(n.push(i.id),!0)})}function Ya(i,t,e){var d,x;const n=i.album||{},s=Object.keys(e.friends).map(v=>cn(v,e)),r=new Set([...n.seen||[],...Object.keys(i.claims||{}).map(v=>v.split(".")[0]),...s.flatMap(v=>v.memories.map(m=>m.id)),...t.filter(v=>v.adventure).map(v=>v.id)]),o=i.plots[0].flatMap(v=>(v==null?void 0:v.room)||[]).filter(Boolean),a=co.filter(v=>{var m,h,_,S,M;return((m=i.life)==null?void 0:m.stock[v])>0||o.some(b=>b.id===v)||((h=i.keepsakes)==null?void 0:h.includes(v))||((S=(_=i.life)==null?void 0:_.festivals)==null?void 0:S.some(b=>b.startsWith(v)))||v==="clock"&&((M=i.week)==null?void 0:M.paid.includes(6))}),c=t.filter(v=>r.has(v.id)),l=new Set(c.map(v=>v.hue)),u=ef.filter(([v])=>l.has(v)).length,f=s.reduce((v,m)=>v+m.score,0),p=[["first","点灯人","Lamplighter","探索梦境","Explore dreams",c.length,1],["sea","逐浪者","Wave rider","探索不同主题","Explore themes",u,3,"aqua"],["week","月湾居民","Bay resident","领取七日成长奖励","Claim journey rewards",((d=i.week)==null?void 0:d.paid.length)||0,7,"orrery"],["friends","知心旅伴","Kindred soul","累计伙伴好感","Earn hearts",f,15,"rose"],["tales","藏星人","Star keeper","解锁小岛奇遇","Discover island tales",i.events.length,3,"tree"],["rare","寻宝家","Treasure hunter","集齐不同珍藏","Collect rare items",a.length,3,"star"],["worlds","梦境绘图师","Dream cartographer","探索不同主题","Explore themes",u,10],["evolve","星契导师","Spirit mentor","进化伙伴","Evolve spirits",s.filter(v=>v.form).length,3],["library","百梦馆长","Grand archivist","探索不同梦瓶","Explore bottles",c.length,100],["master","星灵守护者","Spirit guardian","培养大师伙伴","Master spirits",s.filter(v=>v.master).length,3],["seasons","四季拾光者","Season collector","集齐四季灯","Collect seasonal lamps",a.filter(v=>co.indexOf(v)>1).length,4],["month","守夜人","Night watch","累计签到","Check in",((x=i.week)==null?void 0:x.count)||0,30]];return{a:n,friends:s,visited:r,found:a,tasks:p,n:u}}function Ux(i,t,e,n){const s=Ya(i,t,e).tasks.find(a=>a[0]===n);if(!s||s[5]<s[6])return!1;const r=i.album??(i.album={}),o=r.paid??(r.paid=[]);return o.includes(n)?!1:(o.push(n),r.title=n,Vn[s[7]]&&(yn(i,Date.now()),Je(i,s[7],1)),!0)}function Fx(i,t,e){const n=(a,c,l,u)=>{const f=document.createElement(c);return f.textContent=l,u&&(f.onclick=u),a.append(f),f},s=n(i,"button","",o);s.id="albumOpen";function r(){try{const{a,tasks:c}=Ya(In(),t,ls()),l=c.find(f=>f[0]===a.title),u=c.filter(f=>{var p;return f[5]>=f[6]&&!((p=a.paid)!=null&&p.includes(f[0]))}).length;s.textContent=(l?"✧ "+C(l[1],l[2])+" · ":"")+C("成就与图鉴","Collections")+(u?"  ✦ "+u:"")}catch{s.hidden=!0}}r();function o(){const a=n(document.body,"dialog","");a.id="album",a.ariaLabel=C("成就与图鉴","Collections");const c=n(a,"div","");c.className="albumTop";const l=n(c,"strong","");n(c,"button","×",()=>a.close()).ariaLabel=C("关闭","Close");const u=n(a,"div","");u.className="albumTabs";const f=n(a,"small","");f.setAttribute("role","status");const p=n(a,"div","");p.className="albumGrid";let d=0;const x=[C("成就","Awards"),C("梦境","Dreams"),C("伙伴","Friends"),C("珍藏","Rare")].map((m,h)=>n(u,"button",m,()=>{d=h,v(),p.scrollTop=0}));function v(m=""){var A,H,z,B,G;const h=p.scrollTop,_=ls(),S=In(),{tasks:M,visited:b,found:y,friends:g,a:E,n:D}=Ya(S,t,_),w=E.paid||[],I=(k,P)=>{const Z=n(p,"div","");return n(Z,"strong",k),n(Z,"small",P),Z};function F(k,P){const Z=Sn(k);r(),v(Z?P:C("未保存，请重试","Could not save. Try again."))}if(x.forEach((k,P)=>k.setAttribute("aria-pressed",String(d===P))),p.replaceChildren(),l.textContent=[C("终身成就","Lifetime awards")+" · "+w.length+"/"+M.length,C("梦境图鉴","Dream atlas")+" · "+D+"/10",C("伙伴收藏册","Companions")+" · "+g.length,C("珍藏","Rare finds")+" · "+(y.length+(((A=S.beacons)==null?void 0:A.length)||0)+(((H=E.plumes)==null?void 0:H.length)||0)+(((z=S.visitors)==null?void 0:z.filter(k=>k!=="织夜").length)||0))+"/18"][d],f.textContent=m||[C("领奖后自动佩戴称号，可随时更换。","Claim a title to wear it. Switch anytime."),C("进入梦瓶点亮主题，试飞不计入。","Visit a personal dream to light its theme."),C("在梦里交谈结识伙伴。外观会随伙伴登岛、入梦。","Meet friends in dreams. Looks travel with them."),C("已获得的物品放置或出售后仍会留在图鉴。","Placed or sold items stay in your collection.")][d],d===0){const k=P=>w.includes(P[0])?2:P[5]>=P[6]?0:1;for(const[P,Z,ut,pt,bt,it,lt,Tt]of M.sort((J,tt)=>k(J)-k(tt))){const J=Ns[Tt]?C("外观 · ","Look · ")+C(...Ns[Tt]):Tt?C("家具 · ","Decor · ")+C(...Vn[Tt]):"",tt=I("✧ "+C(Z,ut),C(pt,bt)+"  "+Math.min(it,lt)+"/"+lt),Y=n(tt,"progress","");Y.max=lt,Y.value=it,J&&n(tt,"small",J);const mt=w.includes(P);if(mt||it>=lt){const q=n(tt,"button",E.title===P?C("佩戴中","Wearing"):mt?C("佩戴","Wear"):C("领取","Claim"),()=>F($=>{var ft;return mt?(ft=$.album)!=null&&ft.paid.includes(P)?($.album.title=P,!0):!1:Ux($,t,_,P)},C("已佩戴 · ","Wearing · ")+C(Z,ut)+(Tt&&!mt?Ns[Tt]?C(" · 在伙伴页换装"," · Dress up in Friends"):C(" · 进屋摆放家具"," · Place inside a house"):"")));q.disabled=E.title===P,q.dataset.award=P}}}else if(d===1){const k=new Map;t.forEach((P,Z)=>{k.has(P.hue)||k.set(P.hue,[]),k.get(P.hue).push(Z)});for(const[P,Z,ut,pt]of ef){const bt=k.get(P)||[],it=bt.filter(Tt=>b.has(t[Tt].id)).length,lt=I((it?"✦ ":"◇ ")+Te(Z),bt.length?C("已探索 ","Visited ")+it+"/"+bt.length:C("线索 · ","Hint · ")+C(ut,pt));if(lt.style.borderLeftColor=P,bt.length){let Tt=bt.find(Y=>!b.has(t[Y].id))??bt[0];const J=()=>b.has(t[Tt].id)?C("重温","Replay"):C("探索","Explore");if(bt.length>1){const Y=n(lt,"select","");Y.ariaLabel=Te(Z);for(const mt of bt){const q=t[mt];n(Y,"option",(b.has(q.id)?"✦ ":"◇ ")+q.date+" · "+q.symbols).value=mt}Y.value=Tt,Y.onchange=()=>{Tt=Number(Y.value),tt.textContent=J()}}else n(lt,"small",t[Tt].date+" · "+t[Tt].symbols);const tt=n(lt,"button",J(),()=>{a.close(),e(Tt)})}}}else if(d===2){const k=M.filter(P=>w.includes(P[0])&&Ns[P[7]]).map(P=>P[7]);E.aegis&&k.push("aegis"),k.push(...(E.plumes||[]).map(P=>"plume"+P));for(const P of g){const Z=I(Te(P.id)+(sr(_).includes(P.id)?C(" · 在队"," · Team"):""),"♥ "+P.score+" · "+P.memories.length+C(" 场梦"," dreams")+" · "+Te(P.nature));if(n(Z,"small",P.form?Te(P.form.name):P.unlocked?C("已结契","Bonded"):C("2 场梦和 5 ♥ 后可组队","Team up at 2 dreams and 5 ♥")),k.length)for(const ut of["",...k]){const pt=n(Z,"button",ut?C(...Ns[ut]):C("原貌","Original"),()=>F(bt=>{var lt;const it=(lt=bt.album).skins??(lt.skins={});return it[P.id]=ut,!0},C("换装成功，下次见面生效","Equipped for your next meeting")));pt.disabled=(((B=E.skins)==null?void 0:B[P.id])||"")===ut,pt.dataset.skin=ut}}for(const P of["白狐狸","白鹿","猫头鹰","鲸鱼","兔子"])_.friends[P]||I("◇ "+Te(P),C("试着梦见它，再和它说说话。","Dream of this friend and say hello."))}else{ir.forEach((k,P)=>{var ut;const Z=(ut=E.chapters)==null?void 0:ut.includes(P);I((Z?"✦ ":"◇ ")+C(...k.name)+" · "+C(...Vn["totem"+P]),Z?C(...k.story):C("同一周打开暗箱并击败守护者。","Open the cache and defeat the keeper in one week."))}),E.lore&&!((G=E.chapters)!=null&&G.length)&&I(C("✦ 守护者的誓言","✦ The keeper’s oath"),C("第一只迷路的伙伴把钥匙藏在岔路尽头，自己留下来为后来者点灯。","The first lost companion hid the key in a dead end and stayed to light the way.")),wl.forEach((k,P)=>{var bt,it,lt;const Z=[(bt=S.visitors)==null?void 0:bt.includes(k[2]),(it=S.beacons)==null?void 0:it.includes(P),(lt=E.plumes)==null?void 0:lt.includes(P)],ut=[Te(k[2]),C(...Vn["beacon"+P]),C(k[4],k[5])],pt=I(k[8]+" "+C(k[0],k[1])+" · "+Z.filter(Boolean).length+"/3",C("每周探险 · 印记 / 宝箱 / 秘境","Weekly · Seals / Chest / Vault"));ut.forEach((Tt,J)=>n(pt,"small",(Z[J]?"✦ ":"◇ ")+Tt))});for(const k of co)I((y.includes(k)?"✦ ":"◇ ")+Mn(k),y.includes(k)?C("已收藏","Collected"):co.indexOf(k)<2?C("在小岛「生活」制作","Craft in Island Life"):C("在对应季节的活动中兑换","Redeem at the seasonal festival"))}p.scrollTop=h}v(),a.onclose=()=>a.remove(),a.showModal()}return r}const Ka=[{wood:2},{dew:2},{dust:2},{wood:3,dew:2},{fish:2},{ore:3},{coin:30}],nf=[{coin:8},{wood:3},{dust:3},{dew:4},{coin:15},{wood:4,dust:2},{clock:1,coin:50}],Gn=[["窗边的信","Window Letter","用建房礼包建一间小屋，再邀我入住吧。","Build a lodge with your kit and invite me in.","home"],["瓶中寻星","Starlight","点梦瓶进入自己的梦，跟着光收集一枚碎片。没有梦瓶就先记梦吧。","Enter your own bottle and follow the light to a fragment. Write a dream first if needed.","dream"],["月湾采集","Gather","在「生活」钓鱼或采矿，成功两次就好。","Catch fish or mine twice in Life.","gather"],["新岸线","New shores","攒齐 4 星木、2 月露、2 星砂，和我扩建小岛。","Gather 4 wood, 2 dew and 2 dust to grow our island.","expand"],["花间访客","Garden Visitor","种花浇水，花开后别急着收，留在岛上等我带来萤火虫。","Water a flower. Leave it in bloom and stay on the island until I visit.","plant"],["小小心愿","Make a wish","去「生活」看看伙伴的心愿，送出一份礼物。","Visit Wishes in Life and give a friend a gift.","wish"],["月湾合奏","Moon Bay Duet","在两场梦中与另一位伙伴攒够 5 ♥。放一件装饰，留在岛上等两位居民相聚。","Earn 5 ♥ with another friend across two dreams. Place decor and stay for two residents to meet.","decor"]];function Ys(i,t=Date.now()){var c;const e=i.week||{count:0,paid:[]},n=[0,1,2].map(l=>i.events.some(u=>u.which===l)),s=i.gathers||0,r=[n[0],Object.keys(i.claims||{}).some(l=>l.includes(".piece")),s>=2,!!i.level,n[1],Object.values(((c=i.life)==null?void 0:c.thanks)||{}).some(Boolean),n[2]],o=r.map((l,u)=>u<e.count&&l&&!e.paid.includes(u)),a=Li(t).serial;return{w:e,today:a,can:e.last==null||a>e.last,done:r,ready:o,n:s}}function Ox(i,t,e=Date.now()){const{w:n,today:s,can:r,ready:o}=Ys(i,e);let a;if(t===-1){if(!r)return;a=Ka[n.count%7],n.count++,n.last=s}else{if(!Number.isInteger(t)||!o[t])return;n.paid.push(t),a=nf[t]}i.week=n,yn(i,e);for(const[c,l]of Object.entries(a))Je(i,c,l);return a}const kr=i=>Object.entries(i).map(([t,e])=>Mn(t)+" ×"+e).join(" · ");function sf(i,t){return!i.starter&&[0,4,5,6].includes(t)?C("先领一位伙伴，带它登岛吧。","Adopt a companion and visit the island together."):C(Gn[t][2],Gn[t][3])}function Bx(i){var a;if(!((a=i.starter)!=null&&a.paid))return"";const{w:t,ready:e,can:n,done:s}=Ys(i),r=Gn.findIndex((c,l)=>l<t.count&&!s[l]),o=e.some(Boolean)?C("礼物准备好啦，点领奖吧！","Your gift is ready. Tap Claim!"):r>=0?sf(i,r):n?C("今天的签到礼物还在等你！","Your check-in gift is waiting!"):"";return o?Te(i.starter.name)+" · "+o:""}function rf(i,t,e=()=>{}){const n=document.createElement("button");n.className="weekBtn",i.prepend(n);function s(r){var a;const o=Ys(r);if(n.textContent=o.can?C("✦ 签到","✦ Check in"):o.ready.some(Boolean)?C("✦ 领奖","✦ Claim"):C("七日成长","Journey"),i.tagName==="SECTION"&&((a=r.starter)!=null&&a.name)){const c=Gn.findIndex((l,u)=>u<o.w.count&&!o.done[u]);n.textContent=Te(r.starter.name)+" · "+(!o.can&&!o.ready.some(Boolean)&&c>=0?C(Gn[c][0],Gn[c][1])+" ›":n.textContent)}}try{s(In())}catch{n.hidden=!0}return n.onclick=()=>{const r=document.createElement("dialog");r.id="weekBook",r.setAttribute("aria-label",C("七日成长","Seven-day journey")),document.body.append(r);const o=setInterval(()=>{var l;r.open&&Ys(In()).can&&((l=r.querySelector("#dailyCheck"))!=null&&l.disabled)&&c()},3e4);r.onclose=()=>{clearInterval(o),r.remove()};const a=(l,u,f,p)=>{const d=document.createElement(u);return d.textContent=f,l.append(d),p&&(d.onclick=p),d};function c(l=""){var g,E;const u=In(),{w:f,can:p,done:d,ready:x,n:v}=Ys(u);s(u),r.replaceChildren(),r.scrollTop=0;const m=a(r,"header","");a(m,"strong",C("七日成长","Seven-day journey")+" · "+Math.min(7,f.count)+"/7"),a(m,"button","×",()=>r.close()).ariaLabel=C("关闭","Close"),a(r,"small",l||C("每天签到解锁一项，漏签不重置。每签到七次循环发奖。","Check in to unlock a step. Missed days won’t reset progress. Gifts repeat every 7 visits.")).setAttribute("role","status");function _(D){let w;const I=Sn(F=>!!(w=Ox(F,D)));I&&e(I),c(I?"✦ +"+kr(w):I===!1?C("存储空间不足","Check storage"):C("进度已更新","Progress updated"))}const S=a(r,"button",p?C("今日签到 · ","Check in · ")+kr(Ka[f.count%7]):C("✓ 已签到 · 明日 ","✓ Checked in · Next ")+kr(Ka[f.count%7]),()=>_(-1));S.disabled=!p,S.id="dailyCheck";const M=x.indexOf(!0)>=0?x.indexOf(!0):Gn.findIndex((D,w)=>!f.paid.includes(w)&&!d[w]&&w<f.count),b=((g=u.starter)==null?void 0:g.name)||Object.keys(((E=u.life)==null?void 0:E.jobs)||{})[0],y=a(r,"p",(b?Te(b):C("守梦人","Dream keeper"))+" · "+(M<0?f.paid.length===7?C("七段旅程都完成了！明天再一起看海吧。","All seven complete! Meet me by the sea tomorrow."):C("明天再来找我吧。","See you tomorrow."):x[M]?C("做到了！快收下礼物吧。","You did it! Claim your gift."):sf(u,M)));p&&M<0&&f.count<7&&(y.textContent=(b?Te(b):C("守梦人","Dream keeper"))+" · "+C("签到后和我一起出发吧！","Check in and join me!")),Gn.forEach(([D,w,,,I],F)=>{const A=a(r,"div",""),H=a(A,"div",F+1+" · "+C(D,w)+(F===2?" "+Math.min(v,2)+"/2":""));a(H,"small",kr(nf[F]));const z=f.paid.includes(F),B=F>=f.count,G=a(A,"button",z?"✓":B?C("未解锁","Locked"):x[F]?C("领取","Claim"):C("前往","Go"),()=>{if(x[F])return _(F);r.close(),t(I,C(Gn[F][2],Gn[F][3]))});G.disabled=z||B,G.dataset.day=F+1,F===M&&(A.className="current")})}c(),r.showModal()},s}const of=["白狐狸","白鹿","猫头鹰"];function Yc(){var i;try{return(i=In().starter)==null?void 0:i.name}catch{return null}}function zx(i,t){return i.starter||!of.includes(t)?!1:(i.starter={name:t},i.bag[1]+=2,!0)}function $r(i){return!i.starter||i.starter.paid?-1:i.events.some(t=>t.which===0)?2:i.plots[0].some(Boolean)?1:0}function kx(i,t){return $r(i)!==t?!1:t===0?(i.starter.kitUsed||(Fs.cottage[3].forEach((e,n)=>i.bag[n]+=e),i.starter.kitUsed=!0),Qo(i,0,0,"cottage")):t===1?jc(i,0,[i.starter.name]):t!==2?!1:(i.starter.paid=!0,yn(i,Date.now()).stock.coin+=20,i.bag[2]+=3,!0)}function Gx(i,t){var e;return[(e=t.starter)!=null&&e.kitUsed?C("重新放置松果屋","Restore lodge"):C("✦ 1/3  用礼包建松果屋","✦ 1/3  Build free lodge"),C("✦ 2/3  邀伙伴入住，找彩蛋","✦ 2/3  Welcome your friend"),C("✦ 3/3  拆信领 20 月币和 3 星砂","✦ 3/3  Read letter · +20 coins +3 dust")][i]}const Kc="bublaxy:museum-tour:v1";function Hx(i,t,e){const n=document.createElement("div");n.id="tourBar";const s=document.createElement("button");s.id="tourOpen",s.textContent=C("✧ 导览","✧ Guide");const r=document.createElement("div");r.id="tourCard",r.hidden=!0,r.innerHTML='<strong></strong><p aria-live="polite"></p><div><button id="tourSkip"></button><button id="tourGo"></button><button id="tourNext"></button></div>',n.append(t,s,r),i.append(n);const o=[[C("瓶中的梦","Dreams in bottles"),e?C("拖动环顾，轻点发光的梦瓶走近它，再点一次重温梦境。","Drag to look around. Tap a glowing bottle to approach, then tap again to enter."):C("记下一场梦，它就会变成发光的梦瓶。点梦瓶可以回到梦里。","Write a dream to light your first bottle. Tap it to return to that world."),e?C("找梦瓶","Find bottle"):C("记梦","Write"),()=>i.querySelector("#focusDream").click()],[C("伙伴家园 · 梦境小岛","Companion island"),C("从「伙伴家园」登岛，在「生活」里钓鱼、做饭。在两场梦里结识同一位伙伴，攒够 5 ♥ 就能邀它入住。","Open Spirit haven to visit your island. Tap Life to fish or cook. Meet a friend in two dreams and earn 5 ♥ to have them move in."),C("去小岛","Visit"),()=>t.click()],[C("隐藏彩蛋 · 窗边的信","Secret · Window Letter"),C("在岛上建一间小屋，等伙伴回来休息。打开「奇遇」还能找到另外两条线索。","Build a cottage and wait for a resident to rest. Open Tales for two more clues."),C("看奇遇","Tales"),()=>{var M;t.click(),(M=i.querySelector('[data-action="tab3"]'))==null||M.click()}]],a=ls(),c=of.filter(M=>!cn(M,a).unlocked),l=document.createElement("div");l.id="starterChoices",r.querySelector("p").after(l);let u=c[0];function f(M){u=M,Array.from(l.children).forEach((b,y)=>b.setAttribute("aria-pressed",String(c[y]===M)))}for(const M of c){const b=document.createElement("button");b.textContent=Te(M),b.onclick=()=>f(M),l.append(b)}f(u);const p=()=>u&&!Yc();function d(){s.textContent=p()&&r.hidden?C("✦ 领伙伴","✦ Adopt"):C("✧ 导览","✧ Guide")}d();let x=0;const v=r.querySelector("#tourSkip"),m=r.querySelector("#tourNext"),h=r.querySelector("#tourGo");function _(){if(!r.hidden){r.hidden=!0,d(),s.setAttribute("aria-expanded","false");try{localStorage.setItem(Kc,"1")}catch{}}}function S(M){x=M;const[b,y,g]=o[M];r.hidden=!1,d(),s.setAttribute("aria-expanded","true"),r.querySelector("strong").textContent="✦ "+(M+1)+" / 3　"+b,r.querySelector("p").textContent=y,v.textContent=M?C("上一步","Back"):C("跳过","Skip"),h.textContent=g,m.textContent=M===2?C("完成","Done"):C("下一步","Next"),l.hidden=!!M||!p(),l.hidden||(r.querySelector("strong").textContent=C("✦ 选择你的第一位伙伴","✦ Choose a companion"),r.querySelector("p").textContent=C("限选一只，陪你登岛。赠松果屋礼包和 2 月露。","Pick one for your island. Includes a free lodge kit and 2 dew."),h.textContent=C("领取并登岛","Adopt & visit")),r.scrollTop=0}return s.onclick=()=>r.hidden?S(0):_(),v.onclick=()=>x?S(x-1):_(),m.onclick=()=>x===2?_():S(x+1),h.onclick=()=>{if(!l.hidden){if(!Sn(y=>zx(y,u))&&!Yc()){r.querySelector("p").textContent=C("无法保存，请检查浏览器存储空间。","Check storage and try again.");return}_(),t.click();return}const M=o[x][3];_(),M()},{close:_,invite(){return p()?(S(0),!0):!1},start(){try{if(localStorage.getItem(Kc))return}catch{}S(0)}}}const Gr=i=>Object.entries(i).map(([t,e])=>Mn(t)+" ×"+e).join(" · "),Zc=i=>i==="fish"?C("渔夫","Fisher"):i==="ore"?C("矿工","Miner"):C("伐木工","Woodcutter"),Vx=[["采集","Gather"],["厨房","Cook"],["制作","Craft"],["商店","Shop"],["心愿","Wishes"],["日历","Events"]],Wx={fish:["钓到鱼","Catch a fish"],ore:["开采星矿","Mine ore"],cook:["烹饪一次","Cook a meal"],craft:["制作家具","Craft furniture"],sell:["卖出物品","Sell an item"]};function Xx({ui:i,garden:t,world:e,names:n,ping:s,reset:r,still:o,note:a}){const c=document.createElement("dialog");c.id="islandLife",document.body.append(c);function l(J,tt,Y,mt){const q=document.createElement(tt);return mt&&(q.className=mt),q.textContent=Y,J.append(q),q}function u(J,tt,Y,mt,q=!1){const $=l(J,"button",Y);return $.dataset.life=tt,$.disabled=q,$.onclick=mt,$}const f=u(i.querySelector("#islandTools"),"open",C("生活","Life"),()=>H(0)),p=l(c,"div","","lifeHead");l(p,"strong",C("月湾 · 岛上生活","Moon Bay · Island Life")),u(p,"close","×",()=>c.close()).ariaLabel=C("关闭","Close");const d=l(c,"div","","wallet"),x=l(c,"nav",""),v=Vx.map((J,tt)=>u(x,"tab"+tt,C(...J),()=>H(tt))),m=l(c,"div","","lifeContent"),h=l(c,"div","","lifeStatus");h.setAttribute("role","status");let _,S=0,M,b,y="",g=0,E,D=0;const w=performance.now(),I=C("保存失败，请检查浏览器存储空间","Check browser storage to save"),F=J=>Pi(_,J);function A(J){let tt=[];const Y=Sn(mt=>(tt=yf(mt,n,J),!0));if(!Y){f.disabled=!0,a.textContent=I;return}_=Y,E=_.life.day,b=E.serial,g=Math.min(...n.map(mt=>_.life.jobs[mt].since+9e4)),tt.length&&(y=tt.map(mt=>Te(mt.who)+" +"+Gr({[mt.id]:mt.n})).join(" · "),c.open||(a.textContent=y))}A(Date.now());function H(J){_&&(r(),clearTimeout(M),S=J,c.open||(A(Date.now()),c.showModal()),Z(),h.textContent=y||C("所有物品自动保存在此浏览器","Items are saved in this browser."),y="",m.scrollTop=0)}c.onclose=()=>{var J;clearTimeout(M),_&&((J=t.refresh)==null||J.call(t,In())),r()};function z(J,tt){clearTimeout(M);let Y;const mt=Sn($=>(Y=bf($,J,tt,n),!!Y));if(!mt){h.textContent=mt===!1?I:C("材料不足或奖励已领取","Missing supplies or already claimed");return}_=mt,E=_.life.day,b=E.serial,s(830);const q=m.scrollTop;Z(),m.scrollTop=q,h.textContent=J==="eat"?C("下一轮采集加成 ×","Extra yield for ")+_.life.boost+C(" 次"," gathers"):(J==="wish"?Te(tt)+C("很开心！ "," is delighted! "):"")+"✦ +"+Gr(Y)}const B=J=>l(m,"p",J);function G(J,tt){const Y=l(m,"div","","lifeRow"),mt=l(Y,"div","");return l(mt,"strong",J),l(mt,"small",tt),Y}function k(){const J=l(m,"div","","activityScene");J.innerHTML='<svg viewBox="0 0 340 124" aria-hidden="true"><circle cx="84" cy="38" r="21" fill="#ffe6b5"/><path d="M0 75L54 42L104 72L193 19L248 59L309 25L340 57V124H0Z" fill="#475982"/><path d="M0 71Q93 59 195 71T340 74V124H0Z" fill="#206888"/><path d="M0 101L39 68L71 65L130 87L76 89L66 124H0Z" fill="#3e928e"/><path d="M204 124L260 46L280 72L310 48L340 91V124Z" fill="#332d5a"/><path d="M258 95L247 67L254 56L269 83L281 61L287 81L273 98Z" fill="#8fe7fa"/><path d="M88 83H159M114 84V100M146 84V98" stroke="#e5a76d" stroke-width="6"/><path d="M35 110H55M126 117H185M175 90H213M66 78H98" stroke="#9ee9eb" stroke-width="2"/><g class="bobber"><path d="M128 78L171 44L189 96" fill="none" stroke="#ffdaa1" stroke-width="2"/><circle cx="189" cy="96" r="5" fill="#ff9868"/></g></svg>';const tt=l(m,"div","","lifeActions"),Y=u(tt,"fish",C("抛竿","Cast line"),()=>{mt.disabled=!0,Y.disabled=!0,J.classList.add("cast"),h.textContent=C("等待浮漂下沉…","Wait for the float to dip…"),M=setTimeout(()=>{s(670),Y.disabled=!1,J.classList.add("bite"),Y.textContent=C("收竿！","Reel in!"),h.textContent=C("上钩了，快收竿！","A bite! Reel it in."),Y.onclick=()=>z("catch","fish"),M=setTimeout(()=>{Z(),h.textContent=C("鱼游走了，再试一次吧","It got away. Try again.")},o?12e3:4600)},900+Math.random()*1500)}),mt=u(tt,"mine",C("采矿","Mine"),()=>{tt.replaceChildren(),J.remove();const q=l(m,"div","","oreGrid");m.prepend(q);let $=0,ft=-1;function vt(){let At=(ft+1+Math.floor(Math.random()*8))%9;ft<0&&(At=Math.floor(Math.random()*9)),ft=At,q.replaceChildren(),h.textContent=C("点击发光的晶簇","Tap the glowing crystal")+" · "+$+"/3";for(let rt=0;rt<9;rt++){const Nt=u(q,rt===At?"vein":"rock",rt===At?"✦":"◆",()=>{if(rt!==At){h.textContent=C("这是岩石，找亮起的星星","Look for the bright star.");return}s(430+$*118),++$===3?z("catch","ore"):vt()});Nt.ariaLabel=rt===At?C("晶簇","Crystal"):C("岩石","Rock")}}vt()});B(C("钓鱼等浮漂下沉再收竿。采矿连续点亮三颗星。","Reel in when the float dips. Strike three glowing crystals to mine.")),n.length&&B(n.map(q=>Te(q)+" · "+Zc(ks(q,b))).join(" / ")),_.life.boost&&B(C("料理加成剩余 ","Meal bonus left: ")+_.life.boost)}function P(){d.replaceChildren();for(const J of["coin","fish","ore","wood","dew","dust"])l(d,"span",Mn(J)+" "+F(J))}function Z(){if(clearTimeout(M),m.replaceChildren(),P(),v.forEach((J,tt)=>J.setAttribute("aria-pressed",String(tt===S))),S===0)return k();if(S===1||S===2){B(S===1?C("吃下料理可让每次采集多得一份，效果不能叠加。","Eat for +1 per gather. Finish one meal bonus before the next."):C("进屋选择空位摆放。收起时家具会退回背包。","Choose an empty spot inside a home. Removed pieces return to your bag."));for(const[J,tt]of Object.entries(ea)){if(S===1!==["stew","grill"].includes(J))continue;const Y=G(Mn(J)+" ×"+F(J),Gr(tt));u(Y,J,C("制作","Make"),()=>z("make",J),!na(_,tt)),S===1&&u(Y,"eat"+J,C("吃","Eat")+" ×"+(J==="stew"?3:5),()=>z("eat",J),!F(J)||!!_.life.boost)}if(S===1&&_.life.boost&&B(C("加成剩余 ","Boost left: ")+_.life.boost),S===2)for(const[J]of Object.entries(ni))!ni[J][2]&&!ni[J][3]&&J!=="coin"&&F(J)&&B(Mn(J)+" ×"+F(J))}else if(S===3){B(C("价格单位为月币，每次交易一件。","Prices in coins. Trade one item at a time."));for(const[J,[,,tt,Y]]of Object.entries(ni)){if(!Y)continue;const mt=G(Mn(J)+" ×"+F(J),"");tt&&u(mt,"buy"+J,C("买 ","Buy ")+tt,()=>z("buy",J),F("coin")<tt),u(mt,"sell"+J,C("卖 ","Sell ")+Y,()=>z("sell",J),!F(J))}}else if(S===4){n.length?B(C("每 90 秒工作一次，离线最多积累 6 轮。渔夫和矿工帮你额外采集一份。每实现 3 个心愿，产量 +1，最高 3。","Residents work every 90 s, up to 6 rounds away. Fishers and miners add one to matching gathers. Each 3 wishes raise work yield by one, up to 3.")):B(C("与同一伙伴相遇两场梦并达到 5 ♥，即可入住。","Reach 5 ♥ with a friend in two dreams to welcome them home."));for(const J of n){const tt=eu(J,b),Y=E.wishes.includes(J),mt=G(Te(J)+" · "+Zc(ks(J,b))+"　♡ "+(_.life.thanks[J]||0),Y?C("谢谢你的礼物！","Thanks for the gift!"):C("今天我想要","Today I’d love ")+Mn(tt)+" ×1");u(mt,"wish-"+J,Y?"✓":C("赠送","Give"),()=>z("wish",J),Y||!F(tt))}}else{const{tasks:J,season:tt,festival:Y}=Li(Date.now()),[mt,q,$,ft]=tt,vt=_.life.festivals.includes(Y),At=G("✧ "+C(q,$),Gr(ft)+" → "+Mn(mt)+" +15 "+Mn("coin"));u(At,"festival",vt?"✓":C("兑换","Redeem"),()=>z("season",Y),vt||!na(_,ft)),B(C("每年 3、6、9、12 月换季，限定灯可在室内摆放。每日任务于本地午夜刷新。","Seasons change in March, June, September and December. Place the special lamp indoors. Daily tasks reset at local midnight."));for(const rt of J){const Nt=E.claimed.includes(rt),wt=G(C(...Wx[rt]),"+6 "+Mn("coin")+" · +1 "+Mn("wood"));u(wt,"claim"+rt,Nt?"✓":C("领取","Claim"),()=>z("daily",rt),Nt||!E.progress[rt])}}}const ut=new Ue;e.add(ut);const pt=new Ue,bt=new Ue;ut.add(pt,bt);function it(J,tt,Y,mt,q,$,ft=!1){const vt=new de(tt,ft?new Ie({color:Y}):new fn({color:Y}));return vt.position.set(mt,q,$),J.add(vt),vt}for(let J=0;J<6;J++)it(pt,new sn(1,.12,.3),J%2?12028526:8477012,0,.04,J*.32-.4);for(const J of[-.41,.41])it(pt,new Fe(.06,.07,1.4,8),8409159,J,.06,.92),it(pt,new Xe(.105,9,7),16768904,J,.78,.92,!0);for(let J=0;J<7;J++){const tt=J*2.39,Y=it(bt,new Se(.22+J*.024),J%2?7859967:6576263,.41*Math.cos(tt),.31,.4*Math.sin(tt),J%2);Y.scale.y=1.7,Y.rotation.z=Math.cos(tt)*.34}function lt(){var Y,mt;const J=Date.now();if(_&&!f.disabled&&J>=D&&(D=J+1e3,J>=g||Li(J).serial!==b)&&!((Y=t.drag)!=null&&Y.active)){const q=b;A(J),c.open&&q!==b?H(S):c.open?(P(),S!==0&&Z(),h.textContent=y):_&&((mt=t.refresh)==null||mt.call(t,_))}ut.visible=t.inside<0;const tt=t.radius;pt.position.set(-tt*.69,0,tt*.67),pt.rotation.y=-.78,bt.position.set(tt*.78,0,tt*.56)}function Tt(J,tt){if(!_||t.inside>=0||Math.floor((tt-w)/1e3)%18<13)return;const Y=ks(J,b),mt=Y==="fish"?pt.position:bt.position;return Y==="wood"?[0,1,-t.radius*.84]:[mt.x*.9,1.18,mt.z*.9]}return{tap(J){if(!ut.visible||f.disabled)return!1;const tt=J.intersectObjects(ut.children,!0)[0];return tt?(H(0),c.querySelector(tt.object.parent===pt?"[data-life=fish]":"[data-life=mine]").click(),!0):!1},get active(){return c.open},show:H,update:lt,target:Tt,dispose(){clearTimeout(M),c.onclose=null,c.remove()}}}function qx({world:i,cam:t,ui:e,room:n,keys:s,joy:r,reset:o,garden:a,sun:c,stars:l,still:u,terrain:f,rim:p,woods:d,moon:x,make:v,note:m}){const h=document.createElement("div");h.id="islandTools",e.querySelector("output").after(h);const _=["walk","sky","weather"].map($=>{const ft=document.createElement("button");return ft.dataset.action=$,h.append(ft),ft}),[S,M,b]=_;M.title=C("切换时段，↻ 表示自动","Change time · ↻ means automatic"),b.title=C("切换天气，↻ 表示自动","Change weather · ↻ means automatic"),S.disabled=!a.walk;const y=new K(0,1.37,3.55),g=new K,E=new K(0,1,0);let D=0,w=-.15,I=performance.now(),F=-1,A=-1,H="",z=0,B=0;const G=()=>Math.floor(Date.now()/6e4)%4,k=[C("晨曦","Dawn"),C("白昼","Day"),C("黄昏","Dusk"),C("夜晚","Night")],P=[15645074,8441582,10971810,1381440].map($=>new te($)),Z=[C("晴","Clear"),C("雨","Rain"),C("雪","Snow")],ut=v(new ps(36,64),2251143,0,-.56,0);ut.rotation.x=-Math.PI/2;const pt=[];for(let $=0;$<4;$++){const ft=v(new xl(1,1.008,96),8781814,0,-.535,0,!0);ft.rotation.x=-Math.PI/2,ft.material.transparent=!0,pt.push(ft)}const bt=new Float32Array(540);for(let $=0;$<bt.length;$++)bt[$]=Math.random()*18-9;const it=new He;it.setAttribute("position",new Un(bt,3));const lt=new Lu(it,new hl({color:15137279,size:.056,transparent:!0,opacity:.78}));i.add(lt);const Tt=new hs(new Xe(1,10,7),new Ie({color:16772572,transparent:!0,opacity:.52,depthWrite:!1}),48),J=new Ee;for(let $=0;$<48;$++){const ft=Math.floor($/4),vt=ft*2.4,At=15+ft%3*2,rt=$%4;Tt.setMatrixAt($,J.makeScale(1.9,.36+rt%3*.32,1.1).setPosition(Math.sin(vt)*At+rt*.97,2+ft%5*.82,Math.cos(vt)*At))}const tt=new hs(new gi(1,1),new Ie({color:11335167,transparent:!0,opacity:.49}),380);for(let $=0;$<380;$++){const ft=4.55+$*17%83/5;tt.setMatrixAt($,J.makeRotationX(-Math.PI/2).scale(new K(.08+$%8*.08,.028,1)).setPosition(Math.sin($*2.4)*ft,-.51,Math.cos($*2.4)*ft))}i.add(Tt,tt);const Y=[ut,...pt,lt,Tt,tt],mt=i.children.find($=>$.isHemisphereLight);S.onclick=()=>{o(),a.walk(),a.walking&&(D=0,w=-.12,y.set(0,1.35,a.radius-.41),a.blocked(y.x,y.z)&&y.set(0,1.35,0)),m.textContent=a.walking?C("摇杆或 WASD 移动 · 拖动环顾 · 点房屋进入","Stick or WASD to move · Drag to look · Tap a home"):C("直接拖动物件 · 点选旋转","Drag items to move · Tap to rotate")},M.onclick=()=>{F=F===-1?(z+1)%4:F===G()?-1:(F+1)%4},b.onclick=()=>{A=A===-1?(B+1)%3:A===Math.floor(Date.now()/9e4)%3?-1:(A+1)%3};function q($){const ft=Math.min(.08,($-I)/1e3);I=$;const vt=a.inside>=0,At=a.walking;z=F<0?G():F,B=A<0?Math.floor(Date.now()/9e4)%3:A;const rt=[vt,At,z,B,F,A,a.radius].join("/");if(rt!==H){H=rt,n.classList.toggle("islandWalk",At),e.classList.toggle("roaming",At),S.textContent=At?C("俯视","Overview"):C("漫游","Walk"),M.textContent=(F<0?"↻ ":"")+k[z],b.textContent=(A<0?"↻ ":"")+Z[B],h.hidden=vt,e.querySelector("h2").textContent="✧ "+(vt?a.cabin.id==="cottage"?C("松果屋","Pine Lodge"):C("观星塔","Star Tower"):C("月湾小岛","Moon Bay Island"))+" ✧",ut.material.color.set([5020602,3515050,5925023,1520745][z]),Tt.material.color.set([16769206,16775152,16162230,5722765][z]);for(const Pt of[...f,...Y])Pt.visible=!vt;lt.visible=!vt&&B>0,lt.material.size=B===1?.042:.091,l.visible=!vt&&z!==1;const wt=a.radius/4.3;p.forEach(Pt=>Pt.scale.set(wt,Pt.geometry.type==="TorusGeometry"?wt:1,wt)),d.forEach(Pt=>{var Lt;(Lt=Pt.userData).original??(Lt.original=Pt.position.clone()),Pt.position.x=Pt.userData.original.x*wt*1.09,Pt.position.z=Pt.userData.original.z*wt*1.09}),c.intensity=vt?2.6:[1.9,2.45,1.7,1.32][z],c.color.set(vt?16770748:[16766362,16775135,16755846,10466815][z]),mt.intensity=vt?2:B?1.48:1.9,x.material.color.set(z===1?16772511:16770762),i.fog.density=vt?.007:(B===1?.033:.016)*(At?1:1/wt);for(const Pt of f)(Pt===x||Pt.userData.celestial)&&(Pt.position.z=-a.radius-2.2)}i.background.lerp(vt?P[3]:P[z],u?1:1-Math.exp(-ft*2.5)),i.fog.color.copy(i.background);const Nt=u?0:$/1e3;if(!At&&!vt&&!a.editing){const wt=u?0:Math.sin($/9500)*.085;x.rotation.y=wt}if(Tt.rotation.y=Nt*.009,tt.rotation.y=Nt*.012,tt.material.opacity=.33+.15*Math.sin(Nt*1.93),pt.forEach((wt,Pt)=>{const Lt=(Nt*.17+Pt*.25)%1;wt.scale.setScalar(a.radius+.2+Lt*3),wt.material.opacity=.5*(1-Lt)}),lt.visible&&!u){for(let wt=1;wt<bt.length;wt+=3)bt[wt]-=ft*(B===1?7:1.2),bt[wt]<-.5&&(bt[wt]+=9);it.attributes.position.needsUpdate=!0,lt.rotation.y=Nt*(B===1?.04:.12)}if(t.aspect=innerWidth/innerHeight,t.clearViewOffset(),t.fov=At?71:42,At){const wt=Pt=>Number(s.has(Pt));D+=ft*1.85*(wt("ArrowLeft")-wt("ArrowRight")),g.set(r.x+wt("KeyD")-wt("KeyA"),0,r.y+wt("KeyS")-wt("KeyW")+wt("ArrowDown")-wt("ArrowUp")).clampLength(0,1).applyAxisAngle(E,D).multiplyScalar(ft*2.7);for(const Pt of["x","z"])y[Pt]+=g[Pt],(Math.hypot(y.x,y.z)>a.radius-.16||a.blocked(y.x,y.z))&&(y[Pt]-=g[Pt]);t.position.copy(y),t.rotation.set(w,D,0,"YXZ")}else{const wt=vt||a.editing,Pt=vt?3.6:a.radius+.23,Lt=wt?Math.max(2*Pt/(.66*t.aspect),Pt*5.5):Math.max(10,8.65/t.aspect)*a.radius/4.3,St=wt?1.045:.39;t.position.set(0,(wt?.55:1)+Lt*Math.sin(St),Lt*Math.cos(St)),t.lookAt(0,wt?.55:1,0),innerHeight<=550&&t.aspect>1?t.setViewOffset(innerWidth,innerHeight,innerWidth*.21,0,innerWidth,innerHeight):wt&&t.setViewOffset(innerWidth,innerHeight,0,innerHeight*.055,innerWidth,innerHeight)}t.updateProjectionMatrix(),t.updateMatrixWorld()}return{frame:q,look($,ft){D-=$*.005,w=fs.clamp(w-ft*.005,-1.1,1.15)},activity($,ft){var vt;return a.inside>=0?((vt=a.cabin.room)==null?void 0:vt.find(rt=>(rt==null?void 0:rt.id)===(z===3?"bed":z===1?"desk":"seat")))?z===3?C("在云朵床上打盹","is napping on the cloud bed"):z===1?C("正在绘制星图","is charting the stars"):C("在贝壳椅上休息","is resting in the shell chair"):C("正在房间里探险","is exploring the room"):B===1?C("在听雨声","is listening to the rain"):B===2?C("在追逐小雪花","is chasing snowflakes"):z===3?C("在数星星","is counting stars"):$%2?C("正在海边散步","is strolling by the sea"):C("在寻找今天的第一束花","is looking for flowers")},routine($,ft){var vt;if(a.inside>=0){const At=((vt=a.cabin.room)==null?void 0:vt.filter(Boolean))||[],rt=At.find(Nt=>Nt.id===(z===3?"bed":z===1?"desk":"seat"))||At[$%At.length];return rt?[rt.pos[0]+($%2?.34:-.34)+Math.sin((rt.angle||0)*Math.PI/4)*.43,z===3?.82:1.14,rt.pos[1]+Math.cos((rt.angle||0)*Math.PI/4)*.43+$%3*.39]:[Math.sin($*2.4)*1.67,.92,Math.cos($*2.4)*1.5]}if(B===2&&Math.floor(ft/6e3)%4===3){const At=$*2.4+(u?0:ft/1800);return[Math.sin(At)*a.radius*.65,1.3+.24*Math.sin(At*3),Math.cos(At)*a.radius*.65]}if(a.plots&&(z===3||B===1)&&Math.floor((ft+$*750)/6e3)%4!==1){const At=a.plots[0].flatMap((rt,Nt)=>rt?[Nt]:[]);if(At.length){const[rt,Nt]=Hr({plots:a.plots},0,At[$%At.length]),Pt=(a.plots[0][At[$%At.length]].angle||0)*Math.PI/4;return[rt+Math.sin(Pt)*.96+($%2?.42:-.42),.54,Nt+Math.cos(Pt)*.96]}}},dispose(){n.classList.remove("islandWalk"),o()}}}function Jc(i,t){const e=(o,a,c,l,u,f,p,d=!1)=>{const x=new de(new sn(l,u,f),d?new Ie({color:p}):new fn({color:p,roughness:.6}));return i.add(x),x.position.set(o,a,c),x};if(t==="room"||t==="tower"){for(let a=0;a<12;a++)e(0,-.09,a*.5-2.75,6,.18,.49,a%2?9791323:8937812);const o=t==="tower"?3557748:7030879;for(const a of[-2,2])e(a,1.42,-3,2,2.84,.12,o);for(const a of[.4,2.62])e(0,a,-3,2,a<1?.8:.42,.1,o);e(0,1.6,-3.08,2,1.64,.05,t==="tower"?7912959:16760455,!0);for(const a of[-1,1]){const c=t==="tower"?4343428:12341871;for(let l=0;l<3;l++)e(a*(1.01+l*.112),1.54,-2.85,.145,1.95-l*.08,.11,c).rotation.z=a*.065;e(a*1.13,1.22,-2.75,.41,.08,.09,16435324),e(a*2,1.72,-2.85,.24,.47,.19,16766064,!0);for(const l of[1.47,1.98])e(a*2,l,-2.85,.33,.08,.28,16435324);e(a*2,2.36,-2.84,.032,.72,.035,16435324);for(let l=0;l<5;l++)e(1.4*a,.038,-.45+l*.43,.18,.03,.055,15052704)}e(0,.81,-2.87,2.65,.11,.35,8867659);for(const a of[-1,0,1])e(a,1.62,-2.99,.07,1.7,.12,16435324);e(0,1.6,-3,2,.06,.13,16435324);for(const a of[-3,3])e(a,.32,0,.1,.64,6,o),e(a,.68,0,.16,.07,6,16435324),e(a,1.42,-3,.17,2.86,.19,8867659);e(0,2.87,-3,6.2,.13,.2,16435324),e(0,.012,.4,2.75,.022,2.3,4279684);for(const a of[-1,1])e(a*1.28,.03,.4,.035,.01,2.2,16435324)}else if(t.startsWith("totem")){const o=Number(t.at(-1)),a=[16764265,7929343,16745419,8764927,13800191][o];if(e(0,.15,0,.78,.3,.72,4337745),e(0,.33,0,.84,.08,.78,16435324),o===3){e(0,.89,-.31,.78,1.1,.14,a);for(let c=-2;c<=2;c++)e(c*.16,1.4-Math.abs(c)*.08,-.31,.11,.6,.11,a,!0);for(const c of[-.34,.34])e(c,.55,0,.12,.36,.72,16435324)}else{const c=new de(new Xe(.28,16,12),new Ie({color:a}));c.position.y=1,i.add(c);for(let l=0;l<8;l++){const u=l*Math.PI/4;o===0?e(.32*Math.sin(u),.7,.32*Math.cos(u),.05,.5+l*.04,.05,16435324):e(.3*Math.sin(u),.66,.3*Math.cos(u),.15,.63,.15,o===4?16435324:o===1?8379370:9630871).rotation.z=-.65*Math.sin(u)}}}else if(t==="relic"){e(0,.12,0,.7,.24,.7,4337745),e(0,.29,0,.55,.1,.55,16435324),e(0,.84,0,.09,.95,.09,16435324,!0);for(const a of[.51,.7])e(.1,a,0,.25,.09,.09,16435324,!0);const o=new de(new Pe(.24,.055,8,22),new Ie({color:16768895}));o.position.y=1.49,i.add(o),e(0,1.49,0,.14,.14,.14,8387327,!0).rotation.z=.785}else if(t==="orrery"||t==="tree"){e(0,.08,0,.55,.16,.55,4337745),e(0,.19,0,.45,.08,.45,16435324),e(0,.57,0,.09,.76,.09,16435324);const o=(a,c,l,u,f)=>{const p=new de(a,new Ie({color:c}));return p.position.set(l,u,f),i.add(p),p};if(t==="orrery"){o(new Xe(.15,16,10),16771764,0,.95,0);for(let a=0;a<3;a++){const c=.26+a*.09,l=o(new Pe(c,.014,6,36),16435324,0,.95,0);l.rotation.set(.45+a*.52,a*.84,a*.3);const u=o(new Xe(.052,10,8),[16751055,8253183,10983935][a],0,0,0);l.add(u),u.position.set(c*Math.cos(a*2),c*Math.sin(a*2),0)}}else for(let a=0;a<14;a++){const c=a*2.4,l=.4-a*.023,u=.68+a*.061,f=e(0,u-.1,0,.034,.034,.034,16435324),p=new K(Math.cos(c)*l,u-.65,Math.sin(c)*l);f.position.copy(p).multiplyScalar(.5),f.position.y+=.65,f.scale.y=p.length()/.034,f.quaternion.setFromUnitVectors(new K(0,1,0),p.clone().normalize()),o(new Se(.12),[8388590,13020415,16763114][a%3],p.x,u,p.z).scale.y=1.65}}else if(t.startsWith("beacon")){const o=[10481663,16755928,5832676,16759396][Number(t.slice(-1))];for(let c=0;c<5;c++){const l=.66-c*.07;e(0,.13+.23*c,0,l,.23,l,c%2?4337745:15325103)}e(0,1.17,0,.68,.1,.68,16435324),e(0,1.42,0,.38,.4,.38,o,!0);for(const c of[-.23,.23])for(const l of[-.23,.23])e(c,1.42,l,.055,.4,.055,16435324);const a=new de(new bn(.49,.42,6),new fn({color:4337745}));a.position.y=1.82,i.add(a),e(0,2.08,0,.1,.15,.1,o,!0)}else if(t==="tank"){e(0,.27,0,1.12,.54,.59,4337745),e(0,.84,0,1.08,.61,.52,1674665,!0);for(const o of[.54,1.16])e(0,o,0,1.14,.06,.61,16435324);for(const o of[-.52,.52])e(o,.84,.27,.045,.61,.045,16435324);for(let o=0;o<3;o++){const a=o*.29-.26,c=.78+.13*Math.sin(o*3.8);e(a,c,.278,.18,.09,.025,16767879,!0),e(a-.11,c,.28,.062,.062,.026,16748169,!0).rotation.z=.78}}else if(t==="clock"){e(0,.7,0,.61,1.4,.47,8867659),e(0,.4,.24,.26,.52,.04,4337745),e(0,.46,.28,.022,.43,.02,16435324),e(0,.29,.28,.13,.13,.03,16435324).rotation.z=.78,e(0,1.43,0,.71,.11,.52,16435324);const o=new de(new ps(.246,24),new Ie({color:16770493}));o.position.set(0,1.04,.25),i.add(o),e(0,1.11,.27,.033,.16,.02,4337745),e(.06,1.04,.27,.145,.033,.02,4337745)}else if(t==="bed")e(0,.22,0,1.04,.4,1.35,8867659),e(0,.49,0,1.08,.2,1.36,16773338),e(0,.64,.19,1.1,.15,.9,8094669),e(0,.65,-.46,.77,.18,.32,16767715),e(0,.52,-.68,1.12,.92,.09,16435324);else if(t==="desk"){e(0,.69,0,1.09,.12,.77,8867659);for(const o of[-.44,.44])for(const a of[-.3,.3])e(o,.35,a,.09,.7,.09,16435324);e(0,.76,0,.73,.025,.45,16768409),e(.17,.78,0,.27,.018,.28,5204372).rotation.y=.55}else if(t==="shelf"){e(0,.88,-.17,1.19,1.76,.13,4337745);for(const o of[-.61,.61])e(o,.88,0,.08,1.76,.41,8867659);for(let o=0;o<4;o++)if(e(0,.1+o*.53,0,1.32,.09,.42,16435324),o<3)for(let a=0;a<6;a++)e(-.47+.18*a,.34+o*.53,.05,.157,.33+a%3*.05,.28,[10016712,13260656,4351896][(o+a)%3])}else if(t==="seat"){e(0,.24,0,.69,.46,.62,4337745),e(0,.51,0,.7,.14,.62,16030632);for(let o=-2;o<=2;o++)e(.14*o,.77,-.29,.145,.66-.06*Math.abs(o),.16,16760753).rotation.z=-o*.095}else{e(0,.07,0,.42,.14,.42,8867659),e(0,.59,0,.08,1.16,.08,16435324);const o=new de(new Xe(.29,18,12),new Ie({color:16770469}));if(t!=="light"){const c={winter:10678271,spring:16752076,summer:4386748,fall:16745545}[t];o.material.color.setHex(c);for(let l=0;l<6;l++)e(.27*Math.cos(l*1.047),1.22+.27*Math.sin(l*1.047),0,.124,.124,.11,c,!0).rotation.z=.78}o.position.y=1.22,i.add(o);const a=new de(new Pe(.36,.025,6,24),new Ie({color:16435324}));a.position.y=1.22,a.rotation.x=1.1,i.add(a)}}function Yx(i,t,e,n){let s;function r(c,l){const u=c.intersectObjects(i.children,!0).find(x=>{var v;return(v=x.object.parent)==null?void 0:v.userData.handle});if(!u)return;const f=u.object.parent,[p,d]=f.userData.handle;s={group:f,row:p,i:d,inside:l,plane:new Cn(new K(0,1,0),-u.point.y),offset:f.position.clone().sub(u.point),origin:f.position.clone()}}function o(c,l){if(!s)return;const u=c.ray.intersectPlane(s.plane,new K);if(!u)return;u.add(s.offset);const f=[u.x,u.z].map(p=>Math.round(p*100)/100);s.valid=Qr(l,s.row,s.i,f,s.inside),s.group.position.set(f[0],s.valid?0:.24,f[1]),s.to=f,t(s.valid?C("松开放置","Release to place"):C("此处放不下，松开撤回","No space here. Release to undo."))}function a(c){if(!s)return!1;const{row:l,i:u,group:f,inside:p,to:d,origin:x,valid:v}=s;return f.position.copy(x),s=null,!c&&v?(n(l,u),e(m=>{if(!Qr(m,l,u,d,p))return!1;const h=p<0?m.plots[l][u]:m.plots[0][p].room[u];return h?(h.pos=d,!0):!1},C("已移动","Moved"))):c||t(C("已放回原位","Returned to the original spot")),!0}return{start:r,move:o,finish:a,get active(){return!!s}}}function Kx({ui:i,note:t,world:e,make:n,orb:s,glow:r,dispose:o,ping:a,pets:c,routeWeek:l}){const u=i.querySelector("section"),f=document.createElement("output");f.id="supplies",i.querySelector("div").after(f);const p=document.createElement("div"),d=document.createElement("div");p.id="projects",d.id="workbench",u.prepend(p,d);const x=[C("建屋","Build"),C("花圃","Plant"),C("装饰","Decor"),C("奇遇","Tales")];let v=-1,m=0,h,_=!1,S=-1,M=-1,b=-1,y=!1;const g=()=>v>=0&&v<3||b>=0,E=new Ue;e.add(E);const D=C("收集梦境碎片、穿越星门或完成剧情，带回更多材料。","Collect fragments, cross gates or finish a dream for supplies."),w=C("无法保存，请检查浏览器存储空间。","Check your browser storage to save."),I=q=>t.textContent=q;try{h=In()}catch{_=!0,I(w)}const F=(q,$,ft,vt)=>{const At=document.createElement("button");return At.textContent=$,At.onclick=ft,vt&&(At.dataset.action=vt),q.append(At),At},A=x.map((q,$)=>F(p,q,()=>{v=v===$?-1:$,m=0,v>=0&&v<3&&(m=Math.max(0,h.plots[v].findIndex(ft=>!ft))),it(),lt()},"tab"+$));if(_)return p.hidden=!0,h={level:0},{update(){},target(){},tap(){},feast(){},inside:-1,radius:4.3};const H=document.createElement("button");H.id="starterTask",u.prepend(H);const z=rf(u,l,q=>{h=q,it()}),B=u.querySelector(".weekBtn"),G=Bx(h);G&&I(G),H.onclick=()=>{const q=$r(h);q<0||(q===2&&(v=3,m=0),bt($=>kx($,q),[C("松果屋建好了！","Your lodge is ready!"),C("窗台上多了一封信。","A letter appeared on the sill."),C("已领取 20 月币和 3 星砂！","Received 20 coins and 3 dust!")][q]))};const k=Yx(E,I,bt,(q,$)=>{v=q,m=$}),P=F(p,"",()=>{v=v===4?-1:4,it(),lt()},"expand"),Z=q=>{b=q,v=0,m=0,y=!1,it(),lt(),I(C("拖动家具摆放，点击选中","Drag furniture to place it. Tap to select."))};function ut(){b=-1,v=-1,y=!1,it(),lt(),I(C("返回小岛","Back on the island"))}const pt=q=>C(Fs[q][1],Fs[q][2]);function bt(q,$){const ft=Sn(q);if(!ft){I(ft===!1?w:D);return}h=ft,a(784),I($),it(),lt()}function it(){var Lt,St;k.finish(!0);const q=$r(h);if(B.hidden=q>=0||b>=0||v>=0,B.hidden||z(h),H.hidden=b>=0||v>=0||q<0,q>=0&&(H.textContent=Gx(q,h)),p.hidden=b>=0,i.classList.toggle("interior",b>=0),P.textContent=C("扩建","Grow"),f.textContent=uf.map((et,Mt)=>["♧","◊","✧"][Mt]+" "+C(...et)+" "+h.bag[Mt]).join("　"),A.forEach((et,Mt)=>et.setAttribute("aria-pressed",String(Mt===v))),A[3].textContent=x[3]+" "+h.events.length+"/3",d.replaceChildren(),d.hidden=v<0,u.classList.toggle("working",v>=0),v<0)return;const $=document.createElement("div");d.append($);function ft(et){m=(m+et+vt)%vt,it(),lt()}const vt=b>=0?Il.length:v===4?1:v===3?go.length:h.plots[v].length;F($,"‹",()=>ft(-1),"prev").ariaLabel=C("上一个","Previous");const At=document.createElement("strong");$.append(At),At.textContent=v===4?C("岛屿","Island")+" Lv."+(1+(h.level||0)):(b>=0?C("家具","Furniture"):x[v])+"　"+(m+1)+" / "+vt,F($,"›",()=>ft(1),"next").ariaLabel=C("下一个","Next"),F($,"×",()=>{if(b>=0)return ut();v=-1,it(),lt()},"close").ariaLabel=C("关闭","Close");const rt=document.createElement("small");if(d.append(rt),v===4){$.querySelectorAll("button").forEach((Mt,O)=>Mt.hidden=O<2);const et=ff[h.level||0];rt.textContent=et?C("增加一栋房屋、一块花圃和一件装饰的空间","Adds space for a home, a garden bed and a decoration."):C("已扩建到最大面积","Your island is fully expanded."),et&&(F(d,C("扩建 · ","Expand · ")+Oi(et),()=>bt(df,C("新岸线升起了！","A new shoreline rises!")),"grow").disabled=et.some((Mt,O)=>Mt>h.bag[O]));return}const Nt=()=>F(d,C("↻ 旋转","↻ Rotate"),()=>bt(et=>{const Mt=b>=0?et.plots[0][b].room[m]:et.plots[v][m];return Mt?(Mt.angle=((Mt.angle||0)+1)%8,!0):!1},C("已旋转 45°","Rotated 45°")),"rotate");if(b>=0){const et=h.plots[0][b],Mt=(Lt=et.room)==null?void 0:Lt[m];if(rt.textContent=pt(et.id)+" · "+(Mt?C(...Vn[Mt.id]):C("选择家具后拖动摆放","Choose a piece, then drag to place.")),Mt)Nt(),F(d,C("收起","Remove"),()=>bt(O=>{const Xt=O.plots[0][b].room[m];return Xt?(Vn[Xt.id][3]&&Je(O,Xt.id,1),O.plots[0][b].room[m]=null,!0):!1},C("已收起","Removed")),"remove");else for(const[O,Xt]of Object.entries(Vn))Xt[3]&&!Pi(h,O)||F(d,C(...Xt),()=>bt(zt=>{var ie;const Wt=(ie=zt.plots[0][b]).room??(ie.room=Array(Il.length).fill(null)),Ct=pf(zt,0,m,b,O);if(Wt[m]||!Ct)return!1;if(Xt[3]){if(!Pi(zt,O))return!1;Je(zt,O,-1)}return Wt[m]={id:O,pos:Ct},!0},C("已摆放","Placed")),O);F(d,C("出门","Outside"),ut,"outside");return}if(v===3){const et=h.events.find(Xt=>Xt.which===m),Mt=go[m],O=[C("建好房屋，等伙伴回家休息。","Build a home and wait for a resident to rest."),C("留一朵盛开的花，等伙伴来访。","Leave a flower in bloom for a visitor."),C("摆放装饰，等两位伙伴相聚。","Place a decoration and let two friends meet.")];rt.textContent=et?et.actors.map(Te).join(" × ")+" · "+C(Mt[0],Mt[1])+" — "+C(Mt[2],Mt[3])+" +"+Oi(Mt[4]):"◇ "+O[m];return}const wt=h.plots[v][m];function Pt(et,Mt,O){return F(d,Mt,()=>bt(Xt=>Qo(Xt,v,m,et),O),et)}if(wt)if(v===1){rt.id="growing";const et=bi(wt);rt.textContent=pt(wt.id)+" · "+(et?C("盛开","In bloom"):Math.ceil((wt.due-Date.now())/1e3)+" s")+(wt.tended?C(" · 伙伴照料 −15 秒"," · Tended −15 s"):"");const Mt="+"+Oi(wt.id==="lily"?[0,3,1]:[2,1,1]);et?Pt("harvest",C("收获 ","Harvest ")+Mt,Mt):Pt("water",wt.water?C("已浇水","Watered"):C("浇水 −30 秒","Water −30 s"),C("嫩芽舒展开了。","The leaves unfurl.")).disabled=!!wt.water}else{const et=Oi(Fs[wt.id][3]);if(rt.textContent=pt(wt.id)+" · "+C("拖动或点空地移动","Drag or tap empty ground"),Nt(),v===0&&F(d,C("进屋","Enter"),()=>Z(m),"enter"),(St=wt.room)!=null&&St.some(Boolean)){rt.textContent+=C(" · 拆除前请收起家具"," · Remove furniture before reclaiming");return}Pt("store",C("拆回材料 ","Reclaim ")+et,"+"+et)}else{rt.textContent=D;for(const[et,[Mt,,,O]]of Object.entries(Fs)){if(Mt!==v)continue;const Xt=Pt(et,pt(et)+" · "+Oi(O),pt(et)+" ✧ "+C("已放置","Placed"));Xt.disabled=O.some((zt,Wt)=>h.bag[Wt]<zt)}}}function lt(){var Nt;if(o(E),E.clear(),b>=0){const wt=h.plots[0][b],Pt=new Ue;E.add(Pt),Jc(Pt,wt.id==="cottage"?"room":"tower");for(const Lt of[-2,2])r(Pt,16758384,1.7,1.68,.74).position.set(Lt,1.68,-2.72);(Nt=wt.room)==null||Nt.forEach((Lt,St)=>{if(!Lt)return;const et=new Ue;if(E.add(et),et.position.set(Lt.pos[0],0,Lt.pos[1]),et.rotation.y=(Lt.angle||0)*Math.PI/4,et.userData.handle=[0,St],Jc(et,Lt.id),Lt.id==="light"&&r(et,16764800,1.6,1.2,.76),St===m){const Mt=new de(new Pe(Vn[Lt.id][2],.025,6,32),new Ie({color:7929855}));Mt.rotation.x=Math.PI/2,Mt.position.y=.065,et.add(Mt)}});return}let q,$=null;const ft=wt=>(wt.userData.plot=$,q?(wt.position.sub(q.position),q.add(wt)):E.add(wt),wt),vt=(...wt)=>ft(s(...wt)),At=(wt,Pt,Lt,St,et,Mt)=>ft(n(new Fe(St,St*1.15,et,10),Mt,wt,Pt,Lt)),rt=16763765;h.plots.forEach((wt,Pt)=>wt.forEach((Lt,St)=>{const[et,Mt]=Hr(h,Pt,St);q=new Ue,E.add(q),q.position.set(et,0,Mt),q.rotation.y=((Lt==null?void 0:Lt.angle)||0)*Math.PI/4,Lt&&(q.userData.handle=[Pt,St]),$=[Pt,St];const O=h.plots[Pt][St],Xt=Pt===v&&St===m;if((Xt||!O&&v===Pt)&&(ft(n(new Pe([.87,.53,.52][Pt],Xt?.045:.015,5,32),Xt?8454143:rt,et,.09,Mt,!0)).rotation.x=Math.PI/2),!!O)if(Pt===0){const zt=O.id==="observatory",Wt=zt?1.82:1.16;At(et,Wt/2,Mt,.64,Wt,zt?5334686:11693157);for(const ie of[.1,Wt])At(et,ie,Mt,.71,.085,rt);if(zt)vt(.71,3575219,et,Wt,Mt).scale.y=1.03,ft(n(new Pe(.53,.035,6,28),rt,et,Wt+.69,Mt,!0)).rotation.z=.5;else for(let ie=0;ie<3;ie++)ft(n(new bn(1-.2*ie,.86,10),[4732788,8474777,13137308][ie],et,Wt+.39+ie*.33,Mt));vt(.095,rt,et,Wt+1.51,Mt,!0);const Ct=vt(.3,rt,et,.38,Mt+.62,!0);Ct.scale.set(.8,1.55,.4),r(Ct,rt,1.9,0,.8);for(const ie of[-.46,.46])vt(.11,rt,et+ie,Wt-.29,Mt+.46,!0)}else if(Pt===1){At(et,.08,Mt,.44,.17,9918068);const zt=bi(O),Wt=O.id==="lily",Ct=zt?.77:O.water?.52:.33;At(et,Ct/2,Mt,.04,Ct,6344864);for(const Kt of[-1,1])vt(.19,5952660,et+Kt*.15,.28,Mt).scale.set(1,.4,.52);const ie=Wt?16756191:8584683;if(zt)for(let Kt=0;Kt<6;Kt++){const N=Kt*Math.PI/3,T=vt(.138,ie,et+Math.cos(N)*.21,Ct+Math.sin(N)*.19,Mt,!0);T.scale.set(Wt?1.45:1,Wt?.72:1.55,.8),T.rotation.z=N}const kt=vt(.14,zt?rt:ie,et,Ct,Mt+.06,!0);zt&&r(kt,ie,1.7,0,.8)}else{const zt=O.id==="crystal";if(At(et,.54,Mt,.045,1.08,rt),vt(.08,16764531,et,.64,Mt+.16,!0).scale.set(.6,1.25,1.65),O.id==="chime"){At(et,1.16,Mt,.39,.09,rt);for(let Ct=-1;Ct<=1;Ct++)At(et+Ct*.23,.85,Mt,.034,.65-.17*Math.abs(Ct),8519679)}else{const Ct=zt?7728895:rt,ie=ft(n(zt?new Se(.37):new Xe(.253,12,8),Ct,et,1.13,Mt,!0));ie.scale.y=1.37,r(ie,Ct,2.25,0,.94)}}})),q=null,$=null;for(const wt of h.events)if(wt.which===2&&(ft(n(new Pe(.72,.032,6,40),rt,0,1.19,0,!0)).rotation.x=1.2),wt.which===1)for(let Pt=0;Pt<9;Pt++)vt(.044,16449400,Math.sin(Pt*2.4)*1.94,.6+.54*Math.sin(Pt),1.6+.5*Math.cos(Pt),!0);M=h.plots[1].map(wt=>+bi(wt)).join("")}it(),lt();const Tt=performance.now();function J(q){var At;const $=q.intersectObjects(E.children,!0).find(rt=>{var Nt;return((Nt=rt.object.parent)==null?void 0:Nt.userData.handle)||rt.object.userData.plot});if(!$){if(!g()||!(b>=0?(At=h.plots[0][b].room)==null?void 0:At[m]:h.plots[v][m]))return;const Nt=q.ray.intersectPlane(new Cn(new K(0,1,0),0),new K);if(!Nt)return;const wt=[Nt.x,Nt.z];if(!Qr(h,v,m,wt,b)){I(C("这里没有足够的空间","Not enough space here"));return}bt(Pt=>{var St;const Lt=b>=0?(St=Pt.plots[0][b].room)==null?void 0:St[m]:Pt.plots[v][m];return!Lt||!Qr(Pt,v,m,wt,b)?!1:(Lt.pos=wt,!0)},C("已移动","Moved"));return}const[ft,vt]=$.object.parent.userData.handle||$.object.userData.plot;if(y&&ft===0)return Z(vt);y=!1,v=ft,m=vt,it(),lt()}function tt(){const q=new Date().toDateString();if(!h.plots[0].some(Boolean)||h.daily===q||!c().length)return;const $=c()[0].name,ft=Sn(vt=>vt.daily===q||!vt.plots[0].some(Boolean)?!1:(vt.daily=q,vt.bag[1]++,vt.bag[2]++,!0));ft?(h=ft,it(),I(Te($)+C("分享星果，送来今日礼物 · 月露 +1 · 星砂 +1"," shared star fruit. Daily gift · Dew +1 · Dust +1"))):ft===!1&&I(w)}function Y(q,$){const ft=Math.floor(Math.max(0,q-Tt)/6e3)%4;if(ft===3)return;const vt=h.plots[ft],At=vt.flatMap((Lt,St)=>Lt?[St]:[]);if(!At.length)return;const rt=At[(ft===2?Math.floor($/2):$)%At.length],[Nt,wt]=Hr(h,ft,rt),Pt=(vt[rt].angle||0)*Math.PI/4;return ft===0?[Nt+Math.sin(Pt)*1.1+($%2?1:-1)*.42,.6,wt+Math.cos(Pt)*1.1]:[Nt+($%2?1:-1)*(.47+.2*Math.floor($/2)),ft===0?.62:1.3,wt+(ft===0?1.03:.35)]}function mt(q,$){if(k.active||b>=0)return;const ft=Math.floor(q/1e3);if(ft===S)return;S=ft;const vt=Math.max(0,q-Tt),At=c().map(Pt=>Pt.name),rt=Math.floor(vt/6e3)%4;if(!$&&At.length&&vt%6e3>1900&&rt<3){const Pt=h.plots[1].findIndex(Lt=>Lt&&!Lt.tended&&!bi(Lt));if(rt===1&&Pt>=0&&bt(Lt=>Qo(Lt,1,Pt,"tend"),Te(At[0])+C("帮花圃浇了水。"," watered the garden.")),!(rt===0&&vt<24e3&&$r(h)===1)&&!h.events.some(Lt=>Lt.which===rt)&&h.plots[rt].some(Lt=>Lt&&(rt!==1||bi(Lt)))&&(rt!==2||At.length>=2)){const Lt=go[rt];bt(St=>jc(St,rt,At),"✧ "+C(Lt[0],Lt[1])+" · "+C(Lt[2],Lt[3])+" +"+Oi(Lt[4]))}}M!==h.plots[1].map(Pt=>+bi(Pt)).join("")&&(lt(),it());const Nt=d.querySelector("#growing"),wt=h.plots[1][m];Nt&&wt&&!bi(wt)&&(Nt.textContent=Nt.textContent.replace(/\d+ s/,Math.ceil((wt.due-Date.now())/1e3)+" s"))}return{target:Y,update:mt,tap:J,feast:tt,drag:k,move(q){k.move(q,h)},refresh(q){h=q,it()},get editing(){return g()},get inside(){return b},get walking(){return y},get radius(){return hf(h)},get plots(){return h.plots},get cabin(){return h.plots[0][b]},walk(){y=!y,v=-1,it(),lt()},blocked(q,$){return h.plots[0].some((ft,vt)=>{if(!ft)return!1;const[At,rt]=Hr(h,0,vt);return Math.hypot(q-At,$-rt)<.88})}}}function Zx(i,t,e,n,s,r,o,a,c,l,u){const f=new rr,p=new ln(42,1,.1,80);f.background=new te(1381440),f.fog=new Ms(3154003,.036),f.add(new ar(16772863,8939770,2));const d=new gs(16772016,2.3);d.position.set(-4,7,4),f.add(d);const x=(Y,mt,q,$,ft,vt=!1)=>{const At=new de(Y,vt?new Ie({color:mt}):new fn({color:mt}));return At.position.set(q,$,ft),f.add(At),At},v=(Y,mt,q)=>x(new Fe(Y,Y*.92,.22,64),q,0,mt,0),m=(Y,mt,q,$,ft,vt)=>x(new Xe(Y,20,12),mt,q,$,ft,vt),h=16766615;v(4.4,-.32,5720451),v(4.3,-.15,3372407);for(const Y of[1.05,4.29])x(new Pe(Y,.035,6,80),h,0,.01,0,!0).rotation.x=Math.PI/2;const _=[f.children[2],f.children[3],f.children[5]];v(1,.01,3775424);const S=m(1.12,16770748,0,3,-5,!0);e(S,h,7,0,.88);for(const Y of[1.45,1.58])x(new Pe(Y,.014,6,80),h,0,3,-5,!0);for(const Y of f.children.slice(f.children.indexOf(S)))Y.userData.celestial=!0;const M=n(f,950,9,8,16769195,.08);for(let Y=0;Y<13;Y++){const mt=Y*.31-.3,q=Math.cos(mt)*3.82,$=-Math.sin(mt)*3.82,ft=.6+Y*7%5*.19;x(new Fe(.045,.11,ft),7753847,q,ft/2,$),m(.55,Y%2?9788065:3438978,q,ft,$).scale.y=1.3,m(.34,14323112,q-.28,ft+.32,$+.15)}const b=f.children.slice(f.children.indexOf(M)+1),y=m(.15,16756067,0,.65,0,!0);e(y,h,1.7,0,.95);for(let Y=0;Y<8;Y++){const mt=Y*Math.PI/4,q=m(.15,16754887,.38*Math.sin(mt),.29,.38*Math.cos(mt));q.scale.set(.85,.45,1.85),q.rotation.order="YXZ",q.rotation.y=mt,q.rotation.x=-.28}const g=new hs(new Se(.065),new Ie,160);f.add(g);for(let Y=0;Y<g.count;Y++){const mt=3.15+.88*Math.abs(Math.sin(Y*7));g.setMatrixAt(Y,new Ee().makeTranslation(mt*Math.cos(Y*2.4),.1+.09*Math.sin(Y),mt*Math.sin(Y*2.4))),g.setColorAt(Y,new te([16756703,16769689,9108462][Y%3]))}const E=f.children.slice(2);_.push(g);const D=document.createElement("div");D.id="haven",D.innerHTML='<h2>✧　月湾家园　✧</h2><div></div><section style="position:static;transform:none"><p aria-live="polite"></p><button>召集</button><button>星契组队</button><button>下一组</button><button>回馆</button></section>',i.append(D);const[w,I,F,A]=D.querySelectorAll("button"),H=D.querySelector("p"),z=ls(),B=sr(z),G=[...new Set([...B,...Object.keys(z.friends).filter(Y=>cn(Y,z).unlocked)])];let k=0,P=[],Z=0;const ut=Y=>Y.traverse(mt=>{var q,$;mt.isInstancedMesh&&mt.dispose(),(q=mt.geometry)==null||q.dispose(),($=mt.material)==null||$.dispose()});function pt(){for(const mt of P)f.remove(mt),ut(mt);P=G.slice(k,k+6).map(mt=>{const q=_s(mt,f,null,e,cn(mt,z));return q.name=mt,q.scale.setScalar(2.3),q});const Y=jo(B,z);D.querySelector("div").textContent=G.length+" 位居民　"+(Y?B.join(" × ")+" · "+Y.rank:"轻触星灵，听听它的心事"),H.textContent=P.length?P.map(mt=>mt.name).join("　"):"在两场梦里结识同一位伙伴，积累 5 ♥ 后入住",F.hidden=G.length<=6,w.hidden=!P.length,Vr(D)}pt();const bt=Kx({ui:D,note:H,world:f,make:x,orb:m,glow:e,dispose:ut,ping:r,pets:()=>P,routeWeek:u}),it=qx({world:f,cam:p,ui:D,room:i,keys:a,joy:c,reset:l,garden:bt,sun:d,stars:M,still:s,terrain:E,rim:_,woods:b,moon:S,make:x,note:H}),lt=Xx({ui:D,garden:bt,world:f,names:G,ping:r,reset:l,still:s,note:H});F.onclick=()=>{k=k+6>=G.length?0:k+6,pt()},w.onclick=()=>{Z=performance.now()+6500,r(784),H.textContent=P.map(Y=>Y.name).join("、")+"围在月泉边分享星果。",Vr(H),bt.feast()},I.onclick=()=>{o(),mf()},A.onclick=o;const Tt=new bl,J=new K;function tt(Y){return Tt.setFromCamera(new Vt(Y.clientX/innerWidth*2-1,1-Y.clientY/innerHeight*2),p),Tt}return{start(Y){var mt;bt.walking||(mt=bt.drag)==null||mt.start(tt(Y),bt.inside)},move(Y,mt,q,$){var ft;bt.walking?it.look(mt,q):$>=6&&((ft=bt.move)==null||ft.call(bt,tt(Y)))},finish(Y){var mt;(mt=bt.drag)==null||mt.finish(Y)},tap(Y){if(Tt.setFromCamera(new Vt(Y.clientX/innerWidth*2-1,1-Y.clientY/innerHeight*2),p),bt.editing&&bt.inside<0)return bt.tap(Tt);const mt=Tt.intersectObjects(P,!0)[0];if(!mt)return lt.tap(Tt)||bt.tap(Tt);let q=mt.object;for(;q.parent!==f;)q=q.parent;q.userData.happy=performance.now()+2e3,r(660);const $=P.find(vt=>vt!==q),ft=$&&jo([q.name,$.name],z);H.textContent=ft!=null&&ft.count?q.name+"「和"+$.name+"一起走过 "+ft.count+" 场梦了。下次去"+ft.site+"吧！」":q.name+"「"+cn(q.name,z).voice+"」",Vr(H),(bt.inside>=0||bt.walking)&&(H.textContent=Te(q.name)+" · "+it.activity(P.indexOf(q),performance.now())),$&&($.userData.happy=performance.now()+1500)},frame(Y){lt.update(),lt.active||bt.update(Y,Y<Z),it.frame(Y);const mt=s?0:Y*.001;y.position.y=.64+.08*Math.sin(mt*2),y.scale.setScalar(Y<Z?1.8:1),M.rotation.y=mt*.035,P.forEach((q,$)=>{const ft=Y<Z&&bt.inside<0,vt=Y<q.userData.happy,At=$*6.283/P.length+1.57+mt*.36,rt=(mt+$*.28)%24,Nt=rt>18&&!ft,wt=rt>11&&!Nt&&!ft,Pt=Nt?($%2?2:-2)+(Math.floor($/2)-1)*.55:wt?$%2?.57:-.57:Math.sin(At)*(ft?1.28:2.32),Lt=Nt?-.72+Math.floor($/2)*.44:wt?1.7-Math.floor($/2)*1.48:Math.cos(At)*(ft?1.28:2),St=(Nt?.42:1.02)+(vt?.65:0)+Math.sin(mt*(wt?6:2)+$)*.12,et=!ft&&(lt.target(q.name,Y)||it.routine($,Y)||bt.target(Y,$));q.scale.setScalar(bt.inside>=0?1.57:2.3),et&&bt.inside>=0&&(et[0]=fs.clamp(et[0],-2.6,2.6),et[2]=fs.clamp(et[2],-2.6,2.6)),q.position.lerp(et?J.set(et[0],et[1]+(vt?.65:0)+Math.sin(mt*2)*.08,et[2]):J.set(Pt,St,Lt),s||!q.userData.ready?1:.055),q.userData.ready=!0,q.rotation.y=wt||ft?-Math.sign(Pt)*1.12:Math.sin(At)*.36,et&&(q.rotation.y=$%2?-1:1),q.rotation.z=(et?et[1]<1:Nt)?1.02:Math.sin(mt*3+$)*.13}),t.render(f,p)},dispose(){lt.dispose(),it.dispose(),ut(f),D.remove()}}}function Jx(i,t,e,n){const s=document.createElement("div");s.id="quest",s.innerHTML='<div class="chapter"></div><button id="journey"></button><div id="choice" hidden><button>Keep</button><button>Release</button></div><div id="reply" role="status"></div>',i.append(s);const[r,o,a,c]=s.children,l=document.createElement("div");l.id="seal";const u=document.createElement("div");l.append(u);for(const m of t.symbols){const h=document.createElement("button");h.textContent=m,h.onclick=()=>{t.rune(m,e),v()},l.append(h)}const f=document.createElement("button");f.id="cast",f.onclick=()=>{n(),t.cast(e),v()},c.before(l,f);const p=(m,h)=>{h=Te(h),m.textContent!==h&&(m.textContent=h)},d=document.createElement("div");d.id="conversation",d.setAttribute("role","dialog"),i.append(d),d.hidden=!0;let x=null;const v=()=>{var S,M,b;const m=t.talk.current;if(m!==x&&(x=m,d.hidden=!m,i.classList.toggle("talking",!!m),d.replaceChildren(),m)){n(),t.stop();const y=document.createElement("strong"),g=document.createElement("p");y.textContent="✧　"+m.name+(m.rank?"　"+m.rank:""),g.textContent=m.line,d.append(y,g),m.options.forEach(([E],D)=>{const w=document.createElement("button");w.textContent=E,w.onclick=()=>{t.talk.current===m&&(e(620+D*100),t.talk.choose(D),v())},d.append(w)}),Vr(d),d.scrollTop=0,d.querySelector("button").focus({preventScroll:!0})}if(m)return;const h=t.step;p(r,"✧ "+t.title+"　"+Math.min(t.index+1,t.steps.length)+" / "+t.steps.length);const _=t.talk.partner;if(f.hidden=!_||!h||t.nearby&&!t.locked||!t.locked&&t.guide,f.hidden||p(f,t.talk.pair?"♢ "+t.talk.pair.names.join(" × ")+" · "+(t.talk.pair.count>=3?"三术合一":t.talk.pair.name):"✧ "+t.talk.visitor+" · "+(t.locked?((S=_.form)==null?void 0:S.id)==="moon"?"月读解印":"点亮一纹":((M=_.form)==null?void 0:M.id)==="wind"?"乘风追踪":((b=_.form)==null?void 0:b.id)==="bloom"?"花域寻踪":"星术引路")),l.hidden=!t.locked,t.locked&&p(u,"Tap in order　"+t.code.map((y,g)=>g<t.progress?"✓":y).join("  ")),o.hidden=!h||t.locked,a.hidden=!!h||!!t.answer,h){const y=h.prompt;p(o,t.nearby?"✦ "+y+" · Act":t.guide?"Stop · "+y:"Go to "+h.label+"　"+t.distance),o.classList.toggle("ready",t.nearby)}p(c,t.message||(!h&&!t.answer?"Where should the starlight go?":"")),s.hidden=!!t.answer&&!t.message};return o.onclick=()=>{n(),t.act(e),v()},a.children[0].onclick=()=>{t.finish("keep",e),v()},a.children[1].onclick=()=>{t.finish("release",e),v()},{update:v,activate:()=>{o.hidden||o.click()}}}const $x=/小魔女|魔法师|巫师|女巫|星术师|王子|公主|女王|国王|小精灵|精灵|旅人|探险家|水手|妈妈|爸爸|奶奶|爷爷|朋友|同学|姐姐|妹妹|哥哥|弟弟|陌生人|小女孩|小男孩|老师|外婆|外公|伙伴|小孩|孩子/g,Qx=/[黑白橙橘金灰]?(?:色的?|小)?(?:狐狸|猫咪|猫(?!头鹰)|狗狗|狗|兔子|兔)/g,jx=/猫头鹰|夜枭|白鹿|小鹿|梅花鹿|鹿|鲸鱼|鲸|海豚/g,t_=/跳舞|起舞|旋转|挥手|招手|奔跑|跑步|追赶|追逐|逃跑|跳跃|蹦跳|跳起来|鞠躬|低头|哭泣|哭了|睡着|睡觉|打盹|躲藏|带路|跟随|点头|唱歌|飞翔|飞舞|飞行|飞起来/g,e_=/(?:没有|并没有|并未|并不|不会|没|别|不再|从未|不是|不想|不敢|无法|不能|不)(?:一只|一个|在|再|任何|看到|看见|正在|了|地)*$/,Za=i=>{var t;return((t=i.match(/猫头鹰|狐狸|猫|狗|兔|鹿|鲸|海豚/))==null?void 0:t[0])||i};function n_(i){var v,m;const t=i.replace(/(?:没有|没|并无|不存在|未曾)(?:看见|看到|遇到|遇见|出现)?(?:一只|一个|任何|了)?(?:猫头鹰|白鹿|小鹿|鹿|白狐狸|狐狸|小猫|猫|狗|兔子|鲸鱼|灯塔|城堡|木屋|神社|下雨|下雪|妈妈|爸爸|妹妹|哥哥)/g,""),e=[...new Set(t.match($x)||[])].slice(0,4),n=[...new Set(t.match(Qx)||[])].slice(0,3),s=[...e,...n,...t.match(jx)||[]].sort((h,_)=>_.length-h.length),r=new RegExp([...s,"我们","我","她","他","它"].join("|"),"g"),o=new Map;let a=[],c,l;for(const h of t.split(/[，。！？、；,!?\n]|然后|接着|后来|最后|随后/)){const _=[...h.matchAll(r),...h.matchAll(t_)].sort((M,b)=>M.index-b.index);let S=-1;for(const M of _){const b=M[0],y=h.slice(0,M.index);if(!e_.test(y))if(s.includes(b)||/^(我|我们|他|她|它)$/.test(b)){let g=b;if(b==="它"&&(g=l),(b==="他"||b==="她")&&(g=c),e.includes(g)?c=g:s.includes(g)&&(l=g),b==="我们"){a=e;continue}if(!g)continue;a=S>=0&&/^(和|与|跟|还有)$/.test(h.slice(S,M.index))?[...a,g]:[g],S=M.index+b.length}else for(const g of a){if(g==="我")continue;const E=Za(g);o.has(E)||o.set(E,[]),o.get(E).push(b)}}}const u=/丢失|遗失|弄丢|丢了|找不到|寻找|找回|搜寻|藏着|藏起/.test(t),f=/迷路|受伤|走散|被困|害怕|哭泣|救出|救了|救下/.test(t),p=(v=t.match(/钥匙|项链|花束|戒指|贝壳|羽毛|信封|[一封]信(?!号)|宝石|星星|月亮|灯笼|提灯|愿灯|水晶|铃铛|蝴蝶|花瓣/))==null?void 0:v[0],d=p!=null&&p.endsWith("信")?"信笺":p||(f?"暖光":"星砂"),x=(m=t.match(/(?:交给|还给|送给|递给|送到|给了)(?:了)?([^，。！？]{1,12})/))==null?void 0:m[1];return{text:t,people:e,animals:n,actions:o,action:h=>{var _;return((_=o.get(Za(h)))==null?void 0:_.join(" "))||""},lost:u,rescue:f,item:d,gift:p,recipient:x}}const Jo={星角鹿:/白鹿|小鹿|鹿/,月光猫头鹰:/猫头鹰|夜枭/,星鲸:/鲸鱼|鲸|海豚|鱼/,朱砂鸟居:/神社|鸟居|古寺|寺庙|樱花/,引航灯塔:/灯塔|海岸|海边|海岛|航海/,松林小屋:/木屋|雪夜|雪村|小屋|山村|风车/,星塔:/城堡|宫殿|塔楼|城市|小镇/,愿灯:/提灯|灯笼|愿灯|一盏/,星瓶:/星瓶|花瓶|魔法瓶/};function i_(i,t,e){var v,m;const{text:n,item:s,lost:r,rescue:o,recipient:a}=i,c=[],l=[],u=new Set;for(const h of t){const{name:_}=h;if(u.has(_))continue;u.add(_);const S=n.search(Jo[_]||_);if(S<0)continue;const M=/鸟居|灯塔|小屋|星塔|愿灯|星瓶/.test(_),b=_==="松林小屋"?((v=n.match(/小屋|木屋|风车/))==null?void 0:v[0])||"木屋":_==="引航灯塔"?"灯塔":_==="朱砂鸟居"?n.includes("神社")?"神社":"鸟居":Jo[_]?n.match(Jo[_])[0]:_,y=i.action(_),g=M?/灯|塔/.test(_)?"点亮":b==="风车"?"转动":/小屋/.test(_)?"敲门":"唤醒":o?"安抚":/睡/.test(y)?"轻唤":/跳舞|起舞/.test(y)?"共舞":/挥手|招手/.test(y)?"挥手":"结伴",E={at:S,target:h,label:b,verb:g,kind:M?"place":"meet"};(M?l:c).push(E)}c.sort((h,_)=>h.at-_.at),l.sort((h,_)=>h.at-_.at);const f=a&&c.find(h=>a.includes(h.label)||a.includes(Za(h.label))),p=c.filter(h=>h!==f).slice(0,2),d={kind:"collect",label:s,verb:r?"找回":"拾取",at:i.gift?n.indexOf(i.gift):1/0};if(p.push(d),l.length&&p.push(...l.slice(0,2)),p.sort((h,_)=>h.at-_.at),o&&l.length&&c.length&&!f){const h=l[l.length-1],_=p.indexOf(h);_>=0&&p.splice(_,1),p.push({...h,verb:"护送至"})}f?p.push({...f,kind:"give",verb:"交给"}):r&&c.length&&!o&&p.push({...c[0],kind:"give",verb:"归还"}),(p.length===1||s==="钥匙"||e||/穿过|追逐|带路|跟着|逃离/.test(n))&&p.splice(p.at(-1).kind==="give"?p.length-1:p.length,0,{kind:"cross",label:e?"云上星环":"回声之门",verb:s==="钥匙"?"解锁":"穿过"});const x=f?s+"的归途":o?"迷途相遇":r?"失落的"+s:e?"逐风之旅":l.length?l[0].label+"之约":c.length?c[0].label+"的邀请":"拾光之旅";for(const h of p){const{verb:_,label:S}=h;h.prompt={归还:"把"+s+"还给"+S,共舞:"与"+S+"共舞",结伴:"邀请"+S+"同行",挥手:"向"+S+"挥手",敲门:"敲响"+S+"的门",护送至:"护送"+((m=c[0])==null?void 0:m.label)+"到"+S}[_]||_+S}return{title:x,steps:p}}function s_(i,t,e){var G,k;const{text:n,item:s}=t,o=((G=e.find(P=>P.kind==="place"))==null?void 0:G.label)||(/海|鲸/.test(n)?"潮汐深处":/森林|树/.test(n)?"林间":"夜空"),[a,c,l]=/雪|冬/.test(n)?["雪中火种","积雪下面，有一团火一直没有熄灭。","❄"]:/海|船|鲸/.test(n)?["潮汐贝壳","退潮的时候，有只贝壳叫了你的名字。","≈"]:/花|神社|鹿/.test(n)?["月下花种","有一颗种子只在月光下发芽。","❀"]:["迷途星核","有颗星星一直找不到回家的路。","✦"],u=((k=e.find(P=>P.kind==="meet"||P.kind==="give"))==null?void 0:k.label)||"守梦人";function f(P){return/狐/.test(P)?"嘘，听听我尾巴上的铃声。":/鹿/.test(P)?"我角上的光，能照见藏起来的路。":/猫头鹰/.test(P)?"咕，我在树梢看见了另一条路。":/猫/.test(P)?"喵，月亮把秘密藏在了爪印里。":/狗/.test(P)?"汪！我闻到一条熟悉的小路。":/兔/.test(P)?"我的耳朵听见了地下的回声。":/鲸/.test(P)?"跟着我的歌声，别怕深水。":/奶奶|外婆|妈妈/.test(P)?"慢些走，我还记得你小时候的愿望。":/妹妹|弟弟/.test(P)?"你终于来了！我想给你看个秘密。":"我在"+o+"等你很久了。"}const p=t.rescue?"我一路走到这里，却找不到回去的路。":t.lost?"我知道"+s+"掉在哪里了。":/伤心|难过|孤独|哭/.test(n)?"你不用一个人走完这段路。":"你也听见那阵回声了吗？",d=e.find(P=>["meet","give"].includes(P.kind))||e[0],x=[],v=new Set,m=gf(i),h=m?jo(sr()):null,_=e.filter(P=>P.kind==="meet"||P.kind==="give").map(P=>P.label).find(P=>{var Z;return(Z=xo(i,P))==null?void 0:Z.memories.some(ut=>ut.id!==i.id)}),S=m||_,M=S&&xo(i,S),b=M==null?void 0:M.memories.find(P=>P.id!==i.id),y=m?M??cn(m):null,g=y==null?void 0:y.form,E=m&&b;function D(P,Z){const ut=xo(i,P);return ut?ut.line+" "+Z:Z}let w="direct",I=null;function F(P,Z,ut){const pt=cn(P);I={name:P,line:Z,options:ut,rank:i.id==="SKY"||P==="守梦人"?"":pt.rank+" ♥ "+pt.score}}function A(P,Z){const ut=P.label;if(P===d)F(u,D(u,f(u)+p),[["一起继续走",Z],["问起另一条路",()=>{F(u,c+" 如果绕道去找它，你愿意吗？",[["去找"+a,()=>{w="detour",e.splice(e.indexOf(P)+1,0,{kind:"secret",label:a,verb:"探查",prompt:"探查"+a}),Z()}],["先完成约定",Z]])}]]),b&&I.options.push([E?"✦ 与"+S+"缔结星契":"✧ 追寻"+S+"的旧梦",()=>{F(S,M.line+" 那场梦留下了一盏灯。我们把它带来吧。",[["接起两场梦",()=>{w=E?"pact":"memory",e.splice(e.indexOf(P)+1,0,{kind:"beacon",label:"旧梦之灯",prompt:"唤回《"+b.title+"》",memory:!0}),Z()}],["留在此刻",Z]])}]),g&&I.options.push(["✦ "+S+" · "+g.site,()=>{e.splice(e.indexOf(P)+1,0,{kind:"beacon",trial:!0,label:g.site,prompt:"与"+S+"探查"+g.site}),Z()}]),h!=null&&h.count&&I.options.push(["♢ 双人秘境 · "+h.site,()=>{e.splice(e.indexOf(P)+1,0,{kind:"beacon",duo:!0,label:h.site,prompt:h.action}),Z()}]);else if(P.duo)F(m,h.line,[["听听"+h.names[1]+"的想法",()=>F(h.names[1],h.reply,[[h.action,()=>{w="duet",Z()}],["留待下次",Z]])]]);else if(P.trial){const pt=()=>F(S,y.voice+" 《"+b.title+"》的光落在这里。"+g.story,[[g.answers[0],()=>{w="trial",Z()}],[g.answers[1],()=>F(S,"光慢慢暗了下去。要不要再试一次？",[["再试一次",pt],["让它安睡",Z]])]]);pt()}else if(P.memory)F(S,(b.gift?"你送的"+b.gift:"那束星光")+"还在。要把它带到下一场梦吗？",[["一起守护它",Z],["把光送回过去",()=>{w=E?"homecoming":"echo",Z()}]]);else if(P.kind==="secret")F(u,"它在你手心里发亮。你想把这点光留给谁？",[["送给"+u,()=>{w="bond",zs(i,u,"gift",a),Z()}],["让它照亮"+o,()=>{w="beacon",e.splice(e.indexOf(P)+1,0,{kind:"beacon",label:"许愿台",prompt:"在许愿台点灯"}),Z()}]]);else if(P.kind==="meet"||P.kind==="give"){const pt=P.kind==="give";F(ut,pt?"这是给我的"+s+"吗？我还以为再也见不到它了。":f(ut)+"要我陪你走一段吗？",[[pt?"把它交给你":"请跟我来",Z],["说起"+u,()=>F(ut,(w==="bond"?"我认得那束光。":"原来你们遇见了。")+"我会在这里留一盏灯。",[["点亮约定之灯",()=>{e.splice(e.indexOf(P)+1,0,{kind:"beacon",label:"约定之灯",prompt:"点亮约定之灯"}),Z()}]])]])}else Z()}function H(P,Z){I||F(P,D(P,f(P)),[["下一步去哪儿？",()=>F(P,Z?"去找"+Z.label+"吧。青色星芒会指路。":"你的故事已经走到尽头，下次也许会不同。",[["谢谢你",()=>{}]])],["晚点见",()=>{}]])}function z(P){const Z=I==null?void 0:I.options[P];if(!Z)return;const ut=_f(I.name);zs(i,ut,"choice",Z[0]),I.main&&v.add(ut),I.main&&x.push(I.name+" · "+Z[0]),I=null,Z[1]()}function B(P){if(w==="duet")return{named:h.ends[P?0:1],ending:h.names.join("和")+"在"+h.site+"一同"+h.action+"。"+(P?"你把这段回忆带回了伙伴家园。":"它化作星光，为后来的人指路。"),choices:x.slice()};if(w==="trial")return{named:(y.master?"星耀 · ":"")+g.ending[P?0:1],ending:S+"与你唤醒了"+g.site+"。"+g.result[P?0:1]+(y.master?" 从此，两场梦之间多了一扇只有你们能打开的星门。":""),choices:x.slice()};if(b&&["memory","pact","homecoming","echo"].includes(w))return{named:{memory:["昨日来信","隔梦相望"],echo:["回声邮局","逆流的星"],pact:["双梦守望者","并翼星河"],homecoming:["归途灯塔","穿梦信使"]}[w][P?0:1],ending:S+(["homecoming","echo"].includes(w)?"把灯送回了《"+b.title+"》。":"把《"+b.title+"》的灯带到了这里。")+(P?"两场梦在瓶中相连。":"天上多了一道星桥。"),choices:x.slice(),source:b.id};const Z=w==="bond"?P?"掌心的约定":"两颗同行星":w==="beacon"?P?"不灭的灯":"星河归途":P?"瓶底留光":"夜空来信",ut=w==="bond"?u+"收下了"+a+"，"+(P?"把一半光藏进了你的口袋。":"你们的影子化作并肩的双星。"):w==="beacon"?o+(P?"从此有了一盏永不熄灭的灯。":"亮起了一条通向银河的小路。"):u+(P?"在瓶底留下一枚印记。":"抬头看着光点飞回星空。");return{named:Z,ending:ut,choices:x.slice()}}return{visitor:m,pair:h,partner:y,complete(P){var ut;const Z=[];if(m&&v.add(m),h){v.add(h.names[1]);const pt=xf(h,i);Z.push(pt?"双人同行 "+pt+" 场 · "+h.site:"小队羁绊未保存")}for(const pt of v){if(pt==="守梦人"||i.id==="SKY")continue;if(!zs(i,pt,"finish",P.named)){Z.push("羁绊未保存");continue}const bt=cn(pt);Z.push(pt+" ♥ "+bt.score+(bt.unlocked?pt===m||pt===(h==null?void 0:h.names[1])?" · "+bt.stage+(((ut=bt.form)==null?void 0:ut.name)||""):" · 可邀请同行":""))}return Z.join("　")},get current(){return I},get branch(){return w},sign:l,begin(P,Z){A(P,Z),I&&P!==d&&["give","meet"].includes(P.kind)&&(I.line=D(I.name,I.line)),I&&(I.main=!0)},chat:H,choose(P){const Z=I==null?void 0:I.main;z(P),Z&&I&&(I.main=!0)},ending:B}}const Us=Math.PI*2;function r_({d:i,story:t,art:e,scene:n,group:s,put:r,shape:o,glow:a,sparks:c,heights:l,flying:u,gold:f,white:p,burst:d}){const{title:x,steps:v}=i_(t,e.targets,u),m=s_(i,t,v),h=m.visitor?_s(m.visitor,n,e,a,m.partner):null,_=m.pair,S=_==null?void 0:_.names[1],M=S&&cn(S),b=S&&_s(S,n,e,a,M),y=(j,ct)=>{var V,W,X;return((W=(V=m.partner)==null?void 0:V.form)==null?void 0:W.id)===j||((X=M==null?void 0:M.form)==null?void 0:X.id)===j||(_==null?void 0:_.index)===ct||(_==null?void 0:_.count)>=3},g=y("wind",0),E=y("moon",1),D=y("bloom",2);let w=null;function I(j){if(!(!h||!O()||m.current)){if(w=O(),zs(i,m.visitor,"skill",!0),S&&zs(i,S,"skill",!0),j(880),Ct){const ct=E?zt.length:1;for(let V=0;V<ct&&Ct;V++)kt(zt[Wt],j);return}St=!At,Nt=_?_.names.join(" × ")+" · "+_.name+" · "+(_.count>=3?"三术合一":_.power):m.visitor+"「"+m.partner.voice+"」",wt=Pt+2300}}const F=new Ie({color:8911615}),A=s(n),H=s(n),z=s(n),B=(j,ct,V,W)=>r(j,new de(new Pe(ct,V,6,40),W)),G=new Se(1),k=new sn,{item:P}=t;if(P==="钥匙"){B(A,.16,.037,f).position.y=.2,o(A,k,f,0,-.16,0,.052,.46,.052);for(const j of[-.34,-.21])o(A,k,f,.078,j,0,.15,.044,.052);A.rotation.z=-.54}else if(/信/.test(P)){o(A,k,p,0,0,0,.65,.4,.06);for(const j of[-1,1])o(A,k,f,j*.152,.082,.04,.364,.019,.014).rotation.z=j*.58;o(A,G,F,0,0,.06,.091)}else if(/星|光|砂/.test(P))for(let j=0;j<5;j++){const ct=Us*j/5;o(A,G,f,.149*Math.sin(ct),.149*Math.cos(ct),0,.14,.24,.116).rotation.z=-ct}else if(/花|蝶|贝壳|羽毛/.test(P)){const j=new Ie({color:16759271});for(let ct=0;ct<7;ct++){const V=Us*ct/7;o(A,G,j,.15*Math.sin(V),.15*Math.cos(V),0,.109,.192,.074).rotation.z=-V}o(A,G,f,0,0,.07,.133)}else B(A,.31,.019,f),o(A,G,F,0,0,0,.18,.28,.18);a(A,5372666,1.83,0,.94),B(H,1.46,.037,F),B(H,1.56,.018,f);for(let j=0;j<10;j++){const ct=Us*j/10;o(H,G,p,Math.sin(ct)*1.51,Math.cos(ct)*1.51,0,.064,.143,.064).rotation.z=-ct}const Z=o(z,G,F,0,.35,0,.12,.24,.12);a(z,6160375,1.4,.35,.91),B(z,.42,.017,F).rotation.x=Math.PI/2;let ut=123;for(const j of i.id+i.text)ut=Math.imul(ut,31)+j.codePointAt(0)>>>0;const pt=()=>(ut=Math.imul(ut,1664525)+1013904223>>>0)/4294967296,bt=c(n,165,2.25,4.5,10027007,.14,pt);bt.visible=!1;const it=pt()>.5?1:-1;A.position.set(it*(1.1+pt()*1.45),0,-3-pt()*5),H.position.set(-it*(1.3+pt()*1.3),0,-8-pt()*4),H.rotation.y=it*.22;const lt=(j,ct)=>u?ct:l(j.x,j.z)+1.42,Tt=lt(A.position,6+pt()*3);H.position.y=lt(H.position,8+pt()*4);const J=s(n),tt=s(J),Y=new Ie({color:16750543});for(let j=0;j<8;j++){const ct=j*Us/8;o(tt,G,j%2?Y:f,.27*Math.sin(ct),.27*Math.cos(ct),0,.125,.29,.093).rotation.z=-ct}a(tt,16751324,2.5,0,.89);const mt=s(J);B(mt,.39,.024,f),o(mt,G,p,0,0,0,.22,.46,.22),a(mt,16764528,3,0,.93);const q=new K,$=new K,ft=new K;let vt=0,At=!1,rt="",Nt="",wt=0,Pt=0,Lt,St=!1,et=0;const Mt=new K,O=()=>v[vt],Xt=["☾","✦","❀"],zt=Array.from({length:3},()=>Xt[Math.floor(pt()*3)]);let Wt=0,Ct=!1;const ie=s(H);B(ie,.62,.043,f),o(ie,new Xe(.174,20,12),f,0,.12,0,1),o(ie,k,f,0,-.11,0,.16,.41,.13),ie.visible=P==="钥匙";function kt(j,ct){if(!(!Ct||!At)){if(j!==zt[Wt]){if(D&&w===O()){Nt="花冠护住了已点亮的星纹",wt=Pt+1800,ct(440);return}Wt=0,Nt="星纹熄灭了，按顺序再试一次",wt=Pt+1600,ct(262);return}Wt++,ct(540+Wt*112),Nt="",wt=0,Wt===zt.length&&(Ct=!1,ie.visible=!1,Kt(ct))}}function Kt(j){const ct=O();if(!(!ct||m.current)){if(!At){St=!St;return}if(St=!1,ct.kind==="cross"&&P==="钥匙"&&Wt<zt.length){Ct=!0,Nt="",wt=0;return}m.begin(ct,()=>N(ct,j))}}function N(j,ct){const V=j.target;V&&(V.reaction=Pt+2250),j.kind==="meet"?(Lt&&Lt!==V&&(Lt.arrived=Mt.clone()),Lt=V,Mt.copy(V.p.position),Nt=j.verb==="安抚"?j.label+"放松下来，跟上了你":j.label+"回应了你，与你同行"):j.kind==="secret"?(Nt=m.branch==="bond"?"伙伴接住了光，身边亮起一圈星尘。":"远处浮现了一座许愿台。",Lt&&m.branch==="bond"&&a(Lt.p,16751057,2.8,1,.85)):j.kind==="beacon"?(Nt="暖光穿过了整片夜空。",a(n,16758872,8,0,.9).position.copy(q)):j.kind==="give"?(Nt=j.label+"接过了"+P+"，向你点头",Lt===V&&(Lt=null)):j.kind==="collect"?Nt="你拾起了"+P:j.kind==="cross"?Nt="门后传来你自己的回声":(Nt=j.verb==="护送至"?"暖光照亮了归途，伙伴平安到家了":j.label+"亮起了引路的光",j.verb==="护送至"&&Lt&&(Lt.arrived=q.clone(),Lt.arrived.z+=1.45,Lt=null)),d(q,Pt),ct(550+vt*82),wt=Pt+2100,At=!1,vt++,J.visible=z.visible=A.visible=H.visible=!1}function T(j,ct){if(rt||O())return;rt=j==="keep"?"收藏":"放飞";const V={title:x,answer:rt,...m.ending(j==="keep"),route:v.map(xt=>xt.prompt)},{ending:W}=V;function X(xt){const L=xt.endings||[xt.adventure].filter(Boolean);xt.endings=[V,...L.filter(st=>(st.named||st.answer)!==V.named)],xt.adventure=V}X(i);let ot=!1;try{const xt="dream.v1."+i.id,L=localStorage.getItem(xt);if(L){const st=JSON.parse(L);st.text===i.text&&(X(st),i.endings=st.endings,localStorage.setItem(xt,JSON.stringify(st)),ot=!0)}}catch{}Nt=[ta(i,"end"),W+(ot?" 已写入档案 ":"")+m.complete(V)].filter(Boolean).join("　"),wt=Pt+6500,et=Pt,ct(1174),bt.position.copy($),bt.position.y-=1.3,bt.visible=!0}function at(j,ct,V,W){Pt=V,b==null||b(ct,W,j,!!O()&&w===O(),q,-1),h==null||h(ct,W,j,!!O()&&w===O(),q),$.copy(ct);const X=O();for(const Q of e.targets)if(Q.arrived){const{x:gt,z:Et}=Q.arrived;Q.p.position.set(gt,l(gt,Et),Et),Q.p.rotation.y=.12*Math.sin(j)}if(Lt&&(X==null?void 0:X.kind)==="give"&&X.target===Lt&&(Lt.arrived=Mt.clone(),Lt=null),Lt){const Q=innerWidth<600,gt=Q?.75:1.1,Et=Q?3.6:2.4,It=ft.set(ct.x-gt*Math.cos(W)-Et*Math.sin(W),0,ct.z+gt*Math.sin(W)-Et*Math.cos(W)),ht=j>0,Ft=ht?Math.min(1,(V-(Lt.last||V))*.004):1;Lt.last=V,Mt.lerp(It,Ft);const Bt=Lt.p,Dt=/鲸|猫头鹰/.test(Lt.name);Bt.position.set(Mt.x,(u?ct.y-(Dt?-.32:1.08):l(Mt.x,Mt.z)+(Dt?2.24:0))+(ht?.08*Math.abs(Math.sin(j*6)):0),Mt.z),Bt.rotation.y=W+.34*Math.sin(j*2),Dt&&/鲸/.test(Lt.name)&&Bt.scale.setScalar(.37)}if(bt.visible){const Q=(V-et)/4400;bt.rotation.y=j*.85,bt.material.opacity=Math.max(0,1-Q),rt==="放飞"&&j?bt.position.y=$.y-1.3+5*Q:bt.scale.setScalar(1-.68*Math.min(Q,1)),Q>=1&&(bt.visible=!1)}if(z.visible=!!X,A.visible=(X==null?void 0:X.kind)==="collect",H.visible=(X==null?void 0:X.kind)==="cross",J.visible=(X==null?void 0:X.kind)==="secret"||(X==null?void 0:X.kind)==="beacon",!X)return;if(J.visible){const Q=X.kind==="secret";tt.visible=Q,mt.visible=!Q,J.position.set(Q?-it*4:it*5,0,Q?6:-5),J.position.y=lt(J.position,Q?7:5)+.13*Math.sin(j*2),J.rotation.y=Math.atan2(ct.x-J.position.x,ct.z-J.position.z),tt.rotation.z=j*.55,q.copy(J.position)}else if(A.visible)A.position.y=Tt+.15*Math.sin(j*1.8),A.rotation.y=.76*Math.sin(j),q.copy(A.position);else if(H.visible)q.copy(H.position);else{const Q=X.target;q.copy(Q.p.position),X.kind==="place"?(q.y=lt(q,4.8),/星塔|灯塔|小屋/.test(Q.name)&&(q.z+=2.3)):/鲸|猫头鹰/.test(Q.name)||(q.y+=1.25)}z.position.copy(q),z.position.y+=X.kind==="cross"?1.86:A.visible?.66:.95,Z.position.y=.35+.11*Math.sin(j*3),z.rotation.y=j;const ot=q.x-ct.x,xt=q.z-ct.z,L=Math.hypot(ot,xt,u?q.y-ct.y:0);At=L<Rt.stopDistance+.46,H.visible&&P==="钥匙"&&(H.rotation.y=Math.atan2(-ot,-xt)),At?St=!1:Ct=!1;const st=Math.atan2(ot,-xt)+W,U="↑↗→↘↓↙←↖"[(Math.round(st*8/Us)%8+8)%8];Rt.distance=U+" "+Math.ceil(L)+" m"}const Rt={talk:m,frameSpeaker(j){var xt,L;z.visible=!1;const ct=(xt=m.current)==null?void 0:xt.name,V=e.targets.find(st=>st.name===ct)||((L=v.find(st=>st.label===ct))==null?void 0:L.target);if(!V)return;const W=V.p.position.clone();W.y+=V.spirit||/猫头鹰|鲸/.test(V.name)?0:/鹿/.test(V.name)?1.35:/猫|狗|兔|狐/.test(V.name)?1.05:1.35;const X=V.spirit?1.15:/鲸/.test(V.name)?6:j.aspect<.7?2.9:2.45,ot=/鲸/.test(V.name)?new K().subVectors(j.position,W):new K(0,0,1).applyQuaternion(V.p.quaternion);ot.y=0,ot.lengthSq()<.001&&(ot.z=1),ot.setLength(X),j.position.copy(W).add(ot),j.position.y+=.24,W.y-=X*.13,j.lookAt(W)},cast:I,get boost(){return St&&w===O()?g?(_==null?void 0:_.index)===0||(_==null?void 0:_.count)>=3?3:2:1.35:1},get stopDistance(){var j,ct;return D&&w===O()&&((j=O())==null?void 0:j.kind)!=="cross"?4:((ct=O())==null?void 0:ct.kind)==="cross"?P==="钥匙"?3.65:.65:2},title:x,steps:v,code:zt,symbols:Xt,rune:kt,get locked(){return Ct},get progress(){return Wt},update:at,act:Kt,finish:T,get destination(){return St?q:null},get guide(){return St},stop(){St=!1},get nearby(){return At},get step(){return O()},get index(){return vt},get answer(){return rt},get message(){return Pt<wt?Nt:""}};return Rt}const $o=Math.PI*2;function o_({scene:i,group:t,shape:e,ball:n,box:s,cone:r,ink:o,gold:a,white:c,heights:l,material:u,lit:f,glow:p,moving:d,rng:x,text:v,art:m,compact:h,batch:_,flying:S}){const M=A=>A.test(v),b=u(8009282),y=u(12987942),g=u(16772561),E=u(2184310),D=(A,H)=>t(i,A,l(A,H),H),w=(A,H,z,B,G,k,P,Z)=>e(A,s,H,z,B,G,k,P,Z),I=(A,H,z,B,G)=>{const k=new K(...z),P=new K(...B),Z=P.clone().sub(k),ut=k.lerp(P,.5);e(A,new Fe(.64,1,1,7),H,ut.x,ut.y,ut.z,G,Z.length(),G).quaternion.setFromUnitVectors(new K(0,1,0),Z.normalize())},F=M(/狐狸|猫咪|小狗|兔子/)?1.65:0;if(M(/鹿/)){const A=D(F,-1.45),H=m.register(A,"星角鹿"),z=u(M(/白鹿|雪鹿/)?16773858:13138759);e(A,n,z,0,.88,0,.34,.38,.61),e(A,n,z,0,1.19,.33,.235,.47,.233).rotation.x=.27;const B=t(A,0,1.57,.46);e(B,n,z,0,0,0,.33,.32,.34),e(B,n,g,0,-.108,.235,.207,.154,.183),e(B,n,o,0,-.066,.402,.076,.048,.04);for(const G of[-1,1]){e(B,n,z,G*.353,.154,0,.091,.205,.081).rotation.z=-G*.86,e(B,n,o,G*.168,.024,.282,.047,.067,.035),e(B,n,c,G*.16,.045,.31,.014);for(const Z of[-.33,.31])I(A,z,[.16*G,.07,Z],[.196*G,.88,Z],.069),e(A,n,o,G*.16,.066,Z,.075,.071,.09);for(let Z=0;Z<5;Z++)e(A,n,c,G*(.25+.056*Math.sin(Z*.79)),1+Z%2*.081,Z*.122-.26,.03);const k=[[G*.13,.2,0],[G*.23,.51,-.06],[G*.45,.68,-.1],[G*.52,.88,-.08]];for(let Z=1;Z<k.length;Z++)I(B,a,k[Z-1],k[Z],.046-Z*.006);I(B,a,k[1],[G*.17,.76,-.1],.023),I(B,a,k[2],[G*.36,.93,-.08],.021);const P=e(B,new Se(.048),a,...k[3],1,1.53,1);p(P,16761975,.61,0,.83)}d.push(G=>{A.rotation.y=-.42+.18*Math.sin(G),B.rotation.x=Math.sin(G*.82)*.11+H.energy*.48,B.rotation.z=.09*Math.sin(G*1.44),S&&(A.position.y=4+.2*Math.sin(G))})}if(M(/猫头鹰|夜枭/)){const A=t(i),H=m.register(A,"月光猫头鹰");e(A,n,b,0,0,0,.34,.435,.28),e(A,n,g,0,-.12,.1,.26,.29,.22);for(const z of[-1,1]){e(A,r,b,z*.205,.374,0,.139,.228,.13).rotation.z=-z*.33;for(const[G,k,P]of[[g,.194,.184],[a,.312,.109],[o,.365,.084],[c,.44,.019]])e(A,n,G,z*.14,.119,k,P);const B=t(A,z*.263,.022,0);for(let G=0;G<4;G++)e(B,n,G%2?E:b,z*(.21+G*.037),.04-G*.064,0,.288,.076,.08);d.push(G=>B.rotation.z=z*Math.sin(G*5)*.54)}e(A,r,a,0,.005,.366,.057,.152,.058).rotation.x=-2.93,d.push(z=>A.position.set(1+.58*Math.sin(z*.73),(S?5.6:2.14)+.21*Math.cos(z*1.5)+H.energy,-1.36))}if(M(/神社|鸟居|古寺|寺庙|樱花/)){const A=D(0,-6.8),H=m.register(A,"朱砂鸟居");for(const B of[-1,1]){w(A,y,2*B,2,0,.34,4.9,.35),w(A,o,2*B,.3,0,.44,1,.46),w(A,a,2*B,.82,0,.45,.075,.47),w(A,o,2*B,4.06,0,.69,.18,.6);for(let G=0;G<3;G++){const k=B*(1.34-G*.388);w(A,b,k,3.23,0,.023,.55,.023);const P=e(A,n,y,k,2.92,0,.165,.203,.165);e(A,n,a,k,2.731,0,.096,.041,.096),p(P,16750135,5,0,.89)}}w(A,y,0,3.55,0,5.64,.24,.22),w(A,y,0,4.33,0,6.16,.27,.48),w(A,o,0,4.53,0,6.7,.22,.71),w(A,b,0,3.97,.16,.58,.84,.13),e(A,new Se(.16),a,0,3.96,.26,1,1.55,.5);for(const B of[-1,1])w(A,o,B*3.39,4.62,0,.86,.21,.71).rotation.z=B*.24;const z=p(A,16756313,4,3.25,.25);d.push(B=>z.material.opacity=.19+.07*Math.sin(B)+H.energy*.62)}if(M(/灯塔|海岸|海边|海岛|航海/)){const A=D(4,-9),H=m.register(A,"引航灯塔");e(A,new nr(1),o,0,-.25,0,3,1.12,2.7);for(let k=0;k<6;k++)e(A,new Fe(1-(k+1)*.065,1-k*.065,1,16),k%2?g:y,0,k+1,0,1);e(A,new Fe(1,1,.2,16),E,0,6.55,0,1),e(A,new Fe(.58,.58,1,12),a,0,7.1,0,1),e(A,r,y,0,8,0,1,.95,1);for(let k=0;k<6;k++)w(A,o,.58*Math.sin(k*$o/6),7.1,.58*Math.cos(k*$o/6),.08,1.16,.08);const z=p(A,16767626,6,7,.9),B=t(A,0,7,0),G=e(B,r,new Ie({color:16772513,transparent:!0,opacity:.09,depthWrite:!1,blending:Zs}),0,0,6,1.5,12,1.5);G.rotation.x=-Math.PI/2,d.push(k=>{B.rotation.y=k*.59,z.material.opacity=.59+.32*Math.cos(k*.59)+H.energy})}if(M(/木屋|雪夜|雪村|小屋|山村|风车/)){const A=D(2.5,-6),H=m.register(A,"松林小屋");w(A,b,0,1,0,3.6,2.55,3);for(const B of[-1,1])w(A,M(/雪/)?g:E,B,2.75,0,2.7,.25,3.65).rotation.z=-B*.62,w(A,a,B*1.08,1.3,1.51,.72,.83,.06),w(A,b,B*1.08,1.3,1.56,.07,.85,.056),w(A,b,B*1.08,1.3,1.56,.74,.07,.056);e(A,new bn(2.53,1.39,4),b,0,2.78,0,1,1,.83).rotation.y=Math.PI/4,w(A,o,0,.74,1.536,.83,1.73,.09),w(A,b,1,3.31,0,.52,1.7,.62);const z=p(A,16758097,3,1.27,.62);if(z.position.z=1.64,d.push(B=>z.material.opacity=.46+.06*Math.sin(B*3)+H.energy),M(/风车/)){const B=t(A,0,3.03,1.96);for(let G=0;G<4;G++){const k=t(B);k.rotation.z=G*$o/4,w(k,b,0,1.31,0,.105,2.62,.1),w(k,g,.25,1.71,0,.44,1.65,.07)}e(B,n,a,0,0,.1,.23),d.push(G=>B.rotation.z=G*.48)}}if(M(/樱花|桃花|枫叶|秋天|落叶/)){const A=M(/枫叶|秋天|落叶/),H=f(A?16750139:16759519),z=Array.from({length:h?120:260},()=>[x()*22-11,x()*9,x()*22-11]),B=_(new vi(.052),H,z.length,(k,P)=>{k.position.set(...z[P]),k.scale.set(.82,1.44,.32),k.rotation.set(0,P*.23,P)}),G=new Qe;d.push(k=>{for(let P=0;P<B.count;P++){const[Z,ut,pt]=z[P];G.position.set(Z+.58*Math.sin(k+P),(ut+9-k*.57%9)%9,pt+.39*Math.cos(P+k)),G.rotation.set(k+P,P,k*.83+P),G.scale.set(.82,1.44,.32),G.updateMatrix(),B.setMatrixAt(P,G.matrix)}B.instanceMatrix.needsUpdate=!0})}}const a_=[{kind:"人物",name:"紫色星月礼裙，宽裙摆收腰",radii:[9,7,5,3,5,4],color:"紫",detail:"星月",finish:"绒毛"},{kind:"人物",name:"青色羽翼斗篷",radii:[8,1,3,6,4,2],color:"青",detail:"羽翼",finish:"金属"},{kind:"人物",name:"粉色荷花裙",radii:[9,7,5,3,5,4],color:"粉",detail:"花瓣",finish:"水晶"},{kind:"人物",name:"银色收腰长袍",radii:[9,7,5,3,5,4],color:"银",detail:"花瓣",finish:"金属"},{kind:"动物",name:"橙色狐狸，圆肚细颈",radii:[9,7,5,3,5,4],color:"橙",detail:"花瓣",finish:"金属"},{kind:"动物",name:"白色猫咪",radii:[9,7,5,3,5,4],color:"白",detail:"花瓣",finish:"金属"},{kind:"动物",name:"金色小狗",radii:[9,7,5,3,5,4],color:"金",detail:"花瓣",finish:"金属"},{kind:"动物",name:"银灰兔子",radii:[9,7,5,3,5,4],color:"银",detail:"花瓣",finish:"绒毛"},{kind:"建筑",name:"蓝色流线尖塔",radii:[9,6,4,3,2,1],color:"蓝",detail:"流苏",finish:"金属"},{kind:"建筑",name:"紫色洋葱圆顶",radii:[9,6,4,3,2,1],color:"紫",detail:"花瓣",finish:"金属"},{kind:"建筑",name:"青色宝塔飞檐",radii:[9,6,4,3,2,1],color:"青",detail:"花瓣",finish:"金属"},{kind:"建筑",name:"红色锥形钟楼",radii:[9,6,4,3,2,1],color:"红",detail:"花瓣",finish:"金属"},{kind:"物件",name:"金色流苏提灯",radii:[9,6,4,3,2,1],color:"金",detail:"流苏",finish:"金属"},{kind:"物件",name:"蓝水晶花瓶",radii:[9,7,5,3,5,4],color:"蓝",detail:"花瓣",finish:"水晶"},{kind:"物件",name:"粉色莲花灯",radii:[4,7,8,7,5,3],color:"粉",detail:"花瓣",finish:"金属"},{kind:"物件",name:"银色魔法瓶",radii:[9,7,5,3,5,4],color:"银",detail:"花瓣",finish:"金属"}];function l_(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new He;c.morphTargetsRelative=a;let l=0;for(let u=0;u<i.length;++u){const f=i[u];let p=0,d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const x in f.attributes){if(!n.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+x+'" attribute exists among all geometries, or in none of them.'),null;r[x]===void 0&&(r[x]=[]),r[x].push(f.attributes[x]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const x in f.morphAttributes){if(!s.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[x].length!==i[0].morphAttributes[x].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+x+'" morph attribute.'),null;o[x]===void 0&&(o[x]=[]),o[x].push(f.morphAttributes[x]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let x;if(e)x=f.index.count;else if(f.attributes.position!==void 0)x=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,x,u),l+=x}}if(e){let u=0;const f=[];for(let p=0;p<i.length;++p){const d=i[p].index;for(let x=0;x<d.count;++x)f.push(d.getX(x)+u);u+=i[p].attributes.position.count}c.setIndex(f)}for(const u in r){const f=$c(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,f)}for(const u in o){const f=o[u][0].length;if(f!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let p=0;p<f;++p){const d=[];for(let v=0;v<o[u].length;++v)d.push(o[u][v][p]);const x=$c(d);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(x)}}}return c}function $c(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){const u=i[l];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;const f=u.isInterleavedBufferAttribute?_n:u.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}const o=new t(r),a=new Un(o,e,n);let c=0;for(let l=0;l<i.length;++l){const u=i[l];if(u.isInterleavedBufferAttribute){const f=c/e;for(let p=0,d=u.count;p<d;p++)for(let x=0;x<e;x++){const v=u.getComponent(p,x);a.setComponent(p+f,x,v)}}else o.set(u.array,c);c+=u.count*e}return s!==void 0&&(a.gpuType=s),a}const c_=new Float64Array(1);new Int32Array(c_.buffer);const ss=Math.PI*2,u_={金:16759368,银:11782911,白:16774370,蓝:3565252,青:1617071,绿:5815156,紫:10247900,粉:15892648,红:12598352,橙:15429937,黑:2498617,棕:8737331};function ns(i,t,e,n,s,r=0,o=!1){const a=new ml(i.map((d,x)=>new Vt(d,t*x/(i.length-1)))),c=[],l=[],u=o?32:64,f=o?14:32;a.getPoints(f).forEach(({x:d,y:x},v)=>{for(let m=0;m<u;m++){const h=ss*m/u,_=e*d*(1+s*Math.cos(n*h+r*v/f));c.push(Math.cos(h)*_,x,Math.sin(h)*_);const S=v*u+m,M=v*u+(m+1)%u;v&&l.push(S-u,S,M,M,M-u,S-u)}});const p=new He;return p.setAttribute("position",new xe(c,3)),p.setIndex(l),p.computeVertexNormals(),p}function f_({scene:i,group:t,shape:e,put:n,ball:s,ink:r,white:o,gold:a,glow:c,moving:l,rng:u,text:f,heights:p,flying:d,compact:x}){const v=[],m=new fn({color:16762999,metalness:.52,roughness:.23,emissive:5580808}),h=(w,I=.44)=>new fn({color:w,roughness:I,side:Pn});function _(w,I=null){const F=a_.filter(z=>z.kind===w),A=F[I??Math.floor(u()*F.length)],H=new te(u_[A.color]).offsetHSL((u()-.5)*.045,0,0);return{...A,color:H,fold:6+Math.floor(u()*8),curve:A.radii.map(z=>z/9*(.91+u()*.18))}}const S=(w,I,F,A=m,H=.012)=>{const z=n(w,new de(new Pe(I,H,8,44),A),0,F);return z.rotation.x=Math.PI/2,z};function M(w,I,F,A){const H=new Fu(I.map(z=>new K(...z)));return n(w,new de(new _l(H,18,F,7),A))}function b(w,I){const F={p:w,name:I,energy:0};return v.push(F),F}function y(w,I){const F=/紫色|紫裙/.test(f)?0:/粉色/.test(f)?2:null,A=_("人物",F),{color:H,curve:z,fold:B}=A,G=/魔女|魔法师|巫师|女巫|星术师/.test(I),k=/公主|王子|国王|女王/.test(I),P=/探险家|旅人|水手/.test(I),Z=/精灵/.test(I);G&&H.set(5719725),k&&H.set(12337516),P&&H.set(3437690),Z&&H.set(4832412);const ut=h(H,A.finish==="金属"?.3:.56),pt=h(/奶奶|爷爷|老人/.test(I)?13222869:3482423),bt=h(16762777),it=h(16157831),lt=t(w,0,1.5,0),Tt=b(w,I);if(G){e(lt,s,ut,0,.263,-.04,.52,.052,.46),n(lt,new de(ns([1,.85,.57,.43,.2,.012],.67,.316,8,.04),ut),0,.245,-.04).rotation.z=.19,S(lt,.29,.348,m,.027),e(lt,new Se(.071),a,-.13,.916,-.04,1,1.62,1);const q=t(w,.58,.15,.18);e(q,new Fe(.025,.034,1.59,7),m,0,.72,0,1);const $=e(q,new Se(.13),a,0,1.64,0,1,1.55,1);c($,9559807,1.13,0,.82),l.push(ft=>{$.rotation.y=ft,q.position.y=.19+.06*Math.sin(ft*2)})}else if(k){S(lt,.235,.286,m,.039);for(let q=0;q<9;q++){const $=q*ss/9;e(lt,new bn(.076,.202,5),m,Math.sin($)*.23,.38,Math.cos($)*.23,1,q%3?1:1.47,1)}e(lt,new Se(.063),a,0,.352,.281,1,1.44,1)}else if(P)e(lt,s,ut,0,.222,0,.42,.044,.39),e(lt,s,ut,0,.281,0,.291,.164,.284),S(lt,.288,.301,m,.021),e(w,s,pt,0,.881,-.235,.308,.331,.183);else if(Z){for(const q of[-1,1])e(lt,s,bt,.294*q,.01,0,.064,.174,.064).rotation.z=-q*.95,e(lt,s,m,.357*q,.1,0,.022);S(lt,.24,.433,a,.012)}const J=[.44,.37,.275,.172,.196,.15].map((q,$)=>q*(.75+.32*z[$])),tt=.34+u()*.13;n(w,new de(ns(J,1.22-tt,1,B,.076,1.8),ut),0,tt),S(w,J[0],tt+.01,m,.019),S(w,J[3]+.012,tt+(1.22-tt)*.6,m,.029),e(w,s,bt,0,1.236,0,.093,.13,.092),e(lt,s,bt,0,0,0,.26,.274,.246),e(lt,s,pt,0,.066,-.068,.302,.285,.265);for(let q=-4;q<=4;q++){const $=q*.285;e(lt,s,pt,.232*Math.sin($),.184+.027*Math.sin(q),.218*Math.cos($),.077,.108+.03*Math.cos(q),.06).rotation.z=.39}const Y=[],mt=[];for(const q of[-1,1]){const $=q;e(lt,s,pt,$*.245,.01,.04,.062,.193,.11),e(lt,s,pt,$*.237,.221,-.086,.118,.118,.118),e(lt,s,m,$*.25,-.14,.106,.025,.047,.025),mt.push(e(lt,s,r,$*.103,.001,.226,.035,.05,.023)),e(lt,s,o,$*.095,.019,.246,.011),e(lt,s,it,$*.147,-.062,.196,.042,.019,.013),M(lt,[[.065*$,.079,.233],[.108*$,.091,.218],[.144*$,.078,.199]],.009,pt);const ft=t(w,$*.173,1.158,0);e(ft,s,ut,0,-.061,0,.107,.125,.107),e(ft,s,bt,0,-.279,0,.055,.185,.056),S(ft,.058,-.39,m,.011),e(ft,s,bt,0,-.47,0,.06,.083,.053),e(ft,s,bt,.044,-.455,.029,.03,.048,.026);const vt=t(w,$*.102,.57,0);e(vt,s,o,0,-.26,0,.075,.275,.077),e(vt,s,ut,0,-.504,.034,.094,.072,.139),e(vt,s,m,0,-.48,.144,.043,.027,.025),Y.push({arm:ft,leg:vt,sign:q});for(let At=0;At<5;At++){const rt=At*ss/5;e(lt,s,At%2?a:ut,$*.217+Math.cos(rt)*.042,.178+.043*Math.sin(rt),.186,.034,.032,.027)}}M(lt,[[-.039,-.084,.231],[0,-.097,.232],[.039,-.084,.231]],.007,h(11289675)),S(w,.171,1.202),e(w,new Se(.054),a,0,1.12,.202,1,1.4,1);for(let q=0;q<B;q++){const $=ss*q/B;e(w,new Se(.028),a,Math.sin($)*J[0],tt-.024,Math.cos($)*J[0],1,1.55,1)}if(Z||d||A.detail==="羽翼")for(const q of[-1,1])for(let $=0;$<6;$++){const ft=e(w,s,h($%2?16768957:16774655),q*(.38+$*.029),.83+$*.07,-.21,.085,.34+$*.036,.046);ft.rotation.z=q*(-1.99+$*.23)}return l.push(q=>{lt.rotation.z=.05*Math.sin(q*1.5)+Tt.energy*.26,lt.rotation.y=.12*Math.sin(q*.9),mt.forEach($=>$.scale.y=.05*(Math.cos(q*2+1.3)>.996?.14:1))}),{limbs:Y,state:Tt}}function g(w,I,F){const A=/狐/.test(w),H=/兔/.test(w),z=/狗|犬/.test(w),B=_("动物",A?0:z?2:H?3:1),G=h(/白/.test(w)?16774107:/黑/.test(w)?3156288:/橘|橙/.test(w)?14846526:B.color,.86),k=h(16773849),P=h(16160662),Z=[0,1.62,-.75][I],ut=[-1,-2.35,-3.76][I],pt=/睡|打盹/.test(F),bt=/跳|蹦/.test(F),it=/跑|追/.test(F),lt=t(i,Z,0,ut),Tt=t(lt,0,1.07,.05),J=b(lt,w);n(lt,new de(ns(B.curve.map((Y,mt)=>[.24,.35,.37,.315,.24,.175][mt]*(.74+.42*Y)),.87,1,B.fold,.018),G),0,.06),e(lt,s,k,0,.49,.256,.196,.314,.117),e(Tt,s,G,0,0,0,.468,.389,.394);for(const Y of[-1,1]){const mt=t(Tt,.305*Y,.235,0);mt.rotation.z=Y*(z?-2.78:-.26);const q=H?.75:z?.43:A?.405:.295;for(const $ of[!1,!0]){const ft=ns(z?[.65,1,.89,.03]:H?[.55,1,.79,.01]:[1,.81,.48,.01],q*($?.7:1),$?.091:.15,6,.016),vt=n(mt,new de(ft,$?P:G),0,.012,$?.082:0);vt.scale.z=.63}if(e(Tt,s,k,Y*.092,-.092,.344,.147,.104,.091),e(Tt,s,r,Y*.17,.019,.366,.068,.089,.04),e(Tt,s,o,Y*.154,.05,.402,.019),e(Tt,s,P,Y*.277,-.075,.313,.058,.026,.022),e(lt,s,k,Y*.19,.12,.29,.145,.105,.164),!z&&!H)for(let $=0;$<3;$++)M(Tt,[[Y*.148,-.1,.424],[Y*.33,-.098+$*.026,.419],[Y*.54,-.141+$*.06,.394]],.004,o)}e(Tt,s,r,0,-.058,.446,.05,.035,.034);const tt=t(lt,.227,.16,-.16);M(tt,[[0,0,0],[.31,.14,.01],[.49,.53,.01],[.37,.78,0]],A?.173:.083,G),e(tt,s,k,.37,.78,0,A?.169:.086),S(lt,.265,.743,m,.03),e(lt,s,a,0,.67,.298,.064),l.push(Y=>{lt.position.x=Z+(it?Math.sin(Y*1.8)*1.2:0),lt.position.z=ut+(it?Math.cos(Y*1.8)*.66:0),lt.position.y=(bt||it?Math.abs(Math.sin(Y*4))*(bt?.54:.14):0)+(d?4.24+.14*Math.sin(Y):p(lt.position.x,lt.position.z))+J.energy*.4,Tt.rotation.z=.091*Math.sin(Y*1.44)+J.energy*.36;const mt=pt?1-J.energy:0;Tt.rotation.x=mt*.56+J.energy*.21,lt.scale.y=1-mt*.41+Math.sin(Y*2)*.015,tt.rotation.z=Math.sin(Y*(z?6:2)+J.energy*3)*(.24+.52*J.energy),lt.rotation.y=.19*Math.sin(Y)})}function E(w,I,F,A){const H=t(i,w,p(w,I)-.24,I),z=_("建筑",A%4),B=.78+u()*.61,G=A%2?8:12,k=h(new te(6574474).lerp(z.color,.2)),P=h(z.color.clone().multiplyScalar(.6)),Z=new Fe(B,B*1.1,F,G);n(H,new de(Z,k),0,F/2);const ut=z.curve.map((J,tt)=>J*[1,.95,.72,.6,.44,.2][tt]+(A%4===1?Math.sin(tt*.63)*.35:0)),pt=F+B*2.14;n(H,new de(ns(ut,B*2.14,B*1.26,G,.056,0,x),P),0,F),e(H,new Se(.12),a,0,pt,0,1,2.8,1);const bt=[],it=[];for(let J=0;J<Math.floor(F);J++)for(let tt=0;tt<8;tt++){const Y=ss*(tt+.5)/8,mt=new dl(.105,.32,x?1:3,x?4:6);mt.translate(Math.sin(Y)*B*(1.075-J*.1/F),J+.6,Math.cos(Y)*B*(1.075-J*.1/F)),it.push(mt)}for(const J of[.36,F-.25,F,F+.12])bt.push(new Pe(B*(J<1?1.1:1.055),.041,x?4:6,x?18:32).rotateX(Math.PI/2).translate(0,J,0));for(const[J,tt]of[[bt,m],[it,a]])n(H,new de(l_(J),tt)),J.forEach(Y=>Y.dispose());const lt=b(H,"星塔"),Tt=c(H,16759648,2.9,pt,.46);l.push(J=>Tt.material.opacity=.38+.14*Math.sin(J+A)+lt.energy)}function D(){const w=_("物件",/灯/.test(f)?0:/花瓶/.test(f)?1:3),I=t(i,1.66,d?5.12:1.43,-.32),F=b(I,/灯/.test(f)?"愿灯":"星瓶"),A=new pd({color:w.color,emissive:w.color,emissiveIntensity:.42,roughness:.15,clearcoat:1,transparent:!0,opacity:.65,side:Pn});n(I,new de(ns(w.curve,.62,.31,w.fold,.145,2),A),0,-.31);for(const z of[-1,1])S(I,.31*w.curve[z<0?0:5],.31*z,m,.022);e(I,new Se(.119),a,0,0,0,1,1.65,1);const H=c(I,w.color,1.96,0,.65);M(I,[[-.14,.29,0],[-.17,.47,0],[0,.59,0],[.17,.47,0],[.14,.29,0]],.015,m);for(let z=0;z<6;z++){const B=ss*z/6,G=.3*w.curve[0];e(I,new Se(.04),m,G*Math.sin(B),-.38,G*Math.cos(B),1,2.5,1)}l.push(z=>{I.rotation.y=z*.63+F.energy*3,I.position.y=(d?5.1:1.42)+.095*Math.sin(z),H.material.opacity=.58+.21*Math.sin(z*2)+F.energy})}return{person:y,animal:g,tower:E,relic:D,register:b,targets:v}}const Ci=Math.PI*2;function h_(i,t,e,n,s=!1){const r=new rr,o=n_(i.text+vf(i.text)),a=o.text,c=i.plan,l=Mf(a,c),u=c?[...c.places,...c.objects,...c.events,c.mood,c.action,a].join(" "):a,f=V=>V.test(u),p=f(/樱花|桃花|秋天|枫叶|落叶/),d=f(/灯塔|海|鲸|船|潜水|游泳|沙滩|湖|水面|河流|水下|大水/),x=p||f(/鹿|神社|木屋|树|森|林|花|草|山|公园|猫|狗|兔|狐狸/),v=f(/雪|冰川|冬天/),m=f(/城|宫殿|塔楼|学校|街|楼|家|房|村|车站|小镇|教室/),h=l||f(/飞|云端|天空|宇宙|星空|太空/),_=f(/雨|风暴/),S=f(/落日|夕阳|晚霞|黄昏|日出|火焰/),M=f(/黑暗|害怕|逃|追赶|恐怖|噩梦|焦虑|紧张|恐惧|不安/),b=new te(p?"#ff97c9":S?"#ff9969":v?"#a6e9ff":M?"#da5985":i.hue),y=new te(p?"#ffaccb":S?"#ff9261":M?"#8e477e":x?"#81d8cb":d?"#68bfff":"#c28aff").lerp(b,.22),g=t()*30;r.fog=new Ms(y,.032);const E=V=>new fn({color:V,roughness:.62}),D=V=>new Ie({color:V});function w(V,W,X=0,ot=0,xt=0){return W.position.set(X,ot,xt),V.add(W),W}const I=(...V)=>w(V[0],new Ue,...V.slice(1)),F=new sn,A=new Xe(1,s?14:24,s?10:16),H=new nr(1),z=new bn(1,1,9);function B(V,W,X,ot,xt,L,st,U=st,Q=st){const gt=w(V,new de(W,X),ot,xt,L);return gt.scale.set(st,U,Q),gt}const G=D(16770976),k=D(16775137),P=E(1381938),Z=E(4405873),ut=E(v?13171455:2583668);r.add(new ar(16772863,10060478,1.22));const pt=w(r,new gs(16768693,2.35),-8,14,6);pt.castShadow=!0,Object.assign(pt.shadow.camera,{left:-16,right:16,bottom:-16,top:16,near:.3,far:45}),pt.shadow.camera.updateProjectionMatrix(),pt.shadow.mapSize.set(1024,1024),pt.shadow.normalBias=.026,pt.shadow.bias=-35e-5,w(r,new gs(b,2.25),4,4,-7);const bt=w(r,new Gu(16759399,0,5),0,0,0),it={value:0},lt=new Fn({side:un,depthWrite:!1,uniforms:{clock:it,base:{value:y},light:{value:b},seed:{value:g}},vertexShader:`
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
 }`}),Tt=B(r,new Xe(1,64,32),lt,0,0,0,54),J=n(r,4800,42,32,16775935,.14,t),tt=B(r,A,k,-5,8,-25,3.15);e(tt,b,4.8,0,.85);const Y=(V,W)=>d?0:Math.sin(V*.33+g)*Math.cos(W*.41)*.53+.25*Math.sin(W*.68+V*.15),mt=new gi(86,86,s?80:148,s?80:148);mt.rotateX(-Math.PI/2);const q=mt.attributes.position;for(let V=0;V<q.count;V++)q.setY(V,Y(q.getX(V),q.getZ(V)));mt.computeVertexNormals();const $=E(v?11131642:x?1393746:4206693),ft=new Fn({uniforms:{clock:it,base:{value:y}},vertexShader:`
 varying vec3 v;uniform float clock;void main(){v=position;v.y=.06*sin(v.x*1.7+clock)+.07*cos(v.z*2.-clock);gl_Position=projectionMatrix*modelViewMatrix*vec4(v,1.);}`,fragmentShader:`
 varying vec3 v;uniform float clock;uniform vec3 base;
 void main(){vec3 n=normalize(cameraPosition-v);float d=length(cameraPosition-v);
 float wave=sin(16.*v.z+clock+2.*sin(v.x*2.+clock+v.z)+sin(8.*v.x+v.z*9.)+sin(v.x*14.-v.z*17.+clock));
 float b=pow(max(dot(normalize(-n.xz),normalize(vec2(-5.,-25.)+vec2(wave*3.,0.))),0.),75.);
 vec3 col=mix(vec3(.006,.028,.115),base,.08+.042*wave+.56*exp(-.26*d)+smoothstep(4.,45.,d)*.9);
 col+=vec3(1.,.78,.55)*b*smoothstep(.25,1.,wave)*smoothstep(2.,12.,d);
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 }`});w(r,new de(mt,d?ft:$)).receiveShadow=!0;const vt=new Qe;function At(V,W,X,ot){const xt=w(r,new hs(V,W,s?Math.ceil(X*(X>800?.38:X>=120?.73:1)):X));for(let L=0;L<X;L++)ot(vt,L),vt.updateMatrix(),L<xt.count&&xt.setMatrixAt(L,vt.matrix);return xt}At(z,Z,64,(V,W)=>{const X=W*Ci/64,ot=26+t()*10,xt=4+t()*12;V.position.set(Math.cos(X)*ot,-1,Math.sin(X)*ot),V.scale.set(4+t()*5,xt*2,6)});const rt=[];if(x||v||!d&&!m&&!h){for(let V=0;V<245;V++){const W=t()*46-23,X=t()*46-23;if(Math.abs(W)<3||Math.hypot(W,X-4)<5)continue;const ot=1+t()*4;p&&Math.abs(W)<3.2+.65*ot&&X>-12&&X<7||f(/木屋|风车|雪夜/)&&Math.hypot(W-2.5,X+6)<5||rt.push([W,Y(W,X)-.2,X,ot])}At(F,P,rt.length,(V,W)=>{const[X,ot,xt,L]=rt[W];V.position.set(X,ot+L*.26,xt),V.scale.set(.16,L*.9,.16)}),At(p?new nr(1):z,p?E(f(/枫叶|秋天|落叶/)?15297323:16753103):v?E(13493758):ut,rt.length*3,(V,W)=>{const[X,ot,xt,L]=rt[Math.floor(W/3)],st=W%3;V.position.set(X,ot+L*(.46+.22*st),xt),V.scale.setScalar(L*(.28-st*.045)),V.scale.y=L*.56,p&&(V.position.x+=Math.sin(W*3.7)*.38*L,V.position.y=ot+L*(.67+st*.13),V.scale.set(.37*L,.26*L,.34*L))})}const Nt=[],wt=[];let Pt=0;const Lt=f(/快乐|开心|温馨|温暖|喜悦|幸福|兴奋|愉悦/),St=f(/平静|宁静|安详|思念|想念|怀念/);Lt&&y.lerp(new te("#ffc584"),.42),St&&b.lerp(new te("#9fdfff"),.36);const et=[...o.people,...(c==null?void 0:c.people)||[]],Mt=f_({scene:r,group:I,shape:B,put:w,ball:A,ink:P,white:k,gold:G,glow:e,moving:Nt,rng:t,text:a,heights:Y,flying:l,compact:s});f(/灯笼|提灯|灯盏|魔法瓶|花瓶|水晶瓶|愿灯|一盏|神灯/)&&Mt.relic(),o_({scene:r,group:I,shape:B,ball:A,box:F,cone:z,ink:P,gold:G,white:k,heights:Y,material:E,lit:D,glow:e,moving:Nt,rng:t,text:a,art:Mt,compact:s,batch:At,flying:l});for(const[V,W]of[...new Set(et)].filter(X=>X&&!/^(无|自己|我|没有|未知)$/.test(X)).slice(0,4).entries()){const X=o.action(W),ot=/追逐|奔跑|跑步|追赶|逃跑/.test(X),xt=/跳舞|起舞|旋转/.test(X),L=/跳跃|蹦跳|跳起来/.test(X),st=/低头|鞠躬|哭|点头/.test(X),U=I(r),{limbs:Q,state:gt}=Mt.person(U,W);/小孩|孩子|小朋友/.test(W)&&U.scale.setScalar(.73);const Et=(V%2?1:-1)*((s?1.14:1.65)+Math.floor(V/2)*1.4),It=-1-V*.8;Nt.push(ht=>{const Ft=Math.sin(ht*(ot?7:2)+V),Bt=Et+(ot?1.5*Math.sin(ht):0);U.position.set(Bt,l?4.15+.32*Math.sin(ht+V):Y(Bt,It),It),(L||xt)&&(U.position.y+=Math.abs(Math.sin(ht*3.1))*(L?.46:.15)),U.rotation.x=st?.27+.22*Math.sin(ht*2.5):0,U.rotation.z=xt?.12*Math.sin(ht*3):0,U.rotation.y=xt?ht*1.5:-Et*.23;for(const{arm:Dt,leg:Qt,sign:ce}of Q)Dt.rotation.z=ce===1&&(/挥手|招手/.test(X)||gt.energy>.08)?2.54+.42*Math.sin(ht*5):ce*(l?1.42:xt?1.8+Ft*.55:.27),Dt.rotation.x=ce*Ft*(ot?.78:.1),Qt.rotation.x=-ce*Ft*(ot?.76:.09)}),e(U,16768407,1.3,1.25,.22)}if(l){for(let ot=0;ot<7;ot++){const xt=ot*Ci/7,L=I(r,Math.sin(xt)*12,5+Math.sin(xt*.5)*6,-Math.cos(xt)*12);L.rotation.y=-xt,wt.push(L);for(const st of[1.86,2.01])w(L,new de(new Pe(st,.022,8,80),st<2?G:k));for(let st=0;st<12;st++){const U=Ci*st/12,Q=B(L,new Se(.08),k,Math.sin(U)*1.935,Math.cos(U)*1.935,0,1,st%3?1:2.8,1);Q.rotation.z=-U,(!s||st%3===0)&&e(Q,b,.93,0,.63)}Nt.push(st=>L.rotation.z=st*.16+ot)}const V=D(16772863);V.transparent=!0,V.opacity=.062,V.depthWrite=!1;const W=Array.from({length:24},()=>[t()*44-22,1+t()*10,t()*44-22]);At(new Xe(1,9,6),V,120,(ot,xt)=>{const[L,st,U]=W[Math.floor(xt/5)];ot.position.set(L+xt%5-2,st+t()*.6,U+t()),ot.scale.set(1.3+t(),.5+t()*.48,1.2)});const X=I(r);for(let ot=0;ot<9;ot++){const xt=I(X,t()*11-5,6+t()*2,-7-t()*6);for(const L of[-1,1]){const st=I(xt);B(st,A,k,L*.21,0,0,.245,.025,.091),Nt.push(U=>st.rotation.z=L*(.26+.7*Math.sin(U*4+ot)))}}Nt.push(ot=>{X.rotation.y=ot*.12,X.position.y=Math.sin(ot*.6)*1.4})}if(f(/灯|思念|心愿|愿望|怀念|庙|古镇|节日|烟火|烟花/))for(let V=0;V<24;V++){const W=I(r,t()*26-13,0,t()*26-13),X=t()*7+2;B(W,new Fe(.17,.11,.39,8),G,0,0,0,1),B(W,F,P,0,-.2,0,.21,.022,.21),e(W,16750402,2.4,0,.7),Nt.push(ot=>W.position.y=X+Math.sin(ot*.54+V)*.64)}if(f(/火车|列车|地铁|车厢|铁轨/)){const V=I(r);for(let W=0;W<5;W++){const X=I(V,(W-2)*3,0,0);B(X,F,E(8926030),0,.91,0,2.92,1.35,1.4),B(X,F,P,0,1.6,0,3.01,.14,1.53);for(const ot of[-.95,0,.95])B(X,F,G,ot,1.12,0,.57,.48,1.42);for(const ot of[-.91,.91])B(X,A,P,ot,.27,0,.29,.29,.77)}Nt.push(W=>V.position.set((W*2+25)%50-25,l?5:.4,-6))}function O(V,W,X,ot){if(l&&Math.hypot(V,X-4)<6)return;const xt=I(r,V,W,X);B(xt,z,Z,0,-ot*.54,0,ot,ot*1.3,ot).rotation.z=Math.PI,B(xt,H,ut,0,0,0,ot*1.06,ot*.23,ot*1.06),Nt.push(L=>xt.position.y=W+.25*Math.sin(L*.5+V))}if(h||!x&&!m&&!d)for(let V=0;V<14;V++)O((t()-.5)*38,4+t()*8,(t()-.5)*36,.65+t()*1.8);if(m)for(let V=0;V<15;V++)Mt.tower((V%2?1:-1)*(4+t()*5),12-V*1.9,2+t()*6,V);if(f(/城堡|宫殿|古堡/)){Mt.tower(0,-15,9,0);for(const V of[-1,1])Mt.tower(V*2.1,-14,6,1)}if(f(/鲸|鱼|海豚/)){const V=I(r),W=Mt.register(V,"星鲸"),X=new fn({color:8709887,emissive:3579903,emissiveIntensity:.8});for(let U=0;U<54;U++){const Q=t()*3.45-1.75,gt=t()*2.4+.23,Et=Math.sqrt(1-(Q/2.35)**2);B(V,A,X,Q,.89*Et*Math.sin(gt),.939*Et*Math.cos(gt),.012+t()*.021)}const ot=n(V,200,1.62,.84,10087167,.091,t);ot.position.y=.26;const xt=E(3701428),L=E(12774906);B(V,A,xt,0,0,0,2.35,.88,.93),B(V,A,L,-.25,-.31,0,1.94,.61,.84),B(V,A,xt,1.95,.14,0,1.54,.42,.44).rotation.z=.23;const st=I(V,3.25,.49,0);for(const U of[-1,1])B(st,A,xt,.15,0,U*.66,.55,.12,1).rotation.y=U*.5,B(V,A,xt,.1,-.37,U*.99,.53,.14,.94).rotation.z=-.37,B(V,A,P,-1.34,-.08,U*.764,.089),B(V,A,k,-1.37,-.06,U*.84,.024);for(let U=0;U<16;U++)B(V,A,k,t()*2-1,.87,t()*.13-.065,.023);Nt.push(U=>{V.position.set(Math.sin(U*.23)*5,(l?5.4:2.48)+W.energy+Math.sin(U*.65)*.68,-4+Math.cos(U*.23)),V.rotation.set(.27,U*.23+.35,.1*Math.cos(U)),st.rotation.z=.36*Math.sin(2*U)})}if(o.animals.forEach((V,W)=>Mt.animal(V,W,o.action(V))),f(/船|帆/)){const V=I(r,-3.5,0,-4);B(V,H,Z,0,.1,0,1.4,.42,.64),B(V,F,P,0,1.24,0,.07,2.5,.07),B(V,z,k,.35,1.48,0,.74,1.88,.1),Nt.push(W=>V.rotation.z=.09*Math.sin(W))}if(!d&&!v&&(x||f(/花|草|花园/))){let W=function(){return new fn({color:16757983,emissive:7481687})};const V=Array.from({length:840},()=>{const X=t()*32-16,ot=t()*32-16;return[X,Y(X,ot),ot,.14+t()*.29]});At(new bn(.014,1,4),ut,V.length,(X,ot)=>{const[xt,L,st,U]=V[ot];X.position.set(xt,L+U*.48,st),X.scale.set(1,U,1)}),At(new vi(1),W(),V.length*5,(X,ot)=>{const[xt,L,st,U]=V[Math.floor(ot/5)],Q=ot*Ci/5;X.position.set(xt+Math.sin(Q)*.048,L+U,st+Math.cos(Q)*.048),X.scale.set(.036,.038,.064),X.rotation.set(-.38,Q,0,"YXZ")}),At(H,G,V.length,(X,ot)=>{const[xt,L,st,U]=V[ot];X.position.set(xt,L+U+.026,st),X.rotation.set(0,0,0),X.scale.setScalar(.032)}),At(new bn(1,1,3),ut,6200,X=>{const ot=t()*32-16,xt=t()*32-16,L=.06+t()*.23;X.position.set(ot,Y(ot,xt)+L*.4,xt),X.rotation.set(0,t()*Ci,.3),X.scale.set(.025,L,.024)})}const Xt=n(r,1700,26,13,_?11787519:16770202,v?.17:.092,t);(_||v)&&Nt.push(V=>{const W=Xt.geometry.attributes.position;for(let X=0;X<W.count;X++)W.setY(X,(X*1.618+13-V*(_?4:.67)%13)%13);W.needsUpdate=!0});const zt=i.text.split(/[，。！？、；,!?\n]+/).map(V=>V.trim()).filter(Boolean).flatMap(V=>V.match(/.{1,26}/gu)||[]).slice(0,8);zt.length||zt.push(i.title);function Wt(V){const W=w(V,new de(new Pe(.25,.009,8,36),G));W.rotation.x=.56}let Ct=null;const ie=zt.map((V,W)=>{const X=W*Ci/zt.length+.2,ot=6+W%3*2,xt=Math.sin(X)*ot,L=4-Math.cos(X)*ot,st=l?5+W%4*2.3:Y(xt,L)+1.35,U=B(r,new Se(.14),G,xt,st,L);return U.scale.set(1,1.75,1),e(U,16760160,1.25,0,1),Wt(U),Nt.push(Q=>{U.rotation.y=Q,U.position.y=st+.15*Math.sin(Q+W)}),U});if(r.traverse(V=>{!s&&V.isMesh&&V.material.isMeshStandardMaterial&&(V.castShadow=!0,V.receiveShadow=!0)}),s&&!d&&!l){const V=new Fn({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 p;void main(){p=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 p;void main(){gl_FragColor=vec4(.015,.009,.065,.49*(1.-smoothstep(.0,.49,length(p))));}"}),W=new gi(1.5,1.2);for(const X of Mt.targets){if(/星鲸|夜枭|猫头鹰|星塔|灯塔|小屋|鸟居|星瓶|愿灯/.test(X.name))continue;const ot=w(r,new de(W,V));ot.rotation.x=-Math.PI/2,Nt.push(()=>{const{x:xt,z:L}=X.p.position;ot.position.set(xt,Y(xt,L)+.045,L),ot.rotation.order="YXZ",ot.rotation.x=-Math.PI/2-Math.atan(Y(xt,L+.5)-Y(xt,L-.5)),ot.rotation.y=Math.atan(Y(xt+.5,L)-Y(xt-.5,L))})}}const kt=n(r,172,1,1,16768135,.16,t);kt.visible=!1;let Kt=-1/0,N=null;function T(V,W){Kt=W,kt.position.copy(V),bt.position.copy(V),bt.position.y+=.44}const at=r_({d:i,story:o,art:Mt,scene:r,group:I,put:w,shape:B,glow:e,sparks:n,heights:Y,flying:l,gold:G,white:k,burst:T}),Rt=new Set;let j="",ct=0;return{scene:r,flying:l,quest:at,touch(V,W,X){var L;const ot=V.intersectObjects(Mt.targets.map(st=>st.p),!0).find(st=>st.object.isMesh);if(!ot)return;let xt=ot.object;for(;xt&&xt.parent!==r;)xt=xt.parent;if(N=Mt.targets.find(st=>st.p===xt),!!N){if(at.nearby&&((L=at.step)==null?void 0:L.target)===N){at.act(X);return}!/塔|小屋|鸟居|灯|星瓶/.test(N.name)&&!at.locked&&at.talk.chat(N.name,at.step),j="✧ "+Te(N.name)+" · Spark activated",ct=W+1900,T(ot.point,W),X(920)}},get passed(){return Pt},get nearest(){return Ct},update(V,W,X,ot,xt=0){it.value=V,Tt.position.copy(W),J.rotation.y=V*.009;const L=Math.max(0,(X-Kt)/1350),st=Math.max(0,1-L);for(const ht of Mt.targets)ht.energy=Math.max(ht===N?st:0,Math.min(1,Math.max(0,((ht.reaction||0)-X)/1800)));kt.visible=L<1,kt.visible&&(kt.scale.setScalar(.12+L*1.7),kt.material.opacity=st,kt.rotation.y=L*2),bt.intensity=st*3,!_&&!v&&(Xt.rotation.y=V*.026,Xt.position.y=.31*Math.sin(V*.64)),Nt.forEach(ht=>ht(V));const U=W.y;W.y=0,W.clampLength(0,20);const Q=Y(W.x,W.z)+1.6;W.y=l?fs.clamp(U,Q,16):Q,at.update(V,W,X,xt);for(const ht of wt){if(!ht.visible)continue;const Ft=ht.worldToLocal(W.clone());if(Math.abs(Ft.z)<.46&&Math.hypot(Ft.x,Ft.y)<1.86){ht.visible=!1,T(ht.position,X),Pt++,ot(550+60*Pt),j=Pt===7?"All seven gates lit":"Star gates · "+Pt+" / 7";const Bt=ta(i,"gate"+wt.indexOf(ht));Bt&&(j+=" · "+Bt),ct=X+1800}}let gt=1/0;Ct=null,ie.forEach((ht,Ft)=>{if(Rt.has(Ft))return;const Bt=W.distanceTo(ht.position);Bt<1.85?(T(ht.position,X),Rt.add(Ft),ht.visible=!1,j=[zt[Ft],ta(i,"piece"+Ft)].filter(Boolean).join(" · "),ct=X+5500,ot(680+Ft*50)):Bt<gt&&(gt=Bt,Ct=ht.position)});const Et=Ct?Math.atan2(Ct.x-W.x,W.z-Ct.z)+xt:0,It="↑↗→↘↓↙←↖"[(Math.round(Et*8/Ci)%8+8)%8];return[X<ct?"「"+j+"」":Rt.size===zt.length?"All fragments found":It+"  Find a spark · "+Math.ceil(gt)+" m",Rt.size+" / "+zt.length]},dispose(){r.traverse(V=>{var W,X;(W=V.geometry)==null||W.dispose(),(X=V.material)==null||X.dispose(),V.isInstancedMesh&&V.dispose()}),pt.shadow.dispose(),$.dispose(),ft.dispose()}}}const d_=""+new URL("atlas-small-1HOPauSb.webp",import.meta.url).href,p_=""+new URL("atlas-CKfR4c88.webp",import.meta.url).href,jn=Math.PI*2,ke=i=>document.querySelector(i);function Qc(i){let t=17;for(const e of i)t=Math.imul(t,31)+e.charCodeAt(0)>>>0;return()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296}function g_(i,t,e,n,s,r,o){const a=new yx({canvas:i,antialias:!0}),c=new rr,l=new ln(68,1,.04,65);c.background=new te(1381440),c.fog=new Ms(2170960,.055);const u=l.position;u.set(0,1.56,t.length?-1:2);let f=(e==null?void 0:e.yaw)||0,p=(e==null?void 0:e.pitch)??(t.length?0:.28),d=(e==null?void 0:e.idx)||0,x=null;e&&u.copy(e.pos);const v=new AbortController,m=(U,Q,gt)=>U.addEventListener(Q,gt,{signal:v.signal}),h=matchMedia("(pointer:coarse), (max-width:700px)").matches;let _=h?1.25:1.6;function S(){a.setPixelRatio(Math.min(devicePixelRatio,_)),a.setSize(innerWidth,innerHeight),l.aspect=innerWidth/innerHeight,l.updateProjectionMatrix()}S(),m(window,"resize",S);function M(U,Q,gt,Et=0,It=0,ht=0){const Ft=new de(Q,gt);return U.add(Ft),Ft.position.set(Et,It,ht),Ft}const b=U=>new Ie(U),y=new fn({color:16761964,metalness:.48,roughness:.25}),g=new fn({color:2433086});c.add(new ar(16772607,11638271,1.6));const E=new gs(16768687,2.6);E.position.set(3,5,3),c.add(E);function D(U,Q,gt,Et=.015,It=y){const ht=M(U,new Pe(Q,Et,8,80),It,0,gt);return ht.rotation.x=Math.PI/2,ht}const w=new Sd().load(h?d_:p_,()=>{I[1].needsUpdate=!0}),I=[0,1].map(U=>{const Q=U?w.clone():w;return Q.colorSpace=gn,Q.repeat.x=.497,Q.offset.x=U*.5+.001,Q.anisotropy=4,Q}),F=new gi(4.31,8.58),A=new Fe(.14,.19,8.6,12);for(let U=0;U<12;U++){const Q=new Ue;c.add(Q),Q.rotation.y=jn*U/12;const gt=I[+(U%3===0)];M(Q,F,b({map:gt,color:13024746}),0,4.29,-8),M(Q,F,b({map:gt,color:8879817}),0,-4.29,-8).scale.y=-1,M(Q,A,g,2.14,4.3,-7.89);for(const Et of[.22,7.98,8.4])M(Q,new Fe(.25,.26,.12,12),y,2.14,Et,-7.89)}M(c,new ps(8.5,100),b({color:593193,transparent:!0,opacity:.77}),0,0).rotation.x=-Math.PI/2;for(const U of[1.2,1.32,3.21,3.28,4.75,4.83,7.5])D(c,U,.012,.01);for(let U=0;U<48;U++){const Q=jn*U/48,gt=M(c,new Se(.08),y,Math.sin(Q)*3.06,.018,Math.cos(Q)*3.06);gt.rotation.y=Q,gt.scale.set(.48,.12,U%4?1:3)}for(const U of[5.8,6.1,8.48])D(c,U===8.48?8:2.7,U,.045);const H=document.createElement("canvas");H.width=H.height=128;const z=H.getContext("2d"),B=z.createRadialGradient(64,64,0,64,64,64);B.addColorStop(0,"white"),B.addColorStop(.28,"#ffffff60"),B.addColorStop(1,"#ffffff00"),z.fillStyle=B,z.fillRect(0,0,128,128);const G=new Kh(H);function k(U,Q,gt,Et,It){const ht=new Wh(new Ru({map:G,color:Q,transparent:!0,opacity:It,blending:Zs,depthWrite:!1}));return ht.scale.setScalar(gt),ht.position.y=Et,U.add(ht),ht}function P(U,Q,gt,Et,It,ht,Ft=Math.random){const Bt=[];for(let ce=0;ce<Q;ce++){const se=Ft()*jn,me=Math.sqrt(Ft())*gt;Bt.push(Math.sin(se)*me,Ft()*Et,Math.cos(se)*me)}const Dt=new He;Dt.setAttribute("position",new xe(Bt,3));const Qt=new Lu(Dt,new hl({color:It,size:ht,map:G,transparent:!0,depthWrite:!1,blending:Zs}));return U.add(Qt),Qt}const Z=P(c,2600,8,11,16768415,.073);P(c,2600,14,3,11656703,.12).position.y=8.5;const ut=[];for(let U=0;U<3;U++)D(c,1.25+U*.28,4.8,.019).rotation.set(.55+U*.9,U*1.7,.4);const pt=M(c,new Xe(.44,36,24),b({color:16772541}),0,4.8);k(pt,16759912,4,0,.83);for(let U=0;U<12;U++){const Q=U*jn/12,gt=M(c,new Se(.1),b({color:16766090}),Math.sin(Q)*2.7,5.94,Math.cos(Q)*2.7);gt.scale.y=1.7}function bt(U,Q){const gt=Qc(U.id+U.text),Et=Q*jn/12,It=new Ue;c.add(It),It.position.set(Math.sin(Et)*4,0,-Math.cos(Et)*4);const ht=new te(U.hue).offsetHSL((gt()-.5)*.12,0,-.09);for(const[ee,oe,re,fe,_e]of[[.47,.56,.08,.16,g],[.22,.37,.48,.68,g],[.44,.22,.87,.17,y],[.46,.46,.98,.09,g]])M(It,new Fe(ee,oe,fe,32),_e,0,re);for(const[ee,oe]of[[.55,.065],[.47,.16],[.32,.4],[.245,.74],[.46,1.025]])D(It,ee,oe);D(It,.34,1.03,.012,b({color:ht}));const Ft=new Ue;It.add(Ft),Ft.position.y=1.56;const Bt=.24+gt()*.105,Dt=.85+gt()*.42,Qt=gt()*.13,ce=[[0,-.31],[.16,-.3],[Bt,-.21],[Bt+.028,-Qt],[Bt,.08],[.12,.24],[.085,.29],[.09,.39]],se=new ml(ce.map(([ee,oe])=>new Vt(ee,oe*Dt))),me=new gl(se.getPoints(44),48),Oe=new Fn({transparent:!0,depthWrite:!1,uniforms:{tint:{value:ht}},vertexShader:`
 varying vec3 N,V;
 void main(){vec4 p=modelViewMatrix*vec4(position,1.);N=normalMatrix*normal;V=-p.xyz;gl_Position=projectionMatrix*p;}`,fragmentShader:`
 varying vec3 N,V;uniform vec3 tint;
 void main(){vec3 n=normalize(N),v=normalize(V);float f=pow(1.-abs(dot(n,v)),2.);
 float s=pow(max(0.,dot(reflect(-v,n),normalize(vec3(-.6,.7,.3)))),28.);
 gl_FragColor=vec4(tint*(.52+f)+vec3(f*.85+s),.23+.73*f+.68*s);
 #include <colorspace_fragment>
 }`});M(Ft,me,Oe);const dn=M(Ft,new vi(.084+gt()*.04,0),new md({color:ht,emissive:ht,emissiveIntensity:.65,flatShading:!0})),Ut=D(Ft,.177,0,.005);Ut.rotation.z=gt()*3,Ut.rotation.x=gt()*2,P(Ft,85,Bt*.74,.34,16777215,.026,gt).position.y=-.18,k(Ft,ht,1.6,0,.48),k(Ft,ht,.68,0,.95);const Ot=.39*Dt;for(const ee of[Ot,Ot-.085])D(Ft,.104,ee,.019);M(Ft,new Fe(.083,.07,.112,20),y,0,Ot+.052),M(Ft,new Se(.058),b({color:ht}),0,Ot+.15),D(Ft,.161,-.298*Dt,.014);const Zt=M(Ft,new Xe(.43,12,8),b({visible:!1}));Zt.userData.i=Q,ut.push({base:It,body:Ft,core:dn,hit:Zt,phase:gt()*jn})}const it=Math.floor(d/12)*12;t.slice(it,it+12).forEach(bt);const lt=new Ue;c.add(lt);for(let U=0;U<36;U++){const Q=jn*U/36,gt=2.5+Math.sin(7*Q)*1.3,Et=M(lt,new Se(.06),b({color:U%2?16768161:10091263}),Math.sin(Q)*gt,3.4+Math.cos(Q*5)*.64,Math.cos(Q)*gt);Et.scale.y=1.8,k(Et,Et.material.color,.78,0,.7)}const Tt=ke("#help"),J=ke("#focusDream"),tt=ke("#stick"),Y=new Set,mt=new Vt,q=new bl,$=getComputedStyle(tt).display!=="none";function ft(U){if(d=(U+t.length)%t.length,Math.floor(d/12)*12!==it){o({idx:d,pos:new K(0,1.56,0),yaw:-d%12*jn/12,pitch:0});return}x=ut[d-it].base.position.clone().multiplyScalar(.51),x.y=1.56,s(460+d%12*24)}let vt=!1,At,rt=null,Nt=null,wt,Pt=0;const Lt=ke("#room"),St=ke("#back");let et=null;const Mt=document.createElement("button");Mt.id="gate",Mt.textContent=Te("✧ 伙伴家园");const O=Hx(Lt,Mt,t.length>0),Xt=rf(ke("#tourBar"),ie),zt=Fx(ke("#tourBar"),t,U=>{const Q=U%12*jn/12;o({idx:U,yaw:-Q,pitch:0,pos:new K(Math.sin(Q)*2,1.56,-Math.cos(Q)*2),direct:!0})}),Wt=document.createElement("button");Wt.id="sail",Wt.textContent=C("✧ 每周探险","✧ Weekly quest"),ke("#tourBar").append(Wt),Wt.onclick=()=>{et||rt||Nt||(Rt(),O.close(),Lt.classList.add("visiting"),Ct(!1))};function Ct(U,Q=0){et==null||et.dispose(),Rt(),et=(U?Ix:Dx)({reset:Rt,joy:mt,chart:()=>Ct(!U,Q),id:Q,swap:gt=>Ct(!1,gt),room:Lt,renderer:a,glow:k,sparks:P,keys:Y,exit:kt,still:n,ping:s})}function ie(U,Q){var It;if(["home","plant","wish","decor"].includes(U)&&O.invite()){et&&kt();return}if(U==="dream"){et&&kt(),O.close(),J.click();return}et||Mt.click();const gt=ke("#haven");if(!gt)return;const Et={expand:"expand",plant:"tab1",decor:"tab2",home:"tab0"}[U];Et&&!(U==="home"&&gt.querySelector("#starterTask:not([hidden])"))&&((It=gt.querySelector('[data-action="'+Et+'"]'))==null||It.click()),(U==="gather"||U==="wish")&&(gt.querySelector('[data-life="open"]').click(),U==="wish"&&ke("#islandLife [data-life=tab4]").click()),gt.querySelector("section p").textContent=Q}function kt(){try{Xt(In()),zt()}catch{}Rt(),et==null||et.dispose(),et=null,Lt.classList.remove("visiting")}Mt.onclick=()=>{rt||et||Nt||(Rt(),O.close(),Lt.classList.add("visiting"),et=Zx(Lt,a,k,P,n,s,kt,Y,mt,Rt,ie))};function Kt(U){O.close();const Q=t[U],gt=ut[U-it];Nx(Q),wt={idx:U,pos:u.clone(),yaw:f,pitch:p},x=null,Rt(),ct=null,a.shadowMap.enabled=!h,a.shadowMap.type=Gs,rt=h_(Q,Qc(Q.id+Q.text),k,P,h),At=Jx(Lt,rt.quest,s,()=>vt=!1);const Et=gt.body.getWorldPosition(new K),It=new ln(68,l.aspect,.04,80);if(It.position.set(0,rt.flying?5:1.6,l.aspect<.6?5.35:4),rt.flying){const Dt=document.createElement("div");Dt.id="flight",Dt.innerHTML='<button aria-label="Up">↑</button><button aria-label="Down">↓</button>',Lt.append(Dt);for(const[Qt,ce]of[...Dt.children].entries()){const se=Qt?"lower":"raise";ce.onpointerdown=me=>{ce.setPointerCapture(me.pointerId),Y.add(se)},ce.onlostpointercapture=()=>Y.delete(se)}}const ht=new Nn(h?384:640,h?384:640),Ft=M(c,new ps(1,64),b({map:ht.texture,transparent:!0,depthTest:!1,fog:!1}));Ft.renderOrder=100,Ft.position.copy(Et),Nt={begin:performance.now(),center:Et,view:It,rt:ht,portal:Ft,from:l.quaternion.clone(),to:null};const Bt=l.clone();Bt.lookAt(Et),Nt.to=Bt.quaternion,Lt.className="entering",St.textContent="‹ Museum",St.onclick=()=>o(wt),ke("#add").textContent="Journal",ke("#add").onclick=()=>r(Q,wt),ke(".heading").firstChild.textContent="✧　"+Te(Q.title)+"　✧",ke(".heading div").textContent="",J.textContent="Follow light",J.onclick=()=>{if(Q.id==="SKY"&&(rt.passed>=7||!rt.nearest))return o(wt);rt.quest.stop(),vt=!vt},i.setAttribute("aria-label","Dream world")}function N(){if(!Nt)return;const{rt:U,portal:Q}=Nt;c.remove(Q),Q.geometry.dispose(),Q.material.dispose(),U.dispose(),Nt=null}function T(U){const{begin:Q,center:gt,view:Et,rt:It,portal:ht,from:Ft,to:Bt}=Nt,Dt=n?1:Math.min(1,Math.max(0,(U-Q)/2700)),Qt=Dt*Dt*(3-2*Dt);u.lerpVectors(wt.pos,gt,Qt*.982),l.quaternion.slerpQuaternions(Ft,Bt,Math.min(1,Qt*3)),ht.quaternion.copy(l.quaternion),ht.scale.setScalar(.105+.32*Qt),ht.material.opacity=Math.min(1,Dt*4);const ce=l.aspect;Et.aspect=ce,Et.updateProjectionMatrix();const se=2*u.distanceTo(gt)*Math.tan(l.fov*Math.PI/360),me=ht.scale.x*2/se;It.texture.repeat.set(me/ce,me),It.texture.offset.set(.5-me/ce/2,.5-me/2),rt.update(n?0:Dt,Et.position,U,s),a.setRenderTarget(It),a.render(rt.scene,Et),a.setRenderTarget(null),a.render(c,l),(me>Math.hypot(1,ce)||Dt===1)&&(N(),f=p=0,u.copy(Et.position),Pt=n?0:Dt,Lt.className="dreaming",Rt(),s(1046))}function at(U){if(rt)return;const Q=ut[U-it];if(Math.hypot(u.x-Q.base.position.x,u.z-Q.base.position.z)>2.65){ft(U);return}s(880),Kt(U)}ke("#prev").onclick=()=>ft(d-1),ke("#next").onclick=()=>ft(d+1),J.onclick=()=>t.length?at(d):ke("#add").click();for(const U of["#prev","#next"])ke(U).hidden=t.length<2;m(window,"keydown",U=>{if(!document.querySelector("#friends,#islandLife[open],#weekBook[open],#album[open]")){if(et){U.code==="Escape"?kt():Y.add(U.code);return}if(U.code==="KeyE"&&t.length&&!U.repeat){rt&&!Nt?At.activate():at(d);return}if(rt&&U.code==="Escape"){o(wt);return}rt!=null&&rt.flying&&U.code==="Space"&&U.preventDefault(),Y.add(U.code)}}),m(window,"keyup",U=>Y.delete(U.code));function Rt(){Y.clear(),mt.set(0,0),tt.firstChild.style.transform=""}m(window,"blur",Rt);function j(U){const Q=tt.getBoundingClientRect();mt.set(U.clientX-Q.left-48,U.clientY-Q.top-48).clampLength(0,34),tt.firstChild.style.transform="translate("+mt.x+"px,"+mt.y+"px)",mt.divideScalar(34)}tt.onpointerdown=U=>{tt.setPointerCapture(U.pointerId),j(U)},tt.onpointermove=U=>{tt.hasPointerCapture(U.pointerId)&&j(U)},tt.onlostpointercapture=()=>{mt.set(0,0),tt.firstChild.style.transform=""};let ct;i.onpointerdown=U=>{ct||(i.setPointerCapture(U.pointerId),et==null||et.start(U),ct={x:U.clientX,y:U.clientY,id:U.pointerId,total:0})},i.onpointermove=U=>{if((ct==null?void 0:ct.id)!==U.pointerId)return;const Q=U.clientX-ct.x,gt=U.clientY-ct.y;if(ct.total+=Math.hypot(Q,gt),ct.x=U.clientX,ct.y=U.clientY,et)return et.move(U,Q,gt,ct.total);ct.total>5&&(x=null,f-=Q*.005,p=fs.clamp(p-gt*.004,-1.18,1.4))},i.onpointercancel=U=>{U.pointerId===(ct==null?void 0:ct.id)&&(et==null||et.finish(!0),ct=null)},i.onpointerup=U=>{if((ct==null?void 0:ct.id)!==U.pointerId)return;const Q=ct.total<6;if(ct=null,et==null||et.finish(Q),!Q||Nt)return;if(et)return et.tap(U);if(q.setFromCamera(new Vt(2*U.clientX/innerWidth-1,1-2*U.clientY/innerHeight),l),rt){rt.touch(q,performance.now(),s);return}const gt=q.intersectObjects(ut.map(Et=>Et.hit),!1)[0];gt&&at(it+gt.object.userData.i)};let V=performance.now();const W=new K,X=new K,ot=new K(0,1,0);let xt=0,L=0;function st(U){var se;const Q=Math.min(.075,(U-V)/1e3);if(V=U,et)return et.frame(U);if(Nt){T(U);return}if(h&&!document.hidden&&(xt++,L+=Q,xt===60)){const me=L>2.25?Math.max(.85,_-.2):L<1.25?Math.min(1.25,_+.1):_;me!==_&&(_=me,S()),xt=L=0}const gt=n?0:U*.001;Z.rotation.y=gt*.018,lt.rotation.y=gt*.038;const Et=me=>Number(Y.has(me)),It=Et("ArrowLeft")-Et("ArrowRight");if(f+=It*Q*1.8,W.set(Et("KeyD")-Et("KeyA")+mt.x,0,Et("KeyS")-Et("KeyW")+Et("ArrowDown")-Et("ArrowUp")+mt.y).clampLength(0,1),rt!=null&&rt.quest.talk.current){vt=!1,Rt(),At.update();const me=u.clone(),Oe=l.quaternion.clone();rt.quest.frameSpeaker(l),a.render(rt.scene,l),u.copy(me),l.quaternion.copy(Oe);return}if(rt){const me=rt.flying?Math.sign(Et("Space")+Et("raise")-Et("ShiftLeft")-Et("ShiftRight")-Et("lower")):0;(W.lengthSq()||It||ct||me)&&(vt=!1,rt.quest.stop());const Oe=rt.quest.destination||(vt?rt.nearest:null);if(Oe){W.subVectors(Oe,u),rt.flying||(W.y=0);const oe=Math.atan2(-W.x,-W.z)-f;f+=Math.atan2(Math.sin(oe),Math.cos(oe))*(n?1:1-Math.exp(-Q*5)),p*=Math.exp(-Q*5);const re=W.length(),fe=rt.quest.destination?rt.quest.stopDistance:.6;u.addScaledVector(W.normalize(),n?Math.max(0,re-fe):Math.min(re,Q*4.4*rt.quest.boost))}else rt.flying&&(W.applyAxisAngle(new K(1,0,0),p),me&&(W.y=me)),u.addScaledVector(W.applyAxisAngle(ot,f),Q*(rt.flying?6.4:4.2));l.rotation.set(p,f,0,"YXZ"),Pt+=n?0:Q;const[dn,Ut]=rt.update(Pt,u,U,s,f);At.update(),(dn.startsWith("「")||!rt.nearest)&&(vt=!1);const Ot=((se=t[d])==null?void 0:se.id)==="SKY"&&(rt.passed>=7||!rt.nearest);J.hidden=!Ot&&(!rt.nearest||dn.startsWith("「"));const Zt=Ot?"✧ My museum":vt?"Stop":"Follow light";J.textContent!==Zt&&(J.textContent=Zt),Tt.textContent!==dn&&(Tt.textContent=dn);const ee=rt.flying?($?"Hold ↑ ↓ to fly":"Space up · Shift down")+"　"+u.y.toFixed(1)+" m　✦ "+Ut+"　◎ "+rt.passed+"/7":"Fragments　"+Ut;ke(".heading div").textContent!==ee&&(ke(".heading div").textContent=ee),a.render(rt.scene,l);return}if((W.lengthSq()||It)&&(x=null),x){const me=n?1:1-Math.exp(-Q*5);u.lerp(x,me);const Oe=Math.atan2(-x.x,-x.z)-f;f+=Math.atan2(Math.sin(Oe),Math.cos(Oe))*me,p*=1-me,u.distanceTo(x)<.01&&Math.cos(Oe)>.999&&(x=null)}else u.addScaledVector(W.applyAxisAngle(ot,f),Q*2.9);u.y=0,u.clampLength(0,7.35);for(const me of ut)W.subVectors(u,me.base.position),W.length()<.83&&u.copy(me.base.position).add(W.setLength(.83));u.y=1.56,l.rotation.set(p,f,0,"YXZ"),l.getWorldDirection(X);let ht=.86;ut.forEach(({body:me,base:Oe,core:dn,phase:Ut},Ot)=>{me.position.y=1.56+.053*Math.sin(gt*1.45+Ut),me.rotation.y=gt*.47+Ut,dn.rotation.x=gt+Ut,W.subVectors(Oe.position,u),W.y=0;const Zt=W.normalize().dot(X);!x&&Zt>ht&&(ht=Zt,d=it+Ot)});const Ft=ut[d-it],Bt=Ft&&Math.hypot(u.x-Ft.base.position.x,u.z-Ft.base.position.z)<=2.65,Dt=Ft?(Bt?"Visit":"Approach")+" · "+Te(t[d].title):"Write a dream",Qt=t[d],ce=Qt?(t.length>12?"Room "+(it/12+1)+" · ":"")+Qt.date+"　·　"+Qt.symbols.split(" · ")[0]+"　·　"+(d+1)+" / "+t.length:"Write a dream to light a bottle";ke(".heading div").textContent!==ce&&(ke(".heading div").textContent=ce),J.textContent!==Dt&&(J.textContent=Dt,Tt.textContent=$?"Move with joystick · Drag to look · Tap a bottle":"WASD to move · Drag to look · Press E"),a.render(c,l)}return e!=null&&e.direct&&(l.rotation.set(p,f,0,"YXZ"),Kt(d)),e!=null&&e.direct||O.start(),a.setAnimationLoop(st),()=>{N(),kt(),rt==null||rt.dispose(),v.abort(),a.setAnimationLoop(null),c.traverse(U=>{var Q,gt;(Q=U.geometry)==null||Q.dispose(),(gt=U.material)==null||gt.dispose()}),I.forEach(U=>U.dispose()),G.dispose(),a.dispose(),a.forceContextLoss()}}export{g_ as explore};
