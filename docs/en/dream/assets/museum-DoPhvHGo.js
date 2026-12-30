import{l as Gi,s as st,t as De,c as Ca,n as dn,a as Wi,p as ku,b as Pa,j as Ic,d as Gu,e as di,r as fl,f as Hu,w as Vu,g as Xr,h as Wu,i as dl,k as Os,m as Xu,o as La,q as qu,u as vr,v as Rr,x as qr,y as Yu,z as Ku,A as Zu,B as Yr,C as Ju,D as vi,E as Bs,F as ai,G as $u,H as Qu,I as pl,J as ju,K as ml,L as zs,M as th,N as Nc,O as Mr,P as eh,Q as Da,R as nh,S as Kr,T as ih,U as ps,V as sh,W as Ia,X as rh,Y as ah}from"./index-DkLX7kXS.js";const Na=[{wood:2},{dew:2},{dust:2},{wood:3,dew:2},{fish:2},{ore:3},{coin:30}],Uc=[{coin:8},{wood:3},{dust:3},{dew:4},{coin:15},{wood:4,dust:2},{clock:1,coin:50}],wn=[["窗边的信","Window Letter","用建房礼包建一间小屋，再邀我入住吧。","Build a lodge with your kit and invite me in.","home"],["瓶中寻星","Starlight","点梦瓶进入自己的梦，跟着光收集一枚碎片。没有梦瓶就先记梦吧。","Enter your own bottle and follow the light to a fragment. Write a dream first if needed.","dream"],["月湾采集","Gather","在「生活」钓鱼或采矿，成功两次就好。","Catch fish or mine twice in Life.","gather"],["新岸线","New shores","攒齐 4 星木、2 月露、2 星砂，和我扩建小岛。","Gather 4 wood, 2 dew and 2 dust to grow our island.","expand"],["花间访客","Garden Visitor","种花浇水，花开后别急着收，留在岛上等我带来萤火虫。","Water a flower. Leave it in bloom and stay on the island until I visit.","plant"],["小小心愿","Make a wish","去「生活」看看伙伴的心愿，送出一份礼物。","Visit Wishes in Life and give a friend a gift.","wish"],["月湾合奏","Moon Bay Duet","在两场梦中与另一位伙伴攒够 5 ♥。放一件装饰，留在岛上等两位居民相聚。","Earn 5 ♥ with another friend across two dreams. Place decor and stay for two residents to meet.","decor"]];function ms(i,t=Date.now()){var l;const e=i.week||{count:0,paid:[]},n=[0,1,2].map(c=>i.events.some(u=>u.which===c)),s=i.gathers||0,r=[n[0],Object.keys(i.claims||{}).some(c=>c.includes(".piece")),s>=2,!!i.level,n[1],Object.values(((l=i.life)==null?void 0:l.thanks)||{}).some(Boolean),n[2]],a=r.map((c,u)=>u<e.count&&c&&!e.paid.includes(u)),o=Ca(t).serial;return{w:e,today:o,can:e.last==null||o>e.last,done:r,ready:a,n:s}}function oh(i,t,e=Date.now()){const{w:n,today:s,can:r,ready:a}=ms(i,e);let o;if(t===-1){if(!r)return;o=Na[n.count%7],n.count++,n.last=s}else{if(!Number.isInteger(t)||!a[t])return;n.paid.push(t),o=Uc[t]}i.week=n,ku(i,e);for(const[l,c]of Object.entries(o))Pa(i,l,c);return o}const ks=i=>Object.entries(i).map(([t,e])=>dn(t)+" ×"+e).join(" · ");function Fc(i,t){return!i.starter&&[0,4,5,6].includes(t)?st("先领一位伙伴，带它登岛吧。","Adopt a companion and visit the island together."):st(wn[t][2],wn[t][3])}function lh(i){var o;if(!((o=i.starter)!=null&&o.paid))return"";const{w:t,ready:e,can:n,done:s}=ms(i),r=wn.findIndex((l,c)=>c<t.count&&!s[c]),a=e.some(Boolean)?st("礼物准备好啦，点领奖吧！","Your gift is ready. Tap Claim!"):r>=0?Fc(i,r):n?st("今天的签到礼物还在等你！","Your check-in gift is waiting!"):"";return a?De(i.starter.name)+" · "+a:""}function Oc(i,t,e=()=>{}){const n=document.createElement("button");n.className="weekBtn",i.prepend(n);function s(r){var o;const a=ms(r);if(n.textContent=a.can?st("✦ 签到","✦ Check in"):a.ready.some(Boolean)?st("✦ 领奖","✦ Claim"):st("七日成长","Journey"),i.tagName==="SECTION"&&((o=r.starter)!=null&&o.name)){const l=wn.findIndex((c,u)=>u<a.w.count&&!a.done[u]);n.textContent=De(r.starter.name)+" · "+(!a.can&&!a.ready.some(Boolean)&&l>=0?st(wn[l][0],wn[l][1])+" ›":n.textContent)}}try{s(Gi())}catch{n.hidden=!0}return n.onclick=()=>{const r=document.createElement("dialog");r.id="weekBook",r.setAttribute("aria-label",st("七日成长","Seven-day journey")),document.body.append(r);const a=setInterval(()=>{var c;r.open&&ms(Gi()).can&&((c=r.querySelector("#dailyCheck"))!=null&&c.disabled)&&l()},3e4);r.onclose=()=>{clearInterval(a),r.remove()};const o=(c,u,f,d)=>{const m=document.createElement(u);return m.textContent=f,c.append(m),d&&(m.onclick=d),m};function l(c=""){var g,b;const u=Gi(),{w:f,can:d,done:m,ready:_,n:M}=ms(u);s(u),r.replaceChildren(),r.scrollTop=0;const p=o(r,"header","");o(p,"strong",st("七日成长","Seven-day journey")+" · "+Math.min(7,f.count)+"/7"),o(p,"button","×",()=>r.close()).ariaLabel=st("关闭","Close"),o(r,"small",c||st("每天签到解锁一项，漏签不重置。每签到七次循环发奖。","Check in to unlock a step. Missed days won’t reset progress. Gifts repeat every 7 visits.")).setAttribute("role","status");function x(D){let E;const L=Wi(N=>!!(E=oh(N,D)));L&&e(L),l(L?"✦ +"+ks(E):L===!1?st("存储空间不足","Check storage"):st("进度已更新","Progress updated"))}const T=o(r,"button",d?st("今日签到 · ","Check in · ")+ks(Na[f.count%7]):st("✓ 已签到 · 明日 ","✓ Checked in · Next ")+ks(Na[f.count%7]),()=>x(-1));T.disabled=!d,T.id="dailyCheck";const v=_.indexOf(!0)>=0?_.indexOf(!0):wn.findIndex((D,E)=>!f.paid.includes(E)&&!m[E]&&E<f.count),y=((g=u.starter)==null?void 0:g.name)||Object.keys(((b=u.life)==null?void 0:b.jobs)||{})[0],S=o(r,"p",(y?De(y):st("守梦人","Dream keeper"))+" · "+(v<0?f.paid.length===7?st("七段旅程都完成了！明天再一起看海吧。","All seven complete! Meet me by the sea tomorrow."):st("明天再来找我吧。","See you tomorrow."):_[v]?st("做到了！快收下礼物吧。","You did it! Claim your gift."):Fc(u,v)));d&&v<0&&f.count<7&&(S.textContent=(y?De(y):st("守梦人","Dream keeper"))+" · "+st("签到后和我一起出发吧！","Check in and join me!")),wn.forEach(([D,E,,,L],N)=>{const C=o(r,"div",""),k=o(C,"div",N+1+" · "+st(D,E)+(N===2?" "+Math.min(M,2)+"/2":""));o(k,"small",ks(Uc[N]));const O=f.paid.includes(N),F=N>=f.count,z=o(C,"button",O?"✓":F?st("未解锁","Locked"):_[N]?st("领取","Claim"):st("前往","Go"),()=>{if(_[N])return x(N);r.close(),t(L,st(wn[N][2],wn[N][3]))});z.disabled=O||F,z.dataset.day=N+1,N===v&&(C.className="current")})}l(),r.showModal()},s}const gl="bublaxy:museum-tour:v1";function ch(i,t,e){const n=document.createElement("div");n.id="tourBar";const s=document.createElement("button");s.id="tourOpen",s.textContent=st("✧ 导览","✧ Guide");const r=document.createElement("div");r.id="tourCard",r.hidden=!0,r.innerHTML='<strong></strong><p aria-live="polite"></p><div><button id="tourSkip"></button><button id="tourGo"></button><button id="tourNext"></button></div>',n.append(t,s,r),i.append(n);const a=[[st("瓶中的梦","Dreams in bottles"),e?st("拖动环顾，轻点发光的梦瓶走近它，再点一次重温梦境。","Drag to look around. Tap a glowing bottle to approach, then tap again to enter."):st("记下一场梦，它就会变成发光的梦瓶。点梦瓶可以回到梦里。","Write a dream to light your first bottle. Tap it to return to that world."),e?st("找梦瓶","Find bottle"):st("记梦","Write"),()=>i.querySelector("#focusDream").click()],[st("伙伴家园 · 梦境小岛","Companion island"),st("从「伙伴家园」登岛，在「生活」里钓鱼、做饭。在两场梦里结识同一位伙伴，攒够 5 ♥ 就能邀它入住。","Open Spirit haven to visit your island. Tap Life to fish or cook. Meet a friend in two dreams and earn 5 ♥ to have them move in."),st("去小岛","Visit"),()=>t.click()],[st("隐藏彩蛋 · 窗边的信","Secret · Window Letter"),st("在岛上建一间小屋，等伙伴回来休息。打开「奇遇」还能找到另外两条线索。","Build a cottage and wait for a resident to rest. Open Tales for two more clues."),st("看奇遇","Tales"),()=>{var v;t.click(),(v=i.querySelector('[data-action="tab3"]'))==null||v.click()}]],o=Ic(),l=Gu.filter(v=>!di(v,o).unlocked),c=document.createElement("div");c.id="starterChoices",r.querySelector("p").after(c);let u=l[0];function f(v){u=v,Array.from(c.children).forEach((y,S)=>y.setAttribute("aria-pressed",String(l[S]===v)))}for(const v of l){const y=document.createElement("button");y.textContent=De(v),y.onclick=()=>f(v),c.append(y)}f(u);const d=()=>u&&!fl();function m(){s.textContent=d()&&r.hidden?st("✦ 领伙伴","✦ Adopt"):st("✧ 导览","✧ Guide")}m();let _=0;const M=r.querySelector("#tourSkip"),p=r.querySelector("#tourNext"),h=r.querySelector("#tourGo");function x(){if(!r.hidden){r.hidden=!0,m(),s.setAttribute("aria-expanded","false");try{localStorage.setItem(gl,"1")}catch{}}}function T(v){_=v;const[y,S,g]=a[v];r.hidden=!1,m(),s.setAttribute("aria-expanded","true"),r.querySelector("strong").textContent="✦ "+(v+1)+" / 3　"+y,r.querySelector("p").textContent=S,M.textContent=v?st("上一步","Back"):st("跳过","Skip"),h.textContent=g,p.textContent=v===2?st("完成","Done"):st("下一步","Next"),c.hidden=!!v||!d(),c.hidden||(r.querySelector("strong").textContent=st("✦ 选择你的第一位伙伴","✦ Choose a companion"),r.querySelector("p").textContent=st("限选一只，陪你登岛。赠松果屋礼包和 2 月露。","Pick one for your island. Includes a free lodge kit and 2 dew."),h.textContent=st("领取并登岛","Adopt & visit")),r.scrollTop=0}return s.onclick=()=>r.hidden?T(0):x(),M.onclick=()=>_?T(_-1):x(),p.onclick=()=>_===2?x():T(_+1),h.onclick=()=>{if(!c.hidden){if(!Wi(S=>Hu(S,u))&&!fl()){r.querySelector("p").textContent=st("无法保存，请检查浏览器存储空间。","Check storage and try again.");return}x(),t.click();return}const v=a[_][3];x(),v()},{close:x,invite(){return d()?(T(0),!0):!1},start(){try{if(localStorage.getItem(gl))return}catch{}T(0)}}}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const To="188",uh=0,_l=1,hh=2,gs=1,fh=2,fs=3,pi=0,Xe=1,pn=2,Hi=0,_s=1,ys=2,xl=3,vl=4,dh=5,zi=100,ph=101,mh=102,gh=103,_h=104,xh=200,vh=201,Mh=202,Sh=203,Bc=204,zc=205,yh=206,bh=207,Eh=208,wh=209,Th=210,Ah=211,Rh=212,Ch=213,Ph=214,Ua=0,Fa=1,Oa=2,bs=3,Ba=4,za=5,ka=6,Ga=7,Ao=0,Lh=1,Dh=2,zn=0,kc=1,Gc=2,Hc=3,Vc=4,Wc=5,Xc=6,qc=7,Yc=300,jn=301,mi=302,Sr=303,yr=304,Ha=1e3,Bn=1001,Va=1002,ye=1003,Zr=1004,Ml=1005,Ye=1006,Ih=1007,Xi=1008,tn=1009,Kc=1010,Zc=1011,Es=1012,Ro=1013,Cn=1014,en=1015,Pn=1016,Co=1017,Po=1018,qi=1020,Jc=35902,$c=35899,Qc=1021,jc=1022,Rn=1023,Hn=1026,Fn=1027,Lo=1028,Do=1029,gi=1030,Io=1031,No=1033,br=33776,Er=33777,wr=33778,Tr=33779,Wa=35840,Xa=35841,qa=35842,Ya=35843,Ka=36196,Za=37492,Ja=37496,$a=37488,Qa=37489,Cr=37490,ja=37491,to=37808,eo=37809,no=37810,io=37811,so=37812,ro=37813,ao=37814,oo=37815,lo=37816,co=37817,uo=37818,ho=37819,fo=37820,po=37821,mo=36492,go=36494,_o=36495,xo=36283,vo=36284,Pr=36285,Mo=36286,Nh=3200,Lr=0,Uh=1,Qn="",je="srgb",Dr="srgb-linear",Ir="linear",me="srgb",Jr=7680,Fh=519,Oh=512,Bh=513,zh=514,tu=515,kh=516,Gh=517,eu=518,nu=519,iu=35044,Sl="300 es",mn=2e3,ws=2001;function Hh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ts(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Vh(){const i=Ts("canvas");return i.style.display="block",i}const yl={};function Nr(...i){const t="THREE."+i.shift();console.log(t,...i)}function su(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function te(...i){i=su(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function fe(...i){i=su(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function gn(...i){const t=i.join(" ");t in yl||(yl[t]=!0,te(...i))}function Wh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Xh={[Ua]:Ua,[Oa]:ka,[Ba]:Ba,[bs]:za,[Fa]:Fa,[ka]:Oa,[Ga]:Ga,[za]:bs};class _i{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let bl=1234567;const xs=Math.PI/180,As=180/Math.PI;function ei(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ke[i&255]+ke[i>>8&255]+ke[i>>16&255]+ke[i>>24&255]+"-"+ke[t&255]+ke[t>>8&255]+"-"+ke[t>>16&15|64]+ke[t>>24&255]+"-"+ke[e&63|128]+ke[e>>8&255]+"-"+ke[e>>16&255]+ke[e>>24&255]+ke[n&255]+ke[n>>8&255]+ke[n>>16&255]+ke[n>>24&255]).toLowerCase()}function ne(i,t,e){return Math.max(t,Math.min(e,i))}function Uo(i,t){return(i%t+t)%t}function qh(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Yh(i,t,e){return i!==t?(e-i)/(t-i):0}function vs(i,t,e){return(1-e)*i+e*t}function Kh(i,t,e,n){return vs(i,t,1-Math.exp(-e*n))}function Zh(i,t=1){return t-Math.abs(Uo(i,t*2)-t)}function Jh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function $h(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Qh(i,t){return i+Math.floor(Math.random()*(t-i+1))}function jh(i,t){return i+Math.random()*(t-i)}function tf(i){return i*(.5-Math.random())}function ef(i){i!==void 0&&(bl=i);let t=bl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function nf(i){return i*xs}function sf(i){return i*As}function rf(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function af(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Ur(i){return Math.pow(2,Math.floor(Math.log2(i)))}function of(i,t,e,n,s){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),u=a((t+n)/2),f=r((t-n)/2),d=a((t-n)/2),m=r((n-t)/2),_=a((n-t)/2);switch(s){case"XYX":i.set(o*u,l*f,l*d,o*c);break;case"YZY":i.set(l*d,o*u,l*f,o*c);break;case"ZXZ":i.set(l*f,l*d,o*u,o*c);break;case"XZX":i.set(o*u,l*_,l*m,o*c);break;case"YXY":i.set(l*m,o*u,l*_,o*c);break;case"ZYZ":i.set(l*_,l*m,o*u,o*c);break;default:te("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Hr(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Fo(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;const e=Hr(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Oo(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;const e=Hr(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}const Rs={DEG2RAD:xs,RAD2DEG:As,generateUUID:ei,clamp:ne,euclideanModulo:Uo,mapLinear:qh,inverseLerp:Yh,lerp:vs,damp:Kh,pingpong:Zh,smoothstep:Jh,smootherstep:$h,randInt:Qh,randFloat:jh,randFloatSpread:tf,seededRandom:ef,degToRad:nf,radToDeg:sf,isPowerOfTwo:rf,ceilPowerOfTwo:af,floorPowerOfTwo:Ur,setQuaternionFromProperEuler:of,normalize:Oo,denormalize:Fo},el=class el{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};el.prototype.isVector2=!0;let Ft=el;class Ji{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],d=r[a+0],m=r[a+1],_=r[a+2],M=r[a+3];if(f!==M||l!==d||c!==m||u!==_){let p=l*d+c*m+u*_+f*M;p<0&&(d=-d,m=-m,_=-_,M=-M,p=-p);let h=1-o;if(p<.9995){const x=Math.acos(p),T=Math.sin(x);h=Math.sin(h*x)/T,o=Math.sin(o*x)/T,l=l*h+d*o,c=c*h+m*o,u=u*h+_*o,f=f*h+M*o}else{l=l*h+d*o,c=c*h+m*o,u=u*h+_*o,f=f*h+M*o;const x=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=x,c*=x,u*=x,f*=x}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[a],d=r[a+1],m=r[a+2],_=r[a+3];return t[e]=o*_+u*f+l*m-c*d,t[e+1]=l*_+u*d+c*f-o*m,t[e+2]=c*_+u*m+o*d-l*f,t[e+3]=u*_-o*f-l*d-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),f=o(r/2),d=l(n/2),m=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=d*u*f+c*m*_,this._y=c*m*f-d*u*_,this._z=c*u*_+d*m*f,this._w=c*u*f-d*m*_;break;case"YXZ":this._x=d*u*f+c*m*_,this._y=c*m*f-d*u*_,this._z=c*u*_-d*m*f,this._w=c*u*f+d*m*_;break;case"ZXY":this._x=d*u*f-c*m*_,this._y=c*m*f+d*u*_,this._z=c*u*_+d*m*f,this._w=c*u*f-d*m*_;break;case"ZYX":this._x=d*u*f-c*m*_,this._y=c*m*f+d*u*_,this._z=c*u*_-d*m*f,this._w=c*u*f+d*m*_;break;case"YZX":this._x=d*u*f+c*m*_,this._y=c*m*f+d*u*_,this._z=c*u*_-d*m*f,this._w=c*u*f-d*m*_;break;case"XZY":this._x=d*u*f-c*m*_,this._y=c*m*f-d*u*_,this._z=c*u*_+d*m*f,this._w=c*u*f+d*m*_;break;default:te("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],f=e[10],d=n+o+f;if(d>0){const m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(u-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>f){const m=2*Math.sqrt(1+n-o-f);this._w=(u-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>f){const m=2*Math.sqrt(1+o-n-f);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+u)/m}else{const m=2*Math.sqrt(1+f-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const nl=class nl{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(El.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(El.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*u,this.y=n+l*u+o*c-r*f,this.z=s+l*f+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return $r.copy(this).projectOnVector(t),this.sub($r)}reflect(t){return this.sub($r.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};nl.prototype.isVector3=!0;let q=nl;const $r=new q,El=new Ji,il=class il{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){const u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],f=n[7],d=n[2],m=n[5],_=n[8],M=s[0],p=s[3],h=s[6],x=s[1],T=s[4],v=s[7],y=s[2],S=s[5],g=s[8];return r[0]=a*M+o*x+l*y,r[3]=a*p+o*T+l*S,r[6]=a*h+o*v+l*g,r[1]=c*M+u*x+f*y,r[4]=c*p+u*T+f*S,r[7]=c*h+u*v+f*g,r[2]=d*M+m*x+_*y,r[5]=d*p+m*T+_*S,r[8]=d*h+m*v+_*g,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=u*a-o*c,d=o*l-u*r,m=c*r-a*l,_=e*f+n*d+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/_;return t[0]=f*M,t[1]=(s*c-u*n)*M,t[2]=(o*n-s*a)*M,t[3]=d*M,t[4]=(u*e-s*l)*M,t[5]=(s*r-o*e)*M,t[6]=m*M,t[7]=(n*l-c*e)*M,t[8]=(a*e-n*r)*M,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return gn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Qr.makeScale(t,e)),this}rotate(t){return gn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Qr.makeRotation(-t)),this}translate(t,e){return gn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Qr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};il.prototype.isMatrix3=!0;let ee=il;const Qr=new ee,wl=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tl=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lf(){const i={enabled:!0,workingColorSpace:Dr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===me&&(s.r=kn(s.r),s.g=kn(s.g),s.b=kn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===me&&(s.r=Vi(s.r),s.g=Vi(s.g),s.b=Vi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Qn?Ir:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Dr]:{primaries:t,whitePoint:n,transfer:Ir,toXYZ:wl,fromXYZ:Tl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:je},outputColorSpaceConfig:{drawingBufferColorSpace:je}},[je]:{primaries:t,whitePoint:n,transfer:me,toXYZ:wl,fromXYZ:Tl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:je}}}),i}const ce=lf();function kn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Vi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Mi;class cf{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Mi===void 0&&(Mi=Ts("canvas")),Mi.width=t.width,Mi.height=t.height;const s=Mi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Mi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ts("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=kn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(kn(e[n]/255)*255):e[n]=kn(e[n]);return{data:e,width:t.width,height:t.height}}else return te("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let uf=0;class Bo{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:uf++}),this.uuid=ei(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(jr(s[a].image)):r.push(jr(s[a]))}else r=jr(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function jr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?cf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(te("Texture: Unable to serialize Texture."),{})}let hf=0;const ta=new q;class Fe extends _i{constructor(t=Fe.DEFAULT_IMAGE,e=Fe.DEFAULT_MAPPING,n=Bn,s=Bn,r=Ye,a=Xi,o=Rn,l=tn,c=Fe.DEFAULT_ANISOTROPY,u=Qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=ei(),this.name="",this.source=new Bo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ft(0,0),this.repeat=new Ft(1,1),this.center=new Ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ta).x}get height(){return this.source.getSize(ta).y}get depth(){return this.source.getSize(ta).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){te(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){te(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Yc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ha:t.x=t.x-Math.floor(t.x);break;case Bn:t.x=t.x<0?0:1;break;case Va:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ha:t.y=t.y-Math.floor(t.y);break;case Bn:t.y=t.y<0?0:1;break;case Va:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Fe.DEFAULT_IMAGE=null;Fe.DEFAULT_MAPPING=Yc;Fe.DEFAULT_ANISOTROPY=1;const sl=class sl{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){const e=ne(t.w,-1,1);this.w=2*Math.acos(e);const n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],u=l[4],f=l[8],d=l[1],m=l[5],_=l[9],M=l[2],p=l[6],h=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-M)<.01&&Math.abs(_-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+M)<.1&&Math.abs(_+p)<.1&&Math.abs(c+m+h-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const T=(c+1)/2,v=(m+1)/2,y=(h+1)/2,S=(u+d)/4,g=(f+M)/4,b=(_+p)/4;return T>v&&T>y?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=S/n,r=g/n):v>y?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=S/s,r=b/s):y<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(y),n=g/r,s=b/r),this.set(n,s,r,e),this}let x=Math.sqrt((p-_)*(p-_)+(f-M)*(f-M)+(d-u)*(d-u));return Math.abs(x)<.001&&(x=1),this.x=(p-_)/x,this.y=(f-M)/x,this.z=(d-u)/x,this.w=Math.acos((c+m+h-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this.w=ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this.w=ne(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};sl.prototype.isVector4=!0;let ve=sl;class ff extends _i{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ye,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Fe({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:Ye,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){const o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Bo(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class _n extends ff{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class ru extends Fe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ye,this.minFilter=ye,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class df extends Fe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ye,this.minFilter=ye,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const Gr=class Gr{constructor(t,e,n,s,r,a,o,l,c,u,f,d,m,_,M,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,f,d,m,_,M,p)}set(t,e,n,s,r,a,o,l,c,u,f,d,m,_,M,p){const h=this.elements;return h[0]=t,h[4]=e,h[8]=n,h[12]=s,h[1]=r,h[5]=a,h[9]=o,h[13]=l,h[2]=c,h[6]=u,h[10]=f,h[14]=d,h[3]=m,h[7]=_,h[11]=M,h[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Gr().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,s=1/Si.setFromMatrixColumn(t,0).length(),r=1/Si.setFromMatrixColumn(t,1).length(),a=1/Si.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const d=a*u,m=a*f,_=o*u,M=o*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=m+_*c,e[5]=d-M*c,e[9]=-o*l,e[2]=M-d*c,e[6]=_+m*c,e[10]=a*l}else if(t.order==="YXZ"){const d=l*u,m=l*f,_=c*u,M=c*f;e[0]=d+M*o,e[4]=_*o-m,e[8]=a*c,e[1]=a*f,e[5]=a*u,e[9]=-o,e[2]=m*o-_,e[6]=M+d*o,e[10]=a*l}else if(t.order==="ZXY"){const d=l*u,m=l*f,_=c*u,M=c*f;e[0]=d-M*o,e[4]=-a*f,e[8]=_+m*o,e[1]=m+_*o,e[5]=a*u,e[9]=M-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const d=a*u,m=a*f,_=o*u,M=o*f;e[0]=l*u,e[4]=_*c-m,e[8]=d*c+M,e[1]=l*f,e[5]=M*c+d,e[9]=m*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const d=a*l,m=a*c,_=o*l,M=o*c;e[0]=l*u,e[4]=M-d*f,e[8]=_*f+m,e[1]=f,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=m*f+_,e[10]=d-M*f}else if(t.order==="XZY"){const d=a*l,m=a*c,_=o*l,M=o*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=d*f+M,e[5]=a*u,e[9]=m*f-_,e[2]=_*f-m,e[6]=o*u,e[10]=M*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(pf,t,mf)}lookAt(t,e,n){const s=this.elements;return $e.subVectors(t,e),$e.lengthSq()===0&&($e.z=1),$e.normalize(),Yn.crossVectors(n,$e),Yn.lengthSq()===0&&(Math.abs(n.z)===1?$e.x+=1e-4:$e.z+=1e-4,$e.normalize(),Yn.crossVectors(n,$e)),Yn.normalize(),Gs.crossVectors($e,Yn),s[0]=Yn.x,s[4]=Gs.x,s[8]=$e.x,s[1]=Yn.y,s[5]=Gs.y,s[9]=$e.y,s[2]=Yn.z,s[6]=Gs.z,s[10]=$e.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],f=n[5],d=n[9],m=n[13],_=n[2],M=n[6],p=n[10],h=n[14],x=n[3],T=n[7],v=n[11],y=n[15],S=s[0],g=s[4],b=s[8],D=s[12],E=s[1],L=s[5],N=s[9],C=s[13],k=s[2],O=s[6],F=s[10],z=s[14],J=s[3],I=s[7],$=s[11],dt=s[15];return r[0]=a*S+o*E+l*k+c*J,r[4]=a*g+o*L+l*O+c*I,r[8]=a*b+o*N+l*F+c*$,r[12]=a*D+o*C+l*z+c*dt,r[1]=u*S+f*E+d*k+m*J,r[5]=u*g+f*L+d*O+m*I,r[9]=u*b+f*N+d*F+m*$,r[13]=u*D+f*C+d*z+m*dt,r[2]=_*S+M*E+p*k+h*J,r[6]=_*g+M*L+p*O+h*I,r[10]=_*b+M*N+p*F+h*$,r[14]=_*D+M*C+p*z+h*dt,r[3]=x*S+T*E+v*k+y*J,r[7]=x*g+T*L+v*O+y*I,r[11]=x*b+T*N+v*F+y*$,r[15]=x*D+T*C+v*z+y*dt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],f=t[6],d=t[10],m=t[14],_=t[3],M=t[7],p=t[11],h=t[15],x=l*m-c*d,T=o*m-c*f,v=o*d-l*f,y=a*m-c*u,S=a*d-l*u,g=a*f-o*u;return e*(M*x-p*T+h*v)-n*(_*x-p*y+h*S)+s*(_*T-M*y+h*g)-r*(_*v-M*S+p*g)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=t[9],d=t[10],m=t[11],_=t[12],M=t[13],p=t[14],h=t[15],x=e*o-n*a,T=e*l-s*a,v=e*c-r*a,y=n*l-s*o,S=n*c-r*o,g=s*c-r*l,b=u*M-f*_,D=u*p-d*_,E=u*h-m*_,L=f*p-d*M,N=f*h-m*M,C=d*h-m*p,k=x*C-T*N+v*L+y*E-S*D+g*b;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/k;return t[0]=(o*C-l*N+c*L)*O,t[1]=(s*N-n*C-r*L)*O,t[2]=(M*g-p*S+h*y)*O,t[3]=(d*S-f*g-m*y)*O,t[4]=(l*E-a*C-c*D)*O,t[5]=(e*C-s*E+r*D)*O,t[6]=(p*v-_*g-h*T)*O,t[7]=(u*g-d*v+m*T)*O,t[8]=(a*N-o*E+c*b)*O,t[9]=(n*E-e*N-r*b)*O,t[10]=(_*S-M*v+h*x)*O,t[11]=(f*v-u*S-m*x)*O,t[12]=(o*D-a*L-l*b)*O,t[13]=(e*L-n*D+s*b)*O,t[14]=(M*T-_*y-p*x)*O,t[15]=(u*y-f*T+d*x)*O,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,f=o+o,d=r*c,m=r*u,_=r*f,M=a*u,p=a*f,h=o*f,x=l*c,T=l*u,v=l*f,y=n.x,S=n.y,g=n.z;return s[0]=(1-(M+h))*y,s[1]=(m+v)*y,s[2]=(_-T)*y,s[3]=0,s[4]=(m-v)*S,s[5]=(1-(d+h))*S,s[6]=(p+x)*S,s[7]=0,s[8]=(_+T)*g,s[9]=(p-x)*g,s[10]=(1-(d+M))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Si.set(s[0],s[1],s[2]).length();const o=Si.set(s[4],s[5],s[6]).length(),l=Si.set(s[8],s[9],s[10]).length();r<0&&(a=-a),cn.copy(this);const c=1/a,u=1/o,f=1/l;return cn.elements[0]*=c,cn.elements[1]*=c,cn.elements[2]*=c,cn.elements[4]*=u,cn.elements[5]*=u,cn.elements[6]*=u,cn.elements[8]*=f,cn.elements[9]*=f,cn.elements[10]*=f,e.setFromRotationMatrix(cn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=mn,l=!1){const c=this.elements,u=2*r/(e-t),f=2*r/(n-s),d=(e+t)/(e-t),m=(n+s)/(n-s);let _,M;if(l)_=r/(a-r),M=a*r/(a-r);else if(o===mn)_=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===ws)_=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=mn,l=!1){const c=this.elements,u=2/(e-t),f=2/(n-s),d=-(e+t)/(e-t),m=-(n+s)/(n-s);let _,M;if(l)_=1/(a-r),M=a/(a-r);else if(o===mn)_=-2/(a-r),M=-(a+r)/(a-r);else if(o===ws)_=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Gr.prototype.isMatrix4=!0;let de=Gr;const Si=new q,cn=new de,pf=new q(0,0,0),mf=new q(1,1,1),Yn=new q,Gs=new q,$e=new q,Al=new de,Rl=new Ji;class Vn{constructor(t=0,e=0,n=0,s=Vn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],f=s[2],d=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ne(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ne(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:te("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Al.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Al,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Rl.setFromEuler(this),this.setFromQuaternion(Rl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Vn.DEFAULT_ORDER="XYZ";class zo{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let gf=0;const Cl=new q,yi=new Ji,Ln=new de,Hs=new q,es=new q,_f=new q,xf=new Ji,Pl=new q(1,0,0),Ll=new q(0,1,0),Dl=new q(0,0,1),Il={type:"added"},vf={type:"removed"},bi={type:"childadded",child:null},ea={type:"childremoved",child:null};let na=!0,ia=!0;class Oe extends _i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gf++}),this.uuid=ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Oe.DEFAULT_UP.clone();const t=new q,e=new Vn,n=new Ji,s=new q(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new de},normalMatrix:{value:new ee}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=na,this.matrixWorldAutoUpdate=ia,this.matrixWorldNeedsUpdate=!1,this.layers=new zo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return yi.setFromAxisAngle(t,e),this.quaternion.multiply(yi),this}rotateOnWorldAxis(t,e){return yi.setFromAxisAngle(t,e),this.quaternion.premultiply(yi),this}rotateX(t){return this.rotateOnAxis(Pl,t)}rotateY(t){return this.rotateOnAxis(Ll,t)}rotateZ(t){return this.rotateOnAxis(Dl,t)}translateOnAxis(t,e){return Cl.copy(t).applyQuaternion(this.quaternion),this.position.add(Cl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Pl,t)}translateY(t){return this.translateOnAxis(Ll,t)}translateZ(t){return this.translateOnAxis(Dl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ln.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Hs.copy(t):Hs.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),es.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ln.lookAt(es,Hs,this.up):Ln.lookAt(Hs,es,this.up),this.quaternion.setFromRotationMatrix(Ln),s&&(Ln.extractRotation(s.matrixWorld),yi.setFromRotationMatrix(Ln),this.quaternion.premultiply(yi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(fe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Il),bi.child=t,this.dispatchEvent(bi),bi.child=null):fe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(vf),ea.child=t,this.dispatchEvent(ea),ea.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ln.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ln.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ln),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Il),bi.child=t,this.dispatchEvent(bi),bi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(es,t,_f),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(es,xf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),f=a(t.shapes),d=a(t.skeletons),m=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return gn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),na}static set DEFAULT_MATRIX_AUTO_UPDATE(t){gn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),na=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return gn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ia}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){gn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ia=t}}Oe.DEFAULT_UP=new q(0,1,0);class Ie extends Oe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Mf={type:"move"};class sa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ie,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ie,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ie,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const M of t.hand.values()){const p=e.getJointPose(M,n),h=this._getHandJoint(c,M);p!==null&&(h.matrix.fromArray(p.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=p.radius),h.visible=p!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),m=.02,_=.005;c.inputState.pinching&&d>m+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=m-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Mf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ie;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const au={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},un={h:0,s:0,l:0},oi={h:0,s:0,l:0};function ra(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Jt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,ce.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ce.workingColorSpace){if(t=Uo(t,1),e=ne(e,0,1),n=ne(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ra(a,r,t+1/3),this.g=ra(a,r,t),this.b=ra(a,r,t-1/3)}return ce.colorSpaceToWorking(this,s),this}setStyle(t,e=je){function n(r){r!==void 0&&parseFloat(r)<1&&te("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:te("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);te("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=je){const n=au[t.toLowerCase()];return n!==void 0?this.setHex(n,e):te("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=kn(t.r),this.g=kn(t.g),this.b=kn(t.b),this}copyLinearToSRGB(t){return this.r=Vi(t.r),this.g=Vi(t.g),this.b=Vi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=je){return ce.workingToColorSpace(Ge.copy(this),t),Math.round(ne(Ge.r*255,0,255))*65536+Math.round(ne(Ge.g*255,0,255))*256+Math.round(ne(Ge.b*255,0,255))}getHexString(t=je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.workingToColorSpace(Ge.copy(this),e);const n=Ge.r,s=Ge.g,r=Ge.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ce.workingColorSpace){return ce.workingToColorSpace(Ge.copy(this),e),t.r=Ge.r,t.g=Ge.g,t.b=Ge.b,t}getStyle(t=je){ce.workingToColorSpace(Ge.copy(this),t);const e=Ge.r,n=Ge.g,s=Ge.b;return t!==je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(un),this.setHSL(un.h+t,un.s+e,un.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(un),t.getHSL(oi),un.s===0&&(un.h=oi.h),oi.s===0&&(oi.h=un.h);const n=vs(un.h,oi.h,e),s=vs(un.s,oi.s,e),r=vs(un.l,oi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ge=new Jt;Jt.NAMES=au;class Ls{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Jt(t),this.density=e}clone(){return new Ls(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class ko extends Oe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vn,this.environmentIntensity=1,this.environmentRotation=new Vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const hn=new q,Dn=new q,aa=new q,In=new q,Ei=new q,wi=new q,Nl=new q,oa=new q,la=new q,ca=new q,ua=new ve,ha=new ve,fa=new ve;class On{constructor(t=new q,e=new q,n=new q){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),hn.subVectors(t,e),s.cross(hn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){hn.subVectors(s,e),Dn.subVectors(n,e),aa.subVectors(t,e);const a=hn.dot(hn),o=hn.dot(Dn),l=hn.dot(aa),c=Dn.dot(Dn),u=Dn.dot(aa),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;const d=1/f,m=(c*l-o*u)*d,_=(a*u-o*l)*d;return r.set(1-m-_,_,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,In)===null?!1:In.x>=0&&In.y>=0&&In.x+In.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,In)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,In.x),l.addScaledVector(a,In.y),l.addScaledVector(o,In.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return ua.setScalar(0),ha.setScalar(0),fa.setScalar(0),ua.fromBufferAttribute(t,e),ha.fromBufferAttribute(t,n),fa.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ua,r.x),a.addScaledVector(ha,r.y),a.addScaledVector(fa,r.z),a}static isFrontFacing(t,e,n,s){return hn.subVectors(n,e),Dn.subVectors(t,e),hn.cross(Dn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hn.subVectors(this.c,this.b),Dn.subVectors(this.a,this.b),hn.cross(Dn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return On.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return On.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return On.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return On.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return On.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;Ei.subVectors(s,n),wi.subVectors(r,n),oa.subVectors(t,n);const l=Ei.dot(oa),c=wi.dot(oa);if(l<=0&&c<=0)return e.copy(n);la.subVectors(t,s);const u=Ei.dot(la),f=wi.dot(la);if(u>=0&&f<=u)return e.copy(s);const d=l*f-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(n).addScaledVector(Ei,a);ca.subVectors(t,r);const m=Ei.dot(ca),_=wi.dot(ca);if(_>=0&&m<=_)return e.copy(r);const M=m*c-l*_;if(M<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(n).addScaledVector(wi,o);const p=u*_-m*f;if(p<=0&&f-u>=0&&m-_>=0)return Nl.subVectors(r,s),o=(f-u)/(f-u+(m-_)),e.copy(s).addScaledVector(Nl,o);const h=1/(p+M+d);return a=M*h,o=d*h,e.copy(n).addScaledVector(Ei,a).addScaledVector(wi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class xi{constructor(t=new q(1/0,1/0,1/0),e=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(fn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(fn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=fn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,fn):fn.fromBufferAttribute(r,a),fn.applyMatrix4(t.matrixWorld),this.expandByPoint(fn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Vs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Vs.copy(n.boundingBox)),Vs.applyMatrix4(t.matrixWorld),this.union(Vs)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,fn),fn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ns),Ws.subVectors(this.max,ns),Ti.subVectors(t.a,ns),Ai.subVectors(t.b,ns),Ri.subVectors(t.c,ns),!da(Sf,Ti,Ai,Ri,Ws)))return!1;Kn.subVectors(Ai,Ti),Zn.subVectors(Ri,Ai),li.subVectors(Ti,Ri);let e=[0,-Kn.z,Kn.y,0,-Zn.z,Zn.y,0,-li.z,li.y,Kn.z,0,-Kn.x,Zn.z,0,-Zn.x,li.z,0,-li.x,-Kn.y,Kn.x,0,-Zn.y,Zn.x,0,-li.y,li.x,0];return da(e,Ti,Ai,Ri,Ws)?(Xs.crossVectors(Kn,Zn),e=[Xs.x,Xs.y,Xs.z],da(e,Ti,Ai,Ri,Ws)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(fn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Nn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Nn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Nn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Nn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Nn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Nn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Nn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Nn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Nn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Nn=[new q,new q,new q,new q,new q,new q,new q,new q],fn=new q,Vs=new xi,Ti=new q,Ai=new q,Ri=new q,Kn=new q,Zn=new q,li=new q,ns=new q,Ws=new q,Xs=new q,ci=new q,Sf=[1,0,0,0,1,0,0,0,1];function da(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ci.fromArray(i,r);const o=s.x*Math.abs(ci.x)+s.y*Math.abs(ci.y)+s.z*Math.abs(ci.z),l=t.dot(ci),c=e.dot(ci),u=n.dot(ci);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const we=new q,qs=new Ft;let yf=0;class xn extends _i{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=iu,this.updateRanges=[],this.gpuType=en,this.version=0,this._normalizationScale=t!==void 0?Hr(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)qs.fromBufferAttribute(this,e),qs.applyMatrix3(t),this.setXY(e,qs.x,qs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix3(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix4(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyNormalMatrix(t),this.setXYZ(e,we.x,we.y,we.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.transformDirection(t),this.setXYZ(e,we.x,we.y,we.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Fo(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Oo(t,this.array)}}class ou extends xn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class lu extends xn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class oe extends xn{constructor(t,e,n){super(new Float32Array(t),e,n)}}const bf=new xi,is=new q,pa=new q;class $i{constructor(t=new q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):bf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;is.subVectors(t,this.center);const e=is.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(is,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(pa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(is.copy(t.center).add(pa)),this.expandByPoint(is.copy(t.center).sub(pa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Ef=0;const rn=new de,ma=new Oe,Ci=new q,Qe=new xi,ss=new xi,yn=new q,Ys=new q,Ks=new q;class be extends _i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ef++}),this.uuid=ei(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Hh(t)?lu:ou)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return rn.makeRotationFromQuaternion(t),this.applyMatrix4(rn),this}rotateX(t){return rn.makeRotationX(t),this.applyMatrix4(rn),this}rotateY(t){return rn.makeRotationY(t),this.applyMatrix4(rn),this}rotateZ(t){return rn.makeRotationZ(t),this.applyMatrix4(rn),this}translate(t,e,n){return rn.makeTranslation(t,e,n),this.applyMatrix4(rn),this}scale(t,e,n){return rn.makeScale(t,e,n),this.applyMatrix4(rn),this}lookAt(t){return ma.lookAt(t),ma.updateMatrix(),this.applyMatrix4(ma.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ci).negate(),this.translate(Ci.x,Ci.y,Ci.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new oe(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&te("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){fe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Qe.setFromBufferAttribute(r),this.morphTargetsRelative?(Ys.addVectors(this.boundingBox.min,Qe.min),Ks.addVectors(this.boundingBox.max,Qe.max),this.boundingBox.expandByPoint(Ys),this.boundingBox.expandByPoint(Ks)):(this.boundingBox.expandByPoint(Qe.min),this.boundingBox.expandByPoint(Qe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&fe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $i);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){fe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){const n=this.boundingSphere.center;if(Qe.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];ss.setFromBufferAttribute(o),this.morphTargetsRelative?(Ys.addVectors(Qe.min,ss.min),Ks.addVectors(Qe.max,ss.max),Qe.expandByPoint(Ys),Qe.expandByPoint(Ks)):(Qe.expandByPoint(ss.min),Qe.expandByPoint(ss.max))}Qe.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)yn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(yn));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)yn.fromBufferAttribute(o,c),l&&(Ci.fromBufferAttribute(t,c),yn.add(Ci)),s=Math.max(s,n.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&fe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){fe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new xn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new q,l[D]=new q;const u=new q,f=new q,d=new q,m=new Ft,_=new Ft,M=new Ft,p=new q,h=new q;function x(D,E,L){c[D]=c[E]=c[L]=1,u.fromBufferAttribute(n,D),f.fromBufferAttribute(n,E),d.fromBufferAttribute(n,L),m.fromBufferAttribute(r,D),_.fromBufferAttribute(r,E),M.fromBufferAttribute(r,L),f.sub(u),d.sub(u),_.sub(m),M.sub(m);const N=1/(_.x*M.y-M.x*_.y);isFinite(N)&&(p.copy(f).multiplyScalar(M.y).addScaledVector(d,-_.y).multiplyScalar(N),h.copy(d).multiplyScalar(_.x).addScaledVector(f,-M.x).multiplyScalar(N),o[D].add(p),o[E].add(p),o[L].add(p),l[D].add(h),l[E].add(h),l[L].add(h))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let D=0,E=T.length;D<E;++D){const L=T[D],N=L.start,C=L.count;for(let k=N,O=Math.min(t.count,N+C);k<O;k+=3)x(t.getX(k+0),t.getX(k+1),t.getX(k+2))}const v=new q,y=new q,S=new q,g=new q;function b(D){S.fromBufferAttribute(s,D),g.copy(S);const E=o[D];v.copy(E),v.sub(S.multiplyScalar(S.dot(E))).normalize(),v.lengthSq()===0&&(Math.abs(g.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(g,v).normalize()),y.crossVectors(g,E);const N=y.dot(l[D])<0?-1:1;a.setXYZW(D,v.x,v.y,v.z,N)}for(let D=0,E=n.count;D<E;++D)c[D]&&b(D);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new xn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);const s=new q,r=new q,a=new q,o=new q,l=new q,c=new q,u=new q,f=new q;if(t)for(let d=0,m=t.count;d<m;d+=3){const _=t.getX(d+0),M=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,M),a.fromBufferAttribute(e,p),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,p),o.add(u),l.add(u),c.add(u),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,m=e.count;d<m;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)yn.fromBufferAttribute(t,e),yn.normalize(),t.setXYZ(e,yn.x,yn.y,yn.z)}toNonIndexed(){function t(o,l){const c=o.array,u=o.itemSize,f=o.normalized,d=new c.constructor(l.length*u);let m=0,_=0;for(let M=0,p=l.length;M<p;M++){o.isInterleavedBufferAttribute?m=l[M]*o.data.stride+o.offset:m=l[M]*u;for(let h=0;h<u;h++)d[_++]=c[m++]}return new xn(d,u,f)}if(this.index===null)return te("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new be,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){const d=c[u],m=t(d,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){const m=c[f];u.push(m.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(e))}const r=t.morphAttributes;for(const c in r){const u=[],f=r[c];for(let d=0,m=f.length;d<m;d++)u.push(f[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,u=a.length;c<u;c++){const f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class wf{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=iu,this.updateRanges=[],this.version=0,this.uuid=ei()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Ul(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Ul(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Ul(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ei()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const Ve=new q;class Fr{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Hr(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Nr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new xn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Fr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Nr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Fo(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Oo(t,this.data.array)}}const ga=new q,Tf=new q,Af=new ee;class Tn{constructor(t=new q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=ga.subVectors(n,e).cross(Tf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const s=t.delta(ga),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Af.getNormalMatrix(t),s=this.coplanarPoint(ga).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let Rf=0;class ni extends _i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rf++}),this.uuid=ei(),this.name="",this.type="Material",this.blending=_s,this.side=pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bc,this.blendDst=zc,this.blendEquation=zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Jt(0,0,0),this.blendAlpha=0,this.depthFunc=bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Jr,this.stencilZFail=Jr,this.stencilZPass=Jr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){te(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){te(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Jt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Tn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ft().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ft().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class cu extends ni{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Jt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Pi;const rs=new q,Li=new q,Di=new q,Ii=new Ft,as=new Ft,uu=new de,Zs=new q,os=new q,Js=new q,Fl=new Ft,_a=new Ft,Ol=new Ft;class Cf extends Oe{constructor(t=new cu){if(super(),this.isSprite=!0,this.type="Sprite",Pi===void 0){Pi=new be;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new wf(e,5);Pi.setIndex([0,1,2,0,2,3]),Pi.setAttribute("position",new Fr(n,3,0,!1)),Pi.setAttribute("uv",new Fr(n,2,3,!1))}this.geometry=Pi,this.material=t,this.center=new Ft(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&fe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Li.setFromMatrixScale(this.matrixWorld),uu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Di.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Li.multiplyScalar(-Di.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;$s(Zs.set(-.5,-.5,0),Di,a,Li,s,r),$s(os.set(.5,-.5,0),Di,a,Li,s,r),$s(Js.set(.5,.5,0),Di,a,Li,s,r),Fl.set(0,0),_a.set(1,0),Ol.set(1,1);let o=t.ray.intersectTriangle(Zs,os,Js,!1,rs);if(o===null&&($s(os.set(-.5,.5,0),Di,a,Li,s,r),_a.set(0,1),o=t.ray.intersectTriangle(Zs,Js,os,!1,rs),o===null))return;const l=t.ray.origin.distanceTo(rs);l<t.near||l>t.far||e.push({distance:l,point:rs.clone(),uv:On.getInterpolation(rs,Zs,os,Js,Fl,_a,Ol,new Ft),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}}function $s(i,t,e,n,s,r){Ii.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(as.x=r*Ii.x-s*Ii.y,as.y=s*Ii.x+r*Ii.y):as.copy(Ii),i.copy(t),i.x+=as.x,i.y+=as.y,i.applyMatrix4(uu)}const Un=new q,xa=new q,Qs=new q,js=new q;class Go{constructor(t=new q,e=new q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Un)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Un.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Un.copy(this.origin).addScaledVector(this.direction,e),Un.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){xa.copy(t).add(e).multiplyScalar(.5),Qs.copy(e).sub(t).normalize(),js.copy(this.origin).sub(xa);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Qs),o=js.dot(this.direction),l=-js.dot(Qs),c=js.lengthSq(),u=Math.abs(1-a*a);let f,d,m,_;if(u>0)if(f=a*l-o,d=a*o-l,_=r*u,f>=0)if(d>=-_)if(d<=_){const M=1/u;f*=M,d*=M,m=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=r,f=Math.max(0,-(a*d+o)),m=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(a*d+o)),m=-f*f+d*(d+2*l)+c;else d<=-_?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),m=-f*f+d*(d+2*l)+c):d<=_?(f=0,d=Math.min(Math.max(-r,-l),r),m=d*(d+2*l)+c):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),m=-f*f+d*(d+2*l)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),m=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(xa).addScaledVector(Qs,d),m}intersectSphere(t,e){if(t.radius<0)return null;Un.subVectors(t.center,this.origin);const n=Un.dot(this.direction),s=Un.dot(Un)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,a=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,a=(t.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(o=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Un)!==null}intersectTriangle(t,e,n,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,f=t.x-a.x,d=t.y-a.y,m=t.z-a.z,_=e.x-a.x,M=e.y-a.y,p=e.z-a.z,h=n.x-a.x,x=n.y-a.y,T=n.z-a.z,v=Math.abs(l),y=Math.abs(c),S=Math.abs(u);let g,b,D,E,L,N,C,k,O,F,z,J;if(v>=y&&v>=S?(D=l,N=f,O=_,J=h,l>=0?(g=c,b=u,E=d,L=m,C=M,k=p,F=x,z=T):(g=u,b=c,E=m,L=d,C=p,k=M,F=T,z=x)):y>=S?(D=c,N=d,O=M,J=x,c>=0?(g=u,b=l,E=m,L=f,C=p,k=_,F=T,z=h):(g=l,b=u,E=f,L=m,C=_,k=p,F=h,z=T)):(D=u,N=m,O=p,J=T,u>=0?(g=l,b=c,E=f,L=d,C=_,k=M,F=h,z=x):(g=c,b=l,E=d,L=f,C=M,k=_,F=x,z=h)),D===0)return null;const I=g/D,$=b/D,dt=1/D,_t=E-I*N,Et=L-$*N,nt=C-I*O,ct=k-$*O,Rt=F-I*J,Q=z-$*J,rt=Rt*ct-Q*nt,Z=_t*Q-Et*Rt,mt=nt*Et-ct*_t;if(s){if(rt<0||Z<0||mt<0)return null}else if((rt<0||Z<0||mt<0)&&(rt>0||Z>0||mt>0))return null;const X=rt+Z+mt;if(X===0)return null;const K=dt*(rt*N+Z*O+mt*J);return(X>0?K<0:K>0)?null:this.at(K/X,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Re extends ni{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=Ao,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Bl=new de,ui=new Go,tr=new $i,zl=new q,er=new q,nr=new q,ir=new q,kl=new q,Gl=new q,Hl=new q,sr=new Ft,rr=new Ft,ar=new Ft,va=new ve,or=new ve,Vl=new q,lr=new q;class ue extends Oe{constructor(t=new be,e=new Re){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){const s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);const l=this.morphTargetInfluences;if(a&&l){or.setScalar(0);for(let c=0,u=a.length;c<u;c++){const f=l[c];f!==0&&(va.fromBufferAttribute(a[c],e),o?or.addScaledVector(va,f):or.addScaledVector(va.sub(n),f))}n.add(or)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),tr.copy(n.boundingSphere),tr.applyMatrix4(r),ui.copy(t.ray).recast(t.near),!(tr.containsPoint(ui.origin)===!1&&(ui.intersectSphere(tr,zl)===null||ui.origin.distanceToSquared(zl)>(t.far-t.near)**2))&&(Bl.copy(r).invert(),ui.copy(t.ray).applyMatrix4(Bl),!(n.boundingBox!==null&&ui.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ui)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,d=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,M=d.length;_<M;_++){const p=d[_],h=a[p.materialIndex],x=Math.max(p.start,m.start),T=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let v=x,y=T;v<y;v+=3){const S=o.getX(v),g=o.getX(v+1),b=o.getX(v+2);s=cr(this,h,t,n,c,u,f,S,g,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const _=Math.max(0,m.start),M=Math.min(o.count,m.start+m.count);for(let p=_,h=M;p<h;p+=3){const x=o.getX(p),T=o.getX(p+1),v=o.getX(p+2);s=cr(this,a,t,n,c,u,f,x,T,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,M=d.length;_<M;_++){const p=d[_],h=a[p.materialIndex],x=Math.max(p.start,m.start),T=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let v=x,y=T;v<y;v+=3){const S=v,g=v+1,b=v+2;s=cr(this,h,t,n,c,u,f,S,g,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const _=Math.max(0,m.start),M=Math.min(l.count,m.start+m.count);for(let p=_,h=M;p<h;p+=3){const x=p,T=p+1,v=p+2;s=cr(this,a,t,n,c,u,f,x,T,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function Pf(i,t,e,n,s,r,a,o){let l;if(t.side===Xe?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===pi,o),l===null)return null;lr.copy(o),lr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(lr);return c<e.near||c>e.far?null:{distance:c,point:lr.clone(),object:i}}function cr(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,er),i.getVertexAttribute("position",l,nr),i.getVertexAttribute("position",c,ir);const u=Pf(i,t,e,n,er,nr,ir,Vl);if(u){const f=new q;On.getBarycoord(Vl,er,nr,ir,f),s&&(i.getVertexAttribute("uv",o,sr),i.getVertexAttribute("uv",l,rr),i.getVertexAttribute("uv",c,ar),u.uv=new Ft().addScaledVector(sr,f.x).addScaledVector(rr,f.y).addScaledVector(ar,f.z)),r&&(i.getVertexAttribute("uv1",o,sr),i.getVertexAttribute("uv1",l,rr),i.getVertexAttribute("uv1",c,ar),u.uv1=new Ft().addScaledVector(sr,f.x).addScaledVector(rr,f.y).addScaledVector(ar,f.z)),a&&(i.getVertexAttribute("normal",o,kl),i.getVertexAttribute("normal",l,Gl),i.getVertexAttribute("normal",c,Hl),u.normal=new q().addScaledVector(kl,f.x).addScaledVector(Gl,f.y).addScaledVector(Hl,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new q,materialIndex:0};On.getNormal(er,nr,ir,d.normal),u.face=d,u.barycoord=f}return u}class hu extends Fe{constructor(t=null,e=1,n=1,s,r,a,o,l,c=ye,u=ye,f,d){super(null,a,o,l,c,u,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Wl extends xn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ni=new de,Xl=new de,ur=[],ql=new xi,Lf=new de,ls=new ue,cs=new $i;class Or extends ue{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Wl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Lf)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new xi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ni),ql.copy(t.boundingBox).applyMatrix4(Ni),this.boundingBox.union(ql)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new $i),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ni),cs.copy(t.boundingSphere).applyMatrix4(Ni),this.boundingSphere.union(cs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(ls.geometry=this.geometry,ls.material=this.material,ls.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cs.copy(this.boundingSphere),cs.applyMatrix4(n),t.ray.intersectsSphere(cs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ni),Xl.multiplyMatrices(n,Ni),ls.matrixWorld=Xl,ls.raycast(t,ur);for(let a=0,o=ur.length;a<o;a++){const l=ur[a];l.instanceId=r,l.object=this,e.push(l)}ur.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Wl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new hu(new Float32Array(s*this.count),s,this.count,Lo,en));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const hi=new $i,Df=new Ft(.5,.5),hr=new q;class Cs{constructor(t=new Tn,e=new Tn,n=new Tn,s=new Tn,r=new Tn,a=new Tn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=mn,n=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],f=r[5],d=r[6],m=r[7],_=r[8],M=r[9],p=r[10],h=r[11],x=r[12],T=r[13],v=r[14],y=r[15];if(s[0].setComponents(c-a,m-u,h-_,y-x).normalize(),s[1].setComponents(c+a,m+u,h+_,y+x).normalize(),s[2].setComponents(c+o,m+f,h+M,y+T).normalize(),s[3].setComponents(c-o,m-f,h-M,y-T).normalize(),n)s[4].setComponents(l,d,p,v).normalize(),s[5].setComponents(c-l,m-d,h-p,y-v).normalize();else if(s[4].setComponents(c-l,m-d,h-p,y-v).normalize(),e===mn)s[5].setComponents(c+l,m+d,h+p,y+v).normalize();else if(e===ws)s[5].setComponents(l,d,p,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),hi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),hi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(hi)}intersectsSprite(t){hi.center.set(0,0,0);const e=Df.distanceTo(t.center);return hi.radius=.7071067811865476+e,hi.applyMatrix4(t.matrixWorld),this.intersectsSphere(hi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(hr.x=s.normal.x>0?t.max.x:t.min.x,hr.y=s.normal.y>0?t.max.y:t.min.y,hr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(hr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Yl=new de;class Ho{constructor(){this.coordinateSystem=mn,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){const r=e[s];Yl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Cs),n[s].setFromProjectionMatrix(Yl,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Cs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new Ho().copy(this)}}class Vo extends ni{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Jt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Kl=new de,So=new Go,fr=new $i,dr=new q;class fu extends Oe{constructor(t=new be,e=new Vo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fr.copy(n.boundingSphere),fr.applyMatrix4(s),fr.radius+=r,t.ray.intersectsSphere(fr)===!1)return;Kl.copy(s).invert(),So.copy(t.ray).applyMatrix4(Kl);const o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){const d=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let _=d,M=m;_<M;_++){const p=c.getX(_);dr.fromBufferAttribute(f,p),Zl(dr,p,l,s,t,e,this)}}else{const d=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let _=d,M=m;_<M;_++)dr.fromBufferAttribute(f,_),Zl(dr,_,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Zl(i,t,e,n,s,r,a){const o=So.distanceSqToPoint(i);if(o<e){const l=new q;So.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class du extends Fe{constructor(t=[],e=jn,n,s,r,a,o,l,c,u){super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class If extends Fe{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Yi extends Fe{constructor(t,e,n=Cn,s,r,a,o=ye,l=ye,c,u=Hn,f=1){if(u!==Hn&&u!==Fn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:f};super(d,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Bo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class pu extends Yi{constructor(t,e=Cn,n=jn,s,r,a=ye,o=ye,l,c=Hn){const u={width:t,height:t,depth:1},f=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class mu extends Fe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Wn extends be{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],f=[];let d=0,m=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(u,3)),this.setAttribute("uv",new oe(f,2));function _(M,p,h,x,T,v,y,S,g,b,D){const E=v/g,L=y/b,N=v/2,C=y/2,k=S/2,O=g+1,F=b+1;let z=0,J=0;const I=new q;for(let $=0;$<F;$++){const dt=$*L-C;for(let _t=0;_t<O;_t++){const Et=_t*E-N;I[M]=Et*x,I[p]=dt*T,I[h]=k,c.push(I.x,I.y,I.z),I[M]=0,I[p]=0,I[h]=S>0?1:-1,u.push(I.x,I.y,I.z),f.push(_t/g),f.push(1-$/b),z+=1}}for(let $=0;$<b;$++)for(let dt=0;dt<g;dt++){const _t=d+dt+O*$,Et=d+dt+O*($+1),nt=d+(dt+1)+O*($+1),ct=d+(dt+1)+O*$;l.push(_t,Et,ct),l.push(Et,nt,ct),J+=6}o.addGroup(m,J,D),m+=J,d+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Wo extends be{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],u=e/2,f=Math.PI/2*t,d=e,m=2*f+d,_=n*2+r,M=s+1,p=new q,h=new q;for(let x=0;x<=_;x++){let T=0,v=0,y=0,S=0;if(x<=n){const D=x/n,E=D*Math.PI/2;v=-u-t*Math.cos(E),y=t*Math.sin(E),S=-t*Math.cos(E),T=D*f}else if(x<=n+r){const D=(x-n)/r;v=-u+D*e,y=t,S=0,T=f+D*d}else{const D=(x-n-r)/n,E=D*Math.PI/2;v=u+t*Math.sin(E),y=t*Math.cos(E),S=t*Math.sin(E),T=f+d+D*f}const g=Math.max(0,Math.min(1,T/m));let b=0;x===0?b=-.5/s:x===_&&(b=.5/s);for(let D=0;D<=s;D++){const E=D/s,L=E*Math.PI*2,N=Math.sin(L),C=Math.cos(L);h.x=-y*C,h.y=v,h.z=y*N,o.push(h.x,h.y,h.z),p.set(-y*C,S,y*N),p.normalize(),l.push(p.x,p.y,p.z),c.push(E+b,g)}if(x>0){const D=(x-1)*M;for(let E=0;E<s;E++){const L=D+E,N=D+E+1,C=x*M+E,k=x*M+E+1;a.push(L,N,C),a.push(N,k,C)}}}this.setIndex(a),this.setAttribute("position",new oe(o,3)),this.setAttribute("normal",new oe(l,3)),this.setAttribute("uv",new oe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wo(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Ki extends be{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new q,u=new Ft;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){const m=n+f/e*s;c.x=t*Math.cos(m),c.y=t*Math.sin(m),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[d]/t+1)/2,u.y=(a[d+1]/t+1)/2,l.push(u.x,u.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new oe(a,3)),this.setAttribute("normal",new oe(o,3)),this.setAttribute("uv",new oe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ki(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ne extends be{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],f=[],d=[],m=[];let _=0;const M=[],p=n/2;let h=0;x(),a===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new oe(f,3)),this.setAttribute("normal",new oe(d,3)),this.setAttribute("uv",new oe(m,2));function x(){const v=new q,y=new q;let S=0;const g=(e-t)/n;for(let b=0;b<=r;b++){const D=[],E=b/r,L=E*(e-t)+t;for(let N=0;N<=s;N++){const C=N/s,k=C*l+o,O=Math.sin(k),F=Math.cos(k);y.x=L*O,y.y=-E*n+p,y.z=L*F,f.push(y.x,y.y,y.z),v.set(O,g,F).normalize(),d.push(v.x,v.y,v.z),m.push(C,1-E),D.push(_++)}M.push(D)}for(let b=0;b<s;b++)for(let D=0;D<r;D++){const E=M[D][b],L=M[D+1][b],N=M[D+1][b+1],C=M[D][b+1];(t>0||D!==0)&&(u.push(E,L,C),S+=3),(e>0||D!==r-1)&&(u.push(L,N,C),S+=3)}c.addGroup(h,S,0),h+=S}function T(v){const y=_,S=new Ft,g=new q;let b=0;const D=v===!0?t:e,E=v===!0?1:-1;for(let N=1;N<=s;N++)f.push(0,p*E,0),d.push(0,E,0),m.push(.5,.5),_++;const L=_;for(let N=0;N<=s;N++){const k=N/s*l+o,O=Math.cos(k),F=Math.sin(k);g.x=D*F,g.y=p*E,g.z=D*O,f.push(g.x,g.y,g.z),d.push(0,E,0),S.x=O*.5+.5,S.y=F*.5*E+.5,m.push(S.x,S.y),_++}for(let N=0;N<s;N++){const C=y+N,k=L+N;v===!0?u.push(k,k+1,C):u.push(k+1,k,C),b+=3}c.addGroup(h,b,v===!0?1:2),h+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ne(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Gn extends Ne{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Gn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ds extends be{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new oe(r,3)),this.setAttribute("normal",new oe(r.slice(),3)),this.setAttribute("uv",new oe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const T=new q,v=new q,y=new q;for(let S=0;S<e.length;S+=3)m(e[S+0],T),m(e[S+1],v),m(e[S+2],y),l(T,v,y,x)}function l(x,T,v,y){const S=y+1,g=[];for(let b=0;b<=S;b++){g[b]=[];const D=x.clone().lerp(v,b/S),E=T.clone().lerp(v,b/S),L=S-b;for(let N=0;N<=L;N++)N===0&&b===S?g[b][N]=D:g[b][N]=D.clone().lerp(E,N/L)}for(let b=0;b<S;b++)for(let D=0;D<2*(S-b)-1;D++){const E=Math.floor(D/2);D%2===0?(d(g[b][E+1]),d(g[b+1][E]),d(g[b][E])):(d(g[b][E+1]),d(g[b+1][E+1]),d(g[b+1][E]))}}function c(x){const T=new q;for(let v=0;v<r.length;v+=3)T.x=r[v+0],T.y=r[v+1],T.z=r[v+2],T.normalize().multiplyScalar(x),r[v+0]=T.x,r[v+1]=T.y,r[v+2]=T.z}function u(){const x=new q;for(let T=0;T<r.length;T+=3){x.x=r[T+0],x.y=r[T+1],x.z=r[T+2];const v=p(x)/2/Math.PI+.5,y=h(x)/Math.PI+.5;a.push(v,1-y)}_(),f()}function f(){for(let x=0;x<a.length;x+=6){const T=a[x+0],v=a[x+2],y=a[x+4],S=Math.max(T,v,y),g=Math.min(T,v,y);S>.9&&g<.1&&(T<.2&&(a[x+0]+=1),v<.2&&(a[x+2]+=1),y<.2&&(a[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function m(x,T){const v=x*3;T.x=t[v+0],T.y=t[v+1],T.z=t[v+2]}function _(){const x=new q,T=new q,v=new q,y=new q,S=new Ft,g=new Ft,b=new Ft;for(let D=0,E=0;D<r.length;D+=9,E+=6){x.set(r[D+0],r[D+1],r[D+2]),T.set(r[D+3],r[D+4],r[D+5]),v.set(r[D+6],r[D+7],r[D+8]),S.set(a[E+0],a[E+1]),g.set(a[E+2],a[E+3]),b.set(a[E+4],a[E+5]),y.copy(x).add(T).add(v).divideScalar(3);const L=p(y);M(S,E+0,x,L),M(g,E+2,T,L),M(b,E+4,v,L)}}function M(x,T,v,y){y<0&&x.x===1&&(a[T]=x.x-1),v.x===0&&v.z===0&&(a[T]=y/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function h(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ds(t.vertices,t.indices,t.radius,t.detail)}}class Ps extends Ds{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ps(t.radius,t.detail)}}class Xn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){te("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const u=n[s],d=n[s+1]-u,m=(a-u)/d;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Ft:new q);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new q,s=[],r=[],a=[],o=new q,l=new de;for(let m=0;m<=t;m++){const _=m/t;s[m]=this.getTangentAt(_,new q)}r[0]=new q,a[0]=new q;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();const _=Math.acos(ne(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(o,_))}a[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(ne(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(m=-m);for(let _=1;_<=t;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],m*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class gu extends Xn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Ft){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,m=c-this.aY;l=d*u-m*f+this.aX,c=d*f+m*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Nf extends gu{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Xo(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,f){let d=(a-r)/c-(o-r)/(c+u)+(o-a)/u,m=(o-a)/u-(l-a)/(u+f)+(l-o)/f;d*=u,m*=u,s(a,o,d,m)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const Jl=new q,$l=new q,Ma=new Xo,Sa=new Xo,ya=new Xo;class _u extends Xn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new q){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:($l.subVectors(s[0],s[1]).add(s[0]),c=$l);const f=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Jl.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Jl),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let _=Math.pow(c.distanceToSquared(f),m),M=Math.pow(f.distanceToSquared(d),m),p=Math.pow(d.distanceToSquared(u),m);M<1e-4&&(M=1),_<1e-4&&(_=M),p<1e-4&&(p=M),Ma.initNonuniformCatmullRom(c.x,f.x,d.x,u.x,_,M,p),Sa.initNonuniformCatmullRom(c.y,f.y,d.y,u.y,_,M,p),ya.initNonuniformCatmullRom(c.z,f.z,d.z,u.z,_,M,p)}else this.curveType==="catmullrom"&&(Ma.initCatmullRom(c.x,f.x,d.x,u.x,this.tension),Sa.initCatmullRom(c.y,f.y,d.y,u.y,this.tension),ya.initCatmullRom(c.z,f.z,d.z,u.z,this.tension));return n.set(Ma.calc(l),Sa.calc(l),ya.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new q().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Ql(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Uf(i,t){const e=1-i;return e*e*t}function Ff(i,t){return 2*(1-i)*i*t}function Of(i,t){return i*i*t}function Ms(i,t,e,n){return Uf(i,t)+Ff(i,e)+Of(i,n)}function Bf(i,t){const e=1-i;return e*e*e*t}function zf(i,t){const e=1-i;return 3*e*e*i*t}function kf(i,t){return 3*(1-i)*i*i*t}function Gf(i,t){return i*i*i*t}function Ss(i,t,e,n,s){return Bf(i,t)+zf(i,e)+kf(i,n)+Gf(i,s)}class Hf extends Xn{constructor(t=new Ft,e=new Ft,n=new Ft,s=new Ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ft){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ss(t,s.x,r.x,a.x,o.x),Ss(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Vf extends Xn{constructor(t=new q,e=new q,n=new q,s=new q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new q){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ss(t,s.x,r.x,a.x,o.x),Ss(t,s.y,r.y,a.y,o.y),Ss(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Wf extends Xn{constructor(t=new Ft,e=new Ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ft){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Xf extends Xn{constructor(t=new q,e=new q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new q){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new q){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class qf extends Xn{constructor(t=new Ft,e=new Ft,n=new Ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ft){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ms(t,s.x,r.x,a.x),Ms(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class xu extends Xn{constructor(t=new q,e=new q,n=new q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new q){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ms(t,s.x,r.x,a.x),Ms(t,s.y,r.y,a.y),Ms(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class qo extends Xn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ft){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Ql(o,l.x,c.x,u.x,f.x),Ql(o,l.y,c.y,u.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new Ft().fromArray(s))}return this}}var Yf=Object.freeze({__proto__:null,ArcCurve:Nf,CatmullRomCurve3:_u,CubicBezierCurve:Hf,CubicBezierCurve3:Vf,EllipseCurve:gu,LineCurve:Wf,LineCurve3:Xf,QuadraticBezierCurve:qf,QuadraticBezierCurve3:xu,SplineCurve:qo});class Is extends Ds{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Is(t.radius,t.detail)}}class Yo extends be{constructor(t=[new Ft(0,-.5),new Ft(.5,0),new Ft(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ne(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],u=1/e,f=new q,d=new Ft,m=new q,_=new q,M=new q;let p=0,h=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:p=t[x+1].x-t[x].x,h=t[x+1].y-t[x].y,m.x=h*1,m.y=-p,m.z=h*0,M.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case t.length-1:M.normalize(),l.push(M.x,M.y,M.z);break;default:p=t[x+1].x-t[x].x,h=t[x+1].y-t[x].y,m.x=h*1,m.y=-p,m.z=h*0,_.copy(m),m.x+=M.x,m.y+=M.y,m.z+=M.z,m.normalize(),l.push(m.x,m.y,m.z),M.copy(_)}for(let x=0;x<=e;x++){const T=n+x*u*s,v=Math.sin(T),y=Math.cos(T);for(let S=0;S<=t.length-1;S++){f.x=t[S].x*v,f.y=t[S].y,f.z=t[S].x*y,a.push(f.x,f.y,f.z),d.x=x/e,d.y=S/(t.length-1),o.push(d.x,d.y);const g=l[3*S+0]*v,b=l[3*S+1],D=l[3*S+0]*y;c.push(g,b,D)}}for(let x=0;x<e;x++)for(let T=0;T<t.length-1;T++){const v=T+x*t.length,y=v,S=v+t.length,g=v+t.length+1,b=v+1;r.push(y,S,b),r.push(g,b,S)}this.setIndex(r),this.setAttribute("position",new oe(a,3)),this.setAttribute("uv",new oe(o,2)),this.setAttribute("normal",new oe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yo(t.points,t.segments,t.phiStart,t.phiLength)}}class Me extends Ds{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Me(t.radius,t.detail)}}class ti extends be{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,f=t/o,d=e/l,m=[],_=[],M=[],p=[];for(let h=0;h<u;h++){const x=h*d-a;for(let T=0;T<c;T++){const v=T*f-r;_.push(v,-x,0),M.push(0,0,1),p.push(T/o),p.push(1-h/l)}}for(let h=0;h<l;h++)for(let x=0;x<o;x++){const T=x+c*h,v=x+c*(h+1),y=x+1+c*(h+1),S=x+1+c*h;m.push(T,v,S),m.push(v,y,S)}this.setIndex(m),this.setAttribute("position",new oe(_,3)),this.setAttribute("normal",new oe(M,3)),this.setAttribute("uv",new oe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ti(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ko extends be{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],u=[];let f=t;const d=(e-t)/s,m=new q,_=new Ft;for(let M=0;M<=s;M++){for(let p=0;p<=n;p++){const h=r+p/n*a;m.x=f*Math.cos(h),m.y=f*Math.sin(h),l.push(m.x,m.y,m.z),c.push(0,0,1),_.x=(m.x/e+1)/2,_.y=(m.y/e+1)/2,u.push(_.x,_.y)}f+=d}for(let M=0;M<s;M++){const p=M*(n+1);for(let h=0;h<n;h++){const x=h+p,T=x,v=x+n+1,y=x+n+2,S=x+1;o.push(T,v,S),o.push(v,y,S)}}this.setIndex(o),this.setAttribute("position",new oe(l,3)),this.setAttribute("normal",new oe(c,3)),this.setAttribute("uv",new oe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ko(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ke extends be{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const u=[],f=new q,d=new q,m=[],_=[],M=[],p=[];for(let h=0;h<=n;h++){const x=[],T=h/n,v=a+T*o,y=t*Math.cos(v),S=Math.sqrt(t*t-y*y);let g=0;h===0&&a===0?g=.5/e:h===n&&l===Math.PI&&(g=-.5/e);for(let b=0;b<=e;b++){const D=b/e,E=s+D*r;f.x=-S*Math.cos(E),f.y=y,f.z=S*Math.sin(E),_.push(f.x,f.y,f.z),d.copy(f).normalize(),M.push(d.x,d.y,d.z),p.push(D+g,1-T),x.push(c++)}u.push(x)}for(let h=0;h<n;h++)for(let x=0;x<e;x++){const T=u[h][x+1],v=u[h][x],y=u[h+1][x],S=u[h+1][x+1];(h!==0||a>0)&&m.push(T,v,S),(h!==n-1||l<Math.PI)&&m.push(v,y,S)}this.setIndex(m),this.setAttribute("position",new oe(_,3)),this.setAttribute("normal",new oe(M,3)),this.setAttribute("uv",new oe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ke(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ue extends be{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],u=[],f=[],d=new q,m=new q,_=new q;for(let M=0;M<=n;M++){const p=a+M/n*o;for(let h=0;h<=s;h++){const x=h/s*r;m.x=(t+e*Math.cos(p))*Math.cos(x),m.y=(t+e*Math.cos(p))*Math.sin(x),m.z=e*Math.sin(p),c.push(m.x,m.y,m.z),d.x=t*Math.cos(x),d.y=t*Math.sin(x),_.subVectors(m,d).normalize(),u.push(_.x,_.y,_.z),f.push(h/s),f.push(M/n)}}for(let M=1;M<=n;M++)for(let p=1;p<=s;p++){const h=(s+1)*M+p-1,x=(s+1)*(M-1)+p-1,T=(s+1)*(M-1)+p,v=(s+1)*M+p;l.push(h,x,v),l.push(x,T,v)}this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(u,3)),this.setAttribute("uv",new oe(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ue(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class Zo extends be{constructor(t=new xu(new q(-1,-1,0),new q(-1,1,0),new q(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new q,l=new q,c=new Ft;let u=new q;const f=[],d=[],m=[],_=[];M(),this.setIndex(_),this.setAttribute("position",new oe(f,3)),this.setAttribute("normal",new oe(d,3)),this.setAttribute("uv",new oe(m,2));function M(){for(let T=0;T<e;T++)p(T);p(r===!1?e:0),x(),h()}function p(T){u=t.getPointAt(T/e,u);const v=a.normals[T],y=a.binormals[T];for(let S=0;S<=s;S++){const g=S/s*Math.PI*2,b=Math.sin(g),D=-Math.cos(g);l.x=D*v.x+b*y.x,l.y=D*v.y+b*y.y,l.z=D*v.z+b*y.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,f.push(o.x,o.y,o.z)}}function h(){for(let T=1;T<=e;T++)for(let v=1;v<=s;v++){const y=(s+1)*(T-1)+(v-1),S=(s+1)*T+(v-1),g=(s+1)*T+v,b=(s+1)*(T-1)+v;_.push(y,S,b),_.push(S,g,b)}}function x(){for(let T=0;T<=e;T++)for(let v=0;v<=s;v++)c.x=T/e,c.y=v/s,m.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Zo(new Yf[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function Zi(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];if(jl(s))s.isRenderTargetTexture?(te("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(jl(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function We(i){const t={};for(let e=0;e<i.length;e++){const n=Zi(i[e]);for(const s in n)t[s]=n[s]}return t}function jl(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Kf(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function vu(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}const Zf={clone:Zi,merge:We};var Jf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$f=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class vn extends ni{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jf,this.fragmentShader=$f,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Zi(t.uniforms),this.uniformsGroups=Kf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Jt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ft().fromArray(s.value);break;case"v3":this.uniforms[n].value=new q().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ve().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ee().fromArray(s.value);break;case"m4":this.uniforms[n].value=new de().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class Qf extends vn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class an extends ni{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lr,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class jf extends an{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ft(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Jt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Jt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Jt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return ne(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return gn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){gn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class td extends ni{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Jt(16777215),this.specular=new Jt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lr,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=Ao,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ed extends ni{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class nd extends ni{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const ba={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(tc(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!tc(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function tc(i){try{const t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}class id{constructor(t,e,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){const f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=c.length;f<d;f+=2){const m=c[f],_=c[f+1];if(m.global&&(m.lastIndex=0),m.test(u))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const sd=new id;class Jo{constructor(t){this.manager=t!==void 0?t:sd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}Jo.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ui=new WeakMap;class rd extends Jo{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=ba.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let f=Ui.get(a);f===void 0&&(f=[],Ui.set(a,f)),f.push({onLoad:e,onError:s})}return a}const o=Ts("img");function l(){u(),e&&e(this);const f=Ui.get(this)||[];for(let d=0;d<f.length;d++){const m=f[d];m.onLoad&&m.onLoad(this)}Ui.delete(this),r.manager.itemEnd(t)}function c(f){u(),s&&s(f),ba.remove(`image:${t}`);const d=Ui.get(this)||[];for(let m=0;m<d.length;m++){const _=d[m];_.onError&&_.onError(f)}Ui.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ba.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}}class ad extends Jo{constructor(t){super(t)}load(t,e,n,s){const r=new Fe,a=new rd(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class $o extends Oe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Jt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class Qo extends $o{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const Ea=new de,ec=new q,nc=new q;class Mu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ft(512,512),this.mapType=tn,this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Cs,this._frameExtents=new Ft(1,1),this._viewportCount=1,this._viewports=[new ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;ec.setFromMatrixPosition(t.matrixWorld),e.position.copy(ec),nc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(nc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Ea.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Ea,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===ws||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Ea)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const pr=new q,mr=new Ji,bn=new q;class Su extends Oe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=mn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(pr,mr,bn),bn.x===1&&bn.y===1&&bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pr,mr,bn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){const s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(pr,mr,bn),bn.x===1&&bn.y===1&&bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pr,mr,bn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const Jn=new q,ic=new Ft,sc=new Ft;class qe extends Su{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=As*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(xs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return As*2*Math.atan(Math.tan(xs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Jn.x,Jn.y).multiplyScalar(-t/Jn.z),Jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Jn.x,Jn.y).multiplyScalar(-t/Jn.z)}getViewSize(t,e){return this.getViewBounds(t,ic,sc),e.subVectors(sc,ic)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(xs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class od extends Mu{constructor(){super(new qe(90,1,.5,500)),this.isPointLightShadow=!0}}class ld extends $o{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new od}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class yu extends Su{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class cd extends Mu{constructor(){super(new yu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Br extends $o{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.target=new Oe,this.shadow=new cd}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const Fi=-90,Oi=1;class jo extends Oe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new qe(Fi,Oi,t,e);s.layers=this.layers,this.add(s);const r=new qe(Fi,Oi,t,e);r.layers=this.layers,this.add(r);const a=new qe(Fi,Oi,t,e);a.layers=this.layers,this.add(a);const o=new qe(Fi,Oi,t,e);o.layers=this.layers,this.add(o);const l=new qe(Fi,Oi,t,e);l.layers=this.layers,this.add(l);const c=new qe(Fi,Oi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===mn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ws)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=M,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(f,d,m),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class ud extends qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}const rc=new de;class bu{constructor(t,e,n=0,s=1/0){this.ray=new Go(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new zo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):fe("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return rc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(rc),this}intersectObject(t,e=!0,n=[]){return yo(t,this,n,e),n.sort(ac),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)yo(t[s],this,n,e);return n.sort(ac),n}}function ac(i,t){return i.distance-t.distance}function yo(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)yo(r[a],t,e,!0)}}function oc(i,t,e,n){const s=hd(n);switch(e){case Qc:return i*t;case Lo:return i*t/s.components*s.byteLength;case Do:return i*t/s.components*s.byteLength;case gi:return i*t*2/s.components*s.byteLength;case Io:return i*t*2/s.components*s.byteLength;case jc:return i*t*3/s.components*s.byteLength;case Rn:return i*t*4/s.components*s.byteLength;case No:return i*t*4/s.components*s.byteLength;case br:case Er:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wr:case Tr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Xa:case Ya:return Math.max(i,16)*Math.max(t,8)/4;case Wa:case qa:return Math.max(i,8)*Math.max(t,8)/2;case Ka:case Za:case $a:case Qa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ja:case Cr:case ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case to:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case eo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case no:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case io:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case so:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ro:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ao:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case oo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case lo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case co:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case uo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ho:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case fo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case po:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case mo:case go:case _o:return Math.ceil(i/4)*Math.ceil(t/4)*16;case xo:case vo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Pr:case Mo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function hd(i){switch(i){case tn:case Kc:return{byteLength:1,components:1};case Es:case Zc:case Pn:return{byteLength:2,components:1};case Co:case Po:return{byteLength:2,components:4};case Cn:case Ro:case en:return{byteLength:4,components:1};case Jc:case $c:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:To}}));typeof window<"u"&&(window.__THREE__?te("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=To);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Eu(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function fd(i){const t=new WeakMap;function e(l,c){const u=l.array,f=l.usage,d=u.byteLength,m=i.createBuffer();i.bindBuffer(c,m),i.bufferData(c,u,f),l.onUploadCallback();let _;if(u instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)_=i.HALF_FLOAT;else if(u instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)_=i.SHORT;else if(u instanceof Uint32Array)_=i.UNSIGNED_INT;else if(u instanceof Int32Array)_=i.INT;else if(u instanceof Int8Array)_=i.BYTE;else if(u instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:m,type:_,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,u){const f=c.array,d=c.updateRanges;if(i.bindBuffer(u,l),d.length===0)i.bufferSubData(u,0,f);else{d.sort(s);let m=0;for(let _=1;_<d.length;_++){const M=d[m],p=d[_];p.start<=M.start+M.count+1?M.count=Math.max(M.count,p.start+p.count-M.start):(++m,d[m]=p)}d.length=m+1;for(let _=0,M=d.length;_<M;_++){const p=d[_];i.bufferSubData(u,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var dd=`#ifdef USE_ALPHAHASH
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
material.diffuseColor = diffuseColor.rgb;`,ap=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,op=`BlinnPhongMaterial material;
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
}`,hp=`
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
#endif`,fp=`#if defined( RE_IndirectDiffuse )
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,a0=`#ifdef USE_TRANSMISSION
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
#endif`,o0=`#ifdef USE_TRANSMISSION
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
#endif`,h0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const f0=`varying vec2 vUv;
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
}`,ie={alphahash_fragment:dd,alphahash_pars_fragment:pd,alphamap_fragment:md,alphamap_pars_fragment:gd,alphatest_fragment:_d,alphatest_pars_fragment:xd,aomap_fragment:vd,aomap_pars_fragment:Md,batching_pars_vertex:Sd,batching_vertex:yd,begin_vertex:bd,beginnormal_vertex:Ed,bsdfs:wd,iridescence_fragment:Td,bumpmap_pars_fragment:Ad,clipping_planes_fragment:Rd,clipping_planes_pars_fragment:Cd,clipping_planes_pars_vertex:Pd,clipping_planes_vertex:Ld,color_fragment:Dd,color_pars_fragment:Id,color_pars_vertex:Nd,color_vertex:Ud,common:Fd,defaultnormal_vertex:Od,displacementmap_pars_vertex:Bd,displacementmap_vertex:zd,emissivemap_fragment:kd,emissivemap_pars_fragment:Gd,colorspace_fragment:Hd,colorspace_pars_fragment:Vd,envmap_fragment:Wd,envmap_common_pars_fragment:Xd,envmap_pars_fragment:qd,envmap_pars_vertex:Yd,envmap_physical_pars_fragment:sp,envmap_vertex:Kd,fog_vertex:Zd,fog_pars_vertex:Jd,fog_fragment:$d,fog_pars_fragment:Qd,gradientmap_pars_fragment:jd,lightmap_pars_fragment:tp,lights_lambert_fragment:ep,lights_lambert_pars_fragment:np,lights_pars_begin:ip,lights_toon_fragment:rp,lights_toon_pars_fragment:ap,lights_phong_fragment:op,lights_phong_pars_fragment:lp,lights_physical_fragment:cp,lights_physical_pars_fragment:up,lights_fragment_begin:hp,lights_fragment_maps:fp,lights_fragment_end:dp,lightprobes_pars_fragment:pp,logdepthbuf_fragment:mp,logdepthbuf_pars_fragment:gp,logdepthbuf_pars_vertex:_p,logdepthbuf_vertex:xp,map_fragment:vp,map_pars_fragment:Mp,map_particle_fragment:Sp,map_particle_pars_fragment:yp,metalnessmap_fragment:bp,metalnessmap_pars_fragment:Ep,morphinstance_vertex:wp,morphcolor_vertex:Tp,morphnormal_vertex:Ap,morphtarget_pars_vertex:Rp,morphtarget_vertex:Cp,normal_fragment_begin:Pp,normal_fragment_maps:Lp,normal_pars_fragment:Dp,normal_pars_vertex:Ip,normal_vertex:Np,normalmap_pars_fragment:Up,clearcoat_normal_fragment_begin:Fp,clearcoat_normal_fragment_maps:Op,clearcoat_pars_fragment:Bp,iridescence_pars_fragment:zp,opaque_fragment:kp,packing:Gp,premultiplied_alpha_fragment:Hp,project_vertex:Vp,dithering_fragment:Wp,dithering_pars_fragment:Xp,roughnessmap_fragment:qp,roughnessmap_pars_fragment:Yp,shadowmap_pars_fragment:Kp,shadowmap_pars_vertex:Zp,shadowmap_vertex:Jp,shadowmask_pars_fragment:$p,skinbase_vertex:Qp,skinning_pars_vertex:jp,skinning_vertex:t0,skinnormal_vertex:e0,specularmap_fragment:n0,specularmap_pars_fragment:i0,tonemapping_fragment:s0,tonemapping_pars_fragment:r0,transmission_fragment:a0,transmission_pars_fragment:o0,uv_pars_fragment:l0,uv_pars_vertex:c0,uv_vertex:u0,worldpos_vertex:h0,background_vert:f0,background_frag:d0,backgroundCube_vert:p0,backgroundCube_frag:m0,cube_vert:g0,cube_frag:_0,depth_vert:x0,depth_frag:v0,distance_vert:M0,distance_frag:S0,equirect_vert:y0,equirect_frag:b0,linedashed_vert:E0,linedashed_frag:w0,meshbasic_vert:T0,meshbasic_frag:A0,meshlambert_vert:R0,meshlambert_frag:C0,meshmatcap_vert:P0,meshmatcap_frag:L0,meshnormal_vert:D0,meshnormal_frag:I0,meshphong_vert:N0,meshphong_frag:U0,meshphysical_vert:F0,meshphysical_frag:O0,meshtoon_vert:B0,meshtoon_frag:z0,points_vert:k0,points_frag:G0,shadow_vert:H0,shadow_frag:V0,sprite_vert:W0,sprite_frag:X0};class tl extends _n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new du(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Wn(5,5,5),r=new vn({name:"CubemapFromEquirect",uniforms:Zi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xe,blending:Hi});r.uniforms.tEquirect.value=e;const a=new ue(s,r),o=e.minFilter;return e.minFilter===Xi&&(e.minFilter=Ye),new jo(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}class wu{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new jo(1,10,null),this._boxMesh=new ue(new Wn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===jn||t.mapping===mi?(this._cubemapMaterial===null&&(this._cubemapMaterial=cc(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=lc(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;const a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cc(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lc(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function zr(i,t,e){return new tl(i,{minFilter:Xi,generateMipmaps:t,type:Pn,colorSpace:Dr,depthBuffer:e})}function Qi(i,t,e){return new vn({name:i,uniforms:t,vertexShader:ie.cube_vert,fragmentShader:e,side:Xe,blending:Hi,depthTest:!1,depthWrite:!1})}function lc(i){return Qi(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function cc(i){return Qi(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const q0=256,uc=256,Y0=512;class K0{constructor(t){this._cubeMapGenerator=new wu(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){const s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ur(6/r),16),q0),o=Math.min(2*a,uc),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=zr(a,!1,!1),n.texture.minFilter=Ye);const f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Z0());const d=this._blurMaterial.uniforms;return d.envMap.value=f.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(f.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){const e=t.image,s=t.mapping===jn||t.mapping===mi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ur(s),uc),Y0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=zr(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function Z0(){return Qi("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const Bt={common:{diffuse:{value:new Jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new Ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Jt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new Jt(16777215)},opacity:{value:1},center:{value:new Ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},An={basic:{uniforms:We([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:We([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new Jt(0)},envMapIntensity:{value:1}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:We([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new Jt(0)},specular:{value:new Jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:We([Bt.common,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.roughnessmap,Bt.metalnessmap,Bt.fog,Bt.lights,{emissive:{value:new Jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:We([Bt.common,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.gradientmap,Bt.fog,Bt.lights,{emissive:{value:new Jt(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:We([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:We([Bt.points,Bt.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:We([Bt.common,Bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:We([Bt.common,Bt.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:We([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:We([Bt.sprite,Bt.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distance:{uniforms:We([Bt.common,Bt.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distance_vert,fragmentShader:ie.distance_frag},shadow:{uniforms:We([Bt.lights,Bt.fog,{color:{value:new Jt(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};An.physical={uniforms:We([An.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new Ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ee},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new Jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new Ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new Jt(0)},specularColor:{value:new Jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new Ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};const gr={r:0,b:0,g:0},J0=new de,Tu=new ee;Tu.set(-1,0,0,0,1,0,0,0,1);function $0(i,t,e,n,s,r){const a=new Jt(0);let o=s===!0?0:1,l,c,u=null,f=0,d=null,m=new WeakMap,_=null;function M(y){let S=y.isScene===!0?y.background:null;if(S&&S.isTexture){const g=S.mapping;(g===jn||g===mi||g===Sr||g===yr)&&y.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=p(y):S=t.get(S)}return S}function p(y){const S=y.background;let g=m.get(y);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},m.set(y,g));const b=y.backgroundBlurriness;if(g.texture!==S||g.version!==S.pmremVersion||g.blurriness!==b){const D=S.image;if(!(D&&(S.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;_===null&&(_=new K0(i)),g.renderTarget=_.fromTexture(S,b,g.renderTarget),g.texture!==S&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),S.addEventListener("dispose",g.onTextureDispose),g.texture=S),g.version=S.pmremVersion,g.blurriness=b}return g.renderTarget.texture}function h(y){let S=!1;const g=M(y);g===null?T(a,o):g&&g.isColor&&(T(g,1),S=!0);const b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(y,S){const g=M(S);g&&g.isCubeTexture?(c===void 0&&(c=new ue(new Wn(1,1,1),new vn({name:"BackgroundCubeMaterial",uniforms:Zi(An.backgroundCube.uniforms),vertexShader:An.backgroundCube.vertexShader,fragmentShader:An.backgroundCube.fragmentShader,side:Xe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,D,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(J0.makeRotationFromEuler(S.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Tu),c.material.toneMapped=ce.getTransfer(g.colorSpace)!==me,(u!==g||f!==g.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=g,f=g.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new ue(new ti(2,2),new vn({name:"BackgroundMaterial",uniforms:Zi(An.background.uniforms),vertexShader:An.background.vertexShader,fragmentShader:An.background.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ce.getTransfer(g.colorSpace)!==me,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(u!==g||f!==g.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=g,f=g.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function T(y,S){y.getRGB(gr,vu(i)),e.buffers.color.setClear(gr.r,gr.g,gr.b,S,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(y,S=1){a.set(y),o=S,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,T(a,o)},render:h,addToRenderList:x,dispose:v}}function Q0(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,a=!1;function o(L,N,C,k,O){let F=!1;const z=f(L,k,C,N);r!==z&&(r=z,c(r.object)),F=m(L,k,C,O),F&&_(L,k,C,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),(F||a)&&(a=!1,v(L,N,C,k),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function u(L){return i.deleteVertexArray(L)}function f(L,N,C,k){const O=k.wireframe===!0;let F=n[N.id];F===void 0&&(F={},n[N.id]=F);const z=L.isInstancedMesh===!0?L.id:0;let J=F[z];J===void 0&&(J={},F[z]=J);let I=J[C.id];I===void 0&&(I={},J[C.id]=I);let $=I[O];return $===void 0&&($=d(l()),I[O]=$),$}function d(L){const N=[],C=[],k=[];for(let O=0;O<e;O++)N[O]=0,C[O]=0,k[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:C,attributeDivisors:k,object:L,attributes:{},index:null}}function m(L,N,C,k){const O=r.attributes,F=N.attributes;let z=0;const J=C.getAttributes();for(const I in J)if(J[I].location>=0){const dt=O[I];let _t=F[I];if(_t===void 0&&(I==="instanceMatrix"&&L.instanceMatrix&&(_t=L.instanceMatrix),I==="instanceColor"&&L.instanceColor&&(_t=L.instanceColor)),dt===void 0||dt.attribute!==_t||_t&&dt.data!==_t.data)return!0;z++}return r.attributesNum!==z||r.index!==k}function _(L,N,C,k){const O={},F=N.attributes;let z=0;const J=C.getAttributes();for(const I in J)if(J[I].location>=0){let dt=F[I];dt===void 0&&(I==="instanceMatrix"&&L.instanceMatrix&&(dt=L.instanceMatrix),I==="instanceColor"&&L.instanceColor&&(dt=L.instanceColor));const _t={};_t.attribute=dt,dt&&dt.data&&(_t.data=dt.data),O[I]=_t,z++}r.attributes=O,r.attributesNum=z,r.index=k}function M(){const L=r.newAttributes;for(let N=0,C=L.length;N<C;N++)L[N]=0}function p(L){h(L,0)}function h(L,N){const C=r.newAttributes,k=r.enabledAttributes,O=r.attributeDivisors;C[L]=1,k[L]===0&&(i.enableVertexAttribArray(L),k[L]=1),O[L]!==N&&(i.vertexAttribDivisor(L,N),O[L]=N)}function x(){const L=r.newAttributes,N=r.enabledAttributes;for(let C=0,k=N.length;C<k;C++)N[C]!==L[C]&&(i.disableVertexAttribArray(C),N[C]=0)}function T(L,N,C,k,O,F,z){z===!0?i.vertexAttribIPointer(L,N,C,O,F):i.vertexAttribPointer(L,N,C,k,O,F)}function v(L,N,C,k){M();const O=k.attributes,F=C.getAttributes(),z=N.defaultAttributeValues;for(const J in F){const I=F[J];if(I.location>=0){let $=O[J];if($===void 0&&(J==="instanceMatrix"&&L.instanceMatrix&&($=L.instanceMatrix),J==="instanceColor"&&L.instanceColor&&($=L.instanceColor)),$!==void 0){const dt=$.normalized,_t=$.itemSize,Et=t.get($);if(Et===void 0)continue;const nt=Et.buffer,ct=Et.type,Rt=Et.bytesPerElement,Q=ct===i.INT||ct===i.UNSIGNED_INT||$.gpuType===Ro;if($.isInterleavedBufferAttribute){const rt=$.data,Z=rt.isInterleavedBuffer===!0?rt.stride:rt.itemSize,mt=$.offset;if(rt.isInstancedInterleavedBuffer||rt.isInstancedBufferAttribute){for(let X=0;X<I.locationSize;X++)h(I.location+X,rt.meshPerAttribute);L.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let X=0;X<I.locationSize;X++)p(I.location+X);i.bindBuffer(i.ARRAY_BUFFER,nt);for(let X=0;X<I.locationSize;X++)T(I.location+X,_t/I.locationSize,ct,dt,Z*Rt,(mt+_t/I.locationSize*X)*Rt,Q)}else{if($.isInstancedBufferAttribute){for(let rt=0;rt<I.locationSize;rt++)h(I.location+rt,$.meshPerAttribute);L.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let rt=0;rt<I.locationSize;rt++)p(I.location+rt);i.bindBuffer(i.ARRAY_BUFFER,nt);for(let rt=0;rt<I.locationSize;rt++)T(I.location+rt,_t/I.locationSize,ct,dt,_t*Rt,_t/I.locationSize*rt*Rt,Q)}}else if(z!==void 0){const dt=z[J];if(dt!==void 0)switch(dt.length){case 2:i.vertexAttrib2fv(I.location,dt);break;case 3:i.vertexAttrib3fv(I.location,dt);break;case 4:i.vertexAttrib4fv(I.location,dt);break;default:i.vertexAttrib1fv(I.location,dt)}}}}x()}function y(){D();for(const L in n){const N=n[L];for(const C in N){const k=N[C];for(const O in k){const F=k[O];for(const z in F)u(F[z].object),delete F[z];delete k[O]}}delete n[L]}}function S(L){if(n[L.id]===void 0)return;const N=n[L.id];for(const C in N){const k=N[C];for(const O in k){const F=k[O];for(const z in F)u(F[z].object),delete F[z];delete k[O]}}delete n[L.id]}function g(L){for(const N in n){const C=n[N];for(const k in C){const O=C[k];if(O[L.id]===void 0)continue;const F=O[L.id];for(const z in F)u(F[z].object),delete F[z];delete O[L.id]}}}function b(L){for(const N in n){const C=n[N],k=L.isInstancedMesh===!0?L.id:0,O=C[k];if(O!==void 0){for(const F in O){const z=O[F];for(const J in z)u(z[J].object),delete z[J];delete O[F]}delete C[k],Object.keys(C).length===0&&delete n[N]}}}function D(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:E,dispose:y,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:g,initAttributes:M,enableAttribute:p,disableUnusedAttributes:x}}function j0(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let m=0;m<u;m++)d+=c[m];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function tm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==Rn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){const b=g===Pn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==tn&&g!==en&&!b&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(te("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&te("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&te("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:p,maxAttributes:h,maxVertexUniforms:x,maxVaryings:T,maxFragmentUniforms:v,maxSamples:y,samples:S}}function em(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new Tn,o=new ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const m=f.length!==0||d||n!==0||s;return s=d,n=f.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=u(f,d,0)},this.setState=function(f,d,m){const _=f.clippingPlanes,M=f.clipIntersection,p=f.clipShadows,h=i.get(f);if(!s||_===null||_.length===0||r&&!p)r?u(null):c();else{const x=r?0:n,T=x*4;let v=h.clippingState||null;l.value=v,v=u(_,d,T,m);for(let y=0;y!==T;++y)v[y]=e[y];h.clippingState=v,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,d,m,_){const M=f!==null?f.length:0;let p=null;if(M!==0){if(p=l.value,_!==!0||p===null){const h=m+M*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(p===null||p.length<h)&&(p=new Float32Array(h));for(let T=0,v=m;T!==M;++T,v+=4)a.copy(f[T]).applyMatrix4(x,o),a.normal.toArray(p,v),p[v+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,p}}const hc=256,nm=3,im=20,Au=256,Ru=16,sm=3,rm=new q,am=new Jt;class kr{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new wu(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){const{size:a=256,position:o=rm}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);const f=l.autoClear,d=l.autoClearColor,m=l.autoClearDepth,_=l.autoClearStencil,M=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(t.background=l.getClearColor(am));const p=new jo(n,s,u);return p.position.copy(o),p.update(l,t),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=m,l.autoClearStencil=_,t.background=M,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(hc,Ur(t))}_fromTexture(t,e){t.mapping===jn||t.mapping===mi?this._setSize(t.image.length===0?hc:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=zr(t,!1,!1),n=Math.log2(t)-nm;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=zr(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=om(),this._integrationMaterial=lm());const e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Ru);for(let a=0;a<=n;a++){const o=kr.lodToRoughness(a,n);if(a>n-sm)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{const l=o>0?Math.log2(e)+.5*Math.log2(6/(Au*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=cm());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}}function om(){return Qi("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Au}u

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
	`)}function lm(){return Qi("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ru}},`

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
	`)}function cm(){return Qi("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function um(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,m=!1){return d==null?null:m?a(d):r(d)}function r(d){if(d&&d.isTexture){const m=d.mapping;if(m===Sr||m===yr)if(t.has(d)){const _=t.get(d).texture;return o(_,d.mapping)}else{const _=d.image;if(_&&_.height>0){const M=new tl(_.height);return M.fromEquirectangularTexture(i,d),t.set(d,M),d.addEventListener("dispose",c),o(M.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const m=d.mapping,_=m===Sr||m===yr,M=m===jn||m===mi;if(_||M){let p=e.get(d);const h=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==h)return n===null&&(n=new kr(i)),p=_?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{const x=d.image;return _&&x&&x.height>0||M&&x&&l(x)?(n===null&&(n=new kr(i)),p=_?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",u),p.texture):null}}}return d}function o(d,m){return m===Sr?d.mapping=jn:m===yr&&(d.mapping=mi),d}function l(d){let m=0;const _=6;for(let M=0;M<_;M++)d[M]!==void 0&&m++;return m===_}function c(d){const m=d.target;m.removeEventListener("dispose",c);const _=t.get(m);_!==void 0&&(t.delete(m),_.dispose())}function u(d){const m=d.target;m.removeEventListener("dispose",u);const _=e.get(m);_!==void 0&&(e.delete(m),_.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function hm(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&gn("WebGLRenderer: "+n+" extension not supported."),s}}}function fm(i,t,e,n){const s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(const p in _.attributes)t.remove(_.attributes[p]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);const M=r.get(_);M&&(t.remove(M),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),e.memory.geometries++),M}function u(_){const M=_.attributes;for(const p in M)t.update(M[p],i.ARRAY_BUFFER)}function f(_){const M=_.index,p=_.attributes.position;let h=0;if(p===void 0)return;const x=M!==null?M.count:p.count-1,T=p.count>=65535?lu:ou,v=new T(Math.ceil(x/3)*6,1),y=v.array;if(M!==null){const g=M.array;h=M.version;for(let b=0,D=0;b<x;b+=3){const E=g[b+0],L=g[b+1],N=g[b+2];y[D++]=E,y[D++]=L,y[D++]=L,y[D++]=N,y[D++]=N,y[D++]=E}}else{h=p.version;for(let g=0,b=0;g<x;g+=3){const D=g+0,E=g+1,L=g+2;y[b++]=D,y[b++]=E,y[b++]=E,y[b++]=L,y[b++]=L,y[b++]=D}}v.version=h;const S=r.get(_);S&&t.remove(S),r.set(_,v)}function d(_){const M=r.get(_);if(M){const p=_.index;p!==null&&M.version<p.version&&f(_)}else f(_);return r.get(_)}function m(){for(const _ in s){const M=s[_].deref();M!==void 0&&l(M)}}return{get:c,update:u,getWireframeAttribute:d,dispose:m}}function dm(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*a),e.update(d,n,1)}function c(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,f*a,m),e.update(d,n,m))}function u(f,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let M=0;for(let p=0;p<m;p++)M+=d[p];e.update(M,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function pm(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:fe("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function mm(i,t,e){const n=new WeakMap,s=new ve;function r(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0;let d=n.get(o);if(d===void 0||d.count!==f){let D=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",D)};d!==void 0&&d.texture.dispose();const m=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let T=0;m===!0&&(T=1),_===!0&&(T=2),M===!0&&(T=3);let v=o.attributes.position.count*T,y=1;v>t.maxTextureSize&&(y=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);const S=new Float32Array(v*y*4*f),g=new ru(S,v,y,f);g.type=en,g.needsUpdate=!0;const b=T*4;for(let E=0;E<f;E++){const L=p[E],N=h[E],C=x[E],k=v*y*4*E;for(let O=0;O<L.count;O++){const F=O*b;m===!0&&(s.fromBufferAttribute(L,O),S[k+F+0]=s.x,S[k+F+1]=s.y,S[k+F+2]=s.z,S[k+F+3]=0),_===!0&&(s.fromBufferAttribute(N,O),S[k+F+4]=s.x,S[k+F+5]=s.y,S[k+F+6]=s.z,S[k+F+7]=0),M===!0&&(s.fromBufferAttribute(C,O),S[k+F+8]=s.x,S[k+F+9]=s.y,S[k+F+10]=s.z,S[k+F+11]=C.itemSize===4?s.w:1)}}d={count:f,texture:g,size:new Ft(v,y)},n.set(o,d),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let M=0;M<c.length;M++)m+=c[M];const _=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function gm(i,t,e,n,s){let r=new WeakMap;function a(c){const u=s.render.frame,f=c.geometry,d=t.get(c,f);if(r.get(d)!==u&&(t.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){const m=c.skeleton;r.get(m)!==u&&(m.update(),r.set(m,u))}return d}function o(){r=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}const _m={[kc]:"LINEAR_TONE_MAPPING",[Gc]:"REINHARD_TONE_MAPPING",[Hc]:"CINEON_TONE_MAPPING",[Vc]:"ACES_FILMIC_TONE_MAPPING",[Xc]:"AGX_TONE_MAPPING",[qc]:"NEUTRAL_TONE_MAPPING",[Wc]:"CUSTOM_TONE_MAPPING"};function xm(i,t,e,n,s,r){const a=new _n(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const u=new be;u.setAttribute("position",new oe([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new oe([0,2,0,0,2,0],2));const f=new Qf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ue(u,f),m=new yu(-1,1,1,-1,0,1);let _=null,M=null,p=!1,h,x=null,T=[],v=!1,y=performance.now();this.setSize=function(S,g){a.setSize(S,g),o!==null&&o.setSize(S,g),l!==null&&l.setSize(S,g);for(let b=0;b<T.length;b++){const D=T[b];D.setSize&&D.setSize(S,g)}},this.setEffects=function(S){T=S,v=T.length>0&&T[0].isRenderPass===!0;const g=a.width,b=a.height;T.length>0&&o===null&&(o=new _n(g,b,{type:Pn,depthBuffer:!1,stencilBuffer:!1}),l=new _n(g,b,{type:Pn,depthBuffer:!1,stencilBuffer:!1}));const D=s===!0&&T.some(E=>E.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&c===null&&(c=new Yi(g,b),r===!0&&(c.format=Fn,c.type=qi)),a.dispose(),a.depthTexture=D?c:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let E=0;E<T.length;E++){const L=T[E];L.setSize&&L.setSize(g,b),D&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(S,g){if(p||S.toneMapping===zn&&T.length===0)return!1;if(x=g,g!==null){const b=g.width,D=g.height;(a.width!==b||a.height!==D)&&this.setSize(b,D)}return v===!1&&S.setRenderTarget(a),h=S.toneMapping,S.toneMapping=zn,!0},this.hasRenderPass=function(){return v},this.end=function(S){S.toneMapping=h,p=!0;const g=performance.now(),b=(g-y)/1e3;y=g;let D=a,E=o;for(let L=0;L<T.length;L++){const N=T[L];N.enabled!==!1&&(N.render(S,E,D,b),N.needsSwap!==!1&&(D=E,E=E===o?l:o))}if(_!==S.outputColorSpace||M!==S.toneMapping){_=S.outputColorSpace,M=S.toneMapping,f.defines={},ce.getTransfer(_)===me&&(f.defines.SRGB_TRANSFER="");const L=_m[M];L&&(f.defines[L]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=D.texture,S.setRenderTarget(x),S.render(d,m),x=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}const Cu=new Fe,Pu=new Yi(1,1),Lu=new pu(1),Du=new ru,Iu=new df,Nu=new du,fc=[],dc=[],pc=new Float32Array(16),mc=new Float32Array(9),gc=new Float32Array(4);function ji(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=fc[s];if(r===void 0&&(r=new Float32Array(s),fc[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ce(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Pe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Vr(i,t){let e=dc[t];e===void 0&&(e=new Int32Array(t),dc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function vm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Mm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2fv(this.addr,t),Pe(e,t)}}function Sm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ce(e,t))return;i.uniform3fv(this.addr,t),Pe(e,t)}}function ym(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4fv(this.addr,t),Pe(e,t)}}function bm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Pe(e,t)}else{if(Ce(e,n))return;gc.set(n),i.uniformMatrix2fv(this.addr,!1,gc),Pe(e,n)}}function Em(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Pe(e,t)}else{if(Ce(e,n))return;mc.set(n),i.uniformMatrix3fv(this.addr,!1,mc),Pe(e,n)}}function wm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Pe(e,t)}else{if(Ce(e,n))return;pc.set(n),i.uniformMatrix4fv(this.addr,!1,pc),Pe(e,n)}}function Tm(i,t){const e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Am(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2iv(this.addr,t),Pe(e,t)}}function Rm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;i.uniform3iv(this.addr,t),Pe(e,t)}}function Cm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4iv(this.addr,t),Pe(e,t)}}function Pm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Lm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2uiv(this.addr,t),Pe(e,t)}}function Dm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;i.uniform3uiv(this.addr,t),Pe(e,t)}}function Im(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4uiv(this.addr,t),Pe(e,t)}}function Wr(i){return i.version===0&&(i.compareFunction=nu,i.needsUpdate=!0),i}function Nm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Wr(Pu):r=Cu,e.setTexture2D(t||r,s)}function Um(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Iu,s)}function Fm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Wr(Lu):r=Nu,e.setTextureCube(t||r,s)}function Om(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Du,s)}function Bm(i){switch(i){case 5126:return vm;case 35664:return Mm;case 35665:return Sm;case 35666:return ym;case 35674:return bm;case 35675:return Em;case 35676:return wm;case 5124:case 35670:return Tm;case 35667:case 35671:return Am;case 35668:case 35672:return Rm;case 35669:case 35673:return Cm;case 5125:return Pm;case 36294:return Lm;case 36295:return Dm;case 36296:return Im;case 35678:case 36198:case 36298:case 36306:case 35682:return Nm;case 35679:case 36299:case 36307:return Um;case 35680:case 36300:case 36308:case 36293:return Fm;case 36289:case 36303:case 36311:case 36292:return Om}}function zm(i,t){i.uniform1fv(this.addr,t)}function km(i,t){const e=ji(t,this.size,2);i.uniform2fv(this.addr,e)}function Gm(i,t){const e=ji(t,this.size,3);i.uniform3fv(this.addr,e)}function Hm(i,t){const e=ji(t,this.size,4);i.uniform4fv(this.addr,e)}function Vm(i,t){const e=ji(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Wm(i,t){const e=ji(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Xm(i,t){const e=ji(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function qm(i,t){i.uniform1iv(this.addr,t)}function Ym(i,t){i.uniform2iv(this.addr,t)}function Km(i,t){i.uniform3iv(this.addr,t)}function Zm(i,t){i.uniform4iv(this.addr,t)}function Jm(i,t){i.uniform1uiv(this.addr,t)}function $m(i,t){i.uniform2uiv(this.addr,t)}function Qm(i,t){i.uniform3uiv(this.addr,t)}function jm(i,t){i.uniform4uiv(this.addr,t)}function tg(i,t,e){const n=this.cache,s=t.length,r=Vr(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Wr(Pu):a=Cu;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function eg(i,t,e){const n=this.cache,s=t.length,r=Vr(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Iu,r[a])}function ng(i,t,e){const n=this.cache,s=t.length,r=Vr(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Wr(Lu):a=Nu;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function ig(i,t,e){const n=this.cache,s=t.length,r=Vr(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Du,r[a])}function sg(i){switch(i){case 5126:return zm;case 35664:return km;case 35665:return Gm;case 35666:return Hm;case 35674:return Vm;case 35675:return Wm;case 35676:return Xm;case 5124:case 35670:return qm;case 35667:case 35671:return Ym;case 35668:case 35672:return Km;case 35669:case 35673:return Zm;case 5125:return Jm;case 36294:return $m;case 36295:return Qm;case 36296:return jm;case 35678:case 36198:case 36298:case 36306:case 35682:return tg;case 35679:case 36299:case 36307:return eg;case 35680:case 36300:case 36308:case 36293:return ng;case 36289:case 36303:case 36311:case 36292:return ig}}class rg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Bm(e.type)}}class ag{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=sg(e.type)}}class og{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const wa=/(\w+)(\])?(\[|\.)?/g;function _c(i,t){i.seq.push(t),i.map[t.id]=t}function lg(i,t,e){const n=i.name,s=n.length;for(wa.lastIndex=0;;){const r=wa.exec(n),a=wa.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){_c(e,c===void 0?new rg(o,i,t):new ag(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new og(o),_c(e,f)),e=f}}}class Ar{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);lg(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function xc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const cg=37297;let ug=0;function hg(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const vc=new ee;function fg(i){ce._getMatrix(vc,ce.workingColorSpace,i);const t=`mat3( ${vc.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(i)){case Ir:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return te("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Mc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+hg(i.getShaderSource(t),o)}else return r}function dg(i,t){const e=fg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const pg={[kc]:"Linear",[Gc]:"Reinhard",[Hc]:"Cineon",[Vc]:"ACESFilmic",[Xc]:"AgX",[qc]:"Neutral",[Wc]:"Custom"};function mg(i,t){const e=pg[t];return e===void 0?(te("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const _r=new q;function gg(){ce.getLuminanceCoefficients(_r);const i=_r.x.toFixed(4),t=_r.y.toFixed(4),e=_r.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _g(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ds).join(`
`)}function xg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function vg(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ds(i){return i!==""}function Sc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function yc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Mg=/^[ \t]*#include +<([\w\d./]+)>/gm;function bo(i){return i.replace(Mg,Sg)}function Sg(i,t){const e=ie[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return bo(e)}const yg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bc(i){return i.replace(yg,bg)}function bg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ec(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}const Eg={[gs]:"SHADOWMAP_TYPE_PCF",[fs]:"SHADOWMAP_TYPE_VSM"};function wg(i){return Eg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Tg={[mi]:"ENVMAP_MODE_REFRACTION"};function Ag(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Tg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Rg={[Ao]:"ENVMAP_BLENDING_MULTIPLY",[Lh]:"ENVMAP_BLENDING_MIX",[Dh]:"ENVMAP_BLENDING_ADD"};function Cg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Rg[i.combine]||"ENVMAP_BLENDING_NONE"}function Pg(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=wg(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Ag(e),f=Cg(e),d=_g(e),m=xg(r),_=s.createProgram();let M,p,h=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ds).join(`
`),M.length>0&&(M+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ds).join(`
`),p.length>0&&(p+=`
`)):(M=[Ec(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ds).join(`
`),p=[Ec(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==zn?"#define TONE_MAPPING":"",e.toneMapping!==zn?ie.tonemapping_pars_fragment:"",e.toneMapping!==zn?mg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,dg("linearToOutputTexel",e.outputColorSpace),gg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ds).join(`
`)),a=bo(a),a=Sc(a,e),a=yc(a,e),o=bo(o),o=Sc(o,e),o=yc(o,e),a=bc(a),o=bc(o),e.isRawShaderMaterial!==!0&&(h=`#version 300 es
`,M=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,p=["#define varying in",e.glslVersion===Sl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Sl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=h+M+a,T=h+p+o,v=xc(s,s.VERTEX_SHADER,x),y=xc(s,s.FRAGMENT_SHADER,T);s.attachShader(_,v),s.attachShader(_,y),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function S(E){if(i.debug.checkShaderErrors){const L=s.getProgramInfoLog(_)||"",N=s.getShaderInfoLog(v)||"",C=s.getShaderInfoLog(y)||"",k=L.trim(),O=N.trim(),F=C.trim();let z=!0,J=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,v,y);else{const I=Mc(s,v,"vertex"),$=Mc(s,y,"fragment");fe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+k+`
`+I+`
`+$)}else k!==""?te("WebGLProgram: Program Info Log:",k):(O===""||F==="")&&(J=!1);J&&(E.diagnostics={runnable:z,programLog:k,vertexShader:{log:O,prefix:M},fragmentShader:{log:F,prefix:p}})}s.deleteShader(v),s.deleteShader(y),g=new Ar(s,_),b=vg(s,_)}let g;this.getUniforms=function(){return g===void 0&&S(this),g};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(_,cg)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ug++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=v,this.fragmentShader=y,this}let Lg=0;class Dg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Ig(t),e.set(t,n)),n}}class Ig{constructor(t){this.id=Lg++,this.code=t,this.usedTimes=0}}function Ng(i){return i===gi||i===Cr||i===Pr}function Ug(i,t,e,n,s,r){const a=new zo,o=new Dg,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(g){return l.add(g),g===0?"uv":`uv${g}`}function _(g,b,D,E,L,N){const C=E.fog,k=L.geometry,O=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?E.environment:null,F=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,z=t.get(g.envMap||O,F),J=d[g.type];let I=n.precision;g.precision!==null&&(I=n.getMaxPrecision(g.precision),I!==g.precision&&te("WebGLProgram.getParameters:",g.precision,"not supported, using",I,"instead."));const $=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,dt=$!==void 0?$.length:0;let _t=0;k.morphAttributes.position!==void 0&&(_t=1),k.morphAttributes.normal!==void 0&&(_t=2),k.morphAttributes.color!==void 0&&(_t=3);let Et,nt,ct,Rt;if(J){const Dt=An[J];Et=Dt.vertexShader,nt=Dt.fragmentShader}else{Et=g.vertexShader,nt=g.fragmentShader;const Dt=o.getVertexShaderStage(g),Ot=o.getFragmentShaderStage(g);o.update(g,Dt,Ot),ct=Dt.id,Rt=Ot.id}const Q=i.getRenderTarget(),rt=i.state.buffers.depth.getReversed(),Z=L.isInstancedMesh===!0,mt=L.isBatchedMesh===!0,X=!!g.map,K=!!g.matcap,pt=!!z,xt=pt&&z.isPMREMTexture===!0,yt=!!g.aoMap,lt=!!g.lightMap,Lt=!!g.bumpMap&&g.wireframe===!1,vt=!!g.normalMap,At=!!g.displacementMap,Ct=!!g.emissiveMap,Zt=!!g.metalnessMap,bt=!!g.roughnessMap,Pt=g.anisotropy>0,V=g.clearcoat>0,se=g.diffuseRoughness>0,Xt=g.dispersion>0,Yt=g.retroreflectivity>0,wt=g.iridescence>0,Qt=g.sheen>0,Ht=g.transmission>0,qt=Pt&&!!g.anisotropyMap,P=V&&!!g.clearcoatMap,A=V&&!!g.clearcoatNormalMap,et=V&&!!g.clearcoatRoughnessMap,Tt=se&&!!g.diffuseRoughnessMap,Y=wt&&!!g.iridescenceMap,ft=wt&&!!g.iridescenceThicknessMap,B=Qt&&!!g.sheenColorMap,W=Qt&&!!g.sheenRoughnessMap,G=!!g.specularMap,it=!!g.specularColorMap,U=!!g.specularIntensityMap,w=Ht&&!!g.transmissionMap,H=Ht&&!!g.thicknessMap,tt=!!g.gradientMap,ot=!!g.alphaMap,Mt=g.alphaTest>0,St=!!g.alphaHash,Gt=!!g.extensions;let ht=zn;g.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(ht=i.toneMapping);const kt=xt?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,It={shaderID:J,shaderType:g.type,shaderName:g.name,vertexShader:Et,fragmentShader:nt,defines:g.defines,customVertexShaderID:ct,customFragmentShaderID:Rt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:I,batching:mt,batchingColor:mt&&L._colorsTexture!==null,instancing:Z,instancingColor:Z&&L.instanceColor!==null,instancingMorph:Z&&L.morphTexture!==null,outputColorSpace:Q===null?i.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:ce.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:X,matcap:K,envMap:pt,envMapMode:pt&&z.mapping,envMapPMREM:xt,envMapMaxLod:xt?kt.length-1:null,envMapSize:xt?kt[0].width:null,aoMap:yt,lightMap:lt,bumpMap:Lt,normalMap:vt,displacementMap:At,emissiveMap:Ct,normalMapObjectSpace:vt&&g.normalMapType===Uh,normalMapTangentSpace:vt&&g.normalMapType===Lr,packedNormalMap:vt&&g.normalMapType===Lr&&Ng(g.normalMap.format),metalnessMap:Zt,roughnessMap:bt,anisotropy:Pt,anisotropyMap:qt,clearcoat:V,clearcoatMap:P,clearcoatNormalMap:A,clearcoatRoughnessMap:et,diffuseRoughness:se,diffuseRoughnessMap:Tt,dispersion:Xt,retroreflection:Yt,iridescence:wt,iridescenceMap:Y,iridescenceThicknessMap:ft,sheen:Qt,sheenColorMap:B,sheenRoughnessMap:W,specularMap:G,specularColorMap:it,specularIntensityMap:U,transmission:Ht,transmissionMap:w,thicknessMap:H,gradientMap:tt,opaque:g.transparent===!1&&g.blending===_s&&g.alphaToCoverage===!1,alphaMap:ot,alphaTest:Mt,alphaHash:St,combine:g.combine,mapUv:X&&m(g.map.channel),aoMapUv:yt&&m(g.aoMap.channel),lightMapUv:lt&&m(g.lightMap.channel),bumpMapUv:Lt&&m(g.bumpMap.channel),normalMapUv:vt&&m(g.normalMap.channel),displacementMapUv:At&&m(g.displacementMap.channel),emissiveMapUv:Ct&&m(g.emissiveMap.channel),metalnessMapUv:Zt&&m(g.metalnessMap.channel),roughnessMapUv:bt&&m(g.roughnessMap.channel),anisotropyMapUv:qt&&m(g.anisotropyMap.channel),clearcoatMapUv:P&&m(g.clearcoatMap.channel),clearcoatNormalMapUv:A&&m(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&m(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Tt&&m(g.diffuseRoughnessMap.channel),iridescenceMapUv:Y&&m(g.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&m(g.iridescenceThicknessMap.channel),sheenColorMapUv:B&&m(g.sheenColorMap.channel),sheenRoughnessMapUv:W&&m(g.sheenRoughnessMap.channel),specularMapUv:G&&m(g.specularMap.channel),specularColorMapUv:it&&m(g.specularColorMap.channel),specularIntensityMapUv:U&&m(g.specularIntensityMap.channel),transmissionMapUv:w&&m(g.transmissionMap.channel),thicknessMapUv:H&&m(g.thicknessMap.channel),alphaMapUv:ot&&m(g.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(vt||Pt),vertexNormals:!!k.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!k.attributes.uv&&(X||ot),fog:!!C,useFog:g.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||k.attributes.normal===void 0&&vt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:rt,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:_t,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(Dt=>Dt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:ht,decodeVideoTexture:X&&g.map.isVideoTexture===!0&&ce.getTransfer(g.map.colorSpace)===me,decodeVideoTextureEmissive:Ct&&g.emissiveMap.isVideoTexture===!0&&ce.getTransfer(g.emissiveMap.colorSpace)===me,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===pn,flipSided:g.side===Xe,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Gt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&g.extensions.multiDraw===!0||mt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return It.vertexUv1s=l.has(1),It.vertexUv2s=l.has(2),It.vertexUv3s=l.has(3),l.clear(),It}function M(g){const b=[];if(g.shaderID?b.push(g.shaderID):(b.push(g.customVertexShaderID),b.push(g.customFragmentShaderID)),g.defines!==void 0)for(const D in g.defines)b.push(D),b.push(g.defines[D]);return g.isRawShaderMaterial===!1&&(p(b,g),h(b,g)),b.push(g.customProgramCacheKey),b.join()}function p(g,b){g.push(b.precision),g.push(b.outputColorSpace),g.push(b.envMapMode),g.push(b.envMapPMREM),g.push(b.envMapMaxLod),g.push(b.envMapSize),g.push(b.mapUv),g.push(b.alphaMapUv),g.push(b.lightMapUv),g.push(b.aoMapUv),g.push(b.bumpMapUv),g.push(b.normalMapUv),g.push(b.displacementMapUv),g.push(b.emissiveMapUv),g.push(b.metalnessMapUv),g.push(b.roughnessMapUv),g.push(b.anisotropyMapUv),g.push(b.clearcoatMapUv),g.push(b.clearcoatNormalMapUv),g.push(b.clearcoatRoughnessMapUv),g.push(b.diffuseRoughnessMapUv),g.push(b.iridescenceMapUv),g.push(b.iridescenceThicknessMapUv),g.push(b.sheenColorMapUv),g.push(b.sheenRoughnessMapUv),g.push(b.specularMapUv),g.push(b.specularColorMapUv),g.push(b.specularIntensityMapUv),g.push(b.transmissionMapUv),g.push(b.thicknessMapUv),g.push(b.combine),g.push(b.fogExp2),g.push(b.sizeAttenuation),g.push(b.morphTargetsCount),g.push(b.numSunLights),g.push(b.numDirLights),g.push(b.numPointLights),g.push(b.numSpotLights),g.push(b.numSpotLightMaps),g.push(b.numHemiLights),g.push(b.numRectAreaLights),g.push(b.numSunLightShadows),g.push(b.numDirLightShadows),g.push(b.numPointLightShadows),g.push(b.numSpotLightShadows),g.push(b.numSpotLightShadowsWithMaps),g.push(b.numLightProbeGrids),g.push(b.shadowMapType),g.push(b.toneMapping),g.push(b.numClippingPlanes),g.push(b.numClipIntersection),g.push(b.depthPacking)}function h(g,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function x(g){const b=d[g.type];let D;if(b){const E=An[b];D=Zf.clone(E.uniforms)}else D=g.uniforms;return D}function T(g,b){let D=u.get(b);return D!==void 0?++D.usedTimes:(D=new Pg(i,b,g,s),c.push(D),u.set(b,D)),D}function v(g){if(--g.usedTimes===0){const b=c.indexOf(g);c[b]=c[c.length-1],c.pop(),u.delete(g.cacheKey),g.destroy()}}function y(g){o.remove(g)}function S(){o.dispose()}return{getParameters:_,getProgramCacheKey:M,getUniforms:x,acquireProgram:T,releaseProgram:v,releaseShaderCache:y,programs:c,dispose:S}}function Fg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Og(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function wc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Tc(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let m=0;return d.isInstancedMesh&&(m+=2),d.isSkinnedMesh&&(m+=1),m}function o(d,m,_,M,p,h){let x=i[t];return x===void 0?(x={id:d.id,object:d,geometry:m,material:_,materialVariant:a(d),groupOrder:M,renderOrder:d.renderOrder,z:p,group:h},i[t]=x):(x.id=d.id,x.object=d,x.geometry=m,x.material=_,x.materialVariant=a(d),x.groupOrder=M,x.renderOrder=d.renderOrder,x.z=p,x.group=h),t++,x}function l(d,m,_,M,p,h,x){x.reversedDepth===!0&&(p=-p);const T=o(d,m,_,M,p,h);_.transmission>0?n.push(T):_.transparent===!0?s.push(T):e.push(T)}function c(d,m,_,M,p,h){const x=o(d,m,_,M,p,h);_.transmission>0?n.unshift(x):_.transparent===!0?s.unshift(x):e.unshift(x)}function u(d,m){e.length>1&&e.sort(d||Og),n.length>1&&n.sort(m||wc),s.length>1&&s.sort(m||wc)}function f(){for(let d=t,m=i.length;d<m;d++){const _=i[d];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function Bg(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new Tc,i.set(n,[a])):s>=r.length?(a=new Tc,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function zg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new q,color:new Jt};break;case"SpotLight":e={position:new q,direction:new q,color:new Jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new q,color:new Jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new q,skyColor:new Jt,groundColor:new Jt};break;case"RectAreaLight":e={color:new Jt,position:new q,halfWidth:new q,halfHeight:new q};break}return i[t.id]=e,e}}}function kg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Gg=0;function Hg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Vg(i){const t=new zg,e=kg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new q,r=new de,a=new de;function o(c){let u=0,f=0,d=0,m=0,_=0,M=0,p=0,h=0,x=0,T=0,v=0,y=0,S=0,g=0,b=0,D=0;c.sort(Hg);for(let L=0,N=c.length;L<N;L++){const C=c[L],k=C.color,O=C.intensity,F=C.distance;let z=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===gi?z=C.shadow.map.texture:z=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=k.r*O,f+=k.g*O,d+=k.b*O;else if(C.isSunLight){const J=t.get(C);if(J.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const I=C.shadow,$=e.get(C);$.shadowIntensity=I.intensity,$.shadowBias=I.bias,$.shadowNormalBias=I.normalBias,$.shadowRadius=I.radius,$.shadowMapSize.copy(I.mapSize).multiply(I.getFrameExtents()),n.sunShadow[_]=$,n.sunShadowMap[_]=z;const dt=I.getViewportCount();for(let _t=0;_t<dt;_t++)n.sunShadowMatrix[M+_t]=I.getMatrix(_t),n.sunShadowCascade[M+_t]=I._cascadeData[_t];M+=dt,_++}n.sun[m]=J,m++}else if(C.isDirectionalLight){const J=t.get(C);if(J.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const I=C.shadow,$=e.get(C);$.shadowIntensity=I.intensity,$.shadowBias=I.bias,$.shadowNormalBias=I.normalBias,$.shadowRadius=I.radius,$.shadowMapSize=I.mapSize,n.directionalShadow[p]=$,n.directionalShadowMap[p]=z,n.directionalShadowMatrix[p]=C.shadow.matrix,y++}n.directional[p]=J,p++}else if(C.isSpotLight){const J=t.get(C);J.position.setFromMatrixPosition(C.matrixWorld),J.color.copy(k).multiplyScalar(O),J.distance=F,J.coneCos=Math.cos(C.angle),J.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),J.decay=C.decay,n.spot[x]=J;const I=C.shadow;if(C.map&&(n.spotLightMap[b]=C.map,b++,I.updateMatrices(C),C.castShadow&&D++),n.spotLightMatrix[x]=I.matrix,C.castShadow){const $=e.get(C);$.shadowIntensity=I.intensity,$.shadowBias=I.bias,$.shadowNormalBias=I.normalBias,$.shadowRadius=I.radius,$.shadowMapSize=I.mapSize,n.spotShadow[x]=$,n.spotShadowMap[x]=z,g++}x++}else if(C.isRectAreaLight){const J=t.get(C);J.color.copy(k).multiplyScalar(O),J.halfWidth.set(C.width*.5,0,0),J.halfHeight.set(0,C.height*.5,0),n.rectArea[T]=J,T++}else if(C.isPointLight){const J=t.get(C);if(J.color.copy(C.color).multiplyScalar(C.intensity),J.distance=C.distance,J.decay=C.decay,C.castShadow){const I=C.shadow,$=e.get(C);$.shadowIntensity=I.intensity,$.shadowBias=I.bias,$.shadowNormalBias=I.normalBias,$.shadowRadius=I.radius,$.shadowMapSize=I.mapSize,$.shadowCameraNear=I.camera.near,$.shadowCameraFar=I.camera.far,n.pointShadow[h]=$,n.pointShadowMap[h]=z,n.pointShadowMatrix[h]=C.shadow.matrix,S++}n.point[h]=J,h++}else if(C.isHemisphereLight){const J=t.get(C);J.skyColor.copy(C.color).multiplyScalar(O),J.groundColor.copy(C.groundColor).multiplyScalar(O),n.hemi[v]=J,v++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Bt.LTC_FLOAT_1,n.rectAreaLTC2=Bt.LTC_FLOAT_2):(n.rectAreaLTC1=Bt.LTC_HALF_1,n.rectAreaLTC2=Bt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=d;const E=n.hash;(E.sunLength!==m||E.directionalLength!==p||E.pointLength!==h||E.spotLength!==x||E.rectAreaLength!==T||E.hemiLength!==v||E.numSunShadows!==_||E.numDirectionalShadows!==y||E.numPointShadows!==S||E.numSpotShadows!==g||E.numSpotMaps!==b)&&(n.sun.length=m,n.directional.length=p,n.spot.length=x,n.rectArea.length=T,n.point.length=h,n.hemi.length=v,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.directionalShadowMatrix.length=y,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+b-D,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=D,E.sunLength=m,E.directionalLength=p,E.pointLength=h,E.spotLength=x,E.rectAreaLength=T,E.hemiLength=v,E.numSunShadows=_,E.numDirectionalShadows=y,E.numPointShadows=S,E.numSpotShadows=g,E.numSpotMaps=b,n.version=Gg++)}function l(c,u){let f=0,d=0,m=0,_=0,M=0,p=0;const h=u.matrixWorldInverse;for(let x=0,T=c.length;x<T;x++){const v=c[x];if(v.isSunLight){const y=n.sun[f];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(h),f++}else if(v.isDirectionalLight){const y=n.directional[d];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(h),d++}else if(v.isSpotLight){const y=n.spot[_];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(h),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(h),_++}else if(v.isRectAreaLight){const y=n.rectArea[M];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(h),a.identity(),r.copy(v.matrixWorld),r.premultiply(h),a.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),M++}else if(v.isPointLight){const y=n.point[m];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(h),m++}else if(v.isHemisphereLight){const y=n.hemi[p];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(h),p++}}}return{setup:o,setupView:l,state:n}}function Ac(i){const t=new Vg(i),e=[],n=[],s=[];function r(f){u.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){t.setupView(e,f)}const u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Wg(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new Ac(i),t.set(s,[o])):r>=a.length?(o=new Ac(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const Xg=`void main() {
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
}`,Yg=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],Kg=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],Rc=new de,us=new q,Ta=new q;function Zg(i,t,e){let n=new Cs;const s=new Ft,r=new Ft,a=new ve,o=new ed,l=new nd,c={},u=e.maxTextureSize,f={[pi]:Xe,[Xe]:pi,[pn]:pn},d=new vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ft},radius:{value:4}},vertexShader:Xg,fragmentShader:qg}),m=d.clone();m.defines.HORIZONTAL_PASS=1;const _=new be;_.setAttribute("position",new xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new ue(_,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gs;let h=this.type;this.render=function(S,g,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===fh&&(te("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=gs);const D=i.getRenderTarget(),E=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Hi),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const C=h!==this.type;C&&g.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(O=>O.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,O=S.length;k<O;k++){const F=S[k],z=F.shadow;if(z===void 0){te("WebGLShadowMap:",F,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);const J=z.getFrameExtents();s.multiply(J),r.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/J.x),s.x=r.x*J.x,z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/J.y),s.y=r.y*J.y,z.mapSize.y=r.y));const I=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=I,z.map===null||C===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===fs){if(F.isPointLight){te("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new _n(s.x,s.y,{format:gi,type:Pn,minFilter:Ye,magFilter:Ye,generateMipmaps:!1}),z.map.texture.name=F.name+".shadowMap",z.map.depthTexture=new Yi(s.x,s.y,en),z.map.depthTexture.name=F.name+".shadowMapDepth",z.map.depthTexture.format=Hn,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=ye,z.map.depthTexture.magFilter=ye}else F.isPointLight?(z.map=new tl(s.x),z.map.depthTexture=new pu(s.x,Cn)):(z.map=new _n(s.x,s.y),z.map.depthTexture=new Yi(s.x,s.y,Cn)),z.map.depthTexture.name=F.name+".shadowMap",z.map.depthTexture.format=Hn,this.type===gs?(z.map.depthTexture.compareFunction=I?eu:tu,z.map.depthTexture.minFilter=Ye,z.map.depthTexture.magFilter=Ye):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=ye,z.map.depthTexture.magFilter=ye);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);const $=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();F.isPointLight!==!0&&z.updateMatrices(F,b);const dt=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:b.layers;for(let _t=0;_t<$;_t++){const Et=z.getCamera(_t);if(F.isPointLight){const nt=z.camera,ct=z.matrix,Rt=F.distance||nt.far;Rt!==nt.far&&(nt.far=Rt,nt.updateProjectionMatrix()),us.setFromMatrixPosition(F.matrixWorld),nt.position.copy(us),Ta.copy(nt.position),Ta.add(Yg[_t]),nt.up.copy(Kg[_t]),nt.lookAt(Ta),nt.updateMatrixWorld(),ct.makeTranslation(-us.x,-us.y,-us.z),Rc.multiplyMatrices(nt.projectionMatrix,nt.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Rc,nt.coordinateSystem,nt.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,_t),i.clear();else{_t===0&&(i.setRenderTarget(z.map),i.clear());const nt=z.getViewport(_t);a.set(r.x*nt.x,r.y*nt.y,r.x*nt.z,r.y*nt.w),N.viewport(a)}n=z.getFrustum(_t),v(g,b,Et,F,dt,this.type)}z.isPointLightShadow!==!0&&this.type===fs&&x(z,b),z.needsUpdate=!1}h=this.type,p.needsUpdate=!1,i.setRenderTarget(D,E,L)};function x(S,g){const b=t.update(M);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,m.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),S.mapPass===null?S.mapPass=new _n(s.x,s.y,{format:gi,type:Pn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(g,null,b,d,M,null),m.uniforms.shadow_pass.value=S.mapPass.texture,m.uniforms.resolution.value.set(S.map.width,S.map.height),m.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(g,null,b,m,M,null)}function T(S,g,b,D){let E=null;const L=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(L!==void 0)E=L;else if(E=b.isPointLight===!0?l:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){const N=E.uuid,C=g.uuid;let k=c[N];k===void 0&&(k={},c[N]=k);let O=k[C];O===void 0&&(O=E.clone(),k[C]=O,g.addEventListener("dispose",y)),E=O}if(E.visible=g.visible,E.wireframe=g.wireframe,D===fs?E.side=g.shadowSide!==null?g.shadowSide:g.side:E.side=g.shadowSide!==null?g.shadowSide:f[g.side],E.alphaMap=g.alphaMap,E.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,E.map=g.map,E.clipShadows=g.clipShadows,E.clippingPlanes=g.clippingPlanes,E.clipIntersection=g.clipIntersection,E.displacementMap=g.displacementMap,E.displacementScale=g.displacementScale,E.displacementBias=g.displacementBias,E.wireframeLinewidth=g.wireframeLinewidth,E.linewidth=g.linewidth,b.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const N=i.properties.get(E);N.light=b}return E}function v(S,g,b,D,E,L){if(S.visible===!1)return;if(S.layers.test(E)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&L===fs)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);const k=t.update(S),O=S.material;if(Array.isArray(O)){const F=k.groups;for(let z=0,J=F.length;z<J;z++){const I=F[z],$=O[I.materialIndex];if($&&$.visible){const dt=T(S,$,D,L);S.onBeforeShadow(i,S,g,b,k,dt,I),i.renderBufferDirect(b,null,k,dt,S,I),S.onAfterShadow(i,S,g,b,k,dt,I)}}}else if(O.visible){const F=T(S,O,D,L);S.onBeforeShadow(i,S,g,b,k,F,null),i.renderBufferDirect(b,null,k,F,S,null),S.onAfterShadow(i,S,g,b,k,F,null)}}const C=S.children;for(let k=0,O=C.length;k<O;k++)v(C[k],g,b,D,E,L)}function y(S){S.target.removeEventListener("dispose",y);for(const b in c){const D=c[b],E=S.target.uuid;E in D&&(D[E].dispose(),delete D[E])}}}function Jg(i,t){function e(){let w=!1;const H=new ve;let tt=null;const ot=new ve(0,0,0,0);return{setMask:function(Mt){tt!==Mt&&!w&&(i.colorMask(Mt,Mt,Mt,Mt),tt=Mt)},setLocked:function(Mt){w=Mt},setClear:function(Mt,St,Gt,ht,kt){kt===!0&&(Mt*=ht,St*=ht,Gt*=ht),H.set(Mt,St,Gt,ht),ot.equals(H)===!1&&(i.clearColor(Mt,St,Gt,ht),ot.copy(H))},reset:function(){w=!1,tt=null,ot.set(-1,0,0,0)}}}function n(){let w=!1,H=!1,tt=null,ot=null,Mt=null;return{setReversed:function(St){if(H!==St){const Gt=t.get("EXT_clip_control");St?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT),H=St;const ht=Mt;Mt=null,this.setClear(ht)}},getReversed:function(){return H},setTest:function(St){St?rt(i.DEPTH_TEST):Z(i.DEPTH_TEST)},setMask:function(St){tt!==St&&!w&&(i.depthMask(St),tt=St)},setFunc:function(St){if(H&&(St=Xh[St]),ot!==St){switch(St){case Ua:i.depthFunc(i.NEVER);break;case Fa:i.depthFunc(i.ALWAYS);break;case Oa:i.depthFunc(i.LESS);break;case bs:i.depthFunc(i.LEQUAL);break;case Ba:i.depthFunc(i.EQUAL);break;case za:i.depthFunc(i.GEQUAL);break;case ka:i.depthFunc(i.GREATER);break;case Ga:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ot=St}},setLocked:function(St){w=St},setClear:function(St){Mt!==St&&(Mt=St,H&&(St=1-St),i.clearDepth(St))},reset:function(){w=!1,tt=null,ot=null,Mt=null,H=!1}}}function s(){let w=!1,H=null,tt=null,ot=null,Mt=null,St=null,Gt=null,ht=null,kt=null;return{setTest:function(It){w||(It?rt(i.STENCIL_TEST):Z(i.STENCIL_TEST))},setMask:function(It){H!==It&&!w&&(i.stencilMask(It),H=It)},setFunc:function(It,Dt,Ot){(tt!==It||ot!==Dt||Mt!==Ot)&&(i.stencilFunc(It,Dt,Ot),tt=It,ot=Dt,Mt=Ot)},setOp:function(It,Dt,Ot){(St!==It||Gt!==Dt||ht!==Ot)&&(i.stencilOp(It,Dt,Ot),St=It,Gt=Dt,ht=Ot)},setLocked:function(It){w=It},setClear:function(It){kt!==It&&(i.clearStencil(It),kt=It)},reset:function(){w=!1,H=null,tt=null,ot=null,Mt=null,St=null,Gt=null,ht=null,kt=null}}}const r=new e,a=new n,o=new s;let l={};const c=new WeakMap;let u={},f={},d={},m=new WeakMap,_=[],M=null,p=!1,h=null,x=null,T=null,v=null,y=null,S=null,g=null,b=new Jt(0,0,0),D=0,E=!1,L=null,N=null,C=null,k=null,O=null;const F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,J=0;const I=i.getParameter(i.VERSION);I.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(I)[1]),z=J>=1):I.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),z=J>=2);let $=null,dt={};const _t=i.getParameter(i.SCISSOR_BOX),Et=i.getParameter(i.VIEWPORT),nt=new ve().fromArray(_t),ct=new ve().fromArray(Et);function Rt(w,H,tt,ot){const Mt=new Uint8Array(4),St=i.createTexture();i.bindTexture(w,St),i.texParameteri(w,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(w,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Gt=0;Gt<tt;Gt++)w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY?i.texImage3D(H,0,i.RGBA,1,1,ot,0,i.RGBA,i.UNSIGNED_BYTE,Mt):i.texImage2D(H+Gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Mt);return St}const Q={};Q[i.TEXTURE_2D]=Rt(i.TEXTURE_2D,i.TEXTURE_2D,1),Q[i.TEXTURE_CUBE_MAP]=Rt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[i.TEXTURE_2D_ARRAY]=Rt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Q[i.TEXTURE_3D]=Rt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),rt(i.DEPTH_TEST),a.setFunc(bs),vt(!1),At(_l),rt(i.CULL_FACE),lt(Hi);function rt(w){u[w]!==!0&&(i.enable(w),u[w]=!0)}function Z(w){u[w]!==!1&&(i.disable(w),u[w]=!1)}function mt(w,H){return w===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===H&&d[i.READ_FRAMEBUFFER]===H?!1:(i.bindFramebuffer(i.FRAMEBUFFER,H),d[i.DRAW_FRAMEBUFFER]=H,d[i.READ_FRAMEBUFFER]=H,!0):d[w]===H?!1:(i.bindFramebuffer(w,H),d[w]=H,!0)}function X(w){return w===i.FRAMEBUFFER&&(w=i.DRAW_FRAMEBUFFER),d[w]||null}function K(w,H){let tt=_,ot=!1;if(w){tt=m.get(H),tt===void 0&&(tt=[],m.set(H,tt));const Mt=w.textures;if(tt.length!==Mt.length||tt[0]!==i.COLOR_ATTACHMENT0){for(let St=0,Gt=Mt.length;St<Gt;St++)tt[St]=i.COLOR_ATTACHMENT0+St;tt.length=Mt.length,ot=!0}}else tt[0]!==i.BACK&&(tt[0]=i.BACK,ot=!0);ot&&i.drawBuffers(tt)}function pt(w){return M!==w?(i.useProgram(w),M=w,!0):!1}const xt={[zi]:i.FUNC_ADD,[ph]:i.FUNC_SUBTRACT,[mh]:i.FUNC_REVERSE_SUBTRACT};xt[gh]=i.MIN,xt[_h]=i.MAX;const yt={[xh]:i.ZERO,[vh]:i.ONE,[Mh]:i.SRC_COLOR,[Bc]:i.SRC_ALPHA,[Th]:i.SRC_ALPHA_SATURATE,[Eh]:i.DST_COLOR,[yh]:i.DST_ALPHA,[Sh]:i.ONE_MINUS_SRC_COLOR,[zc]:i.ONE_MINUS_SRC_ALPHA,[wh]:i.ONE_MINUS_DST_COLOR,[bh]:i.ONE_MINUS_DST_ALPHA,[Ah]:i.CONSTANT_COLOR,[Rh]:i.ONE_MINUS_CONSTANT_COLOR,[Ch]:i.CONSTANT_ALPHA,[Ph]:i.ONE_MINUS_CONSTANT_ALPHA};function lt(w,H,tt,ot,Mt,St,Gt,ht,kt,It){if(w===Hi){p===!0&&(Z(i.BLEND),p=!1);return}if(p===!1&&(rt(i.BLEND),p=!0),w!==dh){if(w!==h||It!==E){if((x!==zi||y!==zi)&&(i.blendEquation(i.FUNC_ADD),x=zi,y=zi),It)switch(w){case _s:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ys:i.blendFunc(i.ONE,i.ONE);break;case xl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case vl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:fe("WebGLState: Invalid blending: ",w);break}else switch(w){case _s:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ys:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case xl:fe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vl:fe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:fe("WebGLState: Invalid blending: ",w);break}T=null,v=null,S=null,g=null,b.set(0,0,0),D=0,h=w,E=It}return}Mt=Mt||H,St=St||tt,Gt=Gt||ot,(H!==x||Mt!==y)&&(i.blendEquationSeparate(xt[H],xt[Mt]),x=H,y=Mt),(tt!==T||ot!==v||St!==S||Gt!==g)&&(i.blendFuncSeparate(yt[tt],yt[ot],yt[St],yt[Gt]),T=tt,v=ot,S=St,g=Gt),(ht.equals(b)===!1||kt!==D)&&(i.blendColor(ht.r,ht.g,ht.b,kt),b.copy(ht),D=kt),h=w,E=!1}function Lt(w,H){w.side===pn?Z(i.CULL_FACE):rt(i.CULL_FACE);let tt=w.side===Xe;H&&(tt=!tt),vt(tt),w.blending===_s&&w.transparent===!1?lt(Hi):lt(w.blending,w.blendEquation,w.blendSrc,w.blendDst,w.blendEquationAlpha,w.blendSrcAlpha,w.blendDstAlpha,w.blendColor,w.blendAlpha,w.premultipliedAlpha),a.setFunc(w.depthFunc),a.setTest(w.depthTest),a.setMask(w.depthWrite),r.setMask(w.colorWrite);const ot=w.stencilWrite;o.setTest(ot),ot&&(o.setMask(w.stencilWriteMask),o.setFunc(w.stencilFunc,w.stencilRef,w.stencilFuncMask),o.setOp(w.stencilFail,w.stencilZFail,w.stencilZPass)),Zt(w.polygonOffset,w.polygonOffsetFactor,w.polygonOffsetUnits),w.alphaToCoverage===!0?rt(i.SAMPLE_ALPHA_TO_COVERAGE):Z(i.SAMPLE_ALPHA_TO_COVERAGE)}function vt(w){L!==w&&(w?i.frontFace(i.CW):i.frontFace(i.CCW),L=w)}function At(w){w!==uh?(rt(i.CULL_FACE),w!==N&&(w===_l?i.cullFace(i.BACK):w===hh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Z(i.CULL_FACE),N=w}function Ct(w){w!==C&&(z&&i.lineWidth(w),C=w)}function Zt(w,H,tt){w?(rt(i.POLYGON_OFFSET_FILL),(k!==H||O!==tt)&&(k=H,O=tt,a.getReversed()&&(H=-H,tt=-tt),i.polygonOffset(H,tt))):Z(i.POLYGON_OFFSET_FILL)}function bt(w){w?rt(i.SCISSOR_TEST):Z(i.SCISSOR_TEST)}function Pt(w){w===void 0&&(w=i.TEXTURE0+F-1),$!==w&&(i.activeTexture(w),$=w)}function V(w,H,tt){tt===void 0&&($===null?tt=i.TEXTURE0+F-1:tt=$);let ot=dt[tt];ot===void 0&&(ot={type:void 0,texture:void 0},dt[tt]=ot),(ot.type!==w||ot.texture!==H)&&($!==tt&&(i.activeTexture(tt),$=tt),i.bindTexture(w,H||Q[w]),ot.type=w,ot.texture=H)}function se(){const w=dt[$];w!==void 0&&w.type!==void 0&&(i.bindTexture(w.type,null),w.type=void 0,w.texture=void 0)}function Xt(){try{i.compressedTexImage2D(...arguments)}catch(w){fe("WebGLState:",w)}}function Yt(){try{i.compressedTexImage3D(...arguments)}catch(w){fe("WebGLState:",w)}}function wt(){try{i.texSubImage2D(...arguments)}catch(w){fe("WebGLState:",w)}}function Qt(){try{i.texSubImage3D(...arguments)}catch(w){fe("WebGLState:",w)}}function Ht(){try{i.compressedTexSubImage2D(...arguments)}catch(w){fe("WebGLState:",w)}}function qt(){try{i.compressedTexSubImage3D(...arguments)}catch(w){fe("WebGLState:",w)}}function P(){try{i.texStorage2D(...arguments)}catch(w){fe("WebGLState:",w)}}function A(){try{i.texStorage3D(...arguments)}catch(w){fe("WebGLState:",w)}}function et(){try{i.texImage2D(...arguments)}catch(w){fe("WebGLState:",w)}}function Tt(){try{i.texImage3D(...arguments)}catch(w){fe("WebGLState:",w)}}function Y(w){return f[w]!==void 0?f[w]:i.getParameter(w)}function ft(w,H){f[w]!==H&&(i.pixelStorei(w,H),f[w]=H)}function B(w){nt.equals(w)===!1&&(i.scissor(w.x,w.y,w.z,w.w),nt.copy(w))}function W(w){ct.equals(w)===!1&&(i.viewport(w.x,w.y,w.z,w.w),ct.copy(w))}function G(w,H){let tt=c.get(H);tt===void 0&&(tt=new WeakMap,c.set(H,tt));let ot=tt.get(w);ot===void 0&&(ot=i.getUniformBlockIndex(H,w.name),i.uniformBlockBinding(H,ot,ot),tt.set(w,ot))}function it(w,H,tt){const Mt=c.get(H).get(w);l[Mt]!==tt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Mt,tt),l[Mt]=tt)}function U(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},$=null,dt={},d={},l={},m=new WeakMap,_=[],M=null,p=!1,h=null,x=null,T=null,v=null,y=null,S=null,g=null,b=new Jt(0,0,0),D=0,E=!1,L=null,N=null,C=null,k=null,O=null,nt.set(0,0,i.canvas.width,i.canvas.height),ct.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:rt,disable:Z,bindFramebuffer:mt,getBoundFramebuffer:X,drawBuffers:K,useProgram:pt,setBlending:lt,setMaterial:Lt,setFlipSided:vt,setCullFace:At,setLineWidth:Ct,setPolygonOffset:Zt,setScissorTest:bt,activeTexture:Pt,bindTexture:V,unbindTexture:se,compressedTexImage2D:Xt,compressedTexImage3D:Yt,texImage2D:et,texImage3D:Tt,pixelStorei:ft,getParameter:Y,updateUBOMapping:G,uniformBlockBinding:it,texStorage2D:P,texStorage3D:A,texSubImage2D:wt,texSubImage3D:Qt,compressedTexSubImage2D:Ht,compressedTexSubImage3D:qt,scissor:B,viewport:W,reset:U}}function $g(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ft,u=new WeakMap,f=new Set;let d;const m=new WeakMap,_=new Set,M=new FinalizationRegistry(P=>_.delete(P));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(P,A){return p?new OffscreenCanvas(P,A):Ts("canvas")}function x(P,A,et){let Tt=1;const Y=qt(P);if((Y.width>et||Y.height>et)&&(Tt=et/Math.max(Y.width,Y.height)),Tt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const ft=Math.floor(Tt*Y.width),B=Math.floor(Tt*Y.height);d===void 0&&(d=h(ft,B));const W=A?h(ft,B):d;return W.width=ft,W.height=B,W.getContext("2d").drawImage(P,0,0,ft,B),te("WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+ft+"x"+B+")."),W}else return"data"in P&&te("WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),P;return P}function T(P){return P.type===en&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function v(P){i.generateMipmap(P)}function y(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(P,A,et,Tt,Y,ft=!1){if(P!==null){if(i[P]!==void 0)return i[P];te("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let B;Tt&&(B=t.get("EXT_texture_norm16"),B||te("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let W=A;if(A===i.RED&&(et===i.FLOAT&&(W=i.R32F),et===i.HALF_FLOAT&&(W=i.R16F),et===i.UNSIGNED_BYTE&&(W=i.R8),et===i.UNSIGNED_SHORT&&B&&(W=B.R16_EXT),et===i.SHORT&&B&&(W=B.R16_SNORM_EXT)),A===i.RED_INTEGER&&(et===i.UNSIGNED_BYTE&&(W=i.R8UI),et===i.UNSIGNED_SHORT&&(W=i.R16UI),et===i.UNSIGNED_INT&&(W=i.R32UI),et===i.BYTE&&(W=i.R8I),et===i.SHORT&&(W=i.R16I),et===i.INT&&(W=i.R32I)),A===i.RG&&(et===i.FLOAT&&(W=i.RG32F),et===i.HALF_FLOAT&&(W=i.RG16F),et===i.UNSIGNED_BYTE&&(W=i.RG8),et===i.UNSIGNED_SHORT&&B&&(W=B.RG16_EXT),et===i.SHORT&&B&&(W=B.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(et===i.UNSIGNED_BYTE&&(W=i.RG8UI),et===i.UNSIGNED_SHORT&&(W=i.RG16UI),et===i.UNSIGNED_INT&&(W=i.RG32UI),et===i.BYTE&&(W=i.RG8I),et===i.SHORT&&(W=i.RG16I),et===i.INT&&(W=i.RG32I)),A===i.RGB_INTEGER&&(et===i.UNSIGNED_BYTE&&(W=i.RGB8UI),et===i.UNSIGNED_SHORT&&(W=i.RGB16UI),et===i.UNSIGNED_INT&&(W=i.RGB32UI),et===i.BYTE&&(W=i.RGB8I),et===i.SHORT&&(W=i.RGB16I),et===i.INT&&(W=i.RGB32I)),A===i.RGBA_INTEGER&&(et===i.UNSIGNED_BYTE&&(W=i.RGBA8UI),et===i.UNSIGNED_SHORT&&(W=i.RGBA16UI),et===i.UNSIGNED_INT&&(W=i.RGBA32UI),et===i.BYTE&&(W=i.RGBA8I),et===i.SHORT&&(W=i.RGBA16I),et===i.INT&&(W=i.RGBA32I)),A===i.RGB&&(et===i.UNSIGNED_SHORT&&B&&(W=B.RGB16_EXT),et===i.SHORT&&B&&(W=B.RGB16_SNORM_EXT),et===i.UNSIGNED_INT_5_9_9_9_REV&&(W=i.RGB9_E5),et===i.UNSIGNED_INT_10F_11F_11F_REV&&(W=i.R11F_G11F_B10F)),A===i.RGBA){const G=ft?Ir:ce.getTransfer(Y);et===i.FLOAT&&(W=i.RGBA32F),et===i.HALF_FLOAT&&(W=i.RGBA16F),et===i.UNSIGNED_BYTE&&(W=G===me?i.SRGB8_ALPHA8:i.RGBA8),et===i.UNSIGNED_SHORT&&B&&(W=B.RGBA16_EXT),et===i.SHORT&&B&&(W=B.RGBA16_SNORM_EXT),et===i.UNSIGNED_SHORT_4_4_4_4&&(W=i.RGBA4),et===i.UNSIGNED_SHORT_5_5_5_1&&(W=i.RGB5_A1)}return(W===i.R16F||W===i.R32F||W===i.RG16F||W===i.RG32F||W===i.RGBA16F||W===i.RGBA32F)&&t.get("EXT_color_buffer_float"),W}function g(P,A){let et;return P?A===null||A===Cn||A===qi?et=i.DEPTH24_STENCIL8:A===en?et=i.DEPTH32F_STENCIL8:A===Es&&(et=i.DEPTH24_STENCIL8,te("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Cn||A===qi?et=i.DEPTH_COMPONENT24:A===en?et=i.DEPTH_COMPONENT32F:A===Es&&(et=i.DEPTH_COMPONENT16),et}function b(P,A){return T(P)===!0||P.isFramebufferTexture&&P.minFilter!==ye&&P.minFilter!==Ye?Math.log2(Math.max(A.width,A.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?A.mipmaps.length:1}function D(P){const A=new WeakRef(P);n.get(P).__ref=A,_.add(A),M.register(P,A,A)}function E(P){const A=n.get(P).__ref;A!==void 0&&(_.delete(A),M.unregister(A))}function L(P){C(P.target)}function N(P){k(P.target)}function C(P){P.removeEventListener("dispose",L),E(P),F(P),P.isVideoTexture&&u.delete(P),P.isHTMLTexture&&f.delete(P)}function k(P){P.removeEventListener("dispose",N),E(P),J(P)}function O(){for(const P of _){const A=P.deref();A!==void 0&&(A.isRenderTarget===!0?k(A):C(A))}_.clear(),f.clear()}function F(P){const A=n.get(P);if(A.__webglInit===void 0)return;const et=P.source,Tt=m.get(et);if(Tt){const Y=Tt[A.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&z(P),Object.keys(Tt).length===0&&m.delete(et)}n.remove(P)}function z(P){const A=n.get(P);i.deleteTexture(A.__webglTexture);const et=P.source,Tt=m.get(et);delete Tt[A.__cacheKey],a.memory.textures--}function J(P){const A=n.get(P);A.__depthDisposeCallback&&A.__depthDisposeCallback();const et=P.depthTexture;if(et&&et.renderTarget===P&&C(et),P.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(A.__webglFramebuffer[Y]))for(let ft=0;ft<A.__webglFramebuffer[Y].length;ft++)i.deleteFramebuffer(A.__webglFramebuffer[Y][ft]);else i.deleteFramebuffer(A.__webglFramebuffer[Y]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[Y])}else{if(Array.isArray(A.__webglFramebuffer))for(let Y=0;Y<A.__webglFramebuffer.length;Y++)i.deleteFramebuffer(A.__webglFramebuffer[Y]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let Y=0;Y<A.__webglColorRenderbuffer.length;Y++)A.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[Y]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const Tt=P.textures;for(let Y=0,ft=Tt.length;Y<ft;Y++){const B=n.get(Tt[Y]);B.__webglTexture&&(i.deleteTexture(B.__webglTexture),a.memory.textures--),n.remove(Tt[Y])}n.remove(P)}let I=0;function $(){I=0}function dt(){return I}function _t(P){I=P}function Et(){const P=I;return P>=s.maxTextures&&te("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),I+=1,P}function nt(P){const A=[];return A.push(P.wrapS),A.push(P.wrapT),A.push(P.wrapR||0),A.push(P.magFilter),A.push(P.minFilter),A.push(P.anisotropy),A.push(P.internalFormat),A.push(P.format),A.push(P.type),A.push(P.generateMipmaps),A.push(P.mipmapsAutoUpdate),A.push(P.premultiplyAlpha),A.push(P.flipY),A.push(P.unpackAlignment),A.push(P.colorSpace),A.join()}function ct(P,A){const et=n.get(P);if(P.isVideoTexture&&Qt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&et.__version!==P.version){const Tt=P.image;if(Tt===null)te("WebGLRenderer: Texture marked for update but no image data found.");else if(Tt.complete===!1)te("WebGLRenderer: Texture marked for update but image is incomplete");else{lt(et,P,A);return}}else P.isExternalTexture&&(et.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,et.__webglTexture,i.TEXTURE0+A)}function Rt(P,A){const et=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&et.__version!==P.version){lt(et,P,A);return}else P.isExternalTexture&&(et.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,et.__webglTexture,i.TEXTURE0+A)}function Q(P,A){const et=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&et.__version!==P.version){lt(et,P,A);return}e.bindTexture(i.TEXTURE_3D,et.__webglTexture,i.TEXTURE0+A)}function rt(P,A){const et=n.get(P);if(P.version>0&&et.__version!==P.version){Lt(et,P,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture,i.TEXTURE0+A)}const Z={[Ha]:i.REPEAT,[Bn]:i.CLAMP_TO_EDGE,[Va]:i.MIRRORED_REPEAT},mt={[ye]:i.NEAREST,[Zr]:i.NEAREST_MIPMAP_NEAREST,[Ml]:i.NEAREST_MIPMAP_LINEAR,[Ye]:i.LINEAR,[Ih]:i.LINEAR_MIPMAP_NEAREST,[Xi]:i.LINEAR_MIPMAP_LINEAR},X={[Oh]:i.NEVER,[nu]:i.ALWAYS,[Bh]:i.LESS,[tu]:i.LEQUAL,[zh]:i.EQUAL,[eu]:i.GEQUAL,[kh]:i.GREATER,[Gh]:i.NOTEQUAL};function K(P,A){let et=A.magFilter,Tt=A.minFilter;if(A.type===en&&A.format!==Hn&&A.format!==Fn&&t.has("OES_texture_float_linear")===!1&&((et!==ye||Tt!==ye&&Tt!==Zr)&&gn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),et=ye,Tt=Tt!==ye&&Tt!==Ye&&A.mipmaps.length>0?Zr:ye),i.texParameteri(P,i.TEXTURE_WRAP_S,Z[A.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Z[A.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Z[A.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,mt[et]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,mt[Tt]),A.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,X[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===ye||A.minFilter!==Ml&&A.minFilter!==Xi||A.type===en&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){const Y=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function pt(P,A){let et=!1;P.__webglInit===void 0&&(P.__webglInit=!0,A.addEventListener("dispose",L),D(A));const Tt=A.source;let Y=m.get(Tt);Y===void 0&&(Y={},m.set(Tt,Y));const ft=nt(A);if(ft!==P.__cacheKey){Y[ft]===void 0&&(Y[ft]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,et=!0),Y[ft].usedTimes++;const B=Y[P.__cacheKey];B!==void 0&&(Y[P.__cacheKey].usedTimes--,B.usedTimes===0&&z(A)),P.__cacheKey=ft,P.__webglTexture=Y[ft].texture}return et}function xt(P,A,et){return Math.floor(Math.floor(P/et)/A)}function yt(P,A,et,Tt){const ft=P.updateRanges;if(ft.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,et,Tt,A.data);else{ft.sort((U,w)=>U.start-w.start);let B=0;for(let U=1;U<ft.length;U++){const w=ft[B],H=ft[U],tt=w.start+w.count,ot=xt(H.start,A.width,4),Mt=xt(w.start,A.width,4);H.start<=tt+1&&ot===Mt&&xt(H.start+H.count-1,A.width,4)===ot?w.count=Math.max(w.count,H.start+H.count-w.start):(++B,ft[B]=H)}ft.length=B+1;const W=e.getParameter(i.UNPACK_ROW_LENGTH),G=e.getParameter(i.UNPACK_SKIP_PIXELS),it=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let U=0,w=ft.length;U<w;U++){const H=ft[U],tt=Math.floor(H.start/4),ot=Math.ceil(H.count/4),Mt=tt%A.width,St=Math.floor(tt/A.width),Gt=ot,ht=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,St),e.texSubImage2D(i.TEXTURE_2D,0,Mt,St,Gt,ht,et,Tt,A.data)}P.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,W),e.pixelStorei(i.UNPACK_SKIP_PIXELS,G),e.pixelStorei(i.UNPACK_SKIP_ROWS,it)}}function lt(P,A,et){let Tt=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Tt=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Tt=i.TEXTURE_3D);const Y=pt(P,A),ft=A.source;e.bindTexture(Tt,P.__webglTexture,i.TEXTURE0+et);const B=n.get(ft);if(ft.version!==B.__version||Y===!0){if(e.activeTexture(i.TEXTURE0+et),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){const ht=ce.getPrimaries(ce.workingColorSpace),kt=A.colorSpace===Qn?null:ce.getPrimaries(A.colorSpace),It=A.colorSpace===Qn||ht===kt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,It)}e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let G=x(A.image,!1,s.maxTextureSize);G=Ht(A,G);const it=r.convert(A.format,A.colorSpace),U=r.convert(A.type);let w=S(A.internalFormat,it,U,A.normalized,A.colorSpace,A.isVideoTexture);K(Tt,A);let H;const tt=A.mipmaps,ot=A.isVideoTexture!==!0,Mt=B.__version===void 0||Y===!0,St=ft.dataReady,Gt=b(A,G);if(A.isDepthTexture)w=g(A.format===Fn,A.type),Mt&&(ot?e.texStorage2D(i.TEXTURE_2D,1,w,G.width,G.height):e.texImage2D(i.TEXTURE_2D,0,w,G.width,G.height,0,it,U,null));else if(A.isDataTexture)if(tt.length>0){ot&&Mt&&e.texStorage2D(i.TEXTURE_2D,Gt,w,tt[0].width,tt[0].height);for(let ht=0,kt=tt.length;ht<kt;ht++)H=tt[ht],ot?St&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,H.width,H.height,it,U,H.data):e.texImage2D(i.TEXTURE_2D,ht,w,H.width,H.height,0,it,U,H.data);A.generateMipmaps=!1}else ot?(Mt&&e.texStorage2D(i.TEXTURE_2D,Gt,w,G.width,G.height),St&&yt(A,G,it,U)):e.texImage2D(i.TEXTURE_2D,0,w,G.width,G.height,0,it,U,G.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){ot&&Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Gt,w,tt[0].width,tt[0].height,G.depth);for(let ht=0,kt=tt.length;ht<kt;ht++)if(H=tt[ht],A.format!==Rn)if(it!==null)if(ot){if(St)if(A.layerUpdates.size>0){const It=oc(H.width,H.height,A.format,A.type);for(const Dt of A.layerUpdates){const Ot=H.data.subarray(Dt*It/H.data.BYTES_PER_ELEMENT,(Dt+1)*It/H.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,Dt,H.width,H.height,1,it,Ot)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,H.width,H.height,G.depth,it,H.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ht,w,H.width,H.height,G.depth,0,H.data,0,0);else te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?St&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,H.width,H.height,G.depth,it,U,H.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ht,w,H.width,H.height,G.depth,0,it,U,H.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{ot&&Mt&&e.texStorage2D(i.TEXTURE_2D,Gt,w,tt[0].width,tt[0].height);for(let ht=0,kt=tt.length;ht<kt;ht++)H=tt[ht],A.format!==Rn?it!==null?ot?St&&e.compressedTexSubImage2D(i.TEXTURE_2D,ht,0,0,H.width,H.height,it,H.data):e.compressedTexImage2D(i.TEXTURE_2D,ht,w,H.width,H.height,0,H.data):te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?St&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,H.width,H.height,it,U,H.data):e.texImage2D(i.TEXTURE_2D,ht,w,H.width,H.height,0,it,U,H.data)}else if(A.isDataArrayTexture)if(ot){if(Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Gt,w,G.width,G.height,G.depth),St)if(A.layerUpdates.size>0){const ht=oc(G.width,G.height,A.format,A.type);for(const kt of A.layerUpdates){const It=G.data.subarray(kt*ht/G.data.BYTES_PER_ELEMENT,(kt+1)*ht/G.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,kt,G.width,G.height,1,it,U,It)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,G.width,G.height,G.depth,it,U,G.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,w,G.width,G.height,G.depth,0,it,U,G.data);else if(A.isData3DTexture)ot?(Mt&&e.texStorage3D(i.TEXTURE_3D,Gt,w,G.width,G.height,G.depth),St&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,G.width,G.height,G.depth,it,U,G.data)):e.texImage3D(i.TEXTURE_3D,0,w,G.width,G.height,G.depth,0,it,U,G.data);else if(A.isFramebufferTexture){if(Mt)if(ot)e.texStorage2D(i.TEXTURE_2D,Gt,w,G.width,G.height);else{let ht=G.width,kt=G.height;for(let It=0;It<Gt;It++)e.texImage2D(i.TEXTURE_2D,It,w,ht,kt,0,it,U,null),ht>>=1,kt>>=1}}else if(A.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){const ht=i.canvas;if(ht.getAttribute("content")!=="drawable"&&ht.setAttribute("content","drawable"),G.hasAttribute("drawable")||G.setAttribute("drawable",""),G.parentNode!==ht){ht.appendChild(G),f.add(A),ht.onpaint=Ot=>{const re=Ot.changedElements;for(const Ee of f)re.includes(Ee.image)&&(Ee.needsUpdate=!0)},ht.requestPaint();return}let kt;try{kt=ht.getElementImageDefaultSize(G)}catch(Ot){if(Ot.name!=="InvalidStateError")throw Ot;ht.requestPaint();return}const It=Math.ceil(kt.width),Dt=Math.ceil(kt.height);if(It===0||Dt===0)return;(Mt||P.__width!==It||P.__height!==Dt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,It,Dt,0,i.RGBA,i.UNSIGNED_BYTE,null),P.__width=It,P.__height=Dt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,G,{width:It,height:Dt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(tt.length>0){if(ot&&Mt){const ht=qt(tt[0]);e.texStorage2D(i.TEXTURE_2D,Gt,w,ht.width,ht.height)}for(let ht=0,kt=tt.length;ht<kt;ht++)H=tt[ht],ot?St&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,it,U,H):e.texImage2D(i.TEXTURE_2D,ht,w,it,U,H);A.generateMipmaps=!1}else if(ot){if(Mt){const ht=qt(G);e.texStorage2D(i.TEXTURE_2D,Gt,w,ht.width,ht.height)}St&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,it,U,G)}else e.texImage2D(i.TEXTURE_2D,0,w,it,U,G);T(A)&&A.mipmapsAutoUpdate===!0&&v(Tt),B.__version=ft.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function Lt(P,A,et){if(A.image.length!==6)return;const Tt=pt(P,A),Y=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+et);const ft=n.get(Y);if(Y.version!==ft.__version||Tt===!0){e.activeTexture(i.TEXTURE0+et);const B=ce.getPrimaries(ce.workingColorSpace),W=A.colorSpace===Qn?null:ce.getPrimaries(A.colorSpace),G=A.colorSpace===Qn||B===W?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,G);const it=A.isCompressedTexture||A.image[0].isCompressedTexture,U=A.image[0]&&A.image[0].isDataTexture,w=[];for(let Dt=0;Dt<6;Dt++)!it&&!U?w[Dt]=x(A.image[Dt],!0,s.maxCubemapSize):w[Dt]=U?A.image[Dt].image:A.image[Dt],w[Dt]=Ht(A,w[Dt]);const H=w[0],tt=r.convert(A.format,A.colorSpace),ot=r.convert(A.type);let Mt=S(A.internalFormat,tt,ot,A.normalized,A.colorSpace);const St=A.isVideoTexture!==!0,Gt=ft.__version===void 0||Tt===!0,ht=Y.dataReady;let kt=b(A,H);K(i.TEXTURE_CUBE_MAP,A);let It;if(A.isDepthTexture){if(Mt=g(A.format===Fn,A.type),Gt)if(St)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Mt,H.width,H.height);else for(let Dt=0;Dt<6;Dt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Mt,H.width,H.height,0,tt,ot,null)}else if(it){St&&Gt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,kt,Mt,H.width,H.height);for(let Dt=0;Dt<6;Dt++){It=w[Dt].mipmaps;for(let Ot=0;Ot<It.length;Ot++){const re=It[Ot];A.format!==Rn?tt!==null?St?ht&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Ot,0,0,re.width,re.height,tt,re.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Ot,Mt,re.width,re.height,0,re.data):te("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):St?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Ot,0,0,re.width,re.height,tt,ot,re.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Ot,Mt,re.width,re.height,0,tt,ot,re.data)}}}else{if(It=A.mipmaps,St&&Gt){It.length>0&&kt++;const Dt=qt(w[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,kt,Mt,Dt.width,Dt.height)}for(let Dt=0;Dt<6;Dt++)if(U){St?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,w[Dt].width,w[Dt].height,tt,ot,w[Dt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Mt,w[Dt].width,w[Dt].height,0,tt,ot,w[Dt].data);for(let Ot=0;Ot<It.length;Ot++){const Ee=It[Ot].image[Dt].image;St?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Ot+1,0,0,Ee.width,Ee.height,tt,ot,Ee.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Ot+1,Mt,Ee.width,Ee.height,0,tt,ot,Ee.data)}}else{St?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,tt,ot,w[Dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Mt,tt,ot,w[Dt]);for(let Ot=0;Ot<It.length;Ot++){const re=It[Ot];St?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Ot+1,0,0,tt,ot,re.image[Dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Ot+1,Mt,tt,ot,re.image[Dt])}}}T(A)&&A.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),ft.__version=Y.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function vt(P,A,et,Tt,Y,ft){const B=r.convert(et.format,et.colorSpace),W=r.convert(et.type),G=S(et.internalFormat,B,W,et.normalized,et.colorSpace),it=n.get(A),U=n.get(et);if(U.__renderTarget=A,!it.__hasExternalTextures){const w=Math.max(1,A.width>>ft),H=Math.max(1,A.height>>ft);Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?e.texImage3D(Y,ft,G,w,H,A.depth,0,B,W,null):e.texImage2D(Y,ft,G,w,H,0,B,W,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),wt(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Tt,Y,U.__webglTexture,0,Yt(A)):(Y===i.TEXTURE_2D||Y>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Tt,Y,U.__webglTexture,ft),e.bindFramebuffer(i.FRAMEBUFFER,null)}function At(P,A,et){if(i.bindRenderbuffer(i.RENDERBUFFER,P),A.depthBuffer){const Tt=A.depthTexture,Y=Tt&&Tt.isDepthTexture?Tt.type:null,ft=g(A.stencilBuffer,Y),B=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;wt(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Yt(A),ft,A.width,A.height):et?i.renderbufferStorageMultisample(i.RENDERBUFFER,Yt(A),ft,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,ft,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,B,i.RENDERBUFFER,P)}else{const Tt=A.textures;for(let Y=0;Y<Tt.length;Y++){const ft=Tt[Y],B=r.convert(ft.format,ft.colorSpace),W=r.convert(ft.type),G=S(ft.internalFormat,B,W,ft.normalized,ft.colorSpace);wt(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Yt(A),G,A.width,A.height):et?i.renderbufferStorageMultisample(i.RENDERBUFFER,Yt(A),G,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,G,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ct(P,A,et){const Tt=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Y=n.get(A.depthTexture);Y.__renderTarget=A;const ft=Tt?A.depthTexture.image[0]:A.depthTexture.image;(!Y.__webglTexture||ft.width!==A.width||ft.height!==A.height)&&(ft.width=A.width,ft.height=A.height,A.depthTexture.needsUpdate=!0),Tt?rt(A.depthTexture,0):ct(A.depthTexture,0);const B=Y.__webglTexture,W=Yt(A),G=Tt?i.TEXTURE_CUBE_MAP_POSITIVE_X+et:i.TEXTURE_2D,it=A.depthTexture.format===Fn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===Hn)wt(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,G,B,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,it,G,B,0);else if(A.depthTexture.format===Fn)wt(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,G,B,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,it,G,B,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Zt(P){const A=n.get(P),et=P.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==P.depthTexture){const Tt=P.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),Tt){const Y=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,Tt.removeEventListener("dispose",Y)};Tt.addEventListener("dispose",Y),A.__depthDisposeCallback=Y}A.__boundDepthTexture=Tt}if(P.depthTexture&&!A.__autoAllocateDepthBuffer)if(et)for(let Tt=0;Tt<6;Tt++)Ct(A.__webglFramebuffer[Tt],P,Tt);else P.texture.mipmaps.length>0?Ct(A.__webglFramebuffer[0],P,0):Ct(A.__webglFramebuffer,P,0);else if(et){A.__webglDepthbuffer=[];for(let Tt=0;Tt<6;Tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[Tt]),A.__webglDepthbuffer[Tt]===void 0)A.__webglDepthbuffer[Tt]=i.createRenderbuffer(),At(A.__webglDepthbuffer[Tt],P,!1);else{const Y=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=A.__webglDepthbuffer[Tt];i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,ft)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),At(A.__webglDepthbuffer,P,!1);else{const Y=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,ft)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function bt(P,A,et){const Tt=n.get(P);A!==void 0&&vt(Tt.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),et!==void 0&&Zt(P)}function Pt(P){const A=P.texture,et=n.get(P),Tt=n.get(A);P.addEventListener("dispose",N),D(P);const Y=P.textures,ft=P.isWebGLCubeRenderTarget===!0,B=Y.length>1;if(B||(Tt.__webglTexture===void 0&&(Tt.__webglTexture=i.createTexture()),Tt.__version=A.version,a.memory.textures++),ft){et.__webglFramebuffer=[];for(let W=0;W<6;W++)if(A.mipmaps.length>0){et.__webglFramebuffer[W]=[];for(let G=0;G<A.mipmaps.length;G++)et.__webglFramebuffer[W][G]=i.createFramebuffer()}else et.__webglFramebuffer[W]=i.createFramebuffer()}else{if(A.mipmaps.length>0){et.__webglFramebuffer=[];for(let W=0;W<A.mipmaps.length;W++)et.__webglFramebuffer[W]=i.createFramebuffer()}else et.__webglFramebuffer=i.createFramebuffer();if(B)for(let W=0,G=Y.length;W<G;W++){const it=n.get(Y[W]);it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&wt(P)===!1){et.__webglMultisampledFramebuffer=i.createFramebuffer(),et.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,et.__webglMultisampledFramebuffer);for(let W=0;W<Y.length;W++){const G=Y[W];et.__webglColorRenderbuffer[W]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,et.__webglColorRenderbuffer[W]);const it=r.convert(G.format,G.colorSpace),U=r.convert(G.type),w=S(G.internalFormat,it,U,G.normalized,G.colorSpace,P.isXRRenderTarget===!0),H=Yt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,H,w,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+W,i.RENDERBUFFER,et.__webglColorRenderbuffer[W])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(et.__webglDepthRenderbuffer=i.createRenderbuffer(),At(et.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ft){e.bindTexture(i.TEXTURE_CUBE_MAP,Tt.__webglTexture),K(i.TEXTURE_CUBE_MAP,A);for(let W=0;W<6;W++)if(A.mipmaps.length>0)for(let G=0;G<A.mipmaps.length;G++)vt(et.__webglFramebuffer[W][G],P,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+W,G);else vt(et.__webglFramebuffer[W],P,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0);T(A)?v(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(B){for(let W=0,G=Y.length;W<G;W++){const it=Y[W],U=n.get(it);let w=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(w=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(w,U.__webglTexture),K(w,it),vt(et.__webglFramebuffer,P,it,i.COLOR_ATTACHMENT0+W,w,0),T(it)&&v(w)}e.unbindTexture()}else{let W=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(W=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(W,Tt.__webglTexture),K(W,A),A.mipmaps.length>0)for(let G=0;G<A.mipmaps.length;G++)vt(et.__webglFramebuffer[G],P,A,i.COLOR_ATTACHMENT0,W,G);else vt(et.__webglFramebuffer,P,A,i.COLOR_ATTACHMENT0,W,0);T(A)?v(W):A.mipmaps.length>0&&i.texParameteri(W,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&Zt(P)}function V(P){const A=P.textures;for(let et=0,Tt=A.length;et<Tt;et++){const Y=A[et];if(T(Y)&&Y.mipmapsAutoUpdate===!0){const ft=y(P),B=n.get(Y).__webglTexture;e.bindTexture(ft,B),v(ft),e.unbindTexture()}}}const se=[];function Xt(P){if(P.samples>0){if(wt(P)===!1){const A=P.textures,et=P.width,Tt=P.height;let Y=i.COLOR_BUFFER_BIT;const ft=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,B=n.get(P),W=A.length>1;if(W)for(let it=0;it<A.length;it++)e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,B.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,B.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,B.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,B.__webglFramebuffer);for(let it=0;it<A.length;it++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Y|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Y|=i.STENCIL_BUFFER_BIT)),W){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,B.__webglColorRenderbuffer[it]);const U=n.get(A[it]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,U,0)}i.blitFramebuffer(0,0,et,Tt,0,0,et,Tt,Y,i.NEAREST),l===!0&&(se.length=0,se.push(i.COLOR_ATTACHMENT0+it),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&se.push(ft),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,se))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),W)for(let it=0;it<A.length;it++){e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.RENDERBUFFER,B.__webglColorRenderbuffer[it]);const U=n.get(A[it]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,B.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.TEXTURE_2D,U,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,B.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){const A=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function Yt(P){return Math.min(s.maxSamples,P.samples)}function wt(P){const A=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Qt(P){const A=a.render.frame;u.get(P)!==A&&(u.set(P,A),P.update())}function Ht(P,A){const et=P.colorSpace,Tt=P.format,Y=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||et!==Dr&&et!==Qn&&(ce.getTransfer(et)===me?(Tt!==Rn||Y!==tn)&&te("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):fe("WebGLTextures: Unsupported texture color space:",et)),A}function qt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Et,this.resetTextureUnits=$,this.getTextureUnits=dt,this.setTextureUnits=_t,this.setTexture2D=ct,this.setTexture2DArray=Rt,this.setTexture3D=Q,this.setTextureCube=rt,this.rebindTextures=bt,this.setupRenderTarget=Pt,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=Xt,this.setupDepthRenderbuffer=Zt,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=wt,this.dispose=O}function Qg(i,t){function e(n,s=Qn){let r;const a=ce.getTransfer(s);if(n===tn)return i.UNSIGNED_BYTE;if(n===Co)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Po)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Jc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===$c)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Kc)return i.BYTE;if(n===Zc)return i.SHORT;if(n===Es)return i.UNSIGNED_SHORT;if(n===Ro)return i.INT;if(n===Cn)return i.UNSIGNED_INT;if(n===en)return i.FLOAT;if(n===Pn)return i.HALF_FLOAT;if(n===Qc)return i.ALPHA;if(n===jc)return i.RGB;if(n===Rn)return i.RGBA;if(n===Hn)return i.DEPTH_COMPONENT;if(n===Fn)return i.DEPTH_STENCIL;if(n===Lo)return i.RED;if(n===Do)return i.RED_INTEGER;if(n===gi)return i.RG;if(n===Io)return i.RG_INTEGER;if(n===No)return i.RGBA_INTEGER;if(n===br||n===Er||n===wr||n===Tr)if(a===me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===br)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===br)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Er)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Tr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Wa||n===Xa||n===qa||n===Ya)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Wa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Xa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===qa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ya)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ka||n===Za||n===Ja||n===$a||n===Qa||n===Cr||n===ja)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ka||n===Za)return a===me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ja)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===$a)return r.COMPRESSED_R11_EAC;if(n===Qa)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Cr)return r.COMPRESSED_RG11_EAC;if(n===ja)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===to||n===eo||n===no||n===io||n===so||n===ro||n===ao||n===oo||n===lo||n===co||n===uo||n===ho||n===fo||n===po)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===to)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===eo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===no)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===io)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===so)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ro)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ao)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===oo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===lo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===co)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===uo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ho)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===fo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===po)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===mo||n===go||n===_o)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===mo)return a===me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===go)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_o)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===xo||n===vo||n===Pr||n===Mo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===xo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===vo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Pr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Mo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===qi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const jg=`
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

}`;class e_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new mu(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new vn({vertexShader:jg,fragmentShader:t_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ue(new ti(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class n_ extends _i{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,d=null,m=null,_=null;const M=typeof XRWebGLBinding<"u",p=new e_,h={},x=e.getContextAttributes();let T=null,v=null;const y=[],S=[],g=new Ft;let b=null,D=null;const E=new qe;E.viewport=new ve;const L=new qe;L.viewport=new ve;const N=[E,L],C=new ud;let k=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let ct=y[nt];return ct===void 0&&(ct=new sa,y[nt]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function(nt){let ct=y[nt];return ct===void 0&&(ct=new sa,y[nt]=ct),ct.getGripSpace()},this.getHand=function(nt){let ct=y[nt];return ct===void 0&&(ct=new sa,y[nt]=ct),ct.getHandSpace()};function F(nt){const ct=S.indexOf(nt.inputSource);if(ct===-1)return;const Rt=y[ct];Rt!==void 0&&(Rt.update(nt.inputSource,nt.frame,c||a),Rt.dispatchEvent({type:nt.type,data:nt.inputSource}))}function z(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",J);for(let nt=0;nt<y.length;nt++){const ct=S[nt];ct!==null&&(S[nt]=null,y[nt].disconnect(ct))}k=null,O=null,p.reset();for(const nt in h)delete h[nt];if(t.setRenderTarget(T),m=null,d=null,f=null,s=null,v=null,Et.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(g.width,g.height,!1),D!==null){const nt=D.camera;nt.fov=D.fov,nt.zoom=D.zoom,nt.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){r=nt,n.isPresenting===!0&&te("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){o=nt,n.isPresenting===!0&&te("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(nt){c=nt},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return f===null&&M&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(nt){if(s=nt,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",z),s.addEventListener("inputsourceschange",J),x.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(g),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Rt=null,Q=null,rt=null;x.depth&&(rt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Rt=x.stencil?Fn:Hn,Q=x.stencil?qi:Cn);const Z={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(Z),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new _n(d.textureWidth,d.textureHeight,{format:Rn,type:tn,depthTexture:new Yi(d.textureWidth,d.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,Rt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const Rt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,Rt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),v=new _n(m.framebufferWidth,m.framebufferHeight,{format:Rn,type:tn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Et.setContext(s),Et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function J(nt){for(let ct=0;ct<nt.removed.length;ct++){const Rt=nt.removed[ct],Q=S.indexOf(Rt);Q>=0&&(S[Q]=null,y[Q].disconnect(Rt))}for(let ct=0;ct<nt.added.length;ct++){const Rt=nt.added[ct];let Q=S.indexOf(Rt);if(Q===-1){for(let Z=0;Z<y.length;Z++)if(Z>=S.length){S.push(Rt),Q=Z;break}else if(S[Z]===null){S[Z]=Rt,Q=Z;break}if(Q===-1)break}const rt=y[Q];rt&&rt.connect(Rt)}}function I(nt,ct){ct===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(ct.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(s===null)return;let ct=nt.near,Rt=nt.far;p.texture!==null&&(p.depthNear>0&&(ct=p.depthNear),p.depthFar>0&&(Rt=p.depthFar)),C.near=L.near=E.near=ct,C.far=L.far=E.far=Rt,(k!==C.near||O!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),k=C.near,O=C.far),C.layers.mask=nt.layers.mask|6,E.layers.mask=C.layers.mask&-5,L.layers.mask=C.layers.mask&-3;const Q=nt.parent,rt=C.cameras;I(C,Q);for(let Z=0;Z<rt.length;Z++)I(rt[Z],Q);C.projectionMatrix.copy(E.projectionMatrix),C.projectionMatrixInverse.copy(E.projectionMatrixInverse),D===null&&nt.isPerspectiveCamera&&(D={camera:nt,fov:nt.fov,zoom:nt.zoom}),$(nt,C,Q)};function $(nt,ct,Rt){Rt===null?nt.matrix.copy(ct.matrixWorld):(nt.matrix.copy(Rt.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(ct.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(ct.projectionMatrix),nt.projectionMatrixInverse.copy(ct.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=As*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(nt){l=nt,d!==null&&(d.fixedFoveation=nt),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=nt)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(C)},this.getCameraTexture=function(nt){return h[nt]};let dt=null;function _t(nt,ct){if(u=ct.getViewerPose(c||a),_=ct,u!==null){const Rt=u.views;m!==null&&(t.setRenderTargetFramebuffer(v,m.framebuffer),t.setRenderTarget(v));let Q=!1;Rt.length!==C.cameras.length&&(C.cameras.length=0,Q=!0);for(let X=0;X<Rt.length;X++){const K=Rt[X];let pt=null;if(m!==null)pt=m.getViewport(K);else{const yt=f.getViewSubImage(d,K);pt=yt.viewport,X===0&&(t.setRenderTargetTextures(v,yt.colorTexture,yt.depthStencilTexture),t.setRenderTarget(v))}let xt=N[X];xt===void 0&&(xt=new qe,xt.layers.enable(X),xt.viewport=new ve,N[X]=xt),xt.matrix.fromArray(K.transform.matrix),xt.matrix.decompose(xt.position,xt.quaternion,xt.scale),xt.projectionMatrix.fromArray(K.projectionMatrix),xt.projectionMatrixInverse.copy(xt.projectionMatrix).invert(),xt.viewport.set(pt.x,pt.y,pt.width,pt.height),X===0&&(C.matrix.copy(xt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Q===!0&&C.cameras.push(xt)}const rt=s.enabledFeatures;if(rt&&rt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){f=n.getBinding();const X=f.getDepthInformation(Rt[0]);X&&X.isValid&&X.texture&&p.init(X,s.renderState)}if(rt&&rt.includes("camera-access")&&M){t.state.unbindTexture(),f=n.getBinding();for(let X=0;X<Rt.length;X++){const K=Rt[X].camera;if(K){let pt=h[K];pt||(pt=new mu,h[K]=pt);const xt=f.getCameraImage(K);pt.sourceTexture=xt}}}}for(let Rt=0;Rt<y.length;Rt++){const Q=S[Rt],rt=y[Rt];Q!==null&&rt!==void 0&&rt.update(Q,ct,c||a)}dt&&dt(nt,ct),ct.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ct}),_=null}const Et=new Eu;Et.setAnimationLoop(_t),this.setAnimationLoop=function(nt){dt=nt},this.dispose=function(){}}}const i_=new de,Uu=new ee;Uu.set(-1,0,0,0,1,0,0,0,1);function s_(i,t){function e(p,h){p.matrixAutoUpdate===!0&&p.updateMatrix(),h.value.copy(p.matrix)}function n(p,h){h.color.getRGB(p.fogColor.value,vu(i)),h.isFog?(p.fogNear.value=h.near,p.fogFar.value=h.far):h.isFogExp2&&(p.fogDensity.value=h.density)}function s(p,h,x,T,v){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?r(p,h):h.isMeshLambertMaterial?(r(p,h),h.envMap&&(p.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(r(p,h),f(p,h)):h.isMeshPhongMaterial?(r(p,h),u(p,h),h.envMap&&(p.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(r(p,h),d(p,h),h.isMeshPhysicalMaterial&&m(p,h,v)):h.isMeshMatcapMaterial?(r(p,h),_(p,h)):h.isMeshDepthMaterial?r(p,h):h.isMeshDistanceMaterial?(r(p,h),M(p,h)):h.isMeshNormalMaterial?r(p,h):h.isLineBasicMaterial?(a(p,h),h.isLineDashedMaterial&&o(p,h)):h.isPointsMaterial?l(p,h,x,T):h.isSpriteMaterial?c(p,h):h.isShadowMaterial?(p.color.value.copy(h.color),p.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(p,h){p.opacity.value=h.opacity,h.color&&p.diffuse.value.copy(h.color),h.emissive&&p.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(p.map.value=h.map,e(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,e(h.alphaMap,p.alphaMapTransform)),h.bumpMap&&(p.bumpMap.value=h.bumpMap,e(h.bumpMap,p.bumpMapTransform),p.bumpScale.value=h.bumpScale,h.side===Xe&&(p.bumpScale.value*=-1)),h.normalMap&&(p.normalMap.value=h.normalMap,e(h.normalMap,p.normalMapTransform),p.normalScale.value.copy(h.normalScale),h.side===Xe&&p.normalScale.value.negate()),h.displacementMap&&(p.displacementMap.value=h.displacementMap,e(h.displacementMap,p.displacementMapTransform),p.displacementScale.value=h.displacementScale,p.displacementBias.value=h.displacementBias),h.emissiveMap&&(p.emissiveMap.value=h.emissiveMap,e(h.emissiveMap,p.emissiveMapTransform)),h.specularMap&&(p.specularMap.value=h.specularMap,e(h.specularMap,p.specularMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest);const x=t.get(h),T=x.envMap,v=x.envMapRotation;T&&(p.envMap.value=T,p.envMapRotation.value.setFromMatrix4(i_.makeRotationFromEuler(v)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Uu),p.reflectivity.value=h.reflectivity,p.ior.value=h.ior,p.refractionRatio.value=h.refractionRatio),h.lightMap&&(p.lightMap.value=h.lightMap,p.lightMapIntensity.value=h.lightMapIntensity,e(h.lightMap,p.lightMapTransform)),h.aoMap&&(p.aoMap.value=h.aoMap,p.aoMapIntensity.value=h.aoMapIntensity,e(h.aoMap,p.aoMapTransform))}function a(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,h.map&&(p.map.value=h.map,e(h.map,p.mapTransform))}function o(p,h){p.dashSize.value=h.dashSize,p.totalSize.value=h.dashSize+h.gapSize,p.scale.value=h.scale}function l(p,h,x,T){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.size.value=h.size*x,p.scale.value=T*.5,h.map&&(p.map.value=h.map,e(h.map,p.uvTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,e(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function c(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.rotation.value=h.rotation,h.map&&(p.map.value=h.map,e(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,e(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function u(p,h){p.specular.value.copy(h.specular),p.shininess.value=Math.max(h.shininess,1e-4)}function f(p,h){h.gradientMap&&(p.gradientMap.value=h.gradientMap)}function d(p,h){p.metalness.value=h.metalness,h.metalnessMap&&(p.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,p.metalnessMapTransform)),p.roughness.value=h.roughness,h.roughnessMap&&(p.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,p.roughnessMapTransform)),h.envMap&&(p.envMapIntensity.value=h.envMapIntensity)}function m(p,h,x){p.ior.value=h.ior,h.diffuseRoughness>0&&(p.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=h.diffuseRoughnessMap,e(h.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),h.sheen>0&&(p.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),p.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(p.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,p.sheenColorMapTransform)),h.sheenRoughnessMap&&(p.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,p.sheenRoughnessMapTransform))),h.clearcoat>0&&(p.clearcoat.value=h.clearcoat,p.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(p.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,p.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(p.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Xe&&p.clearcoatNormalScale.value.negate())),h.dispersion>0&&(p.dispersion.value=h.dispersion),h.retroreflectivity>0&&(p.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(p.iridescence.value=h.iridescence,p.iridescenceIOR.value=h.iridescenceIOR,p.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(p.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,p.iridescenceMapTransform)),h.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),h.transmission>0&&(p.transmission.value=h.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),h.transmissionMap&&(p.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,p.transmissionMapTransform)),p.thickness.value=h.thickness,h.thicknessMap&&(p.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=h.attenuationDistance,p.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(p.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(p.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=h.specularIntensity,p.specularColor.value.copy(h.specularColor),h.specularColorMap&&(p.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,p.specularColorMapTransform)),h.specularIntensityMap&&(p.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,h){h.matcap&&(p.matcap.value=h.matcap)}function M(p,h){const x=t.get(h).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function r_(i,t,e,n){let s={},r={};function a(x,T){const v=T.program;n.uniformBlockBinding(x,v,s[x.id])}function o(x,T){let v=s[x.id];v===void 0&&(_(x),v=l(x),s[x.id]=v,x.addEventListener("dispose",p));const y=T.program;n.updateUBOMapping(x,y);const S=t.render.frame;r[x.id]!==S&&(c(x),r[x.id]=S)}function l(x){const T=i.createBuffer(),v=x.__size,y=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,v,y),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(x){const T=s[x.id],v=x.uniforms,y=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let S=0,g=v.length;S<g;S++){const b=v[S];if(Array.isArray(b))for(let D=0,E=b.length;D<E;D++)u(b[D],S,D,y);else u(b,S,0,y)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(x,T,v,y){if(d(x,T,v,y)===!0){const S=x.__offset,g=x.value;if(Array.isArray(g)){let b=0;for(let D=0;D<g.length;D++){const E=g[D],L=M(E,!0);f(E,x.__data,b),b+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else f(g,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,x.__data)}}function f(x,T,v){typeof x=="number"||typeof x=="boolean"?T[v]=x:x.isMatrix3?(T[v]=x.elements[0],T[v+1]=x.elements[1],T[v+2]=x.elements[2],T[v+3]=0,T[v+4]=x.elements[3],T[v+5]=x.elements[4],T[v+6]=x.elements[5],T[v+7]=0,T[v+8]=x.elements[6],T[v+9]=x.elements[7],T[v+10]=x.elements[8],T[v+11]=0):ArrayBuffer.isView(x)?T.set(x.subarray(0,T.length-v),v):x.toArray(T,v)}function d(x,T,v,y){const S=x.value,g=T+"_"+v;if(Array.isArray(S)){y[g]===void 0&&(y[g]=[]);const b=y[g];let D=!1;for(let E=0;E<S.length;E++)m(S[E],b,E)===!0&&(D=!0);return D}return m(S,y,g)}function m(x,T,v){if(T[v]===void 0)return typeof x=="number"||typeof x=="boolean"?T[v]=x:ArrayBuffer.isView(x)?T[v]=x.slice():T[v]=x.clone(),!0;{const y=T[v];if(typeof x=="number"||typeof x=="boolean"){if(y!==x)return T[v]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(y.equals(x)===!1)return y.copy(x),!0}}return!1}function _(x){const T=x.uniforms;let v=0;const y=16;for(let g=0,b=T.length;g<b;g++){const D=Array.isArray(T[g])?T[g]:[T[g]];for(let E=0,L=D.length;E<L;E++){const N=D[E],C=Array.isArray(N.value)?N.value:[N.value],k=Array.isArray(T[g])||Array.isArray(N.value);let O=v;for(let z=0,J=C.length;z<J;z++){const I=C[z],$=M(I,k),dt=v%y,_t=dt%$.boundary,Et=dt+_t;v+=_t,Et!==0&&y-Et<$.storage&&(v+=y-Et),z===0&&(O=v),v+=$.storage}const F=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new F((v-O)/Float32Array.BYTES_PER_ELEMENT),N.__offset=O}}const S=v%y;return S>0&&(v+=y-S),x.__size=v,x.__cache={},this}function M(x,T){const v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=16,v.storage=48):x.isMatrix4?(v.boundary=16,v.storage=64):x.isTexture?te("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(v.boundary=16,v.storage=x.byteLength):te("WebGLRenderer: Unsupported uniform value type.",x),T===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function p(x){const T=x.target;T.removeEventListener("dispose",p),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function h(){for(const x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:h}}const a_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let En=null;function o_(){return En===null&&(En=new hu(a_,16,16,gi,Pn),En.name="DFG_LUT",En.minFilter=Ye,En.magFilter=Ye,En.wrapS=Bn,En.wrapT=Bn,En.generateMipmaps=!1,En.needsUpdate=!0),En}class l_{constructor(t={}){const{canvas:e=Vh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:m=tn}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;const M=m,p=new Set([No,Io,Do]),h=new Set([tn,Cn,Es,qi,Co,Po]),x=new Uint32Array(4),T=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]};let y=null,S=null;const g=[],b=[];let D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const E=this;let L=!1,N=null,C=null,k=null,O=null;this._outputColorSpace=je;let F=0,z=0,J=null,I=-1,$=null;const dt=new ve,_t=new ve;let Et=null;const nt=new Jt(0);let ct=0,Rt=e.width,Q=e.height,rt=1,Z=null,mt=null;const X=new ve(0,0,Rt,Q),K=new ve(0,0,Rt,Q);let pt=!1;const xt=new Cs,yt=new Ho;let lt=!1,Lt=!1;const vt=new de,At=new q,Ct=new ve,Zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let bt=!1;function Pt(){return J===null?rt:1}let V=n;function se(R,j){return e.getContext(R,j)}let Xt,Yt,wt,Qt,Ht,qt,P,A,et,Tt,Y,ft,B,W,G,it,U,w,H,tt,ot,Mt,St;try{const R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${To}`),e.addEventListener("webglcontextlost",kt,!1),e.addEventListener("webglcontextrestored",It,!1),e.addEventListener("webglcontextcreationerror",Dt,!1),V===null){const j="webgl2";if(V=se(j,R),V===null)throw se(j)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Gt()}catch(R){throw e.removeEventListener("webglcontextlost",kt,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),fe("WebGLRenderer: "+R.message),R}function Gt(){Xt=new hm(V),Xt.init(),ot=new Qg(V,Xt),Yt=new tm(V,Xt,t,ot),wt=new Jg(V,Xt),Yt.reversedDepthBuffer&&d&&wt.buffers.depth.setReversed(!0),C=V.createFramebuffer(),k=V.createFramebuffer(),O=V.createFramebuffer(),Qt=new pm(V),Ht=new Fg,qt=new $g(V,Xt,wt,Ht,Yt,ot,Qt),P=new um(E),A=new fd(V),Mt=new Q0(V,A),et=new fm(V,A,Qt,Mt),Tt=new gm(V,et,A,Mt,Qt),w=new mm(V,Yt,qt),G=new em(Ht),Y=new Ug(E,P,Xt,Yt,Mt,G),ft=new s_(E,Ht),B=new Bg,W=new Wg(Xt),U=new $0(E,P,wt,Tt,_,l),it=new Zg(E,Tt,Yt),St=new r_(V,Qt,Yt,wt),H=new j0(V,Xt,Qt),tt=new dm(V,Xt,Qt),Qt.programs=Y.programs,E.capabilities=Yt,E.extensions=Xt,E.properties=Ht,E.renderLists=B,E.shadowMap=it,E.state=wt,E.info=Qt}M!==tn&&(D=new xm(M,e.width,e.height,o,s,r));const ht=new n_(E,V);this.xr=ht,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const R=Xt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Xt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return rt},this.setPixelRatio=function(R){R===void 0||R===rt||(rt=R,this.setSize(Rt,Q,!1))},this.getSize=function(R){return R.set(Rt,Q)},this.setSize=function(R,j,gt=!0){if(ht.isPresenting){te("WebGLRenderer: Can't change size while VR device is presenting.");return}Rt=R,Q=j,e.width=Math.floor(R*rt),e.height=Math.floor(j*rt),gt===!0&&(e.style.width=R+"px",e.style.height=j+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,R,j)},this.getDrawingBufferSize=function(R){return R.set(Rt*rt,Q*rt).floor()},this.setDrawingBufferSize=function(R,j,gt){Rt=R,Q=j,rt=gt,e.width=Math.floor(R*gt),e.height=Math.floor(j*gt),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,R,j)},this.setEffects=function(R){if(M===tn){fe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let j=0;j<R.length;j++)if(R[j].isOutputPass===!0){te("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(dt)},this.getViewport=function(R){return R.copy(X)},this.setViewport=function(R,j,gt,at){R.isVector4?X.set(R.x,R.y,R.z,R.w):X.set(R,j,gt,at),wt.viewport(dt.copy(X).multiplyScalar(Pt()).round())},this.getScissor=function(R){return R.copy(K)},this.setScissor=function(R,j,gt,at){R.isVector4?K.set(R.x,R.y,R.z,R.w):K.set(R,j,gt,at),wt.scissor(_t.copy(K).multiplyScalar(Pt()).round())},this.getScissorTest=function(){return pt},this.setScissorTest=function(R){wt.setScissorTest(pt=R)},this.setOpaqueSort=function(R){Z=R},this.setTransparentSort=function(R){mt=R},this.getClearColor=function(R){return R.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(R=!0,j=!0,gt=!0){let at=0;if(R){let ut=!1;if(J!==null){const Nt=J.texture.format;ut=p.has(Nt)}if(ut){const Nt=J.texture.type,Vt=h.has(Nt),Ut=U.getClearColor(),zt=U.getClearAlpha(),$t=Ut.r,jt=Ut.g,le=Ut.b;Vt?(x[0]=$t,x[1]=jt,x[2]=le,x[3]=zt,V.clearBufferuiv(V.COLOR,0,x)):(T[0]=$t,T[1]=jt,T[2]=le,T[3]=zt,V.clearBufferiv(V.COLOR,0,T))}else at|=V.COLOR_BUFFER_BIT}j&&(at|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),gt&&(at|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),at!==0&&V.clear(at)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),N=R},this.dispose=function(){e.removeEventListener("webglcontextlost",kt,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),D!==null&&D.dispose(),U.dispose(),B.dispose(),W.dispose(),qt.dispose(),Ht.dispose(),P.dispose(),Tt.dispose(),et.dispose(),Mt.dispose(),St.dispose(),Y.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",Je),ht.removeEventListener("sessionend",on),sn.stop()};function kt(R){R.preventDefault(),Nr("WebGLRenderer: Context Lost."),L=!0}function It(){Nr("WebGLRenderer: Context Restored."),L=!1;const R=Qt.autoReset,j=it.enabled,gt=it.autoUpdate,at=it.needsUpdate,ut=it.type;Gt(),Qt.autoReset=R,it.enabled=j,it.autoUpdate=gt,it.needsUpdate=at,it.type=ut}function Dt(R){fe("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Ot(R){const j=R.target;j.removeEventListener("dispose",Ot),re(j)}function re(R){Ee(R),Ht.remove(R)}function Ee(R){const j=Ht.get(R).programs;j!==void 0&&(j.forEach(function(gt){Y.releaseProgram(gt)}),(R.isShaderMaterial||R.isNodeMaterial)&&Y.releaseShaderCache(R))}this.renderBufferDirect=function(R,j,gt,at,ut,Nt){j===null&&(j=Zt);const Vt=ut.isMesh&&ut.matrixWorld.determinantAffine()<0,Ut=Ou(R,j,gt,at,ut);wt.setMaterial(at,Vt);let zt=gt.index,$t=1;if(at.wireframe===!0){if(zt=et.getWireframeAttribute(gt),zt===void 0)return;$t=2}const jt=gt.drawRange,le=gt.attributes.position;let Kt=jt.start*$t,ae=(jt.start+jt.count)*$t;Nt!==null&&(Kt=Math.max(Kt,Nt.start*$t),ae=Math.min(ae,(Nt.start+Nt.count)*$t)),zt!==null?(Kt=Math.max(Kt,0),ae=Math.min(ae,zt.count)):le!=null&&(Kt=Math.max(Kt,0),ae=Math.min(ae,le.count));const Se=ae-Kt;if(Se<0||Se===1/0)return;Mt.setup(ut,at,Ut,gt,zt);let _e,ge=H;if(zt!==null&&(_e=A.get(zt),ge=tt,ge.setIndex(_e)),ut.isMesh)at.wireframe===!0?(wt.setLineWidth(at.wireframeLinewidth*Pt()),ge.setMode(V.LINES)):ge.setMode(V.TRIANGLES);else if(ut.isLine){let Be=at.linewidth;Be===void 0&&(Be=1),wt.setLineWidth(Be*Pt()),ut.isLineSegments?ge.setMode(V.LINES):ut.isLineLoop?ge.setMode(V.LINE_LOOP):ge.setMode(V.LINE_STRIP)}else ut.isPoints?ge.setMode(V.POINTS):ut.isSprite&&ge.setMode(V.TRIANGLES);if(ut.isBatchedMesh)if(Xt.get("WEBGL_multi_draw"))ge.renderMultiDraw(ut._multiDrawStarts,ut._multiDrawCounts,ut._multiDrawCount);else{const Be=ut._multiDrawStarts,Wt=ut._multiDrawCounts,He=ut._multiDrawCount,pe=zt?A.get(zt).bytesPerElement:1,si=Ht.get(at).currentProgram.getUniforms();for(let ze=0;ze<He;ze++)si.setValue(V,"_gl_DrawID",ze),ge.render(Be[ze]/pe,Wt[ze])}else if(ut.isInstancedMesh)ge.renderInstances(Kt,Se,ut.count);else if(gt.isInstancedBufferGeometry){const Be=gt._maxInstanceCount!==void 0?gt._maxInstanceCount:1/0,Wt=Math.min(gt.instanceCount,Be);ge.renderInstances(Kt,Se,Wt)}else ge.render(Kt,Se)};function nn(R,j,gt,at){N!==null&&R.isNodeMaterial&&N.setObject(at,R),lt===!0&&G.setState(R,gt,!1),R.transparent===!0&&R.side===pn&&R.forceSinglePass===!1?(R.side=Xe,R.needsUpdate=!0,ts(R,j,at),R.side=pi,R.needsUpdate=!0,ts(R,j,at),R.side=pn):ts(R,j,at)}this.compile=function(R,j,gt=null){gt===null&&(gt=R),N!==null&&N.renderStart(R,j,gt),S=W.get(gt),S.init(j),b.push(S),gt.traverseVisible(function(ut){ut.isLight&&ut.layers.test(j.layers)&&(S.pushLight(ut),ut.castShadow&&S.pushShadow(ut))}),R!==gt&&R.traverseVisible(function(ut){ut.isLight&&ut.layers.test(j.layers)&&(S.pushLight(ut),ut.castShadow&&S.pushShadow(ut))}),S.setupLights(),N!==null&&N.updateLights(S.state.lightsArray),Lt=this.localClippingEnabled,lt=G.init(this.clippingPlanes,Lt),lt===!0&&G.setGlobalState(this.clippingPlanes,j),N!==null&&it.render(S.state.shadowsArray,gt,j);const at=new Set;return R.traverse(function(ut){if(!(ut.isMesh||ut.isPoints||ut.isLine||ut.isSprite))return;const Nt=ut.material;if(Nt)if(Array.isArray(Nt))for(let Vt=0;Vt<Nt.length;Vt++){const Ut=Nt[Vt];nn(Ut,gt,j,ut),at.add(Ut)}else nn(Nt,gt,j,ut),at.add(Nt)}),S=b.pop(),N!==null&&N.renderEnd(),at},this.compileAsync=function(R,j,gt=null){const at=this.compile(R,j,gt);return new Promise(ut=>{function Nt(){if(at.forEach(function(Vt){const zt=Ht.get(Vt).currentProgram;(zt===void 0||zt.isReady())&&at.delete(Vt)}),at.size===0){ut(R);return}setTimeout(Nt,10)}Xt.get("KHR_parallel_shader_compile")!==null?Nt():setTimeout(Nt,10)})};let Ze=null;function Mn(R){Ze&&Ze(R)}function Je(){sn.stop()}function on(){sn.start()}const sn=new Eu;sn.setAnimationLoop(Mn),typeof self<"u"&&sn.setContext(self),this.setAnimationLoop=function(R){Ze=R,ht.setAnimationLoop(R),R===null?sn.stop():sn.start()},ht.addEventListener("sessionstart",Je),ht.addEventListener("sessionend",on),this.render=function(R,j){if(j!==void 0&&j.isCamera!==!0){fe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;N!==null&&N.renderStart(R,j);const gt=ht.enabled===!0&&ht.isPresenting===!0,at=D!==null&&(J===null||gt)&&D.begin(E,J);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(j),j=ht.getCamera()),R.isScene===!0&&R.onBeforeRender(E,R,j,J),S=W.get(R,b.length),S.init(j),S.state.textureUnits=qt.getTextureUnits(),b.push(S),vt.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),j.isArrayCamera?yt.setFromArrayCamera(j):xt.setFromProjectionMatrix(vt,mn,j.reversedDepth),Lt=this.localClippingEnabled,lt=G.init(this.clippingPlanes,Lt),y=B.get(R,g.length),y.init(),g.push(y),this.info.render.frame++,ht.enabled===!0&&ht.isPresenting===!0){const Vt=E.xr.getDepthSensingMesh();Vt!==null&&ii(Vt,j,-1/0,E.sortObjects)}ii(R,j,0,E.sortObjects),y.finish(),N!==null&&N.updateLights(S.state.lightsArray),E.sortObjects===!0&&y.sort(Z,mt),bt=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,bt&&U.addToRenderList(y,R),this.info.autoReset===!0&&this.info.reset(),lt===!0&&G.beginShadows();const ut=S.state.shadowsArray;if(it.render(ut,R,j),lt===!0&&G.endShadows(),(at&&D.hasRenderPass())===!1){const Vt=y.opaque,Ut=y.transmissive;if(S.setupLights(),j.isArrayCamera){const zt=j.cameras;if(Ut.length>0)for(let $t=0,jt=zt.length;$t<jt;$t++){const le=zt[$t];rl(Vt,Ut,R,le)}bt&&U.render(R);for(let $t=0,jt=zt.length;$t<jt;$t++){const le=zt[$t];Ns(y,R,le,le.viewport)}}else Ut.length>0&&rl(Vt,Ut,R,j),bt&&U.render(R),Ns(y,R,j)}J!==null&&z===0&&(qt.updateMultisampleRenderTarget(J),qt.updateRenderTargetMipmap(J)),at&&D.end(E),R.isScene===!0&&R.onAfterRender(E,R,j),Mt.resetDefaultState(),I=-1,$=null,b.pop(),b.length>0?(S=b[b.length-1],qt.setTextureUnits(S.state.textureUnits),lt===!0&&G.setGlobalState(E.clippingPlanes,S.state.camera)):S=null,g.pop(),g.length>0?y=g[g.length-1]:y=null,N!==null&&N.renderEnd()};function ii(R,j,gt,at){if(R.visible===!1)return;if(R.layers.test(j.layers)){if(R.isGroup)gt=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(j);else if(R.isLight)S.pushLight(R),R.castShadow&&S.pushShadow(R);else if(R.isSprite){const Vt=j.isArrayCamera?yt:xt;if(!R.frustumCulled||R.intersectsFrustum(Vt)){at&&Ct.setFromMatrixPosition(R.matrixWorld).applyMatrix4(vt);const Ut=Tt.update(R),zt=R.material;zt.visible&&y.push(R,Ut,zt,gt,Ct.z,null,j)}}else if(R.isMesh||R.isLine||R.isPoints){const Vt=j.isArrayCamera?yt:xt;if(!R.frustumCulled||R.intersectsFrustum(Vt)){const Ut=Tt.update(R),zt=R.material;if(at&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ct.copy(R.boundingSphere.center)):(Ut.boundingSphere===null&&Ut.computeBoundingSphere(),Ct.copy(Ut.boundingSphere.center)),Ct.applyMatrix4(R.matrixWorld).applyMatrix4(vt)),Array.isArray(zt)){const $t=Ut.groups;for(let jt=0,le=$t.length;jt<le;jt++){const Kt=$t[jt],ae=zt[Kt.materialIndex];ae&&ae.visible&&y.push(R,Ut,ae,gt,Ct.z,Kt,j)}}else zt.visible&&y.push(R,Ut,zt,gt,Ct.z,null,j)}}}const Nt=R.children;for(let Vt=0,Ut=Nt.length;Vt<Ut;Vt++)ii(Nt[Vt],j,gt,at)}function Ns(R,j,gt,at){const{opaque:ut,transmissive:Nt,transparent:Vt}=R;S.setupLightsView(gt),lt===!0&&G.setGlobalState(E.clippingPlanes,gt),at&&wt.viewport(dt.copy(at)),ut.length>0&&Us(ut,j,gt),Nt.length>0&&Us(Nt,j,gt),Vt.length>0&&Us(Vt,j,gt),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function rl(R,j,gt,at){if((gt.isScene===!0?gt.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[at.id]===void 0){const Kt=Xt.has("EXT_color_buffer_half_float")||Xt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[at.id]=new _n(1,1,{generateMipmaps:!0,type:Kt?Pn:tn,minFilter:Xi,samples:Math.max(4,Yt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ce.workingColorSpace})}const Nt=S.state.transmissionRenderTarget[at.id],Vt=at.viewport||dt;Nt.setSize(Vt.z*E.transmissionResolutionScale,Vt.w*E.transmissionResolutionScale);const Ut=E.getRenderTarget(),zt=E.getActiveCubeFace(),$t=E.getActiveMipmapLevel();E.setRenderTarget(Nt),E.getClearColor(nt),ct=E.getClearAlpha(),ct<1&&E.setClearColor(16777215,.5),E.clear(),bt&&U.render(gt);const jt=E.toneMapping;E.toneMapping=zn;const le=at.viewport;if(at.viewport!==void 0&&(at.viewport=void 0),S.setupLightsView(at),lt===!0&&G.setGlobalState(E.clippingPlanes,at),Us(R,gt,at),qt.updateMultisampleRenderTarget(Nt),qt.updateRenderTargetMipmap(Nt),Xt.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let ae=0,Se=j.length;ae<Se;ae++){const _e=j[ae],{object:ge,geometry:Be,material:Wt,group:He}=_e;if(Wt.side===pn&&ge.layers.test(at.layers)){const pe=Wt.side;Wt.side=Xe,Wt.needsUpdate=!0,al(ge,gt,at,Be,Wt,He),Wt.side=pe,Wt.needsUpdate=!0,Kt=!0}}Kt===!0&&(qt.updateMultisampleRenderTarget(Nt),qt.updateRenderTargetMipmap(Nt))}E.setRenderTarget(Ut,zt,$t),E.setClearColor(nt,ct),le!==void 0&&(at.viewport=le),E.toneMapping=jt}function Us(R,j,gt){const at=j.isScene===!0?j.overrideMaterial:null;for(let ut=0,Nt=R.length;ut<Nt;ut++){const Vt=R[ut],{object:Ut,geometry:zt,group:$t}=Vt;let jt=Vt.material;jt.allowOverride===!0&&at!==null&&(jt=at),Ut.layers.test(gt.layers)&&al(Ut,j,gt,zt,jt,$t)}}function al(R,j,gt,at,ut,Nt){N!==null&&ut.isNodeMaterial&&N.setObject(R,ut),R.onBeforeRender(E,j,gt,at,ut,Nt),R.modelViewMatrix.multiplyMatrices(gt.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),ut.onBeforeRender(E,j,gt,at,R,Nt),ut.transparent===!0&&ut.side===pn&&ut.forceSinglePass===!1?(ut.side=Xe,ut.needsUpdate=!0,E.renderBufferDirect(gt,j,at,ut,R,Nt),ut.side=pi,ut.needsUpdate=!0,E.renderBufferDirect(gt,j,at,ut,R,Nt),ut.side=pn):E.renderBufferDirect(gt,j,at,ut,R,Nt),R.onAfterRender(E,j,gt,at,ut,Nt)}function ol(R){let j=0;for(const gt of R)gt.texture!==null&&j++;return j}function ts(R,j,gt){j.isScene!==!0&&(j=Zt);const at=Ht.get(R),ut=S.state.lights,Nt=S.state.shadowsArray,Vt=ut.state.version,Ut=Y.getParameters(R,ut.state,Nt,j,gt,S.state.lightProbeGridArray),zt=Y.getProgramCacheKey(Ut);let $t=at.programs;at.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?j.environment:null,at.fog=j.fog;const jt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;at.envMap=P.get(R.envMap||at.environment,jt),at.envMapRotation=at.environment!==null&&R.envMap===null?j.environmentRotation:R.envMapRotation,$t===void 0&&(R.addEventListener("dispose",Ot),$t=new Map,at.programs=$t,at.programVariants=new Map);let le=$t.get(zt);if(le!==void 0){if(at.currentProgram===le&&at.lightsStateVersion===Vt)return cl(R,Ut),le}else Ut.uniforms=Y.getUniforms(R),N!==null&&R.isNodeMaterial&&N.build(R,gt,Ut),R.onBeforeCompile(Ut,E),le=Y.acquireProgram(Ut,zt),$t.set(zt,le),at.uniforms=Ut.uniforms;const Kt=at.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Kt.clippingPlanes=G.uniform),cl(R,Ut),at.needsLights=zu(R),at.lightsStateVersion=Vt,at.needsLights&&(Kt.ambientLightColor.value=ut.state.ambient,Kt.sunLights.value=ut.state.sun,Kt.sunLightShadows.value=ut.state.sunShadow,Kt.directionalLights.value=ut.state.directional,Kt.directionalLightShadows.value=ut.state.directionalShadow,Kt.spotLights.value=ut.state.spot,Kt.spotLightShadows.value=ut.state.spotShadow,Kt.rectAreaLights.value=ut.state.rectArea,Kt.ltc_1.value=ut.state.rectAreaLTC1,Kt.ltc_2.value=ut.state.rectAreaLTC2,Kt.pointLights.value=ut.state.point,Kt.pointLightShadows.value=ut.state.pointShadow,Kt.hemisphereLights.value=ut.state.hemi,Kt.sunShadowMatrix.value=ut.state.sunShadowMatrix,Kt.sunShadowCascade.value=ut.state.sunShadowCascade,Kt.directionalShadowMatrix.value=ut.state.directionalShadowMatrix,Kt.spotLightMatrix.value=ut.state.spotLightMatrix,Kt.spotLightMap.value=ut.state.spotLightMap,Kt.pointShadowMatrix.value=ut.state.pointShadowMatrix),at.numLightProbeGrids=ol(S.state.lightProbeGridArray),at.currentProgram=le,at.uniformsList=null,le}function Fu(R,j,gt,at,ut){const Nt=Ht.get(R),Vt=Nt.currentProgram.id+","+at+","+ut;let Ut=Nt.programVariants.get(Vt);return Ut===void 0?(Ut=ts(R,j,gt),Nt.programVariants.set(Vt,Ut)):(Nt.currentProgram=Ut,Nt.uniformsList=null,Nt.outputColorSpace=at,Nt.toneMapping=ut),Ut}function ll(R){if(R.uniformsList===null){const j=R.currentProgram.getUniforms();R.uniformsList=Ar.seqWithValue(j.seq,R.uniforms)}return R.uniformsList}function cl(R,j){const gt=Ht.get(R);gt.outputColorSpace=j.outputColorSpace,gt.batching=j.batching,gt.batchingColor=j.batchingColor,gt.instancing=j.instancing,gt.instancingColor=j.instancingColor,gt.instancingMorph=j.instancingMorph,gt.skinning=j.skinning,gt.morphTargets=j.morphTargets,gt.morphNormals=j.morphNormals,gt.morphColors=j.morphColors,gt.morphTargetsCount=j.morphTargetsCount,gt.numClippingPlanes=j.numClippingPlanes,gt.numIntersection=j.numClipIntersection,gt.vertexAlphas=j.vertexAlphas,gt.vertexTangents=j.vertexTangents,gt.toneMapping=j.toneMapping}function Ou(R,j,gt,at,ut){j.isScene!==!0&&(j=Zt),qt.resetTextureUnits();const Nt=j.fog,Vt=at.isMeshStandardMaterial||at.isMeshLambertMaterial||at.isMeshPhongMaterial?j.environment:null,Ut=J===null?E.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:ce.workingColorSpace,zt=at.isMeshStandardMaterial||at.isMeshLambertMaterial&&!at.envMap||at.isMeshPhongMaterial&&!at.envMap,$t=P.get(at.envMap||Vt,zt),jt=at.vertexColors===!0&&!!gt.attributes.color&&gt.attributes.color.itemSize===4,le=!!gt.attributes.tangent&&(!!at.normalMap||at.anisotropy>0),Kt=!!gt.morphAttributes.position,ae=!!gt.morphAttributes.normal,Se=!!gt.morphAttributes.color;let _e=zn;at.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(_e=E.toneMapping);const ge=gt.morphAttributes.position||gt.morphAttributes.normal||gt.morphAttributes.color,Be=ge!==void 0?ge.length:0,Wt=Ht.get(at),He=S.state.lights;if(lt===!0&&(Lt===!0||R!==$)){const xe=R===$&&at.id===I;G.setState(at,R,xe)}let pe=!1,si=!1;at.version===Wt.__version?Wt.needsLights&&Wt.lightsStateVersion!==He.state.version||ut.isBatchedMesh&&Wt.batching===!1||!ut.isBatchedMesh&&Wt.batching===!0||ut.isBatchedMesh&&Wt.batchingColor===!0&&ut._colorsTexture===null||ut.isBatchedMesh&&Wt.batchingColor===!1&&ut._colorsTexture!==null||ut.isInstancedMesh&&Wt.instancing===!1||!ut.isInstancedMesh&&Wt.instancing===!0||ut.isSkinnedMesh&&Wt.skinning===!1||!ut.isSkinnedMesh&&Wt.skinning===!0||ut.isInstancedMesh&&Wt.instancingColor===!0&&ut.instanceColor===null||ut.isInstancedMesh&&Wt.instancingColor===!1&&ut.instanceColor!==null||ut.isInstancedMesh&&Wt.instancingMorph===!0&&ut.morphTexture===null||ut.isInstancedMesh&&Wt.instancingMorph===!1&&ut.morphTexture!==null||Wt.envMap!==$t||at.fog===!0&&Wt.fog!==Nt||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==G.numPlanes||Wt.numIntersection!==G.numIntersection)||Wt.vertexAlphas!==jt||Wt.vertexTangents!==le||Wt.morphTargets!==Kt||Wt.morphNormals!==ae||Wt.morphColors!==Se||Wt.morphTargetsCount!==Be||Wt.numLightProbeGrids!==ol(S.state.lightProbeGridArray)?pe=!0:(Wt.outputColorSpace!==Ut||Wt.toneMapping!==_e)&&(si=!0):(pe=!0,Wt.__version=at.version);let ze=Wt.currentProgram;(pe===!0||si===!0)&&(ze=si===!0?Fu(at,j,ut,Ut,_e):ts(at,j,ut),N&&at.isNodeMaterial&&N.onUpdateProgram(at,ze,Wt));let Fs=!1,qn=!1,ri=!1;const he=ze.getUniforms(),Le=Wt.uniforms;if(wt.useProgram(ze.program)&&(Fs=!0,qn=!0,ri=!0),at.id!==I&&(I=at.id,qn=!0),Fs||$!==R){wt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),he.setValue(V,"projectionMatrix",R.projectionMatrix),he.setValue(V,"viewMatrix",R.matrixWorldInverse);const Ae=he.map.cameraPosition;Ae!==void 0&&Ae.setValue(V,At.setFromMatrixPosition(R.matrixWorld)),Yt.logarithmicDepthBuffer&&he.setValue(V,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(at.isMeshPhongMaterial||at.isMeshToonMaterial||at.isMeshLambertMaterial||at.isMeshBasicMaterial||at.isMeshStandardMaterial||at.isShaderMaterial)&&he.setValue(V,"isOrthographic",R.isOrthographicCamera===!0),$!==R&&($=R,qn=!0,ri=!0)}if(Wt.needsLights&&(He.state.sunShadowMap.length>0&&he.setValue(V,"sunShadowMap",He.state.sunShadowMap,qt),He.state.directionalShadowMap.length>0&&he.setValue(V,"directionalShadowMap",He.state.directionalShadowMap,qt),He.state.spotShadowMap.length>0&&he.setValue(V,"spotShadowMap",He.state.spotShadowMap,qt),He.state.pointShadowMap.length>0&&he.setValue(V,"pointShadowMap",He.state.pointShadowMap,qt)),ut.isSkinnedMesh){he.setOptional(V,ut,"bindMatrix"),he.setOptional(V,ut,"bindMatrixInverse");const xe=ut.skeleton;xe&&(xe.boneTexture===null&&xe.computeBoneTexture(),he.setValue(V,"boneTexture",xe.boneTexture,qt))}ut.isBatchedMesh&&(he.setOptional(V,ut,"batchingTexture"),he.setValue(V,"batchingTexture",ut._matricesTexture,qt),he.setOptional(V,ut,"batchingIdTexture"),he.setValue(V,"batchingIdTexture",ut._indirectTexture,qt),he.setOptional(V,ut,"batchingColorTexture"),ut._colorsTexture!==null&&he.setValue(V,"batchingColorTexture",ut._colorsTexture,qt));const ln=gt.morphAttributes;if((ln.position!==void 0||ln.normal!==void 0||ln.color!==void 0)&&w.update(ut,gt,ze),(qn||Wt.receiveShadow!==ut.receiveShadow)&&(Wt.receiveShadow=ut.receiveShadow,he.setValue(V,"receiveShadow",ut.receiveShadow)),(at.isMeshStandardMaterial||at.isMeshLambertMaterial||at.isMeshPhongMaterial)&&at.envMap===null&&j.environment!==null&&(Le.envMapIntensity.value=j.environmentIntensity),Le.dfgLUT!==void 0&&(Le.dfgLUT.value=o_()),qn){if(he.setValue(V,"toneMappingExposure",E.toneMappingExposure),Wt.needsLights&&Bu(Le,ri),Nt&&at.fog===!0&&ft.refreshFogUniforms(Le,Nt),ft.refreshMaterialUniforms(Le,at,rt,Q,S.state.transmissionRenderTarget[R.id]),Wt.needsLights&&Wt.numLightProbeGrids>0){const xe=v;let Ae=0;for(const Sn of S.state.lightProbeGridArray)Sn.texture!==null&&(xe.textures[Ae]=Sn.texture,xe.min[Ae]=Sn.boundingBox.min,xe.max[Ae]=Sn.boundingBox.max,xe.resolution[Ae]=Sn.resolution,xe.intensity[Ae]=Sn.intensity,Ae++);for(const Sn in xe)xe[Sn].length=Ae;Le.probesSH.value=xe.textures,Le.probesMin.value=xe.min,Le.probesMax.value=xe.max,Le.probesResolution.value=xe.resolution,Le.probesIntensity.value=xe.intensity}Ar.upload(V,ll(Wt),Le,qt)}if(at.isShaderMaterial&&at.uniformsNeedUpdate===!0&&(Ar.upload(V,ll(Wt),Le,qt),at.uniformsNeedUpdate=!1),at.isSpriteMaterial&&he.setValue(V,"center",ut.center),he.setValue(V,"modelViewMatrix",ut.modelViewMatrix),he.setValue(V,"normalMatrix",ut.normalMatrix),he.setValue(V,"modelMatrix",ut.matrixWorld),at.uniformsGroups!==void 0){const xe=at.uniformsGroups;for(let Ae=0,Sn=xe.length;Ae<Sn;Ae++){const hl=xe[Ae];St.update(hl,ze),St.bind(hl,ze)}}return ze}function Bu(R,j){R.ambientLightColor.needsUpdate=j,R.sunLights.needsUpdate=j,R.sunLightShadows.needsUpdate=j,R.directionalLights.needsUpdate=j,R.directionalLightShadows.needsUpdate=j,R.pointLights.needsUpdate=j,R.pointLightShadows.needsUpdate=j,R.spotLights.needsUpdate=j,R.spotLightShadows.needsUpdate=j,R.rectAreaLights.needsUpdate=j,R.hemisphereLights.needsUpdate=j}function zu(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(R,j,gt){const at=Ht.get(R);at.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,at.__autoAllocateDepthBuffer===!1&&(at.__useRenderToTexture=!1),Ht.get(R.texture).__webglTexture=j,Ht.get(R.depthTexture).__webglTexture=at.__autoAllocateDepthBuffer?void 0:gt,at.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,j){const gt=Ht.get(R);gt.__webglFramebuffer=j,gt.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(R,j=0,gt=0){J=R,F=j,z=gt;let at=null,ut=!1,Nt=!1;if(R){const Ut=Ht.get(R);if(Ut.__useDefaultFramebuffer!==void 0){wt.bindFramebuffer(V.FRAMEBUFFER,Ut.__webglFramebuffer),dt.copy(R.viewport),_t.copy(R.scissor),Et=R.scissorTest,wt.viewport(dt),wt.scissor(_t),wt.setScissorTest(Et),I=-1;return}else if(Ut.__webglFramebuffer===void 0)qt.setupRenderTarget(R);else if(Ut.__hasExternalTextures)qt.rebindTextures(R,Ht.get(R.texture).__webglTexture,Ht.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const jt=R.depthTexture;if(Ut.__boundDepthTexture!==jt){if(jt!==null&&Ht.has(jt)&&(R.width!==jt.image.width||R.height!==jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qt.setupDepthRenderbuffer(R)}}const zt=R.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(Nt=!0);const $t=Ht.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray($t[j])?at=$t[j][gt]:at=$t[j],ut=!0):R.samples>0&&qt.useMultisampledRTT(R)===!1?at=Ht.get(R).__webglMultisampledFramebuffer:Array.isArray($t)?at=$t[gt]:at=$t,dt.copy(R.viewport),_t.copy(R.scissor),Et=R.scissorTest}else dt.copy(X).multiplyScalar(rt).round(),_t.copy(K).multiplyScalar(rt).round(),Et=pt;if(gt!==0&&(at=C),wt.bindFramebuffer(V.FRAMEBUFFER,at)&&wt.drawBuffers(R,at),wt.viewport(dt),wt.scissor(_t),wt.setScissorTest(Et),ut){const Ut=Ht.get(R.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ut.__webglTexture,gt)}else if(Nt){const Ut=j;for(let zt=0;zt<R.textures.length;zt++){const $t=Ht.get(R.textures[zt]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+zt,$t.__webglTexture,gt,Ut)}}else if(R!==null&&gt!==0){const Ut=Ht.get(R.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Ut.__webglTexture,gt)}I=-1};function ul(R){const j=Ht.get(R);return(j.__readFormat!==R.format||j.__readType!==R.type)&&(j.__readFormat=R.format,j.__readType=R.type,j.__formatReadable=Yt.textureFormatReadable(R.format),j.__typeReadable=Yt.textureTypeReadable(R.type)),j}this.readRenderTargetPixels=function(R,j,gt,at,ut,Nt,Vt,Ut=0){if(!(R&&R.isWebGLRenderTarget)){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=Ht.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Vt!==void 0&&(zt=zt[Vt]),Array.isArray(zt)&&(zt=zt[0]),zt){const $t=wt.getBoundFramebuffer(V.READ_FRAMEBUFFER);wt.bindFramebuffer(V.READ_FRAMEBUFFER,zt);try{const jt=R.textures[Ut],le=jt.format,Kt=jt.type;R.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Ut);const ae=ul(jt);if(ae.__formatReadable===!1){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ae.__typeReadable===!1){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=R.width-at&&gt>=0&&gt<=R.height-ut&&V.readPixels(j,gt,at,ut,ot.convert(le),ot.convert(Kt),Nt)}finally{wt.bindFramebuffer(V.READ_FRAMEBUFFER,$t)}}},this.readRenderTargetPixelsAsync=async function(R,j,gt,at,ut,Nt,Vt,Ut=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=Ht.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Vt!==void 0&&(zt=zt[Vt]),Array.isArray(zt)&&(zt=zt[0]),zt)if(j>=0&&j<=R.width-at&&gt>=0&&gt<=R.height-ut){const $t=wt.getBoundFramebuffer(V.READ_FRAMEBUFFER);wt.bindFramebuffer(V.READ_FRAMEBUFFER,zt);const jt=R.textures[Ut],le=jt.format,Kt=jt.type;R.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Ut);const ae=ul(jt);if(ae.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ae.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Se=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Se),V.bufferData(V.PIXEL_PACK_BUFFER,Nt.byteLength,V.STREAM_READ),V.readPixels(j,gt,at,ut,ot.convert(le),ot.convert(Kt),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),wt.bindFramebuffer(V.READ_FRAMEBUFFER,$t);const _e=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Wh(V,_e,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Se),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Nt),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(Se),V.deleteSync(_e),Nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,j=null,gt=0){const at=Math.pow(2,-gt),ut=Math.floor(R.image.width*at),Nt=Math.floor(R.image.height*at),Vt=j!==null?j.x:0,Ut=j!==null?j.y:0;qt.setTexture2D(R,0),wt.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,gt,0,0,Vt,Ut,ut,Nt),wt.unbindTexture()},this.copyTextureToTexture=function(R,j,gt=null,at=null,ut=0,Nt=0){let Vt,Ut,zt,$t,jt,le,Kt,ae,Se;const _e=R.isCompressedTexture?R.mipmaps[Nt]:R.image;if(gt!==null)Vt=gt.max.x-gt.min.x,Ut=gt.max.y-gt.min.y,zt=gt.isBox3?gt.max.z-gt.min.z:1,$t=gt.min.x,jt=gt.min.y,le=gt.isBox3?gt.min.z:0;else{const he=Math.pow(2,-ut);Vt=Math.floor(R.width*he),Ut=Math.floor(R.height*he),R.isDataArrayTexture?zt=_e.depth:R.isData3DTexture?zt=Math.floor(_e.depth*he):zt=1,$t=0,jt=0,le=0}at!==null?(Kt=at.x,ae=at.y,Se=at.z):(Kt=0,ae=0,Se=0);const ge=ot.convert(j.format),Be=ot.convert(j.type);let Wt;j.isData3DTexture?(qt.setTexture3D(j,0),Wt=V.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(qt.setTexture2DArray(j,0),Wt=V.TEXTURE_2D_ARRAY):(qt.setTexture2D(j,0),Wt=V.TEXTURE_2D),wt.activeTexture(V.TEXTURE0),wt.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,j.flipY),wt.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),wt.pixelStorei(V.UNPACK_ALIGNMENT,j.unpackAlignment);const He=wt.getParameter(V.UNPACK_ROW_LENGTH),pe=wt.getParameter(V.UNPACK_IMAGE_HEIGHT),si=wt.getParameter(V.UNPACK_SKIP_PIXELS),ze=wt.getParameter(V.UNPACK_SKIP_ROWS),Fs=wt.getParameter(V.UNPACK_SKIP_IMAGES);wt.pixelStorei(V.UNPACK_ROW_LENGTH,_e.width),wt.pixelStorei(V.UNPACK_IMAGE_HEIGHT,_e.height),wt.pixelStorei(V.UNPACK_SKIP_PIXELS,$t),wt.pixelStorei(V.UNPACK_SKIP_ROWS,jt),wt.pixelStorei(V.UNPACK_SKIP_IMAGES,le);const qn=R.isDataArrayTexture||R.isData3DTexture,ri=j.isDataArrayTexture||j.isData3DTexture;if(R.isDepthTexture){const he=Ht.get(R),Le=Ht.get(j),ln=Ht.get(he.__renderTarget),xe=Ht.get(Le.__renderTarget);wt.bindFramebuffer(V.READ_FRAMEBUFFER,ln.__webglFramebuffer),wt.bindFramebuffer(V.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let Ae=0;Ae<zt;Ae++)qn&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ht.get(R).__webglTexture,ut,le+Ae),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ht.get(j).__webglTexture,Nt,Se+Ae)),V.blitFramebuffer($t,jt,$t+Vt,jt+Ut,Kt,ae,Kt+Vt,ae+Ut,V.DEPTH_BUFFER_BIT,V.NEAREST);wt.bindFramebuffer(V.READ_FRAMEBUFFER,null),wt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(ut!==0||R.isRenderTargetTexture||Ht.has(R)){const he=Ht.get(R),Le=Ht.get(j);wt.bindFramebuffer(V.READ_FRAMEBUFFER,k),wt.bindFramebuffer(V.DRAW_FRAMEBUFFER,O);for(let ln=0;ln<zt;ln++)qn?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,he.__webglTexture,ut,le+ln):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,he.__webglTexture,ut),ri?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Le.__webglTexture,Nt,Se+ln):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Le.__webglTexture,Nt),ut!==0?V.blitFramebuffer($t,jt,$t+Vt,jt+Ut,Kt,ae,Kt+Vt,ae+Ut,V.COLOR_BUFFER_BIT,V.NEAREST):ri?V.copyTexSubImage3D(Wt,Nt,Kt,ae,Se+ln,$t,jt,Vt,Ut):V.copyTexSubImage2D(Wt,Nt,Kt,ae,$t,jt,Vt,Ut);wt.bindFramebuffer(V.READ_FRAMEBUFFER,null),wt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else ri?R.isDataTexture||R.isData3DTexture?V.texSubImage3D(Wt,Nt,Kt,ae,Se,Vt,Ut,zt,ge,Be,_e.data):j.isCompressedArrayTexture?V.compressedTexSubImage3D(Wt,Nt,Kt,ae,Se,_e.width,_e.height,zt,ge,_e.data):V.texSubImage3D(Wt,Nt,Kt,ae,Se,Vt,Ut,zt,ge,Be,_e):R.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Nt,Kt,ae,Vt,Ut,ge,Be,_e.data):R.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Nt,Kt,ae,_e.width,_e.height,ge,_e.data):V.texSubImage2D(V.TEXTURE_2D,Nt,Kt,ae,Vt,Ut,ge,Be,_e);wt.pixelStorei(V.UNPACK_ROW_LENGTH,He),wt.pixelStorei(V.UNPACK_IMAGE_HEIGHT,pe),wt.pixelStorei(V.UNPACK_SKIP_PIXELS,si),wt.pixelStorei(V.UNPACK_SKIP_ROWS,ze),wt.pixelStorei(V.UNPACK_SKIP_IMAGES,Fs),Nt===0&&j.generateMipmaps===!0&&j.mipmapsAutoUpdate===!0&&V.generateMipmap(Wt),wt.unbindTexture()},this.initRenderTarget=function(R){Ht.get(R).__webglFramebuffer===void 0&&qt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?qt.setTextureCube(R,0):R.isData3DTexture?qt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?qt.setTexture2DArray(R,0):qt.setTexture2D(R,0),wt.unbindTexture()},this.resetState=function(){F=0,z=0,J=null,wt.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}}const xr=i=>Object.entries(i).map(([t,e])=>dn(t)+" ×"+e).join(" · "),Cc=i=>i==="fish"?st("渔夫","Fisher"):i==="ore"?st("矿工","Miner"):st("伐木工","Woodcutter"),c_=[["采集","Gather"],["厨房","Cook"],["制作","Craft"],["商店","Shop"],["心愿","Wishes"],["日历","Events"]],u_={fish:["钓到鱼","Catch a fish"],ore:["开采星矿","Mine ore"],cook:["烹饪一次","Cook a meal"],craft:["制作家具","Craft furniture"],sell:["卖出物品","Sell an item"]};function h_({ui:i,garden:t,world:e,names:n,ping:s,reset:r,still:a,note:o}){const l=document.createElement("dialog");l.id="islandLife",document.body.append(l);function c(Q,rt,Z,mt){const X=document.createElement(rt);return mt&&(X.className=mt),X.textContent=Z,Q.append(X),X}function u(Q,rt,Z,mt,X=!1){const K=c(Q,"button",Z);return K.dataset.life=rt,K.disabled=X,K.onclick=mt,K}const f=u(i.querySelector("#islandTools"),"open",st("生活","Life"),()=>k(0)),d=c(l,"div","","lifeHead");c(d,"strong",st("月湾 · 岛上生活","Moon Bay · Island Life")),u(d,"close","×",()=>l.close()).ariaLabel=st("关闭","Close");const m=c(l,"div","","wallet"),_=c(l,"nav",""),M=c_.map((Q,rt)=>u(_,"tab"+rt,st(...Q),()=>k(rt))),p=c(l,"div","","lifeContent"),h=c(l,"div","","lifeStatus");h.setAttribute("role","status");let x,T=0,v,y,S="",g=0,b,D=0;const E=performance.now(),L=st("保存失败，请检查浏览器存储空间","Check browser storage to save"),N=Q=>La(x,Q);function C(Q){let rt=[];const Z=Wi(mt=>(rt=Vu(mt,n,Q),!0));if(!Z){f.disabled=!0,o.textContent=L;return}x=Z,b=x.life.day,y=b.serial,g=Math.min(...n.map(mt=>x.life.jobs[mt].since+9e4)),rt.length&&(S=rt.map(mt=>De(mt.who)+" +"+xr({[mt.id]:mt.n})).join(" · "),l.open||(o.textContent=S))}C(Date.now());function k(Q){x&&(r(),clearTimeout(v),T=Q,l.open||(C(Date.now()),l.showModal()),$(),h.textContent=S||st("所有物品自动保存在此浏览器","Items are saved in this browser."),S="",p.scrollTop=0)}l.onclose=()=>{var Q;clearTimeout(v),x&&((Q=t.refresh)==null||Q.call(t,Gi())),r()};function O(Q,rt){clearTimeout(v);let Z;const mt=Wi(K=>(Z=qu(K,Q,rt,n),!!Z));if(!mt){h.textContent=mt===!1?L:st("材料不足或奖励已领取","Missing supplies or already claimed");return}x=mt,b=x.life.day,y=b.serial,s(830);const X=p.scrollTop;$(),p.scrollTop=X,h.textContent=Q==="eat"?st("下一轮采集加成 ×","Extra yield for ")+x.life.boost+st(" 次"," gathers"):(Q==="wish"?De(rt)+st("很开心！ "," is delighted! "):"")+"✦ +"+xr(Z)}const F=Q=>c(p,"p",Q);function z(Q,rt){const Z=c(p,"div","","lifeRow"),mt=c(Z,"div","");return c(mt,"strong",Q),c(mt,"small",rt),Z}function J(){const Q=c(p,"div","","activityScene");Q.innerHTML='<svg viewBox="0 0 340 124" aria-hidden="true"><circle cx="84" cy="38" r="21" fill="#ffe6b5"/><path d="M0 75L54 42L104 72L193 19L248 59L309 25L340 57V124H0Z" fill="#475982"/><path d="M0 71Q93 59 195 71T340 74V124H0Z" fill="#206888"/><path d="M0 101L39 68L71 65L130 87L76 89L66 124H0Z" fill="#3e928e"/><path d="M204 124L260 46L280 72L310 48L340 91V124Z" fill="#332d5a"/><path d="M258 95L247 67L254 56L269 83L281 61L287 81L273 98Z" fill="#8fe7fa"/><path d="M88 83H159M114 84V100M146 84V98" stroke="#e5a76d" stroke-width="6"/><path d="M35 110H55M126 117H185M175 90H213M66 78H98" stroke="#9ee9eb" stroke-width="2"/><g class="bobber"><path d="M128 78L171 44L189 96" fill="none" stroke="#ffdaa1" stroke-width="2"/><circle cx="189" cy="96" r="5" fill="#ff9868"/></g></svg>';const rt=c(p,"div","","lifeActions"),Z=u(rt,"fish",st("抛竿","Cast line"),()=>{mt.disabled=!0,Z.disabled=!0,Q.classList.add("cast"),h.textContent=st("等待浮漂下沉…","Wait for the float to dip…"),v=setTimeout(()=>{s(670),Z.disabled=!1,Q.classList.add("bite"),Z.textContent=st("收竿！","Reel in!"),h.textContent=st("上钩了，快收竿！","A bite! Reel it in."),Z.onclick=()=>O("catch","fish"),v=setTimeout(()=>{$(),h.textContent=st("鱼游走了，再试一次吧","It got away. Try again.")},a?12e3:4600)},900+Math.random()*1500)}),mt=u(rt,"mine",st("采矿","Mine"),()=>{rt.replaceChildren(),Q.remove();const X=c(p,"div","","oreGrid");p.prepend(X);let K=0,pt=-1;function xt(){let yt=(pt+1+Math.floor(Math.random()*8))%9;pt<0&&(yt=Math.floor(Math.random()*9)),pt=yt,X.replaceChildren(),h.textContent=st("点击发光的晶簇","Tap the glowing crystal")+" · "+K+"/3";for(let lt=0;lt<9;lt++){const Lt=u(X,lt===yt?"vein":"rock",lt===yt?"✦":"◆",()=>{if(lt!==yt){h.textContent=st("这是岩石，找亮起的星星","Look for the bright star.");return}s(430+K*118),++K===3?O("catch","ore"):xt()});Lt.ariaLabel=lt===yt?st("晶簇","Crystal"):st("岩石","Rock")}}xt()});F(st("钓鱼等浮漂下沉再收竿。采矿连续点亮三颗星。","Reel in when the float dips. Strike three glowing crystals to mine.")),n.length&&F(n.map(X=>De(X)+" · "+Cc(Xr(X,y))).join(" / ")),x.life.boost&&F(st("料理加成剩余 ","Meal bonus left: ")+x.life.boost)}function I(){m.replaceChildren();for(const Q of["coin","fish","ore","wood","dew","dust"])c(m,"span",dn(Q)+" "+N(Q))}function $(){if(clearTimeout(v),p.replaceChildren(),I(),M.forEach((Q,rt)=>Q.setAttribute("aria-pressed",String(rt===T))),T===0)return J();if(T===1||T===2){F(T===1?st("吃下料理可让每次采集多得一份，效果不能叠加。","Eat for +1 per gather. Finish one meal bonus before the next."):st("进屋选择空位摆放。收起时家具会退回背包。","Choose an empty spot inside a home. Removed pieces return to your bag."));for(const[Q,rt]of Object.entries(Wu)){if(T===1!==["stew","grill"].includes(Q))continue;const Z=z(dn(Q)+" ×"+N(Q),xr(rt));u(Z,Q,st("制作","Make"),()=>O("make",Q),!dl(x,rt)),T===1&&u(Z,"eat"+Q,st("吃","Eat")+" ×"+(Q==="stew"?3:5),()=>O("eat",Q),!N(Q)||!!x.life.boost)}if(T===1&&x.life.boost&&F(st("加成剩余 ","Boost left: ")+x.life.boost),T===2)for(const[Q]of Object.entries(Os))!Os[Q][2]&&!Os[Q][3]&&Q!=="coin"&&N(Q)&&F(dn(Q)+" ×"+N(Q))}else if(T===3){F(st("价格单位为月币，每次交易一件。","Prices in coins. Trade one item at a time."));for(const[Q,[,,rt,Z]]of Object.entries(Os)){if(!Z)continue;const mt=z(dn(Q)+" ×"+N(Q),"");rt&&u(mt,"buy"+Q,st("买 ","Buy ")+rt,()=>O("buy",Q),N("coin")<rt),u(mt,"sell"+Q,st("卖 ","Sell ")+Z,()=>O("sell",Q),!N(Q))}}else if(T===4){n.length?F(st("每 90 秒工作一次，离线最多积累 6 轮。渔夫和矿工帮你额外采集一份。每实现 3 个心愿，产量 +1，最高 3。","Residents work every 90 s, up to 6 rounds away. Fishers and miners add one to matching gathers. Each 3 wishes raise work yield by one, up to 3.")):F(st("与同一伙伴相遇两场梦并达到 5 ♥，即可入住。","Reach 5 ♥ with a friend in two dreams to welcome them home."));for(const Q of n){const rt=Xu(Q,y),Z=b.wishes.includes(Q),mt=z(De(Q)+" · "+Cc(Xr(Q,y))+"　♡ "+(x.life.thanks[Q]||0),Z?st("谢谢你的礼物！","Thanks for the gift!"):st("今天我想要","Today I’d love ")+dn(rt)+" ×1");u(mt,"wish-"+Q,Z?"✓":st("赠送","Give"),()=>O("wish",Q),Z||!N(rt))}}else{const{tasks:Q,season:rt,festival:Z}=Ca(Date.now()),[mt,X,K,pt]=rt,xt=x.life.festivals.includes(Z),yt=z("✧ "+st(X,K),xr(pt)+" → "+dn(mt)+" +15 "+dn("coin"));u(yt,"festival",xt?"✓":st("兑换","Redeem"),()=>O("season",Z),xt||!dl(x,pt)),F(st("每年 3、6、9、12 月换季，限定灯可在室内摆放。每日任务于本地午夜刷新。","Seasons change in March, June, September and December. Place the special lamp indoors. Daily tasks reset at local midnight."));for(const lt of Q){const Lt=b.claimed.includes(lt),vt=z(st(...u_[lt]),"+6 "+dn("coin")+" · +1 "+dn("wood"));u(vt,"claim"+lt,Lt?"✓":st("领取","Claim"),()=>O("daily",lt),Lt||!b.progress[lt])}}}const dt=new Ie;e.add(dt);const _t=new Ie,Et=new Ie;dt.add(_t,Et);function nt(Q,rt,Z,mt,X,K,pt=!1){const xt=new ue(rt,pt?new Re({color:Z}):new an({color:Z}));return xt.position.set(mt,X,K),Q.add(xt),xt}for(let Q=0;Q<6;Q++)nt(_t,new Wn(1,.12,.3),Q%2?12028526:8477012,0,.04,Q*.32-.4);for(const Q of[-.41,.41])nt(_t,new Ne(.06,.07,1.4,8),8409159,Q,.06,.92),nt(_t,new Ke(.105,9,7),16768904,Q,.78,.92,!0);for(let Q=0;Q<7;Q++){const rt=Q*2.39,Z=nt(Et,new Me(.22+Q*.024),Q%2?7859967:6576263,.41*Math.cos(rt),.31,.4*Math.sin(rt),Q%2);Z.scale.y=1.7,Z.rotation.z=Math.cos(rt)*.34}function ct(){var Z,mt;const Q=Date.now();if(x&&!f.disabled&&Q>=D&&(D=Q+1e3,Q>=g||Ca(Q).serial!==y)&&!((Z=t.drag)!=null&&Z.active)){const X=y;C(Q),l.open&&X!==y?k(T):l.open?(I(),T!==0&&$(),h.textContent=S):x&&((mt=t.refresh)==null||mt.call(t,x))}dt.visible=t.inside<0;const rt=t.radius;_t.position.set(-rt*.69,0,rt*.67),_t.rotation.y=-.78,Et.position.set(rt*.78,0,rt*.56)}function Rt(Q,rt){if(!x||t.inside>=0||Math.floor((rt-E)/1e3)%18<13)return;const Z=Xr(Q,y),mt=Z==="fish"?_t.position:Et.position;return Z==="wood"?[0,1,-t.radius*.84]:[mt.x*.9,1.18,mt.z*.9]}return{tap(Q){if(!dt.visible||f.disabled)return!1;const rt=Q.intersectObjects(dt.children,!0)[0];return rt?(k(0),l.querySelector(rt.object.parent===_t?"[data-life=fish]":"[data-life=mine]").click(),!0):!1},get active(){return l.open},show:k,update:ct,target:Rt,dispose(){clearTimeout(v),l.onclose=null,l.remove()}}}function f_({world:i,cam:t,ui:e,room:n,keys:s,joy:r,reset:a,garden:o,sun:l,stars:c,still:u,terrain:f,rim:d,woods:m,moon:_,make:M,note:p}){const h=document.createElement("div");h.id="islandTools",e.querySelector("output").after(h);const x=["walk","sky","weather"].map(K=>{const pt=document.createElement("button");return pt.dataset.action=K,h.append(pt),pt}),[T,v,y]=x;v.title=st("切换时段，↻ 表示自动","Change time · ↻ means automatic"),y.title=st("切换天气，↻ 表示自动","Change weather · ↻ means automatic"),T.disabled=!o.walk;const S=new q(0,1.37,3.55),g=new q,b=new q(0,1,0);let D=0,E=-.15,L=performance.now(),N=-1,C=-1,k="",O=0,F=0;const z=()=>Math.floor(Date.now()/6e4)%4,J=[st("晨曦","Dawn"),st("白昼","Day"),st("黄昏","Dusk"),st("夜晚","Night")],I=[15645074,8441582,10971810,1381440].map(K=>new Jt(K)),$=[st("晴","Clear"),st("雨","Rain"),st("雪","Snow")],dt=M(new Ki(36,64),2251143,0,-.56,0);dt.rotation.x=-Math.PI/2;const _t=[];for(let K=0;K<4;K++){const pt=M(new Ko(1,1.008,96),8781814,0,-.535,0,!0);pt.rotation.x=-Math.PI/2,pt.material.transparent=!0,_t.push(pt)}const Et=new Float32Array(540);for(let K=0;K<Et.length;K++)Et[K]=Math.random()*18-9;const nt=new be;nt.setAttribute("position",new xn(Et,3));const ct=new fu(nt,new Vo({color:15137279,size:.056,transparent:!0,opacity:.78}));i.add(ct);const Rt=new Or(new Ke(1,10,7),new Re({color:16772572,transparent:!0,opacity:.52,depthWrite:!1}),48),Q=new de;for(let K=0;K<48;K++){const pt=Math.floor(K/4),xt=pt*2.4,yt=15+pt%3*2,lt=K%4;Rt.setMatrixAt(K,Q.makeScale(1.9,.36+lt%3*.32,1.1).setPosition(Math.sin(xt)*yt+lt*.97,2+pt%5*.82,Math.cos(xt)*yt))}const rt=new Or(new ti(1,1),new Re({color:11335167,transparent:!0,opacity:.49}),380);for(let K=0;K<380;K++){const pt=4.55+K*17%83/5;rt.setMatrixAt(K,Q.makeRotationX(-Math.PI/2).scale(new q(.08+K%8*.08,.028,1)).setPosition(Math.sin(K*2.4)*pt,-.51,Math.cos(K*2.4)*pt))}i.add(Rt,rt);const Z=[dt,..._t,ct,Rt,rt],mt=i.children.find(K=>K.isHemisphereLight);T.onclick=()=>{a(),o.walk(),o.walking&&(D=0,E=-.12,S.set(0,1.35,o.radius-.41),o.blocked(S.x,S.z)&&S.set(0,1.35,0)),p.textContent=o.walking?st("摇杆或 WASD 移动 · 拖动环顾 · 点房屋进入","Stick or WASD to move · Drag to look · Tap a home"):st("直接拖动物件 · 点选旋转","Drag items to move · Tap to rotate")},v.onclick=()=>{N=N===-1?(O+1)%4:N===z()?-1:(N+1)%4},y.onclick=()=>{C=C===-1?(F+1)%3:C===Math.floor(Date.now()/9e4)%3?-1:(C+1)%3};function X(K){const pt=Math.min(.08,(K-L)/1e3);L=K;const xt=o.inside>=0,yt=o.walking;O=N<0?z():N,F=C<0?Math.floor(Date.now()/9e4)%3:C;const lt=[xt,yt,O,F,N,C,o.radius].join("/");if(lt!==k){k=lt,n.classList.toggle("islandWalk",yt),e.classList.toggle("roaming",yt),T.textContent=yt?st("俯视","Overview"):st("漫游","Walk"),v.textContent=(N<0?"↻ ":"")+J[O],y.textContent=(C<0?"↻ ":"")+$[F],h.hidden=xt,e.querySelector("h2").textContent="✧ "+(xt?o.cabin.id==="cottage"?st("松果屋","Pine Lodge"):st("观星塔","Star Tower"):st("月湾小岛","Moon Bay Island"))+" ✧",dt.material.color.set([5020602,3515050,5925023,1520745][O]),Rt.material.color.set([16769206,16775152,16162230,5722765][O]);for(const At of[...f,...Z])At.visible=!xt;ct.visible=!xt&&F>0,ct.material.size=F===1?.042:.091,c.visible=!xt&&O!==1;const vt=o.radius/4.3;d.forEach(At=>At.scale.set(vt,At.geometry.type==="TorusGeometry"?vt:1,vt)),m.forEach(At=>{var Ct;(Ct=At.userData).original??(Ct.original=At.position.clone()),At.position.x=At.userData.original.x*vt*1.09,At.position.z=At.userData.original.z*vt*1.09}),l.intensity=xt?2.6:[1.9,2.45,1.7,1.32][O],l.color.set(xt?16770748:[16766362,16775135,16755846,10466815][O]),mt.intensity=xt?2:F?1.48:1.9,_.material.color.set(O===1?16772511:16770762),i.fog.density=xt?.007:(F===1?.033:.016)*(yt?1:1/vt);for(const At of f)(At===_||At.userData.celestial)&&(At.position.z=-o.radius-2.2)}i.background.lerp(xt?I[3]:I[O],u?1:1-Math.exp(-pt*2.5)),i.fog.color.copy(i.background);const Lt=u?0:K/1e3;if(!yt&&!xt&&!o.editing){const vt=u?0:Math.sin(K/9500)*.085;_.rotation.y=vt}if(Rt.rotation.y=Lt*.009,rt.rotation.y=Lt*.012,rt.material.opacity=.33+.15*Math.sin(Lt*1.93),_t.forEach((vt,At)=>{const Ct=(Lt*.17+At*.25)%1;vt.scale.setScalar(o.radius+.2+Ct*3),vt.material.opacity=.5*(1-Ct)}),ct.visible&&!u){for(let vt=1;vt<Et.length;vt+=3)Et[vt]-=pt*(F===1?7:1.2),Et[vt]<-.5&&(Et[vt]+=9);nt.attributes.position.needsUpdate=!0,ct.rotation.y=Lt*(F===1?.04:.12)}if(t.aspect=innerWidth/innerHeight,t.clearViewOffset(),t.fov=yt?71:42,yt){const vt=At=>Number(s.has(At));D+=pt*1.85*(vt("ArrowLeft")-vt("ArrowRight")),g.set(r.x+vt("KeyD")-vt("KeyA"),0,r.y+vt("KeyS")-vt("KeyW")+vt("ArrowDown")-vt("ArrowUp")).clampLength(0,1).applyAxisAngle(b,D).multiplyScalar(pt*2.7);for(const At of["x","z"])S[At]+=g[At],(Math.hypot(S.x,S.z)>o.radius-.16||o.blocked(S.x,S.z))&&(S[At]-=g[At]);t.position.copy(S),t.rotation.set(E,D,0,"YXZ")}else{const vt=xt||o.editing,At=xt?3.6:o.radius+.23,Ct=vt?Math.max(2*At/(.66*t.aspect),At*5.5):Math.max(10,8.65/t.aspect)*o.radius/4.3,Zt=vt?1.045:.39;t.position.set(0,(vt?.55:1)+Ct*Math.sin(Zt),Ct*Math.cos(Zt)),t.lookAt(0,vt?.55:1,0),innerHeight<=550&&t.aspect>1?t.setViewOffset(innerWidth,innerHeight,innerWidth*.21,0,innerWidth,innerHeight):vt&&t.setViewOffset(innerWidth,innerHeight,0,innerHeight*.055,innerWidth,innerHeight)}t.updateProjectionMatrix(),t.updateMatrixWorld()}return{frame:X,look(K,pt){D-=K*.005,E=Rs.clamp(E-pt*.005,-1.1,1.15)},activity(K,pt){var xt;return o.inside>=0?((xt=o.cabin.room)==null?void 0:xt.find(lt=>(lt==null?void 0:lt.id)===(O===3?"bed":O===1?"desk":"seat")))?O===3?st("在云朵床上打盹","is napping on the cloud bed"):O===1?st("正在绘制星图","is charting the stars"):st("在贝壳椅上休息","is resting in the shell chair"):st("正在房间里探险","is exploring the room"):F===1?st("在听雨声","is listening to the rain"):F===2?st("在追逐小雪花","is chasing snowflakes"):O===3?st("在数星星","is counting stars"):K%2?st("正在海边散步","is strolling by the sea"):st("在寻找今天的第一束花","is looking for flowers")},routine(K,pt){var xt;if(o.inside>=0){const yt=((xt=o.cabin.room)==null?void 0:xt.filter(Boolean))||[],lt=yt.find(Lt=>Lt.id===(O===3?"bed":O===1?"desk":"seat"))||yt[K%yt.length];return lt?[lt.pos[0]+(K%2?.34:-.34)+Math.sin((lt.angle||0)*Math.PI/4)*.43,O===3?.82:1.14,lt.pos[1]+Math.cos((lt.angle||0)*Math.PI/4)*.43+K%3*.39]:[Math.sin(K*2.4)*1.67,.92,Math.cos(K*2.4)*1.5]}if(F===2&&Math.floor(pt/6e3)%4===3){const yt=K*2.4+(u?0:pt/1800);return[Math.sin(yt)*o.radius*.65,1.3+.24*Math.sin(yt*3),Math.cos(yt)*o.radius*.65]}if(o.plots&&(O===3||F===1)&&Math.floor((pt+K*750)/6e3)%4!==1){const yt=o.plots[0].flatMap((lt,Lt)=>lt?[Lt]:[]);if(yt.length){const[lt,Lt]=vr({plots:o.plots},0,yt[K%yt.length]),At=(o.plots[0][yt[K%yt.length]].angle||0)*Math.PI/4;return[lt+Math.sin(At)*.96+(K%2?.42:-.42),.54,Lt+Math.cos(At)*.96]}}},dispose(){n.classList.remove("islandWalk"),a()}}}function Pc(i,t){const e=(a,o,l,c,u,f,d,m=!1)=>{const _=new ue(new Wn(c,u,f),m?new Re({color:d}):new an({color:d,roughness:.6}));return i.add(_),_.position.set(a,o,l),_};if(t==="room"||t==="tower"){for(let o=0;o<12;o++)e(0,-.09,o*.5-2.75,6,.18,.49,o%2?9791323:8937812);const a=t==="tower"?3557748:7030879;for(const o of[-2,2])e(o,1.42,-3,2,2.84,.12,a);for(const o of[.4,2.62])e(0,o,-3,2,o<1?.8:.42,.1,a);e(0,1.6,-3.08,2,1.64,.05,t==="tower"?7912959:16760455,!0);for(const o of[-1,1]){const l=t==="tower"?4343428:12341871;for(let c=0;c<3;c++)e(o*(1.01+c*.112),1.54,-2.85,.145,1.95-c*.08,.11,l).rotation.z=o*.065;e(o*1.13,1.22,-2.75,.41,.08,.09,16435324),e(o*2,1.72,-2.85,.24,.47,.19,16766064,!0);for(const c of[1.47,1.98])e(o*2,c,-2.85,.33,.08,.28,16435324);e(o*2,2.36,-2.84,.032,.72,.035,16435324);for(let c=0;c<5;c++)e(1.4*o,.038,-.45+c*.43,.18,.03,.055,15052704)}e(0,.81,-2.87,2.65,.11,.35,8867659);for(const o of[-1,0,1])e(o,1.62,-2.99,.07,1.7,.12,16435324);e(0,1.6,-3,2,.06,.13,16435324);for(const o of[-3,3])e(o,.32,0,.1,.64,6,a),e(o,.68,0,.16,.07,6,16435324),e(o,1.42,-3,.17,2.86,.19,8867659);e(0,2.87,-3,6.2,.13,.2,16435324),e(0,.012,.4,2.75,.022,2.3,4279684);for(const o of[-1,1])e(o*1.28,.03,.4,.035,.01,2.2,16435324)}else if(t==="tank"){e(0,.27,0,1.12,.54,.59,4337745),e(0,.84,0,1.08,.61,.52,1674665,!0);for(const a of[.54,1.16])e(0,a,0,1.14,.06,.61,16435324);for(const a of[-.52,.52])e(a,.84,.27,.045,.61,.045,16435324);for(let a=0;a<3;a++){const o=a*.29-.26,l=.78+.13*Math.sin(a*3.8);e(o,l,.278,.18,.09,.025,16767879,!0),e(o-.11,l,.28,.062,.062,.026,16748169,!0).rotation.z=.78}}else if(t==="clock"){e(0,.7,0,.61,1.4,.47,8867659),e(0,.4,.24,.26,.52,.04,4337745),e(0,.46,.28,.022,.43,.02,16435324),e(0,.29,.28,.13,.13,.03,16435324).rotation.z=.78,e(0,1.43,0,.71,.11,.52,16435324);const a=new ue(new Ki(.246,24),new Re({color:16770493}));a.position.set(0,1.04,.25),i.add(a),e(0,1.11,.27,.033,.16,.02,4337745),e(.06,1.04,.27,.145,.033,.02,4337745)}else if(t==="bed")e(0,.22,0,1.04,.4,1.35,8867659),e(0,.49,0,1.08,.2,1.36,16773338),e(0,.64,.19,1.1,.15,.9,8094669),e(0,.65,-.46,.77,.18,.32,16767715),e(0,.52,-.68,1.12,.92,.09,16435324);else if(t==="desk"){e(0,.69,0,1.09,.12,.77,8867659);for(const a of[-.44,.44])for(const o of[-.3,.3])e(a,.35,o,.09,.7,.09,16435324);e(0,.76,0,.73,.025,.45,16768409),e(.17,.78,0,.27,.018,.28,5204372).rotation.y=.55}else if(t==="shelf"){e(0,.88,-.17,1.19,1.76,.13,4337745);for(const a of[-.61,.61])e(a,.88,0,.08,1.76,.41,8867659);for(let a=0;a<4;a++)if(e(0,.1+a*.53,0,1.32,.09,.42,16435324),a<3)for(let o=0;o<6;o++)e(-.47+.18*o,.34+a*.53,.05,.157,.33+o%3*.05,.28,[10016712,13260656,4351896][(a+o)%3])}else if(t==="seat"){e(0,.24,0,.69,.46,.62,4337745),e(0,.51,0,.7,.14,.62,16030632);for(let a=-2;a<=2;a++)e(.14*a,.77,-.29,.145,.66-.06*Math.abs(a),.16,16760753).rotation.z=-a*.095}else{e(0,.07,0,.42,.14,.42,8867659),e(0,.59,0,.08,1.16,.08,16435324);const a=new ue(new Ke(.29,18,12),new Re({color:16770469}));if(t!=="light"){const l={winter:10678271,spring:16752076,summer:4386748,fall:16745545}[t];a.material.color.setHex(l);for(let c=0;c<6;c++)e(.27*Math.cos(c*1.047),1.22+.27*Math.sin(c*1.047),0,.124,.124,.11,l,!0).rotation.z=.78}a.position.y=1.22,i.add(a);const o=new ue(new Ue(.36,.025,6,24),new Re({color:16435324}));o.position.y=1.22,o.rotation.x=1.1,i.add(o)}}function d_(i,t,e,n){let s;function r(l,c){const u=l.intersectObjects(i.children,!0).find(_=>{var M;return(M=_.object.parent)==null?void 0:M.userData.handle});if(!u)return;const f=u.object.parent,[d,m]=f.userData.handle;s={group:f,row:d,i:m,inside:c,plane:new Tn(new q(0,1,0),-u.point.y),offset:f.position.clone().sub(u.point),origin:f.position.clone()}}function a(l,c){if(!s)return;const u=l.ray.intersectPlane(s.plane,new q);if(!u)return;u.add(s.offset);const f=[u.x,u.z].map(d=>Math.round(d*100)/100);s.valid=Rr(c,s.row,s.i,f,s.inside),s.group.position.set(f[0],s.valid?0:.24,f[1]),s.to=f,t(s.valid?st("松开放置","Release to place"):st("此处放不下，松开撤回","No space here. Release to undo."))}function o(l){if(!s)return!1;const{row:c,i:u,group:f,inside:d,to:m,origin:_,valid:M}=s;return f.position.copy(_),s=null,!l&&M?(n(c,u),e(p=>{if(!Rr(p,c,u,m,d))return!1;const h=d<0?p.plots[c][u]:p.plots[0][d].room[u];return h?(h.pos=m,!0):!1},st("已移动","Moved"))):l||t(st("已放回原位","Returned to the original spot")),!0}return{start:r,move:a,finish:o,get active(){return!!s}}}function p_({ui:i,note:t,world:e,make:n,orb:s,glow:r,dispose:a,ping:o,pets:l,routeWeek:c}){const u=i.querySelector("section"),f=document.createElement("output");f.id="supplies",i.querySelector("div").after(f);const d=document.createElement("div"),m=document.createElement("div");d.id="projects",m.id="workbench",u.prepend(d,m);const _=[st("建屋","Build"),st("花圃","Plant"),st("装饰","Decor"),st("奇遇","Tales")];let M=-1,p=0,h,x=!1,T=-1,v=-1,y=-1,S=!1;const g=()=>M>=0&&M<3||y>=0,b=new Ie;e.add(b);const D=st("收集梦境碎片、穿越星门或完成剧情，带回更多材料。","Collect fragments, cross gates or finish a dream for supplies."),E=st("无法保存，请检查浏览器存储空间。","Check your browser storage to save."),L=X=>t.textContent=X;try{h=Gi()}catch{x=!0,L(E)}const N=(X,K,pt,xt)=>{const yt=document.createElement("button");return yt.textContent=K,yt.onclick=pt,xt&&(yt.dataset.action=xt),X.append(yt),yt},C=_.map((X,K)=>N(d,X,()=>{M=M===K?-1:K,p=0,M>=0&&M<3&&(p=Math.max(0,h.plots[M].findIndex(pt=>!pt))),nt(),ct()},"tab"+K));if(x)return d.hidden=!0,h={level:0},{update(){},target(){},tap(){},feast(){},inside:-1,radius:4.3};const k=document.createElement("button");k.id="starterTask",u.prepend(k);const O=Oc(u,c,X=>{h=X,nt()}),F=u.querySelector(".weekBtn"),z=lh(h);z&&L(z),k.onclick=()=>{const X=qr(h);X<0||(X===2&&(M=3,p=0),Et(K=>Yu(K,X),[st("松果屋建好了！","Your lodge is ready!"),st("窗台上多了一封信。","A letter appeared on the sill."),st("已领取 20 月币和 3 星砂！","Received 20 coins and 3 dust!")][X]))};const J=d_(b,L,Et,(X,K)=>{M=X,p=K}),I=N(d,"",()=>{M=M===4?-1:4,nt(),ct()},"expand"),$=X=>{y=X,M=0,p=0,S=!1,nt(),ct(),L(st("拖动家具摆放，点击选中","Drag furniture to place it. Tap to select."))};function dt(){y=-1,M=-1,S=!1,nt(),ct(),L(st("返回小岛","Back on the island"))}const _t=X=>st(Bs[X][1],Bs[X][2]);function Et(X,K){const pt=Wi(X);if(!pt){L(pt===!1?E:D);return}h=pt,o(784),L(K),nt(),ct()}function nt(){var Ct,Zt;J.finish(!0);const X=qr(h);if(F.hidden=X>=0||y>=0||M>=0,F.hidden||O(h),k.hidden=y>=0||M>=0||X<0,X>=0&&(k.textContent=Ku(X,h)),d.hidden=y>=0,i.classList.toggle("interior",y>=0),I.textContent=st("扩建","Grow"),f.textContent=Zu.map((bt,Pt)=>["♧","◊","✧"][Pt]+" "+st(...bt)+" "+h.bag[Pt]).join("　"),C.forEach((bt,Pt)=>bt.setAttribute("aria-pressed",String(Pt===M))),C[3].textContent=_[3]+" "+h.events.length+"/3",m.replaceChildren(),m.hidden=M<0,u.classList.toggle("working",M>=0),M<0)return;const K=document.createElement("div");m.append(K);function pt(bt){p=(p+bt+xt)%xt,nt(),ct()}const xt=y>=0?ml.length:M===4?1:M===3?Yr.length:h.plots[M].length;N(K,"‹",()=>pt(-1),"prev").ariaLabel=st("上一个","Previous");const yt=document.createElement("strong");K.append(yt),yt.textContent=M===4?st("岛屿","Island")+" Lv."+(1+(h.level||0)):(y>=0?st("家具","Furniture"):_[M])+"　"+(p+1)+" / "+xt,N(K,"›",()=>pt(1),"next").ariaLabel=st("下一个","Next"),N(K,"×",()=>{if(y>=0)return dt();M=-1,nt(),ct()},"close").ariaLabel=st("关闭","Close");const lt=document.createElement("small");if(m.append(lt),M===4){K.querySelectorAll("button").forEach((Pt,V)=>Pt.hidden=V<2);const bt=Ju[h.level||0];lt.textContent=bt?st("增加一栋房屋、一块花圃和一件装饰的空间","Adds space for a home, a garden bed and a decoration."):st("已扩建到最大面积","Your island is fully expanded."),bt&&(N(m,st("扩建 · ","Expand · ")+vi(bt),()=>Et(Qu,st("新岸线升起了！","A new shoreline rises!")),"grow").disabled=bt.some((Pt,V)=>Pt>h.bag[V]));return}const Lt=()=>N(m,st("↻ 旋转","↻ Rotate"),()=>Et(bt=>{const Pt=y>=0?bt.plots[0][y].room[p]:bt.plots[M][p];return Pt?(Pt.angle=((Pt.angle||0)+1)%8,!0):!1},st("已旋转 45°","Rotated 45°")),"rotate");if(y>=0){const bt=h.plots[0][y],Pt=(Ct=bt.room)==null?void 0:Ct[p];if(lt.textContent=_t(bt.id)+" · "+(Pt?st(...zs[Pt.id]):st("选择家具后拖动摆放","Choose a piece, then drag to place.")),Pt)Lt(),N(m,st("收起","Remove"),()=>Et(V=>{const se=V.plots[0][y].room[p];return se?(zs[se.id][3]&&Pa(V,se.id,1),V.plots[0][y].room[p]=null,!0):!1},st("已收起","Removed")),"remove");else for(const[V,se]of Object.entries(zs))se[3]&&!La(h,V)||N(m,st(...se),()=>Et(Xt=>{var Qt;const Yt=(Qt=Xt.plots[0][y]).room??(Qt.room=Array(ml.length).fill(null)),wt=th(Xt,0,p,y,V);if(Yt[p]||!wt)return!1;if(se[3]){if(!La(Xt,V))return!1;Pa(Xt,V,-1)}return Yt[p]={id:V,pos:wt},!0},st("已摆放","Placed")),V);N(m,st("出门","Outside"),dt,"outside");return}if(M===3){const bt=h.events.find(se=>se.which===p),Pt=Yr[p],V=[st("建好房屋，等伙伴回家休息。","Build a home and wait for a resident to rest."),st("留一朵盛开的花，等伙伴来访。","Leave a flower in bloom for a visitor."),st("摆放装饰，等两位伙伴相聚。","Place a decoration and let two friends meet.")];lt.textContent=bt?bt.actors.map(De).join(" × ")+" · "+st(Pt[0],Pt[1])+" — "+st(Pt[2],Pt[3])+" +"+vi(Pt[4]):"◇ "+V[p];return}const vt=h.plots[M][p];function At(bt,Pt,V){return N(m,Pt,()=>Et(se=>pl(se,M,p,bt),V),bt)}if(vt)if(M===1){lt.id="growing";const bt=ai(vt);lt.textContent=_t(vt.id)+" · "+(bt?st("盛开","In bloom"):Math.ceil((vt.due-Date.now())/1e3)+" s")+(vt.tended?st(" · 伙伴照料 −15 秒"," · Tended −15 s"):"");const Pt="+"+vi(vt.id==="lily"?[0,3,1]:[2,1,1]);bt?At("harvest",st("收获 ","Harvest ")+Pt,Pt):At("water",vt.water?st("已浇水","Watered"):st("浇水 −30 秒","Water −30 s"),st("嫩芽舒展开了。","The leaves unfurl.")).disabled=!!vt.water}else{const bt=vi(Bs[vt.id][3]);if(lt.textContent=_t(vt.id)+" · "+st("拖动或点空地移动","Drag or tap empty ground"),Lt(),M===0&&N(m,st("进屋","Enter"),()=>$(p),"enter"),(Zt=vt.room)!=null&&Zt.some(Boolean)){lt.textContent+=st(" · 拆除前请收起家具"," · Remove furniture before reclaiming");return}At("store",st("拆回材料 ","Reclaim ")+bt,"+"+bt)}else{lt.textContent=D;for(const[bt,[Pt,,,V]]of Object.entries(Bs)){if(Pt!==M)continue;const se=At(bt,_t(bt)+" · "+vi(V),_t(bt)+" ✧ "+st("已放置","Placed"));se.disabled=V.some((Xt,Yt)=>h.bag[Yt]<Xt)}}}function ct(){var Lt;if(a(b),b.clear(),y>=0){const vt=h.plots[0][y],At=new Ie;b.add(At),Pc(At,vt.id==="cottage"?"room":"tower");for(const Ct of[-2,2])r(At,16758384,1.7,1.68,.74).position.set(Ct,1.68,-2.72);(Lt=vt.room)==null||Lt.forEach((Ct,Zt)=>{if(!Ct)return;const bt=new Ie;if(b.add(bt),bt.position.set(Ct.pos[0],0,Ct.pos[1]),bt.rotation.y=(Ct.angle||0)*Math.PI/4,bt.userData.handle=[0,Zt],Pc(bt,Ct.id),Ct.id==="light"&&r(bt,16764800,1.6,1.2,.76),Zt===p){const Pt=new ue(new Ue(zs[Ct.id][2],.025,6,32),new Re({color:7929855}));Pt.rotation.x=Math.PI/2,Pt.position.y=.065,bt.add(Pt)}});return}let X,K=null;const pt=vt=>(vt.userData.plot=K,X?(vt.position.sub(X.position),X.add(vt)):b.add(vt),vt),xt=(...vt)=>pt(s(...vt)),yt=(vt,At,Ct,Zt,bt,Pt)=>pt(n(new Ne(Zt,Zt*1.15,bt,10),Pt,vt,At,Ct)),lt=16763765;h.plots.forEach((vt,At)=>vt.forEach((Ct,Zt)=>{const[bt,Pt]=vr(h,At,Zt);X=new Ie,b.add(X),X.position.set(bt,0,Pt),X.rotation.y=((Ct==null?void 0:Ct.angle)||0)*Math.PI/4,Ct&&(X.userData.handle=[At,Zt]),K=[At,Zt];const V=h.plots[At][Zt],se=At===M&&Zt===p;if((se||!V&&M===At)&&(pt(n(new Ue([.87,.53,.52][At],se?.045:.015,5,32),se?8454143:lt,bt,.09,Pt,!0)).rotation.x=Math.PI/2),!!V)if(At===0){const Xt=V.id==="observatory",Yt=Xt?1.82:1.16;yt(bt,Yt/2,Pt,.64,Yt,Xt?5334686:11693157);for(const Qt of[.1,Yt])yt(bt,Qt,Pt,.71,.085,lt);if(Xt)xt(.71,3575219,bt,Yt,Pt).scale.y=1.03,pt(n(new Ue(.53,.035,6,28),lt,bt,Yt+.69,Pt,!0)).rotation.z=.5;else for(let Qt=0;Qt<3;Qt++)pt(n(new Gn(1-.2*Qt,.86,10),[4732788,8474777,13137308][Qt],bt,Yt+.39+Qt*.33,Pt));xt(.095,lt,bt,Yt+1.51,Pt,!0);const wt=xt(.3,lt,bt,.38,Pt+.62,!0);wt.scale.set(.8,1.55,.4),r(wt,lt,1.9,0,.8);for(const Qt of[-.46,.46])xt(.11,lt,bt+Qt,Yt-.29,Pt+.46,!0)}else if(At===1){yt(bt,.08,Pt,.44,.17,9918068);const Xt=ai(V),Yt=V.id==="lily",wt=Xt?.77:V.water?.52:.33;yt(bt,wt/2,Pt,.04,wt,6344864);for(const qt of[-1,1])xt(.19,5952660,bt+qt*.15,.28,Pt).scale.set(1,.4,.52);const Qt=Yt?16756191:8584683;if(Xt)for(let qt=0;qt<6;qt++){const P=qt*Math.PI/3,A=xt(.138,Qt,bt+Math.cos(P)*.21,wt+Math.sin(P)*.19,Pt,!0);A.scale.set(Yt?1.45:1,Yt?.72:1.55,.8),A.rotation.z=P}const Ht=xt(.14,Xt?lt:Qt,bt,wt,Pt+.06,!0);Xt&&r(Ht,Qt,1.7,0,.8)}else{const Xt=V.id==="crystal";if(yt(bt,.54,Pt,.045,1.08,lt),xt(.08,16764531,bt,.64,Pt+.16,!0).scale.set(.6,1.25,1.65),V.id==="chime"){yt(bt,1.16,Pt,.39,.09,lt);for(let wt=-1;wt<=1;wt++)yt(bt+wt*.23,.85,Pt,.034,.65-.17*Math.abs(wt),8519679)}else{const wt=Xt?7728895:lt,Qt=pt(n(Xt?new Me(.37):new Ke(.253,12,8),wt,bt,1.13,Pt,!0));Qt.scale.y=1.37,r(Qt,wt,2.25,0,.94)}}})),X=null,K=null;for(const vt of h.events)if(vt.which===2&&(pt(n(new Ue(.72,.032,6,40),lt,0,1.19,0,!0)).rotation.x=1.2),vt.which===1)for(let At=0;At<9;At++)xt(.044,16449400,Math.sin(At*2.4)*1.94,.6+.54*Math.sin(At),1.6+.5*Math.cos(At),!0);v=h.plots[1].map(vt=>+ai(vt)).join("")}nt(),ct();const Rt=performance.now();function Q(X){var yt;const K=X.intersectObjects(b.children,!0).find(lt=>{var Lt;return((Lt=lt.object.parent)==null?void 0:Lt.userData.handle)||lt.object.userData.plot});if(!K){if(!g()||!(y>=0?(yt=h.plots[0][y].room)==null?void 0:yt[p]:h.plots[M][p]))return;const Lt=X.ray.intersectPlane(new Tn(new q(0,1,0),0),new q);if(!Lt)return;const vt=[Lt.x,Lt.z];if(!Rr(h,M,p,vt,y)){L(st("这里没有足够的空间","Not enough space here"));return}Et(At=>{var Zt;const Ct=y>=0?(Zt=At.plots[0][y].room)==null?void 0:Zt[p]:At.plots[M][p];return!Ct||!Rr(At,M,p,vt,y)?!1:(Ct.pos=vt,!0)},st("已移动","Moved"));return}const[pt,xt]=K.object.parent.userData.handle||K.object.userData.plot;if(S&&pt===0)return $(xt);S=!1,M=pt,p=xt,nt(),ct()}function rt(){const X=new Date().toDateString();if(!h.plots[0].some(Boolean)||h.daily===X||!l().length)return;const K=l()[0].name,pt=Wi(xt=>xt.daily===X||!xt.plots[0].some(Boolean)?!1:(xt.daily=X,xt.bag[1]++,xt.bag[2]++,!0));pt?(h=pt,nt(),L(De(K)+st("分享星果，送来今日礼物 · 月露 +1 · 星砂 +1"," shared star fruit. Daily gift · Dew +1 · Dust +1"))):pt===!1&&L(E)}function Z(X,K){const pt=Math.floor((X-Rt)/6e3)%4;if(pt===3)return;const xt=h.plots[pt],yt=xt.flatMap((Ct,Zt)=>Ct?[Zt]:[]);if(!yt.length)return;const lt=yt[(pt===2?Math.floor(K/2):K)%yt.length],[Lt,vt]=vr(h,pt,lt),At=(xt[lt].angle||0)*Math.PI/4;return pt===0?[Lt+Math.sin(At)*1.1+(K%2?1:-1)*.42,.6,vt+Math.cos(At)*1.1]:[Lt+(K%2?1:-1)*(.47+.2*Math.floor(K/2)),pt===0?.62:1.3,vt+(pt===0?1.03:.35)]}function mt(X,K){if(J.active||y>=0)return;const pt=Math.floor(X/1e3);if(pt===T)return;T=pt;const xt=X-Rt,yt=l().map(At=>At.name),lt=Math.floor(xt/6e3)%4;if(!K&&yt.length&&xt%6e3>1900&&lt<3){const At=h.plots[1].findIndex(Ct=>Ct&&!Ct.tended&&!ai(Ct));if(lt===1&&At>=0&&Et(Ct=>pl(Ct,1,At,"tend"),De(yt[0])+st("帮花圃浇了水。"," watered the garden.")),!(lt===0&&xt<24e3&&qr(h)===1)&&!h.events.some(Ct=>Ct.which===lt)&&h.plots[lt].some(Ct=>Ct&&(lt!==1||ai(Ct)))&&(lt!==2||yt.length>=2)){const Ct=Yr[lt];Et(Zt=>ju(Zt,lt,yt),"✧ "+st(Ct[0],Ct[1])+" · "+st(Ct[2],Ct[3])+" +"+vi(Ct[4]))}}v!==h.plots[1].map(At=>+ai(At)).join("")&&(ct(),nt());const Lt=m.querySelector("#growing"),vt=h.plots[1][p];Lt&&vt&&!ai(vt)&&(Lt.textContent=Lt.textContent.replace(/\d+ s/,Math.ceil((vt.due-Date.now())/1e3)+" s"))}return{target:Z,update:mt,tap:Q,feast:rt,drag:J,move(X){J.move(X,h)},refresh(X){h=X,nt()},get editing(){return g()},get inside(){return y},get walking(){return S},get radius(){return $u(h)},get plots(){return h.plots},get cabin(){return h.plots[0][y]},walk(){S=!S,M=-1,nt(),ct()},blocked(X,K){return h.plots[0].some((pt,xt)=>{if(!pt)return!1;const[yt,lt]=vr(h,0,xt);return Math.hypot(X-yt,K-lt)<.88})}}}function Eo(i,t,e,n,s){let r=7;for(const h of i)r=r*31+h.charCodeAt(0)>>>0;const a=new Ie;t.add(a);const o=new Jt().setHSL(r%360/360,.83,.73),l=s.form;l&&o.lerp(new Jt(l.color),.72);const c=new an({color:o,emissive:o,emissiveIntensity:.47,roughness:.18}),u=new Re({color:16770471}),f=new Re({color:1188675}),d=new Ke(1,14,10);function m(h,x,T,v,y,S,g,b=d){const D=new ue(b,h);return D.position.set(x,T,v),D.scale.set(y,S,g),a.add(D),D}m(c,0,0,0,.155,.142,.14);const _=[];for(const h of[-1,1])m(f,h*.054,0,.13,.013,.023,.012),_.push(m(u,h*.182,.035,-.022,.111,.035,.046)),/狐|猫|兔|狗|鹿/.test(i)&&(m(c,h*.095,.128,0,.062,/兔/.test(i)?.225:.124,.055,new Gn(1,1,6)).rotation.z=-h*.24);m(u,0,.238,0,1,1,1,new Ue(.12,.009,6,26)).rotation.x=1.3;const M=new Ie;if(a.add(M),l){const h=new Me(1);for(let x=0;x<6;x++){const T=x*Math.PI/3;if(l.id==="wind"){const v=x%2?1:-1,y=Math.floor(x/2);m(c,v*(.26-y*.025),.1-y*.06,-.04,.165-y*.02,.028,.03,h).rotation.z=v*(.65-y*.32)}else{const v=l.id==="bloom",y=m(x%2?u:c,Math.cos(T)*.19,v?.22:Math.sin(T)*.24,v?Math.sin(T)*.19:-.08,.04,v?.074:.038,.035,h);M.add(y)}}l.id==="moon"&&M.add(m(u,0,0,-.08,1,1,1,new Ue(.24,.007,5,32))),s.master&&m(u,0,.36,0,.05,.085,.05,h)}if(n(a,o,1.24,0,.67),!e)return a;const p=e.register(a,i);return p.spirit=!0,(h,x,T,v,y,S=1)=>{const g=S*(innerWidth<620?.48:1.28);a.position.set(h.x+g*Math.cos(x)-2.15*Math.sin(x),h.y+.36+.09*Math.sin(T*2),h.z-g*Math.sin(x)-2.15*Math.cos(x)),v&&a.position.lerp(y,.22),c.emissiveIntensity=v?1.2+.4*Math.sin(T*7):.47,M.rotation[(l==null?void 0:l.id)==="moon"?"z":"y"]=T*.7,a.rotation.y=x-S*.22,_.forEach((b,D)=>b.rotation.z=(D?1:-1)*(.45+.53*Math.sin(T*6)))}}function m_(i,t,e,n,s,r,a,o,l,c,u){const f=new ko,d=new qe(42,1,.1,80);f.background=new Jt(1381440),f.fog=new Ls(3154003,.036),f.add(new Qo(16772863,8939770,2));const m=new Br(16772016,2.3);m.position.set(-4,7,4),f.add(m);const _=(Z,mt,X,K,pt,xt=!1)=>{const yt=new ue(Z,xt?new Re({color:mt}):new an({color:mt}));return yt.position.set(X,K,pt),f.add(yt),yt},M=(Z,mt,X)=>_(new Ne(Z,Z*.92,.22,64),X,0,mt,0),p=(Z,mt,X,K,pt,xt)=>_(new Ke(Z,20,12),mt,X,K,pt,xt),h=16766615;M(4.4,-.32,5720451),M(4.3,-.15,3372407);for(const Z of[1.05,4.29])_(new Ue(Z,.035,6,80),h,0,.01,0,!0).rotation.x=Math.PI/2;const x=[f.children[2],f.children[3],f.children[5]];M(1,.01,3775424);const T=p(1.12,16770748,0,3,-5,!0);e(T,h,7,0,.88);for(const Z of[1.45,1.58])_(new Ue(Z,.014,6,80),h,0,3,-5,!0);for(const Z of f.children.slice(f.children.indexOf(T)))Z.userData.celestial=!0;const v=n(f,950,9,8,16769195,.08);for(let Z=0;Z<13;Z++){const mt=Z*.31-.3,X=Math.cos(mt)*3.82,K=-Math.sin(mt)*3.82,pt=.6+Z*7%5*.19;_(new Ne(.045,.11,pt),7753847,X,pt/2,K),p(.55,Z%2?9788065:3438978,X,pt,K).scale.y=1.3,p(.34,14323112,X-.28,pt+.32,K+.15)}const y=f.children.slice(f.children.indexOf(v)+1),S=p(.15,16756067,0,.65,0,!0);e(S,h,1.7,0,.95);for(let Z=0;Z<8;Z++){const mt=Z*Math.PI/4,X=p(.15,16754887,.38*Math.sin(mt),.29,.38*Math.cos(mt));X.scale.set(.85,.45,1.85),X.rotation.order="YXZ",X.rotation.y=mt,X.rotation.x=-.28}const g=new Or(new Me(.065),new Re,160);f.add(g);for(let Z=0;Z<g.count;Z++){const mt=3.15+.88*Math.abs(Math.sin(Z*7));g.setMatrixAt(Z,new de().makeTranslation(mt*Math.cos(Z*2.4),.1+.09*Math.sin(Z),mt*Math.sin(Z*2.4))),g.setColorAt(Z,new Jt([16756703,16769689,9108462][Z%3]))}const b=f.children.slice(2);x.push(g);const D=document.createElement("div");D.id="haven",D.innerHTML='<h2>✧　月湾家园　✧</h2><div></div><section style="position:static;transform:none"><p aria-live="polite"></p><button>召集</button><button>星契组队</button><button>下一组</button><button>回馆</button></section>',i.append(D);const[E,L,N,C]=D.querySelectorAll("button"),k=D.querySelector("p"),O=Ic(),F=Nc(O),z=[...new Set([...F,...Object.keys(O.friends).filter(Z=>di(Z,O).unlocked)])];let J=0,I=[],$=0;const dt=Z=>Z.traverse(mt=>{var X,K;mt.isInstancedMesh&&mt.dispose(),(X=mt.geometry)==null||X.dispose(),(K=mt.material)==null||K.dispose()});function _t(){for(const mt of I)f.remove(mt),dt(mt);I=z.slice(J,J+6).map(mt=>{const X=Eo(mt,f,null,e,di(mt,O));return X.name=mt,X.scale.setScalar(2.3),X});const Z=Da(F,O);D.querySelector("div").textContent=z.length+" 位居民　"+(Z?F.join(" × ")+" · "+Z.rank:"轻触星灵，听听它的心事"),k.textContent=I.length?I.map(mt=>mt.name).join("　"):"在两场梦里结识同一位伙伴，积累 5 ♥ 后入住",N.hidden=z.length<=6,E.hidden=!I.length,Mr(D)}_t();const Et=p_({ui:D,note:k,world:f,make:_,orb:p,glow:e,dispose:dt,ping:r,pets:()=>I,routeWeek:u}),nt=f_({world:f,cam:d,ui:D,room:i,keys:o,joy:l,reset:c,garden:Et,sun:m,stars:v,still:s,terrain:b,rim:x,woods:y,moon:T,make:_,note:k}),ct=h_({ui:D,garden:Et,world:f,names:z,ping:r,reset:c,still:s,note:k});N.onclick=()=>{J=J+6>=z.length?0:J+6,_t()},E.onclick=()=>{$=performance.now()+6500,r(784),k.textContent=I.map(Z=>Z.name).join("、")+"围在月泉边分享星果。",Mr(k),Et.feast()},L.onclick=()=>{a(),eh()},C.onclick=a;const Rt=new bu,Q=new q;function rt(Z){return Rt.setFromCamera(new Ft(Z.clientX/innerWidth*2-1,1-Z.clientY/innerHeight*2),d),Rt}return{start(Z){var mt;Et.walking||(mt=Et.drag)==null||mt.start(rt(Z),Et.inside)},move(Z,mt,X,K){var pt;Et.walking?nt.look(mt,X):K>=6&&((pt=Et.move)==null||pt.call(Et,rt(Z)))},finish(Z){var mt;(mt=Et.drag)==null||mt.finish(Z)},tap(Z){if(Rt.setFromCamera(new Ft(Z.clientX/innerWidth*2-1,1-Z.clientY/innerHeight*2),d),Et.editing&&Et.inside<0)return Et.tap(Rt);const mt=Rt.intersectObjects(I,!0)[0];if(!mt)return ct.tap(Rt)||Et.tap(Rt);let X=mt.object;for(;X.parent!==f;)X=X.parent;X.userData.happy=performance.now()+2e3,r(660);const K=I.find(xt=>xt!==X),pt=K&&Da([X.name,K.name],O);k.textContent=pt!=null&&pt.count?X.name+"「和"+K.name+"一起走过 "+pt.count+" 场梦了。下次去"+pt.site+"吧！」":X.name+"「"+di(X.name,O).voice+"」",Mr(k),(Et.inside>=0||Et.walking)&&(k.textContent=De(X.name)+" · "+nt.activity(I.indexOf(X),performance.now())),K&&(K.userData.happy=performance.now()+1500)},frame(Z){ct.update(),ct.active||Et.update(Z,Z<$),nt.frame(Z);const mt=s?0:Z*.001;S.position.y=.64+.08*Math.sin(mt*2),S.scale.setScalar(Z<$?1.8:1),v.rotation.y=mt*.035,I.forEach((X,K)=>{const pt=Z<$&&Et.inside<0,xt=Z<X.userData.happy,yt=K*6.283/I.length+1.57+mt*.36,lt=(mt+K*.28)%24,Lt=lt>18&&!pt,vt=lt>11&&!Lt&&!pt,At=Lt?(K%2?2:-2)+(Math.floor(K/2)-1)*.55:vt?K%2?.57:-.57:Math.sin(yt)*(pt?1.28:2.32),Ct=Lt?-.72+Math.floor(K/2)*.44:vt?1.7-Math.floor(K/2)*1.48:Math.cos(yt)*(pt?1.28:2),Zt=(Lt?.42:1.02)+(xt?.65:0)+Math.sin(mt*(vt?6:2)+K)*.12,bt=!pt&&(ct.target(X.name,Z)||nt.routine(K,Z)||Et.target(Z,K));X.scale.setScalar(Et.inside>=0?1.57:2.3),bt&&Et.inside>=0&&(bt[0]=Rs.clamp(bt[0],-2.6,2.6),bt[2]=Rs.clamp(bt[2],-2.6,2.6)),X.position.lerp(bt?Q.set(bt[0],bt[1]+(xt?.65:0)+Math.sin(mt*2)*.08,bt[2]):Q.set(At,Zt,Ct),s||!X.userData.ready?1:.055),X.userData.ready=!0,X.rotation.y=vt||pt?-Math.sign(At)*1.12:Math.sin(yt)*.36,bt&&(X.rotation.y=K%2?-1:1),X.rotation.z=(bt?bt[1]<1:Lt)?1.02:Math.sin(mt*3+K)*.13}),t.render(f,d)},dispose(){ct.dispose(),nt.dispose(),dt(f),D.remove()}}}function g_(i,t,e,n){const s=document.createElement("div");s.id="quest",s.innerHTML='<div class="chapter"></div><button id="journey"></button><div id="choice" hidden><button>Keep</button><button>Release</button></div><div id="reply" role="status"></div>',i.append(s);const[r,a,o,l]=s.children,c=document.createElement("div");c.id="seal";const u=document.createElement("div");c.append(u);for(const p of t.symbols){const h=document.createElement("button");h.textContent=p,h.onclick=()=>{t.rune(p,e),M()},c.append(h)}const f=document.createElement("button");f.id="cast",f.onclick=()=>{n(),t.cast(e),M()},l.before(c,f);const d=(p,h)=>{h=De(h),p.textContent!==h&&(p.textContent=h)},m=document.createElement("div");m.id="conversation",m.setAttribute("role","dialog"),i.append(m),m.hidden=!0;let _=null;const M=()=>{var T,v,y;const p=t.talk.current;if(p!==_&&(_=p,m.hidden=!p,i.classList.toggle("talking",!!p),m.replaceChildren(),p)){n(),t.stop();const S=document.createElement("strong"),g=document.createElement("p");S.textContent="✧　"+p.name+(p.rank?"　"+p.rank:""),g.textContent=p.line,m.append(S,g),p.options.forEach(([b],D)=>{const E=document.createElement("button");E.textContent=b,E.onclick=()=>{t.talk.current===p&&(e(620+D*100),t.talk.choose(D),M())},m.append(E)}),Mr(m),m.scrollTop=0,m.querySelector("button").focus({preventScroll:!0})}if(p)return;const h=t.step;d(r,"✧ "+t.title+"　"+Math.min(t.index+1,t.steps.length)+" / "+t.steps.length);const x=t.talk.partner;if(f.hidden=!x||!h||t.nearby&&!t.locked||!t.locked&&t.guide,f.hidden||d(f,t.talk.pair?"♢ "+t.talk.pair.names.join(" × ")+" · "+(t.talk.pair.count>=3?"三术合一":t.talk.pair.name):"✧ "+t.talk.visitor+" · "+(t.locked?((T=x.form)==null?void 0:T.id)==="moon"?"月读解印":"点亮一纹":((v=x.form)==null?void 0:v.id)==="wind"?"乘风追踪":((y=x.form)==null?void 0:y.id)==="bloom"?"花域寻踪":"星术引路")),c.hidden=!t.locked,t.locked&&d(u,"Tap in order　"+t.code.map((S,g)=>g<t.progress?"✓":S).join("  ")),a.hidden=!h||t.locked,o.hidden=!!h||!!t.answer,h){const S=h.prompt;d(a,t.nearby?"✦ "+S+" · Act":t.guide?"Stop · "+S:"Go to "+h.label+"　"+t.distance),a.classList.toggle("ready",t.nearby)}d(l,t.message||(!h&&!t.answer?"Where should the starlight go?":"")),s.hidden=!!t.answer&&!t.message};return a.onclick=()=>{n(),t.act(e),M()},o.children[0].onclick=()=>{t.finish("keep",e),M()},o.children[1].onclick=()=>{t.finish("release",e),M()},{update:M,activate:()=>{a.hidden||a.click()}}}const __=/小魔女|魔法师|巫师|女巫|星术师|王子|公主|女王|国王|小精灵|精灵|旅人|探险家|水手|妈妈|爸爸|奶奶|爷爷|朋友|同学|姐姐|妹妹|哥哥|弟弟|陌生人|小女孩|小男孩|老师|外婆|外公|伙伴|小孩|孩子/g,x_=/[黑白橙橘金灰]?(?:色的?|小)?(?:狐狸|猫咪|猫(?!头鹰)|狗狗|狗|兔子|兔)/g,v_=/猫头鹰|夜枭|白鹿|小鹿|梅花鹿|鹿|鲸鱼|鲸|海豚/g,M_=/跳舞|起舞|旋转|挥手|招手|奔跑|跑步|追赶|追逐|逃跑|跳跃|蹦跳|跳起来|鞠躬|低头|哭泣|哭了|睡着|睡觉|打盹|躲藏|带路|跟随|点头|唱歌|飞翔|飞舞|飞行|飞起来/g,S_=/(?:没有|并没有|并未|并不|不会|没|别|不再|从未|不是|不想|不敢|无法|不能|不)(?:一只|一个|在|再|任何|看到|看见|正在|了|地)*$/,wo=i=>{var t;return((t=i.match(/猫头鹰|狐狸|猫|狗|兔|鹿|鲸|海豚/))==null?void 0:t[0])||i};function y_(i){var M,p;const t=i.replace(/(?:没有|没|并无|不存在|未曾)(?:看见|看到|遇到|遇见|出现)?(?:一只|一个|任何|了)?(?:猫头鹰|白鹿|小鹿|鹿|白狐狸|狐狸|小猫|猫|狗|兔子|鲸鱼|灯塔|城堡|木屋|神社|下雨|下雪|妈妈|爸爸|妹妹|哥哥)/g,""),e=[...new Set(t.match(__)||[])].slice(0,4),n=[...new Set(t.match(x_)||[])].slice(0,3),s=[...e,...n,...t.match(v_)||[]].sort((h,x)=>x.length-h.length),r=new RegExp([...s,"我们","我","她","他","它"].join("|"),"g"),a=new Map;let o=[],l,c;for(const h of t.split(/[，。！？、；,!?\n]|然后|接着|后来|最后|随后/)){const x=[...h.matchAll(r),...h.matchAll(M_)].sort((v,y)=>v.index-y.index);let T=-1;for(const v of x){const y=v[0],S=h.slice(0,v.index);if(!S_.test(S))if(s.includes(y)||/^(我|我们|他|她|它)$/.test(y)){let g=y;if(y==="它"&&(g=c),(y==="他"||y==="她")&&(g=l),e.includes(g)?l=g:s.includes(g)&&(c=g),y==="我们"){o=e;continue}if(!g)continue;o=T>=0&&/^(和|与|跟|还有)$/.test(h.slice(T,v.index))?[...o,g]:[g],T=v.index+y.length}else for(const g of o){if(g==="我")continue;const b=wo(g);a.has(b)||a.set(b,[]),a.get(b).push(y)}}}const u=/丢失|遗失|弄丢|丢了|找不到|寻找|找回|搜寻|藏着|藏起/.test(t),f=/迷路|受伤|走散|被困|害怕|哭泣|救出|救了|救下/.test(t),d=(M=t.match(/钥匙|项链|花束|戒指|贝壳|羽毛|信封|[一封]信(?!号)|宝石|星星|月亮|灯笼|提灯|愿灯|水晶|铃铛|蝴蝶|花瓣/))==null?void 0:M[0],m=d!=null&&d.endsWith("信")?"信笺":d||(f?"暖光":"星砂"),_=(p=t.match(/(?:交给|还给|送给|递给|送到|给了)(?:了)?([^，。！？]{1,12})/))==null?void 0:p[1];return{text:t,people:e,animals:n,actions:a,action:h=>{var x;return((x=a.get(wo(h)))==null?void 0:x.join(" "))||""},lost:u,rescue:f,item:m,gift:d,recipient:_}}const Aa={星角鹿:/白鹿|小鹿|鹿/,月光猫头鹰:/猫头鹰|夜枭/,星鲸:/鲸鱼|鲸|海豚|鱼/,朱砂鸟居:/神社|鸟居|古寺|寺庙|樱花/,引航灯塔:/灯塔|海岸|海边|海岛|航海/,松林小屋:/木屋|雪夜|雪村|小屋|山村|风车/,星塔:/城堡|宫殿|塔楼|城市|小镇/,愿灯:/提灯|灯笼|愿灯|一盏/,星瓶:/星瓶|花瓶|魔法瓶/};function b_(i,t,e){var M,p;const{text:n,item:s,lost:r,rescue:a,recipient:o}=i,l=[],c=[],u=new Set;for(const h of t){const{name:x}=h;if(u.has(x))continue;u.add(x);const T=n.search(Aa[x]||x);if(T<0)continue;const v=/鸟居|灯塔|小屋|星塔|愿灯|星瓶/.test(x),y=x==="松林小屋"?((M=n.match(/小屋|木屋|风车/))==null?void 0:M[0])||"木屋":x==="引航灯塔"?"灯塔":x==="朱砂鸟居"?n.includes("神社")?"神社":"鸟居":Aa[x]?n.match(Aa[x])[0]:x,S=i.action(x),g=v?/灯|塔/.test(x)?"点亮":y==="风车"?"转动":/小屋/.test(x)?"敲门":"唤醒":a?"安抚":/睡/.test(S)?"轻唤":/跳舞|起舞/.test(S)?"共舞":/挥手|招手/.test(S)?"挥手":"结伴",b={at:T,target:h,label:y,verb:g,kind:v?"place":"meet"};(v?c:l).push(b)}l.sort((h,x)=>h.at-x.at),c.sort((h,x)=>h.at-x.at);const f=o&&l.find(h=>o.includes(h.label)||o.includes(wo(h.label))),d=l.filter(h=>h!==f).slice(0,2),m={kind:"collect",label:s,verb:r?"找回":"拾取",at:i.gift?n.indexOf(i.gift):1/0};if(d.push(m),c.length&&d.push(...c.slice(0,2)),d.sort((h,x)=>h.at-x.at),a&&c.length&&l.length&&!f){const h=c[c.length-1],x=d.indexOf(h);x>=0&&d.splice(x,1),d.push({...h,verb:"护送至"})}f?d.push({...f,kind:"give",verb:"交给"}):r&&l.length&&!a&&d.push({...l[0],kind:"give",verb:"归还"}),(d.length===1||s==="钥匙"||e||/穿过|追逐|带路|跟着|逃离/.test(n))&&d.splice(d.at(-1).kind==="give"?d.length-1:d.length,0,{kind:"cross",label:e?"云上星环":"回声之门",verb:s==="钥匙"?"解锁":"穿过"});const _=f?s+"的归途":a?"迷途相遇":r?"失落的"+s:e?"逐风之旅":c.length?c[0].label+"之约":l.length?l[0].label+"的邀请":"拾光之旅";for(const h of d){const{verb:x,label:T}=h;h.prompt={归还:"把"+s+"还给"+T,共舞:"与"+T+"共舞",结伴:"邀请"+T+"同行",挥手:"向"+T+"挥手",敲门:"敲响"+T+"的门",护送至:"护送"+((p=l[0])==null?void 0:p.label)+"到"+T}[x]||x+T}return{title:_,steps:d}}function E_(i,t,e){var z,J;const{text:n,item:s}=t,a=((z=e.find(I=>I.kind==="place"))==null?void 0:z.label)||(/海|鲸/.test(n)?"潮汐深处":/森林|树/.test(n)?"林间":"夜空"),[o,l,c]=/雪|冬/.test(n)?["雪中火种","积雪下面，有一团火一直没有熄灭。","❄"]:/海|船|鲸/.test(n)?["潮汐贝壳","退潮的时候，有只贝壳叫了你的名字。","≈"]:/花|神社|鹿/.test(n)?["月下花种","有一颗种子只在月光下发芽。","❀"]:["迷途星核","有颗星星一直找不到回家的路。","✦"],u=((J=e.find(I=>I.kind==="meet"||I.kind==="give"))==null?void 0:J.label)||"守梦人";function f(I){return/狐/.test(I)?"嘘，听听我尾巴上的铃声。":/鹿/.test(I)?"我角上的光，能照见藏起来的路。":/猫头鹰/.test(I)?"咕，我在树梢看见了另一条路。":/猫/.test(I)?"喵，月亮把秘密藏在了爪印里。":/狗/.test(I)?"汪！我闻到一条熟悉的小路。":/兔/.test(I)?"我的耳朵听见了地下的回声。":/鲸/.test(I)?"跟着我的歌声，别怕深水。":/奶奶|外婆|妈妈/.test(I)?"慢些走，我还记得你小时候的愿望。":/妹妹|弟弟/.test(I)?"你终于来了！我想给你看个秘密。":"我在"+a+"等你很久了。"}const d=t.rescue?"我一路走到这里，却找不到回去的路。":t.lost?"我知道"+s+"掉在哪里了。":/伤心|难过|孤独|哭/.test(n)?"你不用一个人走完这段路。":"你也听见那阵回声了吗？",m=e.find(I=>["meet","give"].includes(I.kind))||e[0],_=[],M=new Set,p=nh(i),h=p?Da(Nc()):null,x=e.filter(I=>I.kind==="meet"||I.kind==="give").map(I=>I.label).find(I=>{var $;return($=Kr(i,I))==null?void 0:$.memories.some(dt=>dt.id!==i.id)}),T=p||x,v=T&&Kr(i,T),y=v==null?void 0:v.memories.find(I=>I.id!==i.id),S=p?v:null,g=S==null?void 0:S.form,b=p&&y;function D(I,$){const dt=Kr(i,I);return dt?dt.line+" "+$:$}let E="direct",L=null;function N(I,$,dt){const _t=di(I);L={name:I,line:$,options:dt,rank:i.id==="SKY"||I==="守梦人"?"":_t.rank+" ♥ "+_t.score}}function C(I,$){const dt=I.label;if(I===m)N(u,D(u,f(u)+d),[["一起继续走",$],["问起另一条路",()=>{N(u,l+" 如果绕道去找它，你愿意吗？",[["去找"+o,()=>{E="detour",e.splice(e.indexOf(I)+1,0,{kind:"secret",label:o,verb:"探查",prompt:"探查"+o}),$()}],["先完成约定",$]])}]]),y&&L.options.push([b?"✦ 与"+T+"缔结星契":"✧ 追寻"+T+"的旧梦",()=>{N(T,v.line+" 那场梦留下了一盏灯。我们把它带来吧。",[["接起两场梦",()=>{E=b?"pact":"memory",e.splice(e.indexOf(I)+1,0,{kind:"beacon",label:"旧梦之灯",prompt:"唤回《"+y.title+"》",memory:!0}),$()}],["留在此刻",$]])}]),g&&L.options.push(["✦ "+T+" · "+g.site,()=>{e.splice(e.indexOf(I)+1,0,{kind:"beacon",trial:!0,label:g.site,prompt:"与"+T+"探查"+g.site}),$()}]),h!=null&&h.count&&L.options.push(["♢ 双人秘境 · "+h.site,()=>{e.splice(e.indexOf(I)+1,0,{kind:"beacon",duo:!0,label:h.site,prompt:h.action}),$()}]);else if(I.duo)N(p,h.line,[["听听"+h.names[1]+"的想法",()=>N(h.names[1],h.reply,[[h.action,()=>{E="duet",$()}],["留待下次",$]])]]);else if(I.trial){const _t=()=>N(T,S.voice+" 《"+y.title+"》的光落在这里。"+g.story,[[g.answers[0],()=>{E="trial",$()}],[g.answers[1],()=>N(T,"光慢慢暗了下去。要不要再试一次？",[["再试一次",_t],["让它安睡",$]])]]);_t()}else if(I.memory)N(T,(y.gift?"你送的"+y.gift:"那束星光")+"还在。要把它带到下一场梦吗？",[["一起守护它",$],["把光送回过去",()=>{E=b?"homecoming":"echo",$()}]]);else if(I.kind==="secret")N(u,"它在你手心里发亮。你想把这点光留给谁？",[["送给"+u,()=>{E="bond",ps(i,u,"gift",o),$()}],["让它照亮"+a,()=>{E="beacon",e.splice(e.indexOf(I)+1,0,{kind:"beacon",label:"许愿台",prompt:"在许愿台点灯"}),$()}]]);else if(I.kind==="meet"||I.kind==="give"){const _t=I.kind==="give";N(dt,_t?"这是给我的"+s+"吗？我还以为再也见不到它了。":f(dt)+"要我陪你走一段吗？",[[_t?"把它交给你":"请跟我来",$],["说起"+u,()=>N(dt,(E==="bond"?"我认得那束光。":"原来你们遇见了。")+"我会在这里留一盏灯。",[["点亮约定之灯",()=>{e.splice(e.indexOf(I)+1,0,{kind:"beacon",label:"约定之灯",prompt:"点亮约定之灯"}),$()}]])]])}else $()}function k(I,$){L||N(I,D(I,f(I)),[["下一步去哪儿？",()=>N(I,$?"去找"+$.label+"吧。青色星芒会指路。":"你的故事已经走到尽头，下次也许会不同。",[["谢谢你",()=>{}]])],["晚点见",()=>{}]])}function O(I){const $=L==null?void 0:L.options[I];if(!$)return;const dt=sh(L.name);ps(i,dt,"choice",$[0]),L.main&&M.add(dt),L.main&&_.push(L.name+" · "+$[0]),L=null,$[1]()}function F(I){if(E==="duet")return{named:h.ends[I?0:1],ending:h.names.join("和")+"在"+h.site+"一同"+h.action+"。"+(I?"你把这段回忆带回了伙伴家园。":"它化作星光，为后来的人指路。"),choices:_.slice()};if(E==="trial")return{named:(S.master?"星耀 · ":"")+g.ending[I?0:1],ending:T+"与你唤醒了"+g.site+"。"+g.result[I?0:1]+(S.master?" 从此，两场梦之间多了一扇只有你们能打开的星门。":""),choices:_.slice()};if(y&&["memory","pact","homecoming","echo"].includes(E))return{named:{memory:["昨日来信","隔梦相望"],echo:["回声邮局","逆流的星"],pact:["双梦守望者","并翼星河"],homecoming:["归途灯塔","穿梦信使"]}[E][I?0:1],ending:T+(["homecoming","echo"].includes(E)?"把灯送回了《"+y.title+"》。":"把《"+y.title+"》的灯带到了这里。")+(I?"两场梦在瓶中相连。":"天上多了一道星桥。"),choices:_.slice(),source:y.id};const $=E==="bond"?I?"掌心的约定":"两颗同行星":E==="beacon"?I?"不灭的灯":"星河归途":I?"瓶底留光":"夜空来信",dt=E==="bond"?u+"收下了"+o+"，"+(I?"把一半光藏进了你的口袋。":"你们的影子化作并肩的双星。"):E==="beacon"?a+(I?"从此有了一盏永不熄灭的灯。":"亮起了一条通向银河的小路。"):u+(I?"在瓶底留下一枚印记。":"抬头看着光点飞回星空。");return{named:$,ending:dt,choices:_.slice()}}return{visitor:p,pair:h,partner:S,complete(I){var dt;const $=[];if(p&&M.add(p),h){M.add(h.names[1]);const _t=ih(h,i);$.push(_t?"双人同行 "+_t+" 场 · "+h.site:"小队羁绊未保存")}for(const _t of M){if(_t==="守梦人"||i.id==="SKY")continue;if(!ps(i,_t,"finish",I.named)){$.push("羁绊未保存");continue}const Et=di(_t);$.push(_t+" ♥ "+Et.score+(Et.unlocked?_t===p||_t===(h==null?void 0:h.names[1])?" · "+Et.stage+(((dt=Et.form)==null?void 0:dt.name)||""):" · 可邀请同行":""))}return $.join("　")},get current(){return L},get branch(){return E},sign:c,begin(I,$){C(I,$),L&&I!==m&&["give","meet"].includes(I.kind)&&(L.line=D(L.name,L.line)),L&&(L.main=!0)},chat:k,choose(I){const $=L==null?void 0:L.main;O(I),$&&L&&(L.main=!0)},ending:F}}const hs=Math.PI*2;function w_({d:i,story:t,art:e,scene:n,group:s,put:r,shape:a,glow:o,sparks:l,heights:c,flying:u,gold:f,white:d,burst:m}){const{title:_,steps:M}=b_(t,e.targets,u),p=E_(i,t,M),h=p.visitor?Eo(p.visitor,n,e,o,p.partner):null,x=p.pair,T=x==null?void 0:x.names[1],v=T&&di(T),y=T&&Eo(T,n,e,o,v),S=(Y,ft)=>{var B,W,G;return((W=(B=p.partner)==null?void 0:B.form)==null?void 0:W.id)===Y||((G=v==null?void 0:v.form)==null?void 0:G.id)===Y||(x==null?void 0:x.index)===ft||(x==null?void 0:x.count)>=3},g=S("wind",0),b=S("moon",1),D=S("bloom",2);let E=null;function L(Y){if(!(!h||!V()||p.current)){if(E=V(),ps(i,p.visitor,"skill",!0),T&&ps(i,T,"skill",!0),Y(880),wt){const ft=b?Xt.length:1;for(let B=0;B<ft&&wt;B++)Ht(Xt[Yt],Y);return}Zt=!yt,Lt=x?x.names.join(" × ")+" · "+x.name+" · "+(x.count>=3?"三术合一":x.power):p.visitor+"「"+p.partner.voice+"」",vt=At+2300}}const N=new Re({color:8911615}),C=s(n),k=s(n),O=s(n),F=(Y,ft,B,W)=>r(Y,new ue(new Ue(ft,B,6,40),W)),z=new Me(1),J=new Wn,{item:I}=t;if(I==="钥匙"){F(C,.16,.037,f).position.y=.2,a(C,J,f,0,-.16,0,.052,.46,.052);for(const Y of[-.34,-.21])a(C,J,f,.078,Y,0,.15,.044,.052);C.rotation.z=-.54}else if(/信/.test(I)){a(C,J,d,0,0,0,.65,.4,.06);for(const Y of[-1,1])a(C,J,f,Y*.152,.082,.04,.364,.019,.014).rotation.z=Y*.58;a(C,z,N,0,0,.06,.091)}else if(/星|光|砂/.test(I))for(let Y=0;Y<5;Y++){const ft=hs*Y/5;a(C,z,f,.149*Math.sin(ft),.149*Math.cos(ft),0,.14,.24,.116).rotation.z=-ft}else if(/花|蝶|贝壳|羽毛/.test(I)){const Y=new Re({color:16759271});for(let ft=0;ft<7;ft++){const B=hs*ft/7;a(C,z,Y,.15*Math.sin(B),.15*Math.cos(B),0,.109,.192,.074).rotation.z=-B}a(C,z,f,0,0,.07,.133)}else F(C,.31,.019,f),a(C,z,N,0,0,0,.18,.28,.18);o(C,5372666,1.83,0,.94),F(k,1.46,.037,N),F(k,1.56,.018,f);for(let Y=0;Y<10;Y++){const ft=hs*Y/10;a(k,z,d,Math.sin(ft)*1.51,Math.cos(ft)*1.51,0,.064,.143,.064).rotation.z=-ft}const $=a(O,z,N,0,.35,0,.12,.24,.12);o(O,6160375,1.4,.35,.91),F(O,.42,.017,N).rotation.x=Math.PI/2;let dt=123;for(const Y of i.id+i.text)dt=Math.imul(dt,31)+Y.codePointAt(0)>>>0;const _t=()=>(dt=Math.imul(dt,1664525)+1013904223>>>0)/4294967296,Et=l(n,165,2.25,4.5,10027007,.14,_t);Et.visible=!1;const nt=_t()>.5?1:-1;C.position.set(nt*(1.1+_t()*1.45),0,-3-_t()*5),k.position.set(-nt*(1.3+_t()*1.3),0,-8-_t()*4),k.rotation.y=nt*.22;const ct=(Y,ft)=>u?ft:c(Y.x,Y.z)+1.42,Rt=ct(C.position,6+_t()*3);k.position.y=ct(k.position,8+_t()*4);const Q=s(n),rt=s(Q),Z=new Re({color:16750543});for(let Y=0;Y<8;Y++){const ft=Y*hs/8;a(rt,z,Y%2?Z:f,.27*Math.sin(ft),.27*Math.cos(ft),0,.125,.29,.093).rotation.z=-ft}o(rt,16751324,2.5,0,.89);const mt=s(Q);F(mt,.39,.024,f),a(mt,z,d,0,0,0,.22,.46,.22),o(mt,16764528,3,0,.93);const X=new q,K=new q,pt=new q;let xt=0,yt=!1,lt="",Lt="",vt=0,At=0,Ct,Zt=!1,bt=0;const Pt=new q,V=()=>M[xt],se=["☾","✦","❀"],Xt=Array.from({length:3},()=>se[Math.floor(_t()*3)]);let Yt=0,wt=!1;const Qt=s(k);F(Qt,.62,.043,f),a(Qt,new Ke(.174,20,12),f,0,.12,0,1),a(Qt,J,f,0,-.11,0,.16,.41,.13),Qt.visible=I==="钥匙";function Ht(Y,ft){if(!(!wt||!yt)){if(Y!==Xt[Yt]){if(D&&E===V()){Lt="花冠护住了已点亮的星纹",vt=At+1800,ft(440);return}Yt=0,Lt="星纹熄灭了，按顺序再试一次",vt=At+1600,ft(262);return}Yt++,ft(540+Yt*112),Lt="",vt=0,Yt===Xt.length&&(wt=!1,Qt.visible=!1,qt(ft))}}function qt(Y){const ft=V();if(!(!ft||p.current)){if(!yt){Zt=!Zt;return}if(Zt=!1,ft.kind==="cross"&&I==="钥匙"&&Yt<Xt.length){wt=!0,Lt="",vt=0;return}p.begin(ft,()=>P(ft,Y))}}function P(Y,ft){const B=Y.target;B&&(B.reaction=At+2250),Y.kind==="meet"?(Ct&&Ct!==B&&(Ct.arrived=Pt.clone()),Ct=B,Pt.copy(B.p.position),Lt=Y.verb==="安抚"?Y.label+"放松下来，跟上了你":Y.label+"回应了你，与你同行"):Y.kind==="secret"?(Lt=p.branch==="bond"?"伙伴接住了光，身边亮起一圈星尘。":"远处浮现了一座许愿台。",Ct&&p.branch==="bond"&&o(Ct.p,16751057,2.8,1,.85)):Y.kind==="beacon"?(Lt="暖光穿过了整片夜空。",o(n,16758872,8,0,.9).position.copy(X)):Y.kind==="give"?(Lt=Y.label+"接过了"+I+"，向你点头",Ct===B&&(Ct=null)):Y.kind==="collect"?Lt="你拾起了"+I:Y.kind==="cross"?Lt="门后传来你自己的回声":(Lt=Y.verb==="护送至"?"暖光照亮了归途，伙伴平安到家了":Y.label+"亮起了引路的光",Y.verb==="护送至"&&Ct&&(Ct.arrived=X.clone(),Ct.arrived.z+=1.45,Ct=null)),m(X,At),ft(550+xt*82),vt=At+2100,yt=!1,xt++,Q.visible=O.visible=C.visible=k.visible=!1}function A(Y,ft){if(lt||V())return;lt=Y==="keep"?"收藏":"放飞";const B={title:_,answer:lt,...p.ending(Y==="keep"),route:M.map(U=>U.prompt)},{ending:W}=B;function G(U){const w=U.endings||[U.adventure].filter(Boolean);U.endings=[B,...w.filter(H=>(H.named||H.answer)!==B.named)],U.adventure=B}G(i);let it=!1;try{const U="dream.v1."+i.id,w=localStorage.getItem(U);if(w){const H=JSON.parse(w);H.text===i.text&&(G(H),i.endings=H.endings,localStorage.setItem(U,JSON.stringify(H)),it=!0)}}catch{}Lt=[Ia(i,"end"),W+(it?" 已写入档案 ":"")+p.complete(B)].filter(Boolean).join("　"),vt=At+6500,bt=At,ft(1174),Et.position.copy(K),Et.position.y-=1.3,Et.visible=!0}function et(Y,ft,B,W){At=B,y==null||y(ft,W,Y,!!V()&&E===V(),X,-1),h==null||h(ft,W,Y,!!V()&&E===V(),X),K.copy(ft);const G=V();for(const ot of e.targets)if(ot.arrived){const{x:Mt,z:St}=ot.arrived;ot.p.position.set(Mt,c(Mt,St),St),ot.p.rotation.y=.12*Math.sin(Y)}if(Ct&&(G==null?void 0:G.kind)==="give"&&G.target===Ct&&(Ct.arrived=Pt.clone(),Ct=null),Ct){const ot=innerWidth<600,Mt=ot?.75:1.1,St=ot?3.6:2.4,Gt=pt.set(ft.x-Mt*Math.cos(W)-St*Math.sin(W),0,ft.z+Mt*Math.sin(W)-St*Math.cos(W)),ht=Y>0,kt=ht?Math.min(1,(B-(Ct.last||B))*.004):1;Ct.last=B,Pt.lerp(Gt,kt);const It=Ct.p,Dt=/鲸|猫头鹰/.test(Ct.name);It.position.set(Pt.x,(u?ft.y-(Dt?-.32:1.08):c(Pt.x,Pt.z)+(Dt?2.24:0))+(ht?.08*Math.abs(Math.sin(Y*6)):0),Pt.z),It.rotation.y=W+.34*Math.sin(Y*2),Dt&&/鲸/.test(Ct.name)&&It.scale.setScalar(.37)}if(Et.visible){const ot=(B-bt)/4400;Et.rotation.y=Y*.85,Et.material.opacity=Math.max(0,1-ot),lt==="放飞"&&Y?Et.position.y=K.y-1.3+5*ot:Et.scale.setScalar(1-.68*Math.min(ot,1)),ot>=1&&(Et.visible=!1)}if(O.visible=!!G,C.visible=(G==null?void 0:G.kind)==="collect",k.visible=(G==null?void 0:G.kind)==="cross",Q.visible=(G==null?void 0:G.kind)==="secret"||(G==null?void 0:G.kind)==="beacon",!G)return;if(Q.visible){const ot=G.kind==="secret";rt.visible=ot,mt.visible=!ot,Q.position.set(ot?-nt*4:nt*5,0,ot?6:-5),Q.position.y=ct(Q.position,ot?7:5)+.13*Math.sin(Y*2),Q.rotation.y=Math.atan2(ft.x-Q.position.x,ft.z-Q.position.z),rt.rotation.z=Y*.55,X.copy(Q.position)}else if(C.visible)C.position.y=Rt+.15*Math.sin(Y*1.8),C.rotation.y=.76*Math.sin(Y),X.copy(C.position);else if(k.visible)X.copy(k.position);else{const ot=G.target;X.copy(ot.p.position),G.kind==="place"?(X.y=ct(X,4.8),/星塔|灯塔|小屋/.test(ot.name)&&(X.z+=2.3)):/鲸|猫头鹰/.test(ot.name)||(X.y+=1.25)}O.position.copy(X),O.position.y+=G.kind==="cross"?1.86:C.visible?.66:.95,$.position.y=.35+.11*Math.sin(Y*3),O.rotation.y=Y;const it=X.x-ft.x,U=X.z-ft.z,w=Math.hypot(it,U,u?X.y-ft.y:0);yt=w<Tt.stopDistance+.46,k.visible&&I==="钥匙"&&(k.rotation.y=Math.atan2(-it,-U)),yt?Zt=!1:wt=!1;const H=Math.atan2(it,-U)+W,tt="↑↗→↘↓↙←↖"[(Math.round(H*8/hs)%8+8)%8];Tt.distance=tt+" "+Math.ceil(w)+" m"}const Tt={talk:p,frameSpeaker(Y){var U,w;O.visible=!1;const ft=(U=p.current)==null?void 0:U.name,B=e.targets.find(H=>H.name===ft)||((w=M.find(H=>H.label===ft))==null?void 0:w.target);if(!B)return;const W=B.p.position.clone();W.y+=B.spirit||/猫头鹰|鲸/.test(B.name)?0:/鹿/.test(B.name)?1.35:/猫|狗|兔|狐/.test(B.name)?1.05:1.35;const G=B.spirit?1.15:/鲸/.test(B.name)?6:Y.aspect<.7?2.9:2.45,it=/鲸/.test(B.name)?new q().subVectors(Y.position,W):new q(0,0,1).applyQuaternion(B.p.quaternion);it.y=0,it.lengthSq()<.001&&(it.z=1),it.setLength(G),Y.position.copy(W).add(it),Y.position.y+=.24,W.y-=G*.13,Y.lookAt(W)},cast:L,get boost(){return Zt&&E===V()?g?(x==null?void 0:x.index)===0||(x==null?void 0:x.count)>=3?3:2:1.35:1},get stopDistance(){var Y,ft;return D&&E===V()&&((Y=V())==null?void 0:Y.kind)!=="cross"?4:((ft=V())==null?void 0:ft.kind)==="cross"?I==="钥匙"?3.65:.65:2},title:_,steps:M,code:Xt,symbols:se,rune:Ht,get locked(){return wt},get progress(){return Yt},update:et,act:qt,finish:A,get destination(){return Zt?X:null},get guide(){return Zt},stop(){Zt=!1},get nearby(){return yt},get step(){return V()},get index(){return xt},get answer(){return lt},get message(){return At<vt?Lt:""}};return Tt}const Ra=Math.PI*2;function T_({scene:i,group:t,shape:e,ball:n,box:s,cone:r,ink:a,gold:o,white:l,heights:c,material:u,lit:f,glow:d,moving:m,rng:_,text:M,art:p,compact:h,batch:x,flying:T}){const v=C=>C.test(M),y=u(8009282),S=u(12987942),g=u(16772561),b=u(2184310),D=(C,k)=>t(i,C,c(C,k),k),E=(C,k,O,F,z,J,I,$)=>e(C,s,k,O,F,z,J,I,$),L=(C,k,O,F,z)=>{const J=new q(...O),I=new q(...F),$=I.clone().sub(J),dt=J.lerp(I,.5);e(C,new Ne(.64,1,1,7),k,dt.x,dt.y,dt.z,z,$.length(),z).quaternion.setFromUnitVectors(new q(0,1,0),$.normalize())},N=v(/狐狸|猫咪|小狗|兔子/)?1.65:0;if(v(/鹿/)){const C=D(N,-1.45),k=p.register(C,"星角鹿"),O=u(v(/白鹿|雪鹿/)?16773858:13138759);e(C,n,O,0,.88,0,.34,.38,.61),e(C,n,O,0,1.19,.33,.235,.47,.233).rotation.x=.27;const F=t(C,0,1.57,.46);e(F,n,O,0,0,0,.33,.32,.34),e(F,n,g,0,-.108,.235,.207,.154,.183),e(F,n,a,0,-.066,.402,.076,.048,.04);for(const z of[-1,1]){e(F,n,O,z*.353,.154,0,.091,.205,.081).rotation.z=-z*.86,e(F,n,a,z*.168,.024,.282,.047,.067,.035),e(F,n,l,z*.16,.045,.31,.014);for(const $ of[-.33,.31])L(C,O,[.16*z,.07,$],[.196*z,.88,$],.069),e(C,n,a,z*.16,.066,$,.075,.071,.09);for(let $=0;$<5;$++)e(C,n,l,z*(.25+.056*Math.sin($*.79)),1+$%2*.081,$*.122-.26,.03);const J=[[z*.13,.2,0],[z*.23,.51,-.06],[z*.45,.68,-.1],[z*.52,.88,-.08]];for(let $=1;$<J.length;$++)L(F,o,J[$-1],J[$],.046-$*.006);L(F,o,J[1],[z*.17,.76,-.1],.023),L(F,o,J[2],[z*.36,.93,-.08],.021);const I=e(F,new Me(.048),o,...J[3],1,1.53,1);d(I,16761975,.61,0,.83)}m.push(z=>{C.rotation.y=-.42+.18*Math.sin(z),F.rotation.x=Math.sin(z*.82)*.11+k.energy*.48,F.rotation.z=.09*Math.sin(z*1.44),T&&(C.position.y=4+.2*Math.sin(z))})}if(v(/猫头鹰|夜枭/)){const C=t(i),k=p.register(C,"月光猫头鹰");e(C,n,y,0,0,0,.34,.435,.28),e(C,n,g,0,-.12,.1,.26,.29,.22);for(const O of[-1,1]){e(C,r,y,O*.205,.374,0,.139,.228,.13).rotation.z=-O*.33;for(const[z,J,I]of[[g,.194,.184],[o,.312,.109],[a,.365,.084],[l,.44,.019]])e(C,n,z,O*.14,.119,J,I);const F=t(C,O*.263,.022,0);for(let z=0;z<4;z++)e(F,n,z%2?b:y,O*(.21+z*.037),.04-z*.064,0,.288,.076,.08);m.push(z=>F.rotation.z=O*Math.sin(z*5)*.54)}e(C,r,o,0,.005,.366,.057,.152,.058).rotation.x=-2.93,m.push(O=>C.position.set(1+.58*Math.sin(O*.73),(T?5.6:2.14)+.21*Math.cos(O*1.5)+k.energy,-1.36))}if(v(/神社|鸟居|古寺|寺庙|樱花/)){const C=D(0,-6.8),k=p.register(C,"朱砂鸟居");for(const F of[-1,1]){E(C,S,2*F,2,0,.34,4.9,.35),E(C,a,2*F,.3,0,.44,1,.46),E(C,o,2*F,.82,0,.45,.075,.47),E(C,a,2*F,4.06,0,.69,.18,.6);for(let z=0;z<3;z++){const J=F*(1.34-z*.388);E(C,y,J,3.23,0,.023,.55,.023);const I=e(C,n,S,J,2.92,0,.165,.203,.165);e(C,n,o,J,2.731,0,.096,.041,.096),d(I,16750135,5,0,.89)}}E(C,S,0,3.55,0,5.64,.24,.22),E(C,S,0,4.33,0,6.16,.27,.48),E(C,a,0,4.53,0,6.7,.22,.71),E(C,y,0,3.97,.16,.58,.84,.13),e(C,new Me(.16),o,0,3.96,.26,1,1.55,.5);for(const F of[-1,1])E(C,a,F*3.39,4.62,0,.86,.21,.71).rotation.z=F*.24;const O=d(C,16756313,4,3.25,.25);m.push(F=>O.material.opacity=.19+.07*Math.sin(F)+k.energy*.62)}if(v(/灯塔|海岸|海边|海岛|航海/)){const C=D(4,-9),k=p.register(C,"引航灯塔");e(C,new Ps(1),a,0,-.25,0,3,1.12,2.7);for(let J=0;J<6;J++)e(C,new Ne(1-(J+1)*.065,1-J*.065,1,16),J%2?g:S,0,J+1,0,1);e(C,new Ne(1,1,.2,16),b,0,6.55,0,1),e(C,new Ne(.58,.58,1,12),o,0,7.1,0,1),e(C,r,S,0,8,0,1,.95,1);for(let J=0;J<6;J++)E(C,a,.58*Math.sin(J*Ra/6),7.1,.58*Math.cos(J*Ra/6),.08,1.16,.08);const O=d(C,16767626,6,7,.9),F=t(C,0,7,0),z=e(F,r,new Re({color:16772513,transparent:!0,opacity:.09,depthWrite:!1,blending:ys}),0,0,6,1.5,12,1.5);z.rotation.x=-Math.PI/2,m.push(J=>{F.rotation.y=J*.59,O.material.opacity=.59+.32*Math.cos(J*.59)+k.energy})}if(v(/木屋|雪夜|雪村|小屋|山村|风车/)){const C=D(2.5,-6),k=p.register(C,"松林小屋");E(C,y,0,1,0,3.6,2.55,3);for(const F of[-1,1])E(C,v(/雪/)?g:b,F,2.75,0,2.7,.25,3.65).rotation.z=-F*.62,E(C,o,F*1.08,1.3,1.51,.72,.83,.06),E(C,y,F*1.08,1.3,1.56,.07,.85,.056),E(C,y,F*1.08,1.3,1.56,.74,.07,.056);e(C,new Gn(2.53,1.39,4),y,0,2.78,0,1,1,.83).rotation.y=Math.PI/4,E(C,a,0,.74,1.536,.83,1.73,.09),E(C,y,1,3.31,0,.52,1.7,.62);const O=d(C,16758097,3,1.27,.62);if(O.position.z=1.64,m.push(F=>O.material.opacity=.46+.06*Math.sin(F*3)+k.energy),v(/风车/)){const F=t(C,0,3.03,1.96);for(let z=0;z<4;z++){const J=t(F);J.rotation.z=z*Ra/4,E(J,y,0,1.31,0,.105,2.62,.1),E(J,g,.25,1.71,0,.44,1.65,.07)}e(F,n,o,0,0,.1,.23),m.push(z=>F.rotation.z=z*.48)}}if(v(/樱花|桃花|枫叶|秋天|落叶/)){const C=v(/枫叶|秋天|落叶/),k=f(C?16750139:16759519),O=Array.from({length:h?120:260},()=>[_()*22-11,_()*9,_()*22-11]),F=x(new Is(.052),k,O.length,(J,I)=>{J.position.set(...O[I]),J.scale.set(.82,1.44,.32),J.rotation.set(0,I*.23,I)}),z=new Oe;m.push(J=>{for(let I=0;I<F.count;I++){const[$,dt,_t]=O[I];z.position.set($+.58*Math.sin(J+I),(dt+9-J*.57%9)%9,_t+.39*Math.cos(I+J)),z.rotation.set(J+I,I,J*.83+I),z.scale.set(.82,1.44,.32),z.updateMatrix(),F.setMatrixAt(I,z.matrix)}F.instanceMatrix.needsUpdate=!0})}}const A_=[{kind:"人物",name:"紫色星月礼裙，宽裙摆收腰",radii:[9,7,5,3,5,4],color:"紫",detail:"星月",finish:"绒毛"},{kind:"人物",name:"青色羽翼斗篷",radii:[8,1,3,6,4,2],color:"青",detail:"羽翼",finish:"金属"},{kind:"人物",name:"粉色荷花裙",radii:[9,7,5,3,5,4],color:"粉",detail:"花瓣",finish:"水晶"},{kind:"人物",name:"银色收腰长袍",radii:[9,7,5,3,5,4],color:"银",detail:"花瓣",finish:"金属"},{kind:"动物",name:"橙色狐狸，圆肚细颈",radii:[9,7,5,3,5,4],color:"橙",detail:"花瓣",finish:"金属"},{kind:"动物",name:"白色猫咪",radii:[9,7,5,3,5,4],color:"白",detail:"花瓣",finish:"金属"},{kind:"动物",name:"金色小狗",radii:[9,7,5,3,5,4],color:"金",detail:"花瓣",finish:"金属"},{kind:"动物",name:"银灰兔子",radii:[9,7,5,3,5,4],color:"银",detail:"花瓣",finish:"绒毛"},{kind:"建筑",name:"蓝色流线尖塔",radii:[9,6,4,3,2,1],color:"蓝",detail:"流苏",finish:"金属"},{kind:"建筑",name:"紫色洋葱圆顶",radii:[9,6,4,3,2,1],color:"紫",detail:"花瓣",finish:"金属"},{kind:"建筑",name:"青色宝塔飞檐",radii:[9,6,4,3,2,1],color:"青",detail:"花瓣",finish:"金属"},{kind:"建筑",name:"红色锥形钟楼",radii:[9,6,4,3,2,1],color:"红",detail:"花瓣",finish:"金属"},{kind:"物件",name:"金色流苏提灯",radii:[9,6,4,3,2,1],color:"金",detail:"流苏",finish:"金属"},{kind:"物件",name:"蓝水晶花瓶",radii:[9,7,5,3,5,4],color:"蓝",detail:"花瓣",finish:"水晶"},{kind:"物件",name:"粉色莲花灯",radii:[4,7,8,7,5,3],color:"粉",detail:"花瓣",finish:"金属"},{kind:"物件",name:"银色魔法瓶",radii:[9,7,5,3,5,4],color:"银",detail:"花瓣",finish:"金属"}];function R_(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new be;l.morphTargetsRelative=o;let c=0;for(let u=0;u<i.length;++u){const f=i[u];let d=0,m=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const _ in f.attributes){if(!n.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+_+'" attribute exists among all geometries, or in none of them.'),null;r[_]===void 0&&(r[_]=[]),r[_].push(f.attributes[_]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const _ in f.morphAttributes){if(!s.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[_].length!==i[0].morphAttributes[_].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+_+'" morph attribute.'),null;a[_]===void 0&&(a[_]=[]),a[_].push(f.morphAttributes[_]),m++}if(m!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let _;if(e)_=f.index.count;else if(f.attributes.position!==void 0)_=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,_,u),c+=_}}if(e){let u=0;const f=[];for(let d=0;d<i.length;++d){const m=i[d].index;for(let _=0;_<m.count;++_)f.push(m.getX(_)+u);u+=i[d].attributes.position.count}l.setIndex(f)}for(const u in r){const f=Lc(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(const u in a){const f=a[u][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<f;++d){const m=[];for(let M=0;M<a[u].length;++M)m.push(a[u][M][d]);const _=Lc(m);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(_)}}}return l}function Lc(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const u=i[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;const f=u.isInterleavedBufferAttribute?en:u.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}const a=new t(r),o=new xn(a,e,n);let l=0;for(let c=0;c<i.length;++c){const u=i[c];if(u.isInterleavedBufferAttribute){const f=l/e;for(let d=0,m=u.count;d<m;d++)for(let _=0;_<e;_++){const M=u.getComponent(d,_);o.setComponent(d+f,_,M)}}else a.set(u.array,l);l+=u.count*e}return s!==void 0&&(o.gpuType=s),o}const C_=new Float64Array(1);new Int32Array(C_.buffer);const ki=Math.PI*2,P_={金:16759368,银:11782911,白:16774370,蓝:3565252,青:1617071,绿:5815156,紫:10247900,粉:15892648,红:12598352,橙:15429937,黑:2498617,棕:8737331};function Bi(i,t,e,n,s,r=0,a=!1){const o=new qo(i.map((m,_)=>new Ft(m,t*_/(i.length-1)))),l=[],c=[],u=a?32:64,f=a?14:32;o.getPoints(f).forEach(({x:m,y:_},M)=>{for(let p=0;p<u;p++){const h=ki*p/u,x=e*m*(1+s*Math.cos(n*h+r*M/f));l.push(Math.cos(h)*x,_,Math.sin(h)*x);const T=M*u+p,v=M*u+(p+1)%u;M&&c.push(T-u,T,v,v,v-u,T-u)}});const d=new be;return d.setAttribute("position",new oe(l,3)),d.setIndex(c),d.computeVertexNormals(),d}function L_({scene:i,group:t,shape:e,put:n,ball:s,ink:r,white:a,gold:o,glow:l,moving:c,rng:u,text:f,heights:d,flying:m,compact:_}){const M=[],p=new an({color:16762999,metalness:.52,roughness:.23,emissive:5580808}),h=(E,L=.44)=>new an({color:E,roughness:L,side:pn});function x(E,L=null){const N=A_.filter(O=>O.kind===E),C=N[L??Math.floor(u()*N.length)],k=new Jt(P_[C.color]).offsetHSL((u()-.5)*.045,0,0);return{...C,color:k,fold:6+Math.floor(u()*8),curve:C.radii.map(O=>O/9*(.91+u()*.18))}}const T=(E,L,N,C=p,k=.012)=>{const O=n(E,new ue(new Ue(L,k,8,44),C),0,N);return O.rotation.x=Math.PI/2,O};function v(E,L,N,C){const k=new _u(L.map(O=>new q(...O)));return n(E,new ue(new Zo(k,18,N,7),C))}function y(E,L){const N={p:E,name:L,energy:0};return M.push(N),N}function S(E,L){const N=/紫色|紫裙/.test(f)?0:/粉色/.test(f)?2:null,C=x("人物",N),{color:k,curve:O,fold:F}=C,z=/魔女|魔法师|巫师|女巫|星术师/.test(L),J=/公主|王子|国王|女王/.test(L),I=/探险家|旅人|水手/.test(L),$=/精灵/.test(L);z&&k.set(5719725),J&&k.set(12337516),I&&k.set(3437690),$&&k.set(4832412);const dt=h(k,C.finish==="金属"?.3:.56),_t=h(/奶奶|爷爷|老人/.test(L)?13222869:3482423),Et=h(16762777),nt=h(16157831),ct=t(E,0,1.5,0),Rt=y(E,L);if(z){e(ct,s,dt,0,.263,-.04,.52,.052,.46),n(ct,new ue(Bi([1,.85,.57,.43,.2,.012],.67,.316,8,.04),dt),0,.245,-.04).rotation.z=.19,T(ct,.29,.348,p,.027),e(ct,new Me(.071),o,-.13,.916,-.04,1,1.62,1);const X=t(E,.58,.15,.18);e(X,new Ne(.025,.034,1.59,7),p,0,.72,0,1);const K=e(X,new Me(.13),o,0,1.64,0,1,1.55,1);l(K,9559807,1.13,0,.82),c.push(pt=>{K.rotation.y=pt,X.position.y=.19+.06*Math.sin(pt*2)})}else if(J){T(ct,.235,.286,p,.039);for(let X=0;X<9;X++){const K=X*ki/9;e(ct,new Gn(.076,.202,5),p,Math.sin(K)*.23,.38,Math.cos(K)*.23,1,X%3?1:1.47,1)}e(ct,new Me(.063),o,0,.352,.281,1,1.44,1)}else if(I)e(ct,s,dt,0,.222,0,.42,.044,.39),e(ct,s,dt,0,.281,0,.291,.164,.284),T(ct,.288,.301,p,.021),e(E,s,_t,0,.881,-.235,.308,.331,.183);else if($){for(const X of[-1,1])e(ct,s,Et,.294*X,.01,0,.064,.174,.064).rotation.z=-X*.95,e(ct,s,p,.357*X,.1,0,.022);T(ct,.24,.433,o,.012)}const Q=[.44,.37,.275,.172,.196,.15].map((X,K)=>X*(.75+.32*O[K])),rt=.34+u()*.13;n(E,new ue(Bi(Q,1.22-rt,1,F,.076,1.8),dt),0,rt),T(E,Q[0],rt+.01,p,.019),T(E,Q[3]+.012,rt+(1.22-rt)*.6,p,.029),e(E,s,Et,0,1.236,0,.093,.13,.092),e(ct,s,Et,0,0,0,.26,.274,.246),e(ct,s,_t,0,.066,-.068,.302,.285,.265);for(let X=-4;X<=4;X++){const K=X*.285;e(ct,s,_t,.232*Math.sin(K),.184+.027*Math.sin(X),.218*Math.cos(K),.077,.108+.03*Math.cos(X),.06).rotation.z=.39}const Z=[],mt=[];for(const X of[-1,1]){const K=X;e(ct,s,_t,K*.245,.01,.04,.062,.193,.11),e(ct,s,_t,K*.237,.221,-.086,.118,.118,.118),e(ct,s,p,K*.25,-.14,.106,.025,.047,.025),mt.push(e(ct,s,r,K*.103,.001,.226,.035,.05,.023)),e(ct,s,a,K*.095,.019,.246,.011),e(ct,s,nt,K*.147,-.062,.196,.042,.019,.013),v(ct,[[.065*K,.079,.233],[.108*K,.091,.218],[.144*K,.078,.199]],.009,_t);const pt=t(E,K*.173,1.158,0);e(pt,s,dt,0,-.061,0,.107,.125,.107),e(pt,s,Et,0,-.279,0,.055,.185,.056),T(pt,.058,-.39,p,.011),e(pt,s,Et,0,-.47,0,.06,.083,.053),e(pt,s,Et,.044,-.455,.029,.03,.048,.026);const xt=t(E,K*.102,.57,0);e(xt,s,a,0,-.26,0,.075,.275,.077),e(xt,s,dt,0,-.504,.034,.094,.072,.139),e(xt,s,p,0,-.48,.144,.043,.027,.025),Z.push({arm:pt,leg:xt,sign:X});for(let yt=0;yt<5;yt++){const lt=yt*ki/5;e(ct,s,yt%2?o:dt,K*.217+Math.cos(lt)*.042,.178+.043*Math.sin(lt),.186,.034,.032,.027)}}v(ct,[[-.039,-.084,.231],[0,-.097,.232],[.039,-.084,.231]],.007,h(11289675)),T(E,.171,1.202),e(E,new Me(.054),o,0,1.12,.202,1,1.4,1);for(let X=0;X<F;X++){const K=ki*X/F;e(E,new Me(.028),o,Math.sin(K)*Q[0],rt-.024,Math.cos(K)*Q[0],1,1.55,1)}if($||m||C.detail==="羽翼")for(const X of[-1,1])for(let K=0;K<6;K++){const pt=e(E,s,h(K%2?16768957:16774655),X*(.38+K*.029),.83+K*.07,-.21,.085,.34+K*.036,.046);pt.rotation.z=X*(-1.99+K*.23)}return c.push(X=>{ct.rotation.z=.05*Math.sin(X*1.5)+Rt.energy*.26,ct.rotation.y=.12*Math.sin(X*.9),mt.forEach(K=>K.scale.y=.05*(Math.cos(X*2+1.3)>.996?.14:1))}),{limbs:Z,state:Rt}}function g(E,L,N){const C=/狐/.test(E),k=/兔/.test(E),O=/狗|犬/.test(E),F=x("动物",C?0:O?2:k?3:1),z=h(/白/.test(E)?16774107:/黑/.test(E)?3156288:/橘|橙/.test(E)?14846526:F.color,.86),J=h(16773849),I=h(16160662),$=[0,1.62,-.75][L],dt=[-1,-2.35,-3.76][L],_t=/睡|打盹/.test(N),Et=/跳|蹦/.test(N),nt=/跑|追/.test(N),ct=t(i,$,0,dt),Rt=t(ct,0,1.07,.05),Q=y(ct,E);n(ct,new ue(Bi(F.curve.map((Z,mt)=>[.24,.35,.37,.315,.24,.175][mt]*(.74+.42*Z)),.87,1,F.fold,.018),z),0,.06),e(ct,s,J,0,.49,.256,.196,.314,.117),e(Rt,s,z,0,0,0,.468,.389,.394);for(const Z of[-1,1]){const mt=t(Rt,.305*Z,.235,0);mt.rotation.z=Z*(O?-2.78:-.26);const X=k?.75:O?.43:C?.405:.295;for(const K of[!1,!0]){const pt=Bi(O?[.65,1,.89,.03]:k?[.55,1,.79,.01]:[1,.81,.48,.01],X*(K?.7:1),K?.091:.15,6,.016),xt=n(mt,new ue(pt,K?I:z),0,.012,K?.082:0);xt.scale.z=.63}if(e(Rt,s,J,Z*.092,-.092,.344,.147,.104,.091),e(Rt,s,r,Z*.17,.019,.366,.068,.089,.04),e(Rt,s,a,Z*.154,.05,.402,.019),e(Rt,s,I,Z*.277,-.075,.313,.058,.026,.022),e(ct,s,J,Z*.19,.12,.29,.145,.105,.164),!O&&!k)for(let K=0;K<3;K++)v(Rt,[[Z*.148,-.1,.424],[Z*.33,-.098+K*.026,.419],[Z*.54,-.141+K*.06,.394]],.004,a)}e(Rt,s,r,0,-.058,.446,.05,.035,.034);const rt=t(ct,.227,.16,-.16);v(rt,[[0,0,0],[.31,.14,.01],[.49,.53,.01],[.37,.78,0]],C?.173:.083,z),e(rt,s,J,.37,.78,0,C?.169:.086),T(ct,.265,.743,p,.03),e(ct,s,o,0,.67,.298,.064),c.push(Z=>{ct.position.x=$+(nt?Math.sin(Z*1.8)*1.2:0),ct.position.z=dt+(nt?Math.cos(Z*1.8)*.66:0),ct.position.y=(Et||nt?Math.abs(Math.sin(Z*4))*(Et?.54:.14):0)+(m?4.24+.14*Math.sin(Z):d(ct.position.x,ct.position.z))+Q.energy*.4,Rt.rotation.z=.091*Math.sin(Z*1.44)+Q.energy*.36;const mt=_t?1-Q.energy:0;Rt.rotation.x=mt*.56+Q.energy*.21,ct.scale.y=1-mt*.41+Math.sin(Z*2)*.015,rt.rotation.z=Math.sin(Z*(O?6:2)+Q.energy*3)*(.24+.52*Q.energy),ct.rotation.y=.19*Math.sin(Z)})}function b(E,L,N,C){const k=t(i,E,d(E,L)-.24,L),O=x("建筑",C%4),F=.78+u()*.61,z=C%2?8:12,J=h(new Jt(6574474).lerp(O.color,.2)),I=h(O.color.clone().multiplyScalar(.6)),$=new Ne(F,F*1.1,N,z);n(k,new ue($,J),0,N/2);const dt=O.curve.map((Q,rt)=>Q*[1,.95,.72,.6,.44,.2][rt]+(C%4===1?Math.sin(rt*.63)*.35:0)),_t=N+F*2.14;n(k,new ue(Bi(dt,F*2.14,F*1.26,z,.056,0,_),I),0,N),e(k,new Me(.12),o,0,_t,0,1,2.8,1);const Et=[],nt=[];for(let Q=0;Q<Math.floor(N);Q++)for(let rt=0;rt<8;rt++){const Z=ki*(rt+.5)/8,mt=new Wo(.105,.32,_?1:3,_?4:6);mt.translate(Math.sin(Z)*F*(1.075-Q*.1/N),Q+.6,Math.cos(Z)*F*(1.075-Q*.1/N)),nt.push(mt)}for(const Q of[.36,N-.25,N,N+.12])Et.push(new Ue(F*(Q<1?1.1:1.055),.041,_?4:6,_?18:32).rotateX(Math.PI/2).translate(0,Q,0));for(const[Q,rt]of[[Et,p],[nt,o]])n(k,new ue(R_(Q),rt)),Q.forEach(Z=>Z.dispose());const ct=y(k,"星塔"),Rt=l(k,16759648,2.9,_t,.46);c.push(Q=>Rt.material.opacity=.38+.14*Math.sin(Q+C)+ct.energy)}function D(){const E=x("物件",/灯/.test(f)?0:/花瓶/.test(f)?1:3),L=t(i,1.66,m?5.12:1.43,-.32),N=y(L,/灯/.test(f)?"愿灯":"星瓶"),C=new jf({color:E.color,emissive:E.color,emissiveIntensity:.42,roughness:.15,clearcoat:1,transparent:!0,opacity:.65,side:pn});n(L,new ue(Bi(E.curve,.62,.31,E.fold,.145,2),C),0,-.31);for(const O of[-1,1])T(L,.31*E.curve[O<0?0:5],.31*O,p,.022);e(L,new Me(.119),o,0,0,0,1,1.65,1);const k=l(L,E.color,1.96,0,.65);v(L,[[-.14,.29,0],[-.17,.47,0],[0,.59,0],[.17,.47,0],[.14,.29,0]],.015,p);for(let O=0;O<6;O++){const F=ki*O/6,z=.3*E.curve[0];e(L,new Me(.04),p,z*Math.sin(F),-.38,z*Math.cos(F),1,2.5,1)}c.push(O=>{L.rotation.y=O*.63+N.energy*3,L.position.y=(m?5.1:1.42)+.095*Math.sin(O),k.material.opacity=.58+.21*Math.sin(O*2)+N.energy})}return{person:S,animal:g,tower:b,relic:D,register:y,targets:M}}const fi=Math.PI*2;function D_(i,t,e,n,s=!1){const r=new ko,a=y_(i.text+rh(i.text)),o=a.text,l=i.plan,c=ah(o,l),u=l?[...l.places,...l.objects,...l.events,l.mood,l.action,o].join(" "):o,f=B=>B.test(u),d=f(/樱花|桃花|秋天|枫叶|落叶/),m=f(/灯塔|海|鲸|船|潜水|游泳|沙滩|湖|水面|河流|水下|大水/),_=d||f(/鹿|神社|木屋|树|森|林|花|草|山|公园|猫|狗|兔|狐狸/),M=f(/雪|冰川|冬天/),p=f(/城|宫殿|塔楼|学校|街|楼|家|房|村|车站|小镇|教室/),h=c||f(/飞|云端|天空|宇宙|星空|太空/),x=f(/雨|风暴/),T=f(/落日|夕阳|晚霞|黄昏|日出|火焰/),v=f(/黑暗|害怕|逃|追赶|恐怖|噩梦|焦虑|紧张|恐惧|不安/),y=new Jt(d?"#ff97c9":T?"#ff9969":M?"#a6e9ff":v?"#da5985":i.hue),S=new Jt(d?"#ffaccb":T?"#ff9261":v?"#8e477e":_?"#81d8cb":m?"#68bfff":"#c28aff").lerp(y,.22),g=t()*30;r.fog=new Ls(S,.032);const b=B=>new an({color:B,roughness:.62}),D=B=>new Re({color:B});function E(B,W,G=0,it=0,U=0){return W.position.set(G,it,U),B.add(W),W}const L=(...B)=>E(B[0],new Ie,...B.slice(1)),N=new Wn,C=new Ke(1,s?14:24,s?10:16),k=new Ps(1),O=new Gn(1,1,9);function F(B,W,G,it,U,w,H,tt=H,ot=H){const Mt=E(B,new ue(W,G),it,U,w);return Mt.scale.set(H,tt,ot),Mt}const z=D(16770976),J=D(16775137),I=b(1381938),$=b(4405873),dt=b(M?13171455:2583668);r.add(new Qo(16772863,10060478,1.22));const _t=E(r,new Br(16768693,2.35),-8,14,6);_t.castShadow=!0,Object.assign(_t.shadow.camera,{left:-16,right:16,bottom:-16,top:16,near:.3,far:45}),_t.shadow.camera.updateProjectionMatrix(),_t.shadow.mapSize.set(1024,1024),_t.shadow.normalBias=.026,_t.shadow.bias=-35e-5,E(r,new Br(y,2.25),4,4,-7);const Et=E(r,new ld(16759399,0,5),0,0,0),nt={value:0},ct=new vn({side:Xe,depthWrite:!1,uniforms:{clock:nt,base:{value:S},light:{value:y},seed:{value:g}},vertexShader:`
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
 }`}),Rt=F(r,new Ke(1,64,32),ct,0,0,0,54),Q=n(r,4800,42,32,16775935,.14,t),rt=F(r,C,J,-5,8,-25,3.15);e(rt,y,4.8,0,.85);const Z=(B,W)=>m?0:Math.sin(B*.33+g)*Math.cos(W*.41)*.53+.25*Math.sin(W*.68+B*.15),mt=new ti(86,86,s?80:148,s?80:148);mt.rotateX(-Math.PI/2);const X=mt.attributes.position;for(let B=0;B<X.count;B++)X.setY(B,Z(X.getX(B),X.getZ(B)));mt.computeVertexNormals();const K=b(M?11131642:_?1393746:4206693),pt=new vn({uniforms:{clock:nt,base:{value:S}},vertexShader:`
 varying vec3 v;uniform float clock;void main(){v=position;v.y=.06*sin(v.x*1.7+clock)+.07*cos(v.z*2.-clock);gl_Position=projectionMatrix*modelViewMatrix*vec4(v,1.);}`,fragmentShader:`
 varying vec3 v;uniform float clock;uniform vec3 base;
 void main(){vec3 n=normalize(cameraPosition-v);float d=length(cameraPosition-v);
 float wave=sin(16.*v.z+clock+2.*sin(v.x*2.+clock+v.z)+sin(8.*v.x+v.z*9.)+sin(v.x*14.-v.z*17.+clock));
 float b=pow(max(dot(normalize(-n.xz),normalize(vec2(-5.,-25.)+vec2(wave*3.,0.))),0.),75.);
 vec3 col=mix(vec3(.006,.028,.115),base,.08+.042*wave+.56*exp(-.26*d)+smoothstep(4.,45.,d)*.9);
 col+=vec3(1.,.78,.55)*b*smoothstep(.25,1.,wave)*smoothstep(2.,12.,d);
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 }`});E(r,new ue(mt,m?pt:K)).receiveShadow=!0;const xt=new Oe;function yt(B,W,G,it){const U=E(r,new Or(B,W,s?Math.ceil(G*(G>800?.38:G>=120?.73:1)):G));for(let w=0;w<G;w++)it(xt,w),xt.updateMatrix(),w<U.count&&U.setMatrixAt(w,xt.matrix);return U}yt(O,$,64,(B,W)=>{const G=W*fi/64,it=26+t()*10,U=4+t()*12;B.position.set(Math.cos(G)*it,-1,Math.sin(G)*it),B.scale.set(4+t()*5,U*2,6)});const lt=[];if(_||M||!m&&!p&&!h){for(let B=0;B<245;B++){const W=t()*46-23,G=t()*46-23;if(Math.abs(W)<3||Math.hypot(W,G-4)<5)continue;const it=1+t()*4;d&&Math.abs(W)<3.2+.65*it&&G>-12&&G<7||f(/木屋|风车|雪夜/)&&Math.hypot(W-2.5,G+6)<5||lt.push([W,Z(W,G)-.2,G,it])}yt(N,I,lt.length,(B,W)=>{const[G,it,U,w]=lt[W];B.position.set(G,it+w*.26,U),B.scale.set(.16,w*.9,.16)}),yt(d?new Ps(1):O,d?b(f(/枫叶|秋天|落叶/)?15297323:16753103):M?b(13493758):dt,lt.length*3,(B,W)=>{const[G,it,U,w]=lt[Math.floor(W/3)],H=W%3;B.position.set(G,it+w*(.46+.22*H),U),B.scale.setScalar(w*(.28-H*.045)),B.scale.y=w*.56,d&&(B.position.x+=Math.sin(W*3.7)*.38*w,B.position.y=it+w*(.67+H*.13),B.scale.set(.37*w,.26*w,.34*w))})}const Lt=[],vt=[];let At=0;const Ct=f(/快乐|开心|温馨|温暖|喜悦|幸福|兴奋|愉悦/),Zt=f(/平静|宁静|安详|思念|想念|怀念/);Ct&&S.lerp(new Jt("#ffc584"),.42),Zt&&y.lerp(new Jt("#9fdfff"),.36);const bt=[...a.people,...(l==null?void 0:l.people)||[]],Pt=L_({scene:r,group:L,shape:F,put:E,ball:C,ink:I,white:J,gold:z,glow:e,moving:Lt,rng:t,text:o,heights:Z,flying:c,compact:s});f(/灯笼|提灯|灯盏|魔法瓶|花瓶|水晶瓶|愿灯|一盏|神灯/)&&Pt.relic(),T_({scene:r,group:L,shape:F,ball:C,box:N,cone:O,ink:I,gold:z,white:J,heights:Z,material:b,lit:D,glow:e,moving:Lt,rng:t,text:o,art:Pt,compact:s,batch:yt,flying:c});for(const[B,W]of[...new Set(bt)].filter(G=>G&&!/^(无|自己|我|没有|未知)$/.test(G)).slice(0,4).entries()){const G=a.action(W),it=/追逐|奔跑|跑步|追赶|逃跑/.test(G),U=/跳舞|起舞|旋转/.test(G),w=/跳跃|蹦跳|跳起来/.test(G),H=/低头|鞠躬|哭|点头/.test(G),tt=L(r),{limbs:ot,state:Mt}=Pt.person(tt,W);/小孩|孩子|小朋友/.test(W)&&tt.scale.setScalar(.73);const St=(B%2?1:-1)*((s?1.14:1.65)+Math.floor(B/2)*1.4),Gt=-1-B*.8;Lt.push(ht=>{const kt=Math.sin(ht*(it?7:2)+B),It=St+(it?1.5*Math.sin(ht):0);tt.position.set(It,c?4.15+.32*Math.sin(ht+B):Z(It,Gt),Gt),(w||U)&&(tt.position.y+=Math.abs(Math.sin(ht*3.1))*(w?.46:.15)),tt.rotation.x=H?.27+.22*Math.sin(ht*2.5):0,tt.rotation.z=U?.12*Math.sin(ht*3):0,tt.rotation.y=U?ht*1.5:-St*.23;for(const{arm:Dt,leg:Ot,sign:re}of ot)Dt.rotation.z=re===1&&(/挥手|招手/.test(G)||Mt.energy>.08)?2.54+.42*Math.sin(ht*5):re*(c?1.42:U?1.8+kt*.55:.27),Dt.rotation.x=re*kt*(it?.78:.1),Ot.rotation.x=-re*kt*(it?.76:.09)}),e(tt,16768407,1.3,1.25,.22)}if(c){for(let it=0;it<7;it++){const U=it*fi/7,w=L(r,Math.sin(U)*12,5+Math.sin(U*.5)*6,-Math.cos(U)*12);w.rotation.y=-U,vt.push(w);for(const H of[1.86,2.01])E(w,new ue(new Ue(H,.022,8,80),H<2?z:J));for(let H=0;H<12;H++){const tt=fi*H/12,ot=F(w,new Me(.08),J,Math.sin(tt)*1.935,Math.cos(tt)*1.935,0,1,H%3?1:2.8,1);ot.rotation.z=-tt,(!s||H%3===0)&&e(ot,y,.93,0,.63)}Lt.push(H=>w.rotation.z=H*.16+it)}const B=D(16772863);B.transparent=!0,B.opacity=.062,B.depthWrite=!1;const W=Array.from({length:24},()=>[t()*44-22,1+t()*10,t()*44-22]);yt(new Ke(1,9,6),B,120,(it,U)=>{const[w,H,tt]=W[Math.floor(U/5)];it.position.set(w+U%5-2,H+t()*.6,tt+t()),it.scale.set(1.3+t(),.5+t()*.48,1.2)});const G=L(r);for(let it=0;it<9;it++){const U=L(G,t()*11-5,6+t()*2,-7-t()*6);for(const w of[-1,1]){const H=L(U);F(H,C,J,w*.21,0,0,.245,.025,.091),Lt.push(tt=>H.rotation.z=w*(.26+.7*Math.sin(tt*4+it)))}}Lt.push(it=>{G.rotation.y=it*.12,G.position.y=Math.sin(it*.6)*1.4})}if(f(/灯|思念|心愿|愿望|怀念|庙|古镇|节日|烟火|烟花/))for(let B=0;B<24;B++){const W=L(r,t()*26-13,0,t()*26-13),G=t()*7+2;F(W,new Ne(.17,.11,.39,8),z,0,0,0,1),F(W,N,I,0,-.2,0,.21,.022,.21),e(W,16750402,2.4,0,.7),Lt.push(it=>W.position.y=G+Math.sin(it*.54+B)*.64)}if(f(/火车|列车|地铁|车厢|铁轨/)){const B=L(r);for(let W=0;W<5;W++){const G=L(B,(W-2)*3,0,0);F(G,N,b(8926030),0,.91,0,2.92,1.35,1.4),F(G,N,I,0,1.6,0,3.01,.14,1.53);for(const it of[-.95,0,.95])F(G,N,z,it,1.12,0,.57,.48,1.42);for(const it of[-.91,.91])F(G,C,I,it,.27,0,.29,.29,.77)}Lt.push(W=>B.position.set((W*2+25)%50-25,c?5:.4,-6))}function V(B,W,G,it){if(c&&Math.hypot(B,G-4)<6)return;const U=L(r,B,W,G);F(U,O,$,0,-it*.54,0,it,it*1.3,it).rotation.z=Math.PI,F(U,k,dt,0,0,0,it*1.06,it*.23,it*1.06),Lt.push(w=>U.position.y=W+.25*Math.sin(w*.5+B))}if(h||!_&&!p&&!m)for(let B=0;B<14;B++)V((t()-.5)*38,4+t()*8,(t()-.5)*36,.65+t()*1.8);if(p)for(let B=0;B<15;B++)Pt.tower((B%2?1:-1)*(4+t()*5),12-B*1.9,2+t()*6,B);if(f(/城堡|宫殿|古堡/)){Pt.tower(0,-15,9,0);for(const B of[-1,1])Pt.tower(B*2.1,-14,6,1)}if(f(/鲸|鱼|海豚/)){const B=L(r),W=Pt.register(B,"星鲸"),G=new an({color:8709887,emissive:3579903,emissiveIntensity:.8});for(let tt=0;tt<54;tt++){const ot=t()*3.45-1.75,Mt=t()*2.4+.23,St=Math.sqrt(1-(ot/2.35)**2);F(B,C,G,ot,.89*St*Math.sin(Mt),.939*St*Math.cos(Mt),.012+t()*.021)}const it=n(B,200,1.62,.84,10087167,.091,t);it.position.y=.26;const U=b(3701428),w=b(12774906);F(B,C,U,0,0,0,2.35,.88,.93),F(B,C,w,-.25,-.31,0,1.94,.61,.84),F(B,C,U,1.95,.14,0,1.54,.42,.44).rotation.z=.23;const H=L(B,3.25,.49,0);for(const tt of[-1,1])F(H,C,U,.15,0,tt*.66,.55,.12,1).rotation.y=tt*.5,F(B,C,U,.1,-.37,tt*.99,.53,.14,.94).rotation.z=-.37,F(B,C,I,-1.34,-.08,tt*.764,.089),F(B,C,J,-1.37,-.06,tt*.84,.024);for(let tt=0;tt<16;tt++)F(B,C,J,t()*2-1,.87,t()*.13-.065,.023);Lt.push(tt=>{B.position.set(Math.sin(tt*.23)*5,(c?5.4:2.48)+W.energy+Math.sin(tt*.65)*.68,-4+Math.cos(tt*.23)),B.rotation.set(.27,tt*.23+.35,.1*Math.cos(tt)),H.rotation.z=.36*Math.sin(2*tt)})}if(a.animals.forEach((B,W)=>Pt.animal(B,W,a.action(B))),f(/船|帆/)){const B=L(r,-3.5,0,-4);F(B,k,$,0,.1,0,1.4,.42,.64),F(B,N,I,0,1.24,0,.07,2.5,.07),F(B,O,J,.35,1.48,0,.74,1.88,.1),Lt.push(W=>B.rotation.z=.09*Math.sin(W))}if(!m&&!M&&(_||f(/花|草|花园/))){let W=function(){return new an({color:16757983,emissive:7481687})};const B=Array.from({length:840},()=>{const G=t()*32-16,it=t()*32-16;return[G,Z(G,it),it,.14+t()*.29]});yt(new Gn(.014,1,4),dt,B.length,(G,it)=>{const[U,w,H,tt]=B[it];G.position.set(U,w+tt*.48,H),G.scale.set(1,tt,1)}),yt(new Is(1),W(),B.length*5,(G,it)=>{const[U,w,H,tt]=B[Math.floor(it/5)],ot=it*fi/5;G.position.set(U+Math.sin(ot)*.048,w+tt,H+Math.cos(ot)*.048),G.scale.set(.036,.038,.064),G.rotation.set(-.38,ot,0,"YXZ")}),yt(k,z,B.length,(G,it)=>{const[U,w,H,tt]=B[it];G.position.set(U,w+tt+.026,H),G.rotation.set(0,0,0),G.scale.setScalar(.032)}),yt(new Gn(1,1,3),dt,6200,G=>{const it=t()*32-16,U=t()*32-16,w=.06+t()*.23;G.position.set(it,Z(it,U)+w*.4,U),G.rotation.set(0,t()*fi,.3),G.scale.set(.025,w,.024)})}const se=n(r,1700,26,13,x?11787519:16770202,M?.17:.092,t);(x||M)&&Lt.push(B=>{const W=se.geometry.attributes.position;for(let G=0;G<W.count;G++)W.setY(G,(G*1.618+13-B*(x?4:.67)%13)%13);W.needsUpdate=!0});const Xt=i.text.split(/[，。！？、；,!?\n]+/).map(B=>B.trim()).filter(Boolean).flatMap(B=>B.match(/.{1,26}/gu)||[]).slice(0,8);Xt.length||Xt.push(i.title);function Yt(B){const W=E(B,new ue(new Ue(.25,.009,8,36),z));W.rotation.x=.56}let wt=null;const Qt=Xt.map((B,W)=>{const G=W*fi/Xt.length+.2,it=6+W%3*2,U=Math.sin(G)*it,w=4-Math.cos(G)*it,H=c?5+W%4*2.3:Z(U,w)+1.35,tt=F(r,new Me(.14),z,U,H,w);return tt.scale.set(1,1.75,1),e(tt,16760160,1.25,0,1),Yt(tt),Lt.push(ot=>{tt.rotation.y=ot,tt.position.y=H+.15*Math.sin(ot+W)}),tt});if(r.traverse(B=>{!s&&B.isMesh&&B.material.isMeshStandardMaterial&&(B.castShadow=!0,B.receiveShadow=!0)}),s&&!m&&!c){const B=new vn({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 p;void main(){p=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 p;void main(){gl_FragColor=vec4(.015,.009,.065,.49*(1.-smoothstep(.0,.49,length(p))));}"}),W=new ti(1.5,1.2);for(const G of Pt.targets){if(/星鲸|夜枭|猫头鹰|星塔|灯塔|小屋|鸟居|星瓶|愿灯/.test(G.name))continue;const it=E(r,new ue(W,B));it.rotation.x=-Math.PI/2,Lt.push(()=>{const{x:U,z:w}=G.p.position;it.position.set(U,Z(U,w)+.045,w),it.rotation.order="YXZ",it.rotation.x=-Math.PI/2-Math.atan(Z(U,w+.5)-Z(U,w-.5)),it.rotation.y=Math.atan(Z(U+.5,w)-Z(U-.5,w))})}}const Ht=n(r,172,1,1,16768135,.16,t);Ht.visible=!1;let qt=-1/0,P=null;function A(B,W){qt=W,Ht.position.copy(B),Et.position.copy(B),Et.position.y+=.44}const et=w_({d:i,story:a,art:Pt,scene:r,group:L,put:E,shape:F,glow:e,sparks:n,heights:Z,flying:c,gold:z,white:J,burst:A}),Tt=new Set;let Y="",ft=0;return{scene:r,flying:c,quest:et,touch(B,W,G){var w;const it=B.intersectObjects(Pt.targets.map(H=>H.p),!0).find(H=>H.object.isMesh);if(!it)return;let U=it.object;for(;U&&U.parent!==r;)U=U.parent;if(P=Pt.targets.find(H=>H.p===U),!!P){if(et.nearby&&((w=et.step)==null?void 0:w.target)===P){et.act(G);return}!/塔|小屋|鸟居|灯|星瓶/.test(P.name)&&!et.locked&&et.talk.chat(P.name,et.step),Y="✧ "+De(P.name)+" · Spark activated",ft=W+1900,A(it.point,W),G(920)}},get passed(){return At},get nearest(){return wt},update(B,W,G,it,U=0){nt.value=B,Rt.position.copy(W),Q.rotation.y=B*.009;const w=Math.max(0,(G-qt)/1350),H=Math.max(0,1-w);for(const ht of Pt.targets)ht.energy=Math.max(ht===P?H:0,Math.min(1,Math.max(0,((ht.reaction||0)-G)/1800)));Ht.visible=w<1,Ht.visible&&(Ht.scale.setScalar(.12+w*1.7),Ht.material.opacity=H,Ht.rotation.y=w*2),Et.intensity=H*3,!x&&!M&&(se.rotation.y=B*.026,se.position.y=.31*Math.sin(B*.64)),Lt.forEach(ht=>ht(B));const tt=W.y;W.y=0,W.clampLength(0,20);const ot=Z(W.x,W.z)+1.6;W.y=c?Rs.clamp(tt,ot,16):ot,et.update(B,W,G,U);for(const ht of vt){if(!ht.visible)continue;const kt=ht.worldToLocal(W.clone());if(Math.abs(kt.z)<.46&&Math.hypot(kt.x,kt.y)<1.86){ht.visible=!1,A(ht.position,G),At++,it(550+60*At),Y=At===7?"All seven gates lit":"Star gates · "+At+" / 7";const It=Ia(i,"gate"+vt.indexOf(ht));It&&(Y+=" · "+It),ft=G+1800}}let Mt=1/0;wt=null,Qt.forEach((ht,kt)=>{if(Tt.has(kt))return;const It=W.distanceTo(ht.position);It<1.85?(A(ht.position,G),Tt.add(kt),ht.visible=!1,Y=[Xt[kt],Ia(i,"piece"+kt)].filter(Boolean).join(" · "),ft=G+5500,it(680+kt*50)):It<Mt&&(Mt=It,wt=ht.position)});const St=wt?Math.atan2(wt.x-W.x,W.z-wt.z)+U:0,Gt="↑↗→↘↓↙←↖"[(Math.round(St*8/fi)%8+8)%8];return[G<ft?"「"+Y+"」":Tt.size===Xt.length?"All fragments found":Gt+"  Find a spark · "+Math.ceil(Mt)+" m",Tt.size+" / "+Xt.length]},dispose(){r.traverse(B=>{var W,G;(W=B.geometry)==null||W.dispose(),(G=B.material)==null||G.dispose(),B.isInstancedMesh&&B.dispose()}),_t.shadow.dispose(),K.dispose(),pt.dispose()}}}const I_=""+new URL("atlas-small-1HOPauSb.webp",import.meta.url).href,N_=""+new URL("atlas-CKfR4c88.webp",import.meta.url).href,$n=Math.PI*2,Te=i=>document.querySelector(i);function Dc(i){let t=17;for(const e of i)t=Math.imul(t,31)+e.charCodeAt(0)>>>0;return()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296}function F_(i,t,e,n,s,r,a){const o=new l_({canvas:i,antialias:!0}),l=new ko,c=new qe(68,1,.04,65);l.background=new Jt(1381440),l.fog=new Ls(2170960,.055);const u=c.position;u.set(0,1.56,t.length?-1:2);let f=(e==null?void 0:e.yaw)||0,d=(e==null?void 0:e.pitch)??(t.length?0:.28),m=(e==null?void 0:e.idx)||0,_=null;e&&u.copy(e.pos);const M=new AbortController,p=(U,w,H)=>U.addEventListener(w,H,{signal:M.signal}),h=matchMedia("(pointer:coarse), (max-width:700px)").matches;let x=h?1.25:1.6;function T(){o.setPixelRatio(Math.min(devicePixelRatio,x)),o.setSize(innerWidth,innerHeight),c.aspect=innerWidth/innerHeight,c.updateProjectionMatrix()}T(),p(window,"resize",T);function v(U,w,H,tt=0,ot=0,Mt=0){const St=new ue(w,H);return U.add(St),St.position.set(tt,ot,Mt),St}const y=U=>new Re(U),S=new an({color:16761964,metalness:.48,roughness:.25}),g=new an({color:2433086});l.add(new Qo(16772607,11638271,1.6));const b=new Br(16768687,2.6);b.position.set(3,5,3),l.add(b);function D(U,w,H,tt=.015,ot=S){const Mt=v(U,new Ue(w,tt,8,80),ot,0,H);return Mt.rotation.x=Math.PI/2,Mt}const E=new ad().load(h?I_:N_,()=>{L[1].needsUpdate=!0}),L=[0,1].map(U=>{const w=U?E.clone():E;return w.colorSpace=je,w.repeat.x=.497,w.offset.x=U*.5+.001,w.anisotropy=4,w}),N=new ti(4.31,8.58),C=new Ne(.14,.19,8.6,12);for(let U=0;U<12;U++){const w=new Ie;l.add(w),w.rotation.y=$n*U/12;const H=L[+(U%3===0)];v(w,N,y({map:H,color:13024746}),0,4.29,-8),v(w,N,y({map:H,color:8879817}),0,-4.29,-8).scale.y=-1,v(w,C,g,2.14,4.3,-7.89);for(const tt of[.22,7.98,8.4])v(w,new Ne(.25,.26,.12,12),S,2.14,tt,-7.89)}v(l,new Ki(8.5,100),y({color:593193,transparent:!0,opacity:.77}),0,0).rotation.x=-Math.PI/2;for(const U of[1.2,1.32,3.21,3.28,4.75,4.83,7.5])D(l,U,.012,.01);for(let U=0;U<48;U++){const w=$n*U/48,H=v(l,new Me(.08),S,Math.sin(w)*3.06,.018,Math.cos(w)*3.06);H.rotation.y=w,H.scale.set(.48,.12,U%4?1:3)}for(const U of[5.8,6.1,8.48])D(l,U===8.48?8:2.7,U,.045);const k=document.createElement("canvas");k.width=k.height=128;const O=k.getContext("2d"),F=O.createRadialGradient(64,64,0,64,64,64);F.addColorStop(0,"white"),F.addColorStop(.28,"#ffffff60"),F.addColorStop(1,"#ffffff00"),O.fillStyle=F,O.fillRect(0,0,128,128);const z=new If(k);function J(U,w,H,tt,ot){const Mt=new Cf(new cu({map:z,color:w,transparent:!0,opacity:ot,blending:ys,depthWrite:!1}));return Mt.scale.setScalar(H),Mt.position.y=tt,U.add(Mt),Mt}function I(U,w,H,tt,ot,Mt,St=Math.random){const Gt=[];for(let It=0;It<w;It++){const Dt=St()*$n,Ot=Math.sqrt(St())*H;Gt.push(Math.sin(Dt)*Ot,St()*tt,Math.cos(Dt)*Ot)}const ht=new be;ht.setAttribute("position",new oe(Gt,3));const kt=new fu(ht,new Vo({color:ot,size:Mt,map:z,transparent:!0,depthWrite:!1,blending:ys}));return U.add(kt),kt}const $=I(l,2600,8,11,16768415,.073);I(l,2600,14,3,11656703,.12).position.y=8.5;const dt=[];for(let U=0;U<3;U++)D(l,1.25+U*.28,4.8,.019).rotation.set(.55+U*.9,U*1.7,.4);const _t=v(l,new Ke(.44,36,24),y({color:16772541}),0,4.8);J(_t,16759912,4,0,.83);for(let U=0;U<12;U++){const w=U*$n/12,H=v(l,new Me(.1),y({color:16766090}),Math.sin(w)*2.7,5.94,Math.cos(w)*2.7);H.scale.y=1.7}function Et(U,w){const H=Dc(U.id+U.text),tt=w*$n/12,ot=new Ie;l.add(ot),ot.position.set(Math.sin(tt)*4,0,-Math.cos(tt)*4);const Mt=new Jt(U.hue).offsetHSL((H()-.5)*.12,0,-.09);for(const[Je,on,sn,ii,Ns]of[[.47,.56,.08,.16,g],[.22,.37,.48,.68,g],[.44,.22,.87,.17,S],[.46,.46,.98,.09,g]])v(ot,new Ne(Je,on,ii,32),Ns,0,sn);for(const[Je,on]of[[.55,.065],[.47,.16],[.32,.4],[.245,.74],[.46,1.025]])D(ot,Je,on);D(ot,.34,1.03,.012,y({color:Mt}));const St=new Ie;ot.add(St),St.position.y=1.56;const Gt=.24+H()*.105,ht=.85+H()*.42,kt=H()*.13,It=[[0,-.31],[.16,-.3],[Gt,-.21],[Gt+.028,-kt],[Gt,.08],[.12,.24],[.085,.29],[.09,.39]],Dt=new qo(It.map(([Je,on])=>new Ft(Je,on*ht))),Ot=new Yo(Dt.getPoints(44),48),re=new vn({transparent:!0,depthWrite:!1,uniforms:{tint:{value:Mt}},vertexShader:`
 varying vec3 N,V;
 void main(){vec4 p=modelViewMatrix*vec4(position,1.);N=normalMatrix*normal;V=-p.xyz;gl_Position=projectionMatrix*p;}`,fragmentShader:`
 varying vec3 N,V;uniform vec3 tint;
 void main(){vec3 n=normalize(N),v=normalize(V);float f=pow(1.-abs(dot(n,v)),2.);
 float s=pow(max(0.,dot(reflect(-v,n),normalize(vec3(-.6,.7,.3)))),28.);
 gl_FragColor=vec4(tint*(.52+f)+vec3(f*.85+s),.23+.73*f+.68*s);
 #include <colorspace_fragment>
 }`});v(St,Ot,re);const Ee=v(St,new Is(.084+H()*.04,0),new td({color:Mt,emissive:Mt,emissiveIntensity:.65,flatShading:!0})),nn=D(St,.177,0,.005);nn.rotation.z=H()*3,nn.rotation.x=H()*2,I(St,85,Gt*.74,.34,16777215,.026,H).position.y=-.18,J(St,Mt,1.6,0,.48),J(St,Mt,.68,0,.95);const Ze=.39*ht;for(const Je of[Ze,Ze-.085])D(St,.104,Je,.019);v(St,new Ne(.083,.07,.112,20),S,0,Ze+.052),v(St,new Me(.058),y({color:Mt}),0,Ze+.15),D(St,.161,-.298*ht,.014);const Mn=v(St,new Ke(.43,12,8),y({visible:!1}));Mn.userData.i=w,dt.push({base:ot,body:St,core:Ee,hit:Mn,phase:H()*$n})}const nt=Math.floor(m/12)*12;t.slice(nt,nt+12).forEach(Et);const ct=new Ie;l.add(ct);for(let U=0;U<36;U++){const w=$n*U/36,H=2.5+Math.sin(7*w)*1.3,tt=v(ct,new Me(.06),y({color:U%2?16768161:10091263}),Math.sin(w)*H,3.4+Math.cos(w*5)*.64,Math.cos(w)*H);tt.scale.y=1.8,J(tt,tt.material.color,.78,0,.7)}const Rt=Te("#help"),Q=Te("#focusDream"),rt=Te("#stick"),Z=new Set,mt=new Ft,X=new bu,K=getComputedStyle(rt).display!=="none";function pt(U){if(m=(U+t.length)%t.length,Math.floor(m/12)*12!==nt){a({idx:m,pos:new q(0,1.56,0),yaw:-m%12*$n/12,pitch:0});return}_=dt[m-nt].base.position.clone().multiplyScalar(.51),_.y=1.56,s(460+m%12*24)}let xt=!1,yt,lt=null,Lt=null,vt,At=0;const Ct=Te("#room"),Zt=Te("#back");let bt=null;const Pt=document.createElement("button");Pt.id="gate",Pt.textContent=De("✧ 伙伴家园");const V=ch(Ct,Pt,t.length>0),se=Oc(Te("#tourBar"),Xt);function Xt(U,w){var ot;if(["home","plant","wish","decor"].includes(U)&&V.invite()){bt&&Yt();return}if(U==="dream"){bt&&Yt(),V.close(),Q.click();return}bt||Pt.click();const H=Te("#haven");if(!H)return;const tt={expand:"expand",plant:"tab1",decor:"tab2",home:"tab0"}[U];tt&&!(U==="home"&&H.querySelector("#starterTask:not([hidden])"))&&((ot=H.querySelector('[data-action="'+tt+'"]'))==null||ot.click()),(U==="gather"||U==="wish")&&(H.querySelector('[data-life="open"]').click(),U==="wish"&&Te("#islandLife [data-life=tab4]").click()),H.querySelector("section p").textContent=w}function Yt(){try{se(Gi())}catch{}bt==null||bt.dispose(),bt=null,Ct.classList.remove("visiting")}Pt.onclick=()=>{lt||bt||Lt||(P(),V.close(),Ct.classList.add("visiting"),bt=m_(Ct,o,J,I,n,s,Yt,Z,mt,P,Xt))};function wt(U){V.close();const w=t[U],H=dt[U-nt];vt={idx:U,pos:u.clone(),yaw:f,pitch:d},_=null,P(),et=null,o.shadowMap.enabled=!h,o.shadowMap.type=gs,lt=D_(w,Dc(w.id+w.text),J,I,h),yt=g_(Ct,lt.quest,s,()=>xt=!1);const tt=H.body.getWorldPosition(new q),ot=new qe(68,c.aspect,.04,80);if(ot.position.set(0,lt.flying?5:1.6,c.aspect<.6?5.35:4),lt.flying){const ht=document.createElement("div");ht.id="flight",ht.innerHTML='<button aria-label="Up">↑</button><button aria-label="Down">↓</button>',Ct.append(ht);for(const[kt,It]of[...ht.children].entries()){const Dt=kt?"lower":"raise";It.onpointerdown=Ot=>{It.setPointerCapture(Ot.pointerId),Z.add(Dt)},It.onlostpointercapture=()=>Z.delete(Dt)}}const Mt=new _n(h?384:640,h?384:640),St=v(l,new Ki(1,64),y({map:Mt.texture,transparent:!0,depthTest:!1,fog:!1}));St.renderOrder=100,St.position.copy(tt),Lt={begin:performance.now(),center:tt,view:ot,rt:Mt,portal:St,from:c.quaternion.clone(),to:null};const Gt=c.clone();Gt.lookAt(tt),Lt.to=Gt.quaternion,Ct.className="entering",Zt.textContent="‹ Museum",Zt.onclick=()=>a(vt),Te("#add").textContent="Journal",Te("#add").onclick=()=>r(w,vt),Te(".heading").firstChild.textContent="✧　"+De(w.title)+"　✧",Te(".heading div").textContent="",Q.textContent="Follow light",Q.onclick=()=>{if(w.id==="SKY"&&(lt.passed>=7||!lt.nearest))return a(vt);lt.quest.stop(),xt=!xt},i.setAttribute("aria-label","Dream world")}function Qt(){if(!Lt)return;const{rt:U,portal:w}=Lt;l.remove(w),w.geometry.dispose(),w.material.dispose(),U.dispose(),Lt=null}function Ht(U){const{begin:w,center:H,view:tt,rt:ot,portal:Mt,from:St,to:Gt}=Lt,ht=n?1:Math.min(1,Math.max(0,(U-w)/2700)),kt=ht*ht*(3-2*ht);u.lerpVectors(vt.pos,H,kt*.982),c.quaternion.slerpQuaternions(St,Gt,Math.min(1,kt*3)),Mt.quaternion.copy(c.quaternion),Mt.scale.setScalar(.105+.32*kt),Mt.material.opacity=Math.min(1,ht*4);const It=c.aspect;tt.aspect=It,tt.updateProjectionMatrix();const Dt=2*u.distanceTo(H)*Math.tan(c.fov*Math.PI/360),Ot=Mt.scale.x*2/Dt;ot.texture.repeat.set(Ot/It,Ot),ot.texture.offset.set(.5-Ot/It/2,.5-Ot/2),lt.update(n?0:ht,tt.position,U,s),o.setRenderTarget(ot),o.render(lt.scene,tt),o.setRenderTarget(null),o.render(l,c),(Ot>Math.hypot(1,It)||ht===1)&&(Qt(),f=d=0,u.copy(tt.position),At=n?0:ht,Ct.className="dreaming",P(),s(1046))}function qt(U){if(lt)return;const w=dt[U-nt];if(Math.hypot(u.x-w.base.position.x,u.z-w.base.position.z)>2.65){pt(U);return}s(880),wt(U)}Te("#prev").onclick=()=>pt(m-1),Te("#next").onclick=()=>pt(m+1),Q.onclick=()=>t.length?qt(m):Te("#add").click();for(const U of["#prev","#next"])Te(U).hidden=t.length<2;p(window,"keydown",U=>{if(!document.querySelector("#friends,#islandLife[open],#weekBook[open]")){if(bt){U.code==="Escape"?Yt():Z.add(U.code);return}if(U.code==="KeyE"&&t.length&&!U.repeat){lt&&!Lt?yt.activate():qt(m);return}if(lt&&U.code==="Escape"){a(vt);return}lt!=null&&lt.flying&&U.code==="Space"&&U.preventDefault(),Z.add(U.code)}}),p(window,"keyup",U=>Z.delete(U.code));function P(){Z.clear(),mt.set(0,0),rt.firstChild.style.transform=""}p(window,"blur",P);function A(U){const w=rt.getBoundingClientRect();mt.set(U.clientX-w.left-48,U.clientY-w.top-48).clampLength(0,34),rt.firstChild.style.transform="translate("+mt.x+"px,"+mt.y+"px)",mt.divideScalar(34)}rt.onpointerdown=U=>{rt.setPointerCapture(U.pointerId),A(U)},rt.onpointermove=U=>{rt.hasPointerCapture(U.pointerId)&&A(U)},rt.onlostpointercapture=()=>{mt.set(0,0),rt.firstChild.style.transform=""};let et;i.onpointerdown=U=>{et||(i.setPointerCapture(U.pointerId),bt==null||bt.start(U),et={x:U.clientX,y:U.clientY,id:U.pointerId,total:0})},i.onpointermove=U=>{if((et==null?void 0:et.id)!==U.pointerId)return;const w=U.clientX-et.x,H=U.clientY-et.y;if(et.total+=Math.hypot(w,H),et.x=U.clientX,et.y=U.clientY,bt)return bt.move(U,w,H,et.total);et.total>5&&(_=null,f-=w*.005,d=Rs.clamp(d-H*.004,-1.18,1.4))},i.onpointercancel=U=>{U.pointerId===(et==null?void 0:et.id)&&(bt==null||bt.finish(!0),et=null)},i.onpointerup=U=>{if((et==null?void 0:et.id)!==U.pointerId)return;const w=et.total<6;if(et=null,bt==null||bt.finish(w),!w||Lt)return;if(bt)return bt.tap(U);if(X.setFromCamera(new Ft(2*U.clientX/innerWidth-1,1-2*U.clientY/innerHeight),c),lt){lt.touch(X,performance.now(),s);return}const H=X.intersectObjects(dt.map(tt=>tt.hit),!1)[0];H&&qt(nt+H.object.userData.i)};let Tt=performance.now();const Y=new q,ft=new q,B=new q(0,1,0);let W=0,G=0;function it(U){var Dt;const w=Math.min(.075,(U-Tt)/1e3);if(Tt=U,bt)return bt.frame(U);if(Lt){Ht(U);return}if(h&&!document.hidden&&(W++,G+=w,W===60)){const Ot=G>2.25?Math.max(.85,x-.2):G<1.25?Math.min(1.25,x+.1):x;Ot!==x&&(x=Ot,T()),W=G=0}const H=n?0:U*.001;$.rotation.y=H*.018,ct.rotation.y=H*.038;const tt=Ot=>Number(Z.has(Ot)),ot=tt("ArrowLeft")-tt("ArrowRight");if(f+=ot*w*1.8,Y.set(tt("KeyD")-tt("KeyA")+mt.x,0,tt("KeyS")-tt("KeyW")+tt("ArrowDown")-tt("ArrowUp")+mt.y).clampLength(0,1),lt!=null&&lt.quest.talk.current){xt=!1,P(),yt.update();const Ot=u.clone(),re=c.quaternion.clone();lt.quest.frameSpeaker(c),o.render(lt.scene,c),u.copy(Ot),c.quaternion.copy(re);return}if(lt){const Ot=lt.flying?Math.sign(tt("Space")+tt("raise")-tt("ShiftLeft")-tt("ShiftRight")-tt("lower")):0;(Y.lengthSq()||ot||et||Ot)&&(xt=!1,lt.quest.stop());const re=lt.quest.destination||(xt?lt.nearest:null);if(re){Y.subVectors(re,u),lt.flying||(Y.y=0);const on=Math.atan2(-Y.x,-Y.z)-f;f+=Math.atan2(Math.sin(on),Math.cos(on))*(n?1:1-Math.exp(-w*5)),d*=Math.exp(-w*5);const sn=Y.length(),ii=lt.quest.destination?lt.quest.stopDistance:.6;u.addScaledVector(Y.normalize(),n?Math.max(0,sn-ii):Math.min(sn,w*4.4*lt.quest.boost))}else lt.flying&&(Y.applyAxisAngle(new q(1,0,0),d),Ot&&(Y.y=Ot)),u.addScaledVector(Y.applyAxisAngle(B,f),w*(lt.flying?6.4:4.2));c.rotation.set(d,f,0,"YXZ"),At+=n?0:w;const[Ee,nn]=lt.update(At,u,U,s,f);yt.update(),(Ee.startsWith("「")||!lt.nearest)&&(xt=!1);const Ze=((Dt=t[m])==null?void 0:Dt.id)==="SKY"&&(lt.passed>=7||!lt.nearest);Q.hidden=!Ze&&(!lt.nearest||Ee.startsWith("「"));const Mn=Ze?"✧ My museum":xt?"Stop":"Follow light";Q.textContent!==Mn&&(Q.textContent=Mn),Rt.textContent!==Ee&&(Rt.textContent=Ee);const Je=lt.flying?(K?"Hold ↑ ↓ to fly":"Space up · Shift down")+"　"+u.y.toFixed(1)+" m　✦ "+nn+"　◎ "+lt.passed+"/7":"Fragments　"+nn;Te(".heading div").textContent!==Je&&(Te(".heading div").textContent=Je),o.render(lt.scene,c);return}if((Y.lengthSq()||ot)&&(_=null),_){const Ot=n?1:1-Math.exp(-w*5);u.lerp(_,Ot);const re=Math.atan2(-_.x,-_.z)-f;f+=Math.atan2(Math.sin(re),Math.cos(re))*Ot,d*=1-Ot,u.distanceTo(_)<.01&&Math.cos(re)>.999&&(_=null)}else u.addScaledVector(Y.applyAxisAngle(B,f),w*2.9);u.y=0,u.clampLength(0,7.35);for(const Ot of dt)Y.subVectors(u,Ot.base.position),Y.length()<.83&&u.copy(Ot.base.position).add(Y.setLength(.83));u.y=1.56,c.rotation.set(d,f,0,"YXZ"),c.getWorldDirection(ft);let Mt=.86;dt.forEach(({body:Ot,base:re,core:Ee,phase:nn},Ze)=>{Ot.position.y=1.56+.053*Math.sin(H*1.45+nn),Ot.rotation.y=H*.47+nn,Ee.rotation.x=H+nn,Y.subVectors(re.position,u),Y.y=0;const Mn=Y.normalize().dot(ft);!_&&Mn>Mt&&(Mt=Mn,m=nt+Ze)});const St=dt[m-nt],Gt=St&&Math.hypot(u.x-St.base.position.x,u.z-St.base.position.z)<=2.65,ht=St?(Gt?"Visit":"Approach")+" · "+De(t[m].title):"Write a dream",kt=t[m],It=kt?(t.length>12?"Room "+(nt/12+1)+" · ":"")+kt.date+"　·　"+kt.symbols.split(" · ")[0]+"　·　"+(m+1)+" / "+t.length:"Write a dream to light a bottle";Te(".heading div").textContent!==It&&(Te(".heading div").textContent=It),Q.textContent!==ht&&(Q.textContent=ht,Rt.textContent=K?"Move with joystick · Drag to look · Tap a bottle":"WASD to move · Drag to look · Press E"),o.render(l,c)}return e!=null&&e.direct&&(c.rotation.set(d,f,0,"YXZ"),wt(m)),e!=null&&e.direct||V.start(),o.setAnimationLoop(it),()=>{Qt(),Yt(),lt==null||lt.dispose(),M.abort(),o.setAnimationLoop(null),l.traverse(U=>{var w,H;(w=U.geometry)==null||w.dispose(),(H=U.material)==null||H.dispose()}),L.forEach(U=>U.dispose()),z.dispose(),o.dispose(),o.forceContextLoss()}}export{F_ as explore};
