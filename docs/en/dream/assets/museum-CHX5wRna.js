import{t as tn,j as Gu,a as Lc,p as Gi,b as Mr,h as Hu,d as Aa,c as Vu,r as qr,e as Wu,f as _s,i as Xu,g as qu,k as Yu}from"./index-D8sKanIl.js";const Dc="bublaxy:moonbay:v1",_t=(i,t)=>typeof document<"u"&&document.documentElement.lang==="en"?t:i,Ic=[["星木","Wood"],["月露","Dew"],["星砂","Dust"]],zi={cottage:[0,"松果屋","Pine lodge",[4,0,1]],observatory:[0,"观星塔","Star tower",[3,0,3]],lily:[1,"月光百合","Moon lily",[0,2,0]],sage:[1,"萤火草","Glow sage",[0,1,1]],lamp:[2,"琥珀灯","Amber lamp",[1,0,1]],crystal:[2,"极光石","Aurora gem",[0,1,2]],chime:[2,"风铃架","Wind chime",[2,1,0]]},Ra=[[[-2.04,-1.8],[2.04,-1.8]],[[-1.52,1.25],[0,2.36],[1.52,1.25]],[[-2.8,.08],[0,-2.34],[2.8,.08]]],Sr=[["窗边的信","Window Letter","伙伴搬进了新家，在窗台留下一袋星木。","A spirit moved in and left a bundle of wood on the sill.",[2,0,0]],["花间访客","Garden Visitor","伙伴为花朵引来一群萤火虫，翅膀上凝着月露。","Your gardener led fireflies to the blooms. Their wings shimmer with dew.",[0,3,0]],["月湾合奏","Moon Bay Duet","两位伙伴在装饰旁合唱，月泉升起一圈星环。","Two friends sang beside your decorations. A halo rose from the spring.",[0,0,4]]],fi=i=>i.map((t,e)=>t?t+" "+_t(...Ic[e]):"").filter(Boolean).join(" · ");function Eo(){return JSON.parse(localStorage.getItem(Dc)||"null")||{bag:[2,2,1],plots:Ra.map(t=>t.map(()=>null)),events:[],claims:{}}}function ws(i){try{const t=Eo();return i(t)?(localStorage.setItem(Dc,JSON.stringify(t)),t):null}catch{return!1}}function Hi(i,t){i.bag=i.bag.map((e,n)=>e+t[n])}function Ca(i,t){if(!i.id||i.id==="SKY")return"";const e=i.id+"."+t,n=t==="end"?[4,3,3]:t.startsWith("gate")?[0,0,1]:/花|林|树|forest|tree|flower/i.test(i.text)?[3,1,0]:/海|雨|水|sea|rain|water/i.test(i.text)?[1,3,0]:[1,1,1],s=ws(r=>r.claims[e]?!1:(r.claims[e]=!0,Hi(r,n),!0));return s===!1?_t("家园未保存","Could not save supplies"):s?"✧ "+_t("家园","Haven")+" +"+fi(n):""}const un=(i,t=Date.now())=>(i==null?void 0:i.due)<=t;function dl(i,t,e,n,s=Date.now()){var o;const r=i.plots[t][e],a=zi[n];if(a&&a[0]===t&&!r){if(a[3].some((c,u)=>i.bag[u]<c))return!1;const l=Uc(i,t,e);if(!l)return!1;Hi(i,a[3].map(c=>-c)),i.plots[t][e]={id:n,pos:l,...t===1?{due:s+6e4}:{}}}else if(r&&t===1&&n==="water"&&!r.water&&!un(r,s))r.water=!0,r.due-=3e4;else if(r&&t===1&&n==="tend"&&!r.tended&&!un(r,s))r.tended=!0,r.due-=15e3;else if(r&&t===1&&n==="harvest"&&un(r,s))Hi(i,r.id==="lily"?[0,3,1]:[2,1,1]),i.plots[t][e]=null;else if(r&&t!==1&&n==="store"){if((o=r.room)!=null&&o.some(Boolean))return!1;Hi(i,zi[r.id][3]),i.plots[t][e]=null}else return!1;return!0}function Ku(i,t,e){if(i.events.some(o=>o.which===t))return!1;const[n,s,r]=i.plots,a=[n.some(Boolean),s.some(o=>un(o)),r.some(Boolean)&&e.length>=2];return!e.length||!a[t]?!1:(i.events.push({which:t,actors:e.slice(0,t===2?2:1)}),Hi(i,Sr[t][4]),!0)}const ki={tank:["星海鱼缸","Star aquarium",.7,!0],clock:["潮汐钟","Tide clock",.48,!0],spring:["樱花灯","Bloom lantern",.4,!0],summer:["珊瑚灯","Coral lantern",.4,!0],fall:["枫叶灯","Maple lantern",.4,!0],winter:["冰晶灯","Frost lantern",.4,!0],bed:["云朵床","Cloud bed",.81],desk:["星图桌","Star desk",.66],shelf:["藏书架","Bookshelf",.76],light:["月球灯","Moon lamp",.33],seat:["贝壳椅","Shell seat",.48]},Pa=[[-1.8,-1.6],[.2,-1.65],[1.95,-1.65],[-1.95,.7],[1.7,.55],[0,.35]],Nc=[[4,2,2],[7,3,4]],Zu=[[[4,-2],[-5.45,-2]],[[3.6,2.5],[-4.9,2.7]],[[-4.5,.1],[5.8,.6]]],wo=i=>4.3+(i.level||0)*1.65,Vi=(i,t,e)=>{var n;return((n=i.plots[t][e])==null?void 0:n.pos)||Ra[t][e]||Zu[t][e-Ra[t].length]};function qi(i,t,e,[n,s],r=-1,a){if(!Number.isFinite(n+s))return!1;const o=r>=0,l=[.91,.43,.36],c=o?[i.plots[0][r].room||[]]:i.plots,u=o?ki[a||c[0][e].id][2]:l[t];return(o?Math.max(Math.abs(n),Math.abs(s))+u>3:Math.hypot(n,s)+u>wo(i)-.13||Math.hypot(n,s)<1+u)?!1:c.every((f,h)=>f.every((m,_)=>{if(!m||_===e&&(o||h===t))return!0;const[v,d]=o?m.pos:Vi(i,h,_);return Math.hypot(n-v,s-d)>=u+(o?ki[m.id][2]:l[h])}))}function Uc(i,t,e,n=-1,s){const r=n>=0?Pa[e]:Vi(i,t,e);if(qi(i,t,e,r,n,s))return r;const a=n>=0?3:wo(i);for(let o=.2;o<a;o+=.25)for(let l=0;l<48;l++){const c=[Math.sin(l*Math.PI/24)*o,Math.cos(l*Math.PI/24)*o];if(qi(i,t,e,c,n,s))return c}}function Ju(i){const t=Nc[i.level||0];return!t||t.some((e,n)=>e>i.bag[n])?!1:(Hi(i,t.map(e=>-e)),i.level=(i.level||0)+1,i.plots.forEach(e=>e.push(null)),!0)}const pl="bublaxy:museum-tour:v1";function $u(i,t,e){const n=document.createElement("div");n.id="tourBar";const s=document.createElement("button");s.id="tourOpen",s.textContent=_t("✧ 导览","✧ Guide");const r=document.createElement("div");r.id="tourCard",r.hidden=!0,r.innerHTML='<strong></strong><p aria-live="polite"></p><div><button id="tourSkip"></button><button id="tourGo"></button><button id="tourNext"></button></div>',n.append(t,s,r),i.append(n);const a=[[_t("瓶中的梦","Dreams in bottles"),e?_t("拖动环顾，轻点发光的梦瓶走近它，再点一次重温梦境。","Drag to look around. Tap a glowing bottle to approach, then tap again to enter."):_t("记下一场梦，它就会变成发光的梦瓶。点梦瓶可以回到梦里。","Write a dream to light your first bottle. Tap it to return to that world."),e?_t("找梦瓶","Find bottle"):_t("记梦","Write"),()=>i.querySelector("#focusDream").click()],[_t("伙伴家园 · 梦境小岛","Companion island"),_t("从「伙伴家园」登岛，在「生活」里钓鱼、做饭。在两场梦里结识同一位伙伴，攒够 5 ♥ 就能邀它入住。","Open Spirit haven to visit your island. Tap Life to fish or cook. Meet a friend in two dreams and earn 5 ♥ to have them move in."),_t("去小岛","Visit"),()=>t.click()],[_t("隐藏彩蛋 · 窗边的信","Secret · Window Letter"),_t("在岛上建一间小屋，等伙伴回来休息。打开「奇遇」还能找到另外两条线索。","Build a cottage and wait for a resident to rest. Open Tales for two more clues."),_t("看奇遇","Tales"),()=>{var m;t.click(),(m=i.querySelector('[data-action="tab3"]'))==null||m.click()}]];let o=0;const l=r.querySelector("#tourSkip"),c=r.querySelector("#tourNext"),u=r.querySelector("#tourGo");function f(){if(!r.hidden){r.hidden=!0,s.setAttribute("aria-expanded","false");try{localStorage.setItem(pl,"1")}catch{}}}function h(m){o=m;const[_,v,d]=a[m];r.hidden=!1,s.setAttribute("aria-expanded","true"),r.querySelector("strong").textContent="✦ "+(m+1)+" / 3　"+_,r.querySelector("p").textContent=v,l.textContent=m?_t("上一步","Back"):_t("跳过","Skip"),u.textContent=d,c.textContent=m===2?_t("完成","Done"):_t("下一步","Next"),r.scrollTop=0}return s.onclick=()=>r.hidden?h(0):f(),l.onclick=()=>o?h(o-1):f(),c.onclick=()=>o===2?f():h(o+1),u.onclick=()=>{const m=a[o][3];f(),m()},{close:f,start(){try{if(localStorage.getItem(pl))return}catch{}h(0)}}}const Fn={fish:["银鳞鱼","Silverscale",4,2],ore:["星矿","Star ore",5,3],wood:["星木","Wood",4,2],dew:["月露","Dew",3,1],dust:["星砂","Dust",6,3],stew:["月露鱼汤","Moon soup",0,8],grill:["星火烤鱼","Star roast",0,12],tank:["星海鱼缸","Star aquarium",0,17],clock:["潮汐钟","Tide clock",0,21],spring:["樱花灯","Bloom lantern"],summer:["珊瑚灯","Coral lantern"],fall:["枫叶灯","Maple lantern"],winter:["冰晶灯","Frost lantern"],coin:["月币","Coins"]},La={stew:{fish:1,dew:1},grill:{fish:2,dust:1},tank:{fish:1,ore:2,wood:1},clock:{ore:3,wood:2,dust:1}},Qu=[["winter","冰湖星祭","Frozen Lake Festival",{ore:3,stew:1}],["spring","花朝集会","Blossom Fair",{wood:2,fish:2}],["summer","潮汐夜市","Summer Tides",{fish:3,dew:1}],["fall","丰收晚宴","Harvest Feast",{grill:1,wood:2}]],yn=i=>_t(...Fn[i]),Yi=(i,t)=>{var n;const e=["wood","dew","dust"].indexOf(t);return e>=0?i.bag[e]:((n=i.life)==null?void 0:n.stock[t])||0},Da=(i,t)=>Object.entries(t).every(([e,n])=>Yi(i,e)>=n);function Ts(i,t,e){const n=["wood","dew","dust"].indexOf(t);n>=0?i.bag[n]+=e:i.life.stock[t]=Yi(i,t)+e}function As(i){const t=new Date(i),e=t.getMonth(),n=t.getFullYear(),s=Math.floor(Date.UTC(n,e,t.getDate())/864e5),r=Qu[Math.floor((e+1)%12/3)];return{serial:s,season:r,festival:r[0]+(n+(e===11?1:0)),tasks:["fish","ore",["cook","sell","craft"][s%3]]}}function Fc(i,t){const e=i.life??(i.life={stock:{coin:10},jobs:{},festivals:[],thanks:{},boost:0}),{serial:n}=As(t);return(!e.day||e.day.serial!==n)&&(e.day={serial:n,progress:{},claimed:[],wishes:[]}),e}function Oc(i){return Array.from(i).reduce((t,e)=>t+e.codePointAt(0),0)}const Bc=(i,t)=>["fish","ore","stew","grill"][(Oc(i)+t)%4],xs=(i,t)=>["fish","ore","wood"][(Oc(i)+t)%3];function ju(i,t,e){var r;const n=Fc(i,e),s=[];for(const a of t){const o=(r=n.jobs)[a]??(r[a]={since:e}),l=Math.max(0,Math.floor((e-o.since)/9e4));if(!l)continue;const c=xs(a,As(o.since).serial),u=Math.min(l,6)*(1+Math.min(2,Math.floor((n.thanks[a]||0)/3)));Ts(i,c,u),s.push({who:a,id:c,n:u}),o.since+=l*9e4}return s}function tf(i,t,e,n=[],s=Date.now()){var m,_;const r=Fc(i,s),a=r.day,{festival:o,season:l,tasks:c}=As(s);let u={},f={},h=t;if(t==="catch"&&["fish","ore"].includes(e)){const v=n.some(d=>xs(d,a.serial)===e);f[e]=1+Number(v)+ +(r.boost>0),r.boost&&r.boost--,h=e}else if(t==="make"&&Object.hasOwn(La,e))u=La[e],f[e]=1,h=["stew","grill"].includes(e)?"cook":"craft";else if(t==="eat"&&["stew","grill"].includes(e)){if(r.boost||!Yi(i,e))return;u[e]=1,r.boost=e==="stew"?3:5}else if(t==="buy"&&((m=Fn[e])!=null&&m[2]))u.coin=Fn[e][2],f[e]=1;else if(t==="sell"&&((_=Fn[e])!=null&&_[3]))u[e]=1,f.coin=Fn[e][3];else if(t==="wish"&&n.includes(e)){if(a.wishes.includes(e))return;u[Bc(e,a.serial)]=1,f={coin:12,dust:1}}else if(t==="daily"&&c.includes(e)){if(a.claimed.includes(e)||!a.progress[e])return;f={coin:6,wood:1}}else if(t==="season"&&e===o){if(r.festivals.includes(o))return;u=l[3],f={[l[0]]:1,coin:15}}else return;if(Da(i,u)){t==="wish"&&(a.wishes.push(e),r.thanks[e]=(r.thanks[e]||0)+1),t==="daily"&&a.claimed.push(e),t==="season"&&r.festivals.push(o),a.progress[h]=(a.progress[h]||0)+1;for(const[v,d]of Object.entries(u))Ts(i,v,-d);for(const[v,d]of Object.entries(f))Ts(i,v,d);return f}}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const To="188",ef=0,ml=1,nf=2,vs=1,sf=2,ms=3,hi=0,We=1,fn=2,Wi=0,Ms=1,Rs=2,gl=3,_l=4,rf=5,Oi=100,af=101,of=102,lf=103,cf=104,uf=200,ff=201,hf=202,df=203,zc=204,kc=205,pf=206,mf=207,gf=208,_f=209,xf=210,vf=211,Mf=212,Sf=213,yf=214,Ia=0,Na=1,Ua=2,Cs=3,Fa=4,Oa=5,Ba=6,za=7,Ao=0,bf=1,Ef=2,Bn=0,Gc=1,Hc=2,Vc=3,Wc=4,Xc=5,qc=6,Yc=7,Kc=300,Qn=301,di=302,yr=303,br=304,ka=1e3,On=1001,Ga=1002,ye=1003,Yr=1004,xl=1005,Ye=1006,wf=1007,Ki=1008,Qe=1009,Zc=1010,Jc=1011,Ps=1012,Ro=1013,Tn=1014,je=1015,An=1016,Co=1017,Po=1018,Zi=1020,$c=35902,Qc=35899,jc=1021,tu=1022,wn=1023,Gn=1026,Nn=1027,Lo=1028,Do=1029,pi=1030,Io=1031,No=1033,Er=33776,wr=33777,Tr=33778,Ar=33779,Ha=35840,Va=35841,Wa=35842,Xa=35843,qa=36196,Ya=37492,Ka=37496,Za=37488,Ja=37489,Cr=37490,$a=37491,Qa=37808,ja=37809,to=37810,eo=37811,no=37812,io=37813,so=37814,ro=37815,ao=37816,oo=37817,lo=37818,co=37819,uo=37820,fo=37821,ho=36492,po=36494,mo=36495,go=36283,_o=36284,Pr=36285,xo=36286,Tf=3200,Lr=0,Af=1,$n="",$e="srgb",Dr="srgb-linear",Ir="linear",pe="srgb",Kr=7680,Rf=519,Cf=512,Pf=513,Lf=514,eu=515,Df=516,If=517,nu=518,iu=519,su=35044,vl="300 es",hn=2e3,Ls=2001;function Nf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ds(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Uf(){const i=Ds("canvas");return i.style.display="block",i}const Ml={};function Nr(...i){const t="THREE."+i.shift();console.log(t,...i)}function ru(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Qt(...i){i=ru(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ue(...i){i=ru(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function dn(...i){const t=i.join(" ");t in Ml||(Ml[t]=!0,Qt(...i))}function Ff(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Of={[Ia]:Ia,[Ua]:Ba,[Fa]:Fa,[Cs]:Oa,[Na]:Na,[Ba]:Ua,[za]:za,[Oa]:Cs};class mi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Sl=1234567;const Ss=Math.PI/180,Is=180/Math.PI;function ti(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ze[i&255]+ze[i>>8&255]+ze[i>>16&255]+ze[i>>24&255]+"-"+ze[t&255]+ze[t>>8&255]+"-"+ze[t>>16&15|64]+ze[t>>24&255]+"-"+ze[e&63|128]+ze[e>>8&255]+"-"+ze[e>>16&255]+ze[e>>24&255]+ze[n&255]+ze[n>>8&255]+ze[n>>16&255]+ze[n>>24&255]).toLowerCase()}function ee(i,t,e){return Math.max(t,Math.min(e,i))}function Uo(i,t){return(i%t+t)%t}function Bf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function zf(i,t,e){return i!==t?(e-i)/(t-i):0}function ys(i,t,e){return(1-e)*i+e*t}function kf(i,t,e,n){return ys(i,t,1-Math.exp(-e*n))}function Gf(i,t=1){return t-Math.abs(Uo(i,t*2)-t)}function Hf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Vf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Wf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Xf(i,t){return i+Math.random()*(t-i)}function qf(i){return i*(.5-Math.random())}function Yf(i){i!==void 0&&(Sl=i);let t=Sl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Kf(i){return i*Ss}function Zf(i){return i*Is}function Jf(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function $f(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Ur(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Qf(i,t,e,n,s){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),u=a((t+n)/2),f=r((t-n)/2),h=a((t-n)/2),m=r((n-t)/2),_=a((n-t)/2);switch(s){case"XYX":i.set(o*u,l*f,l*h,o*c);break;case"YZY":i.set(l*h,o*u,l*f,o*c);break;case"ZXZ":i.set(l*f,l*h,o*u,o*c);break;case"XZX":i.set(o*u,l*_,l*m,o*c);break;case"YXY":i.set(l*m,o*u,l*_,o*c);break;case"ZYZ":i.set(l*_,l*m,o*u,o*c);break;default:Qt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Hr(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Fo(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;const e=Hr(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Oo(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;const e=Hr(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}const Ns={DEG2RAD:Ss,RAD2DEG:Is,generateUUID:ti,clamp:ee,euclideanModulo:Uo,mapLinear:Bf,inverseLerp:zf,lerp:ys,damp:kf,pingpong:Gf,smoothstep:Hf,smootherstep:Vf,randInt:Wf,randFloat:Xf,randFloatSpread:qf,seededRandom:Yf,degToRad:Kf,radToDeg:Zf,isPowerOfTwo:Jf,ceilPowerOfTwo:$f,floorPowerOfTwo:Ur,setQuaternionFromProperEuler:Qf,normalize:Oo,denormalize:Fo},el=class el{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};el.prototype.isVector2=!0;let It=el;class ji{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],h=r[a+0],m=r[a+1],_=r[a+2],v=r[a+3];if(f!==v||l!==h||c!==m||u!==_){let d=l*h+c*m+u*_+f*v;d<0&&(h=-h,m=-m,_=-_,v=-v,d=-d);let p=1-o;if(d<.9995){const x=Math.acos(d),w=Math.sin(x);p=Math.sin(p*x)/w,o=Math.sin(o*x)/w,l=l*p+h*o,c=c*p+m*o,u=u*p+_*o,f=f*p+v*o}else{l=l*p+h*o,c=c*p+m*o,u=u*p+_*o,f=f*p+v*o;const x=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=x,c*=x,u*=x,f*=x}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[a],h=r[a+1],m=r[a+2],_=r[a+3];return t[e]=o*_+u*f+l*m-c*h,t[e+1]=l*_+u*h+c*f-o*m,t[e+2]=c*_+u*m+o*h-l*f,t[e+3]=u*_-o*f-l*h-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),f=o(r/2),h=l(n/2),m=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=h*u*f+c*m*_,this._y=c*m*f-h*u*_,this._z=c*u*_+h*m*f,this._w=c*u*f-h*m*_;break;case"YXZ":this._x=h*u*f+c*m*_,this._y=c*m*f-h*u*_,this._z=c*u*_-h*m*f,this._w=c*u*f+h*m*_;break;case"ZXY":this._x=h*u*f-c*m*_,this._y=c*m*f+h*u*_,this._z=c*u*_+h*m*f,this._w=c*u*f-h*m*_;break;case"ZYX":this._x=h*u*f-c*m*_,this._y=c*m*f+h*u*_,this._z=c*u*_-h*m*f,this._w=c*u*f+h*m*_;break;case"YZX":this._x=h*u*f+c*m*_,this._y=c*m*f+h*u*_,this._z=c*u*_-h*m*f,this._w=c*u*f-h*m*_;break;case"XZY":this._x=h*u*f-c*m*_,this._y=c*m*f-h*u*_,this._z=c*u*_+h*m*f,this._w=c*u*f+h*m*_;break;default:Qt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],f=e[10],h=n+o+f;if(h>0){const m=.5/Math.sqrt(h+1);this._w=.25/m,this._x=(u-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>f){const m=2*Math.sqrt(1+n-o-f);this._w=(u-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>f){const m=2*Math.sqrt(1+o-n-f);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+u)/m}else{const m=2*Math.sqrt(1+f-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const nl=class nl{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(yl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(yl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*u,this.y=n+l*u+o*c-r*f,this.z=s+l*f+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Zr.copy(this).projectOnVector(t),this.sub(Zr)}reflect(t){return this.sub(Zr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};nl.prototype.isVector3=!0;let X=nl;const Zr=new X,yl=new ji,il=class il{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){const u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],m=n[5],_=n[8],v=s[0],d=s[3],p=s[6],x=s[1],w=s[4],M=s[7],A=s[2],S=s[5],g=s[8];return r[0]=a*v+o*x+l*A,r[3]=a*d+o*w+l*S,r[6]=a*p+o*M+l*g,r[1]=c*v+u*x+f*A,r[4]=c*d+u*w+f*S,r[7]=c*p+u*M+f*g,r[2]=h*v+m*x+_*A,r[5]=h*d+m*w+_*S,r[8]=h*p+m*M+_*g,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=u*a-o*c,h=o*l-u*r,m=c*r-a*l,_=e*f+n*h+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/_;return t[0]=f*v,t[1]=(s*c-u*n)*v,t[2]=(o*n-s*a)*v,t[3]=h*v,t[4]=(u*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=m*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return dn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Jr.makeScale(t,e)),this}rotate(t){return dn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Jr.makeRotation(-t)),this}translate(t,e){return dn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Jr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};il.prototype.isMatrix3=!0;let jt=il;const Jr=new jt,bl=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),El=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jf(){const i={enabled:!0,workingColorSpace:Dr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===pe&&(s.r=zn(s.r),s.g=zn(s.g),s.b=zn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===pe&&(s.r=Xi(s.r),s.g=Xi(s.g),s.b=Xi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===$n?Ir:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Dr]:{primaries:t,whitePoint:n,transfer:Ir,toXYZ:bl,fromXYZ:El,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:$e},outputColorSpaceConfig:{drawingBufferColorSpace:$e}},[$e]:{primaries:t,whitePoint:n,transfer:pe,toXYZ:bl,fromXYZ:El,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:$e}}}),i}const oe=jf();function zn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Xi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let xi;class th{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{xi===void 0&&(xi=Ds("canvas")),xi.width=t.width,xi.height=t.height;const s=xi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=xi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ds("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=zn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(zn(e[n]/255)*255):e[n]=zn(e[n]);return{data:e,width:t.width,height:t.height}}else return Qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let eh=0;class Bo{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:eh++}),this.uuid=ti(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push($r(s[a].image)):r.push($r(s[a]))}else r=$r(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function $r(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?th.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Qt("Texture: Unable to serialize Texture."),{})}let nh=0;const Qr=new X;class Ue extends mi{constructor(t=Ue.DEFAULT_IMAGE,e=Ue.DEFAULT_MAPPING,n=On,s=On,r=Ye,a=Ki,o=wn,l=Qe,c=Ue.DEFAULT_ANISOTROPY,u=$n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nh++}),this.uuid=ti(),this.name="",this.source=new Bo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new It(0,0),this.repeat=new It(1,1),this.center=new It(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Qr).x}get height(){return this.source.getSize(Qr).y}get depth(){return this.source.getSize(Qr).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){Qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Kc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ka:t.x=t.x-Math.floor(t.x);break;case On:t.x=t.x<0?0:1;break;case Ga:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ka:t.y=t.y-Math.floor(t.y);break;case On:t.y=t.y<0?0:1;break;case Ga:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ue.DEFAULT_IMAGE=null;Ue.DEFAULT_MAPPING=Kc;Ue.DEFAULT_ANISOTROPY=1;const sl=class sl{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){const e=ee(t.w,-1,1);this.w=2*Math.acos(e);const n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],u=l[4],f=l[8],h=l[1],m=l[5],_=l[9],v=l[2],d=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-v)<.01&&Math.abs(_-d)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+v)<.1&&Math.abs(_+d)<.1&&Math.abs(c+m+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const w=(c+1)/2,M=(m+1)/2,A=(p+1)/2,S=(u+h)/4,g=(f+v)/4,y=(_+d)/4;return w>M&&w>A?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=S/n,r=g/n):M>A?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=S/s,r=y/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=g/r,s=y/r),this.set(n,s,r,e),this}let x=Math.sqrt((d-_)*(d-_)+(f-v)*(f-v)+(h-u)*(h-u));return Math.abs(x)<.001&&(x=1),this.x=(d-_)/x,this.y=(f-v)/x,this.z=(h-u)/x,this.w=Math.acos((c+m+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};sl.prototype.isVector4=!0;let ve=sl;class ih extends mi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ye,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ue({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:Ye,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){const o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Bo(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class pn extends ih{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class au extends Ue{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ye,this.minFilter=ye,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class sh extends Ue{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ye,this.minFilter=ye,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const Gr=class Gr{constructor(t,e,n,s,r,a,o,l,c,u,f,h,m,_,v,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,f,h,m,_,v,d)}set(t,e,n,s,r,a,o,l,c,u,f,h,m,_,v,d){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=f,p[14]=h,p[3]=m,p[7]=_,p[11]=v,p[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Gr().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,s=1/vi.setFromMatrixColumn(t,0).length(),r=1/vi.setFromMatrixColumn(t,1).length(),a=1/vi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const h=a*u,m=a*f,_=o*u,v=o*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=m+_*c,e[5]=h-v*c,e[9]=-o*l,e[2]=v-h*c,e[6]=_+m*c,e[10]=a*l}else if(t.order==="YXZ"){const h=l*u,m=l*f,_=c*u,v=c*f;e[0]=h+v*o,e[4]=_*o-m,e[8]=a*c,e[1]=a*f,e[5]=a*u,e[9]=-o,e[2]=m*o-_,e[6]=v+h*o,e[10]=a*l}else if(t.order==="ZXY"){const h=l*u,m=l*f,_=c*u,v=c*f;e[0]=h-v*o,e[4]=-a*f,e[8]=_+m*o,e[1]=m+_*o,e[5]=a*u,e[9]=v-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const h=a*u,m=a*f,_=o*u,v=o*f;e[0]=l*u,e[4]=_*c-m,e[8]=h*c+v,e[1]=l*f,e[5]=v*c+h,e[9]=m*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const h=a*l,m=a*c,_=o*l,v=o*c;e[0]=l*u,e[4]=v-h*f,e[8]=_*f+m,e[1]=f,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=m*f+_,e[10]=h-v*f}else if(t.order==="XZY"){const h=a*l,m=a*c,_=o*l,v=o*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=h*f+v,e[5]=a*u,e[9]=m*f-_,e[2]=_*f-m,e[6]=o*u,e[10]=v*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(rh,t,ah)}lookAt(t,e,n){const s=this.elements;return Ze.subVectors(t,e),Ze.lengthSq()===0&&(Ze.z=1),Ze.normalize(),qn.crossVectors(n,Ze),qn.lengthSq()===0&&(Math.abs(n.z)===1?Ze.x+=1e-4:Ze.z+=1e-4,Ze.normalize(),qn.crossVectors(n,Ze)),qn.normalize(),Hs.crossVectors(Ze,qn),s[0]=qn.x,s[4]=Hs.x,s[8]=Ze.x,s[1]=qn.y,s[5]=Hs.y,s[9]=Ze.y,s[2]=qn.z,s[6]=Hs.z,s[10]=Ze.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],m=n[13],_=n[2],v=n[6],d=n[10],p=n[14],x=n[3],w=n[7],M=n[11],A=n[15],S=s[0],g=s[4],y=s[8],N=s[12],b=s[1],I=s[5],k=s[9],C=s[13],H=s[2],O=s[6],F=s[10],z=s[14],K=s[3],D=s[7],J=s[11],mt=s[15];return r[0]=a*S+o*b+l*H+c*K,r[4]=a*g+o*I+l*O+c*D,r[8]=a*y+o*k+l*F+c*J,r[12]=a*N+o*C+l*z+c*mt,r[1]=u*S+f*b+h*H+m*K,r[5]=u*g+f*I+h*O+m*D,r[9]=u*y+f*k+h*F+m*J,r[13]=u*N+f*C+h*z+m*mt,r[2]=_*S+v*b+d*H+p*K,r[6]=_*g+v*I+d*O+p*D,r[10]=_*y+v*k+d*F+p*J,r[14]=_*N+v*C+d*z+p*mt,r[3]=x*S+w*b+M*H+A*K,r[7]=x*g+w*I+M*O+A*D,r[11]=x*y+w*k+M*F+A*J,r[15]=x*N+w*C+M*z+A*mt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],f=t[6],h=t[10],m=t[14],_=t[3],v=t[7],d=t[11],p=t[15],x=l*m-c*h,w=o*m-c*f,M=o*h-l*f,A=a*m-c*u,S=a*h-l*u,g=a*f-o*u;return e*(v*x-d*w+p*M)-n*(_*x-d*A+p*S)+s*(_*w-v*A+p*g)-r*(_*M-v*S+d*g)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=t[9],h=t[10],m=t[11],_=t[12],v=t[13],d=t[14],p=t[15],x=e*o-n*a,w=e*l-s*a,M=e*c-r*a,A=n*l-s*o,S=n*c-r*o,g=s*c-r*l,y=u*v-f*_,N=u*d-h*_,b=u*p-m*_,I=f*d-h*v,k=f*p-m*v,C=h*p-m*d,H=x*C-w*k+M*I+A*b-S*N+g*y;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/H;return t[0]=(o*C-l*k+c*I)*O,t[1]=(s*k-n*C-r*I)*O,t[2]=(v*g-d*S+p*A)*O,t[3]=(h*S-f*g-m*A)*O,t[4]=(l*b-a*C-c*N)*O,t[5]=(e*C-s*b+r*N)*O,t[6]=(d*M-_*g-p*w)*O,t[7]=(u*g-h*M+m*w)*O,t[8]=(a*k-o*b+c*y)*O,t[9]=(n*b-e*k-r*y)*O,t[10]=(_*S-v*M+p*x)*O,t[11]=(f*M-u*S-m*x)*O,t[12]=(o*N-a*I-l*y)*O,t[13]=(e*I-n*N+s*y)*O,t[14]=(v*w-_*A-d*x)*O,t[15]=(u*A-f*w+h*x)*O,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,f=o+o,h=r*c,m=r*u,_=r*f,v=a*u,d=a*f,p=o*f,x=l*c,w=l*u,M=l*f,A=n.x,S=n.y,g=n.z;return s[0]=(1-(v+p))*A,s[1]=(m+M)*A,s[2]=(_-w)*A,s[3]=0,s[4]=(m-M)*S,s[5]=(1-(h+p))*S,s[6]=(d+x)*S,s[7]=0,s[8]=(_+w)*g,s[9]=(d-x)*g,s[10]=(1-(h+v))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=vi.set(s[0],s[1],s[2]).length();const o=vi.set(s[4],s[5],s[6]).length(),l=vi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),an.copy(this);const c=1/a,u=1/o,f=1/l;return an.elements[0]*=c,an.elements[1]*=c,an.elements[2]*=c,an.elements[4]*=u,an.elements[5]*=u,an.elements[6]*=u,an.elements[8]*=f,an.elements[9]*=f,an.elements[10]*=f,e.setFromRotationMatrix(an),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=hn,l=!1){const c=this.elements,u=2*r/(e-t),f=2*r/(n-s),h=(e+t)/(e-t),m=(n+s)/(n-s);let _,v;if(l)_=r/(a-r),v=a*r/(a-r);else if(o===hn)_=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Ls)_=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=hn,l=!1){const c=this.elements,u=2/(e-t),f=2/(n-s),h=-(e+t)/(e-t),m=-(n+s)/(n-s);let _,v;if(l)_=1/(a-r),v=a/(a-r);else if(o===hn)_=-2/(a-r),v=-(a+r)/(a-r);else if(o===Ls)_=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=_,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Gr.prototype.isMatrix4=!0;let fe=Gr;const vi=new X,an=new fe,rh=new X(0,0,0),ah=new X(1,1,1),qn=new X,Hs=new X,Ze=new X,wl=new fe,Tl=new ji;class Hn{constructor(t=0,e=0,n=0,s=Hn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ee(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:Qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return wl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Tl.setFromEuler(this),this.setFromQuaternion(Tl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Hn.DEFAULT_ORDER="XYZ";class zo{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let oh=0;const Al=new X,Mi=new ji,Cn=new fe,Vs=new X,ss=new X,lh=new X,ch=new ji,Rl=new X(1,0,0),Cl=new X(0,1,0),Pl=new X(0,0,1),Ll={type:"added"},uh={type:"removed"},Si={type:"childadded",child:null},jr={type:"childremoved",child:null};let ta=!0,ea=!0;class Fe extends mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:oh++}),this.uuid=ti(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Fe.DEFAULT_UP.clone();const t=new X,e=new Hn,n=new ji,s=new X(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new fe},normalMatrix:{value:new jt}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=ta,this.matrixWorldAutoUpdate=ea,this.matrixWorldNeedsUpdate=!1,this.layers=new zo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Mi.setFromAxisAngle(t,e),this.quaternion.multiply(Mi),this}rotateOnWorldAxis(t,e){return Mi.setFromAxisAngle(t,e),this.quaternion.premultiply(Mi),this}rotateX(t){return this.rotateOnAxis(Rl,t)}rotateY(t){return this.rotateOnAxis(Cl,t)}rotateZ(t){return this.rotateOnAxis(Pl,t)}translateOnAxis(t,e){return Al.copy(t).applyQuaternion(this.quaternion),this.position.add(Al.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Rl,t)}translateY(t){return this.translateOnAxis(Cl,t)}translateZ(t){return this.translateOnAxis(Pl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Cn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Vs.copy(t):Vs.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ss.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Cn.lookAt(ss,Vs,this.up):Cn.lookAt(Vs,ss,this.up),this.quaternion.setFromRotationMatrix(Cn),s&&(Cn.extractRotation(s.matrixWorld),Mi.setFromRotationMatrix(Cn),this.quaternion.premultiply(Mi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ue("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ll),Si.child=t,this.dispatchEvent(Si),Si.child=null):ue("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(uh),jr.child=t,this.dispatchEvent(jr),jr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Cn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Cn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Cn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ll),Si.child=t,this.dispatchEvent(Si),Si.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ss,t,lh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ss,ch,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),f=a(t.shapes),h=a(t.skeletons),m=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),m.length>0&&(n.animations=m),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return dn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ta}static set DEFAULT_MATRIX_AUTO_UPDATE(t){dn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ta=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return dn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ea}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){dn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ea=t}}Fe.DEFAULT_UP=new X(0,1,0);class Le extends Fe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const fh={type:"move"};class na{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const d=e.getJointPose(v,n),p=this._getHandJoint(c,v);d!==null&&(p.matrix.fromArray(d.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=d.radius),p.visible=d!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),m=.02,_=.005;c.inputState.pinching&&h>m+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=m-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(fh)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Le;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const ou={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},on={h:0,s:0,l:0},ri={h:0,s:0,l:0};function ia(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class qt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=$e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=oe.workingColorSpace){if(t=Uo(t,1),e=ee(e,0,1),n=ee(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ia(a,r,t+1/3),this.g=ia(a,r,t),this.b=ia(a,r,t-1/3)}return oe.colorSpaceToWorking(this,s),this}setStyle(t,e=$e){function n(r){r!==void 0&&parseFloat(r)<1&&Qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=$e){const n=ou[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=zn(t.r),this.g=zn(t.g),this.b=zn(t.b),this}copyLinearToSRGB(t){return this.r=Xi(t.r),this.g=Xi(t.g),this.b=Xi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$e){return oe.workingToColorSpace(ke.copy(this),t),Math.round(ee(ke.r*255,0,255))*65536+Math.round(ee(ke.g*255,0,255))*256+Math.round(ee(ke.b*255,0,255))}getHexString(t=$e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.workingToColorSpace(ke.copy(this),e);const n=ke.r,s=ke.g,r=ke.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=oe.workingColorSpace){return oe.workingToColorSpace(ke.copy(this),e),t.r=ke.r,t.g=ke.g,t.b=ke.b,t}getStyle(t=$e){oe.workingToColorSpace(ke.copy(this),t);const e=ke.r,n=ke.g,s=ke.b;return t!==$e?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(on),this.setHSL(on.h+t,on.s+e,on.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(on),t.getHSL(ri),on.s===0&&(on.h=ri.h),ri.s===0&&(ri.h=on.h);const n=ys(on.h,ri.h,e),s=ys(on.s,ri.s,e),r=ys(on.l,ri.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ke=new qt;qt.NAMES=ou;class Os{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new qt(t),this.density=e}clone(){return new Os(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class ko extends Fe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hn,this.environmentIntensity=1,this.environmentRotation=new Hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const ln=new X,Pn=new X,sa=new X,Ln=new X,yi=new X,bi=new X,Dl=new X,ra=new X,aa=new X,oa=new X,la=new ve,ca=new ve,ua=new ve;class Un{constructor(t=new X,e=new X,n=new X){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ln.subVectors(t,e),s.cross(ln);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ln.subVectors(s,e),Pn.subVectors(n,e),sa.subVectors(t,e);const a=ln.dot(ln),o=ln.dot(Pn),l=ln.dot(sa),c=Pn.dot(Pn),u=Pn.dot(sa),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;const h=1/f,m=(c*l-o*u)*h,_=(a*u-o*l)*h;return r.set(1-m-_,_,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ln)===null?!1:Ln.x>=0&&Ln.y>=0&&Ln.x+Ln.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Ln)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ln.x),l.addScaledVector(a,Ln.y),l.addScaledVector(o,Ln.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return la.setScalar(0),ca.setScalar(0),ua.setScalar(0),la.fromBufferAttribute(t,e),ca.fromBufferAttribute(t,n),ua.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(la,r.x),a.addScaledVector(ca,r.y),a.addScaledVector(ua,r.z),a}static isFrontFacing(t,e,n,s){return ln.subVectors(n,e),Pn.subVectors(t,e),ln.cross(Pn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ln.subVectors(this.c,this.b),Pn.subVectors(this.a,this.b),ln.cross(Pn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Un.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Un.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Un.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Un.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Un.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;yi.subVectors(s,n),bi.subVectors(r,n),ra.subVectors(t,n);const l=yi.dot(ra),c=bi.dot(ra);if(l<=0&&c<=0)return e.copy(n);aa.subVectors(t,s);const u=yi.dot(aa),f=bi.dot(aa);if(u>=0&&f<=u)return e.copy(s);const h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(n).addScaledVector(yi,a);oa.subVectors(t,r);const m=yi.dot(oa),_=bi.dot(oa);if(_>=0&&m<=_)return e.copy(r);const v=m*c-l*_;if(v<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(n).addScaledVector(bi,o);const d=u*_-m*f;if(d<=0&&f-u>=0&&m-_>=0)return Dl.subVectors(r,s),o=(f-u)/(f-u+(m-_)),e.copy(s).addScaledVector(Dl,o);const p=1/(d+v+h);return a=v*p,o=h*p,e.copy(n).addScaledVector(yi,a).addScaledVector(bi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class gi{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(cn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(cn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=cn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,cn):cn.fromBufferAttribute(r,a),cn.applyMatrix4(t.matrixWorld),this.expandByPoint(cn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ws.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ws.copy(n.boundingBox)),Ws.applyMatrix4(t.matrixWorld),this.union(Ws)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,cn),cn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(rs),Xs.subVectors(this.max,rs),Ei.subVectors(t.a,rs),wi.subVectors(t.b,rs),Ti.subVectors(t.c,rs),!fa(hh,Ei,wi,Ti,Xs)))return!1;Yn.subVectors(wi,Ei),Kn.subVectors(Ti,wi),ai.subVectors(Ei,Ti);let e=[0,-Yn.z,Yn.y,0,-Kn.z,Kn.y,0,-ai.z,ai.y,Yn.z,0,-Yn.x,Kn.z,0,-Kn.x,ai.z,0,-ai.x,-Yn.y,Yn.x,0,-Kn.y,Kn.x,0,-ai.y,ai.x,0];return fa(e,Ei,wi,Ti,Xs)?(qs.crossVectors(Yn,Kn),e=[qs.x,qs.y,qs.z],fa(e,Ei,wi,Ti,Xs)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,cn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(cn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Dn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Dn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Dn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Dn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Dn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Dn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Dn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Dn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Dn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Dn=[new X,new X,new X,new X,new X,new X,new X,new X],cn=new X,Ws=new gi,Ei=new X,wi=new X,Ti=new X,Yn=new X,Kn=new X,ai=new X,rs=new X,Xs=new X,qs=new X,oi=new X,hh=[1,0,0,0,1,0,0,0,1];function fa(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){oi.fromArray(i,r);const o=s.x*Math.abs(oi.x)+s.y*Math.abs(oi.y)+s.z*Math.abs(oi.z),l=t.dot(oi),c=e.dot(oi),u=n.dot(oi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const we=new X,Ys=new It;let dh=0;class mn extends mi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:dh++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=su,this.updateRanges=[],this.gpuType=je,this.version=0,this._normalizationScale=t!==void 0?Hr(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ys.fromBufferAttribute(this,e),Ys.applyMatrix3(t),this.setXY(e,Ys.x,Ys.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix3(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix4(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyNormalMatrix(t),this.setXYZ(e,we.x,we.y,we.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.transformDirection(t),this.setXYZ(e,we.x,we.y,we.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Fo(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Oo(t,this.array)}}class lu extends mn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class cu extends mn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class se extends mn{constructor(t,e,n){super(new Float32Array(t),e,n)}}const ph=new gi,as=new X,ha=new X;class ts{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):ph.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;as.subVectors(t,this.center);const e=as.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(as,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ha.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(as.copy(t.center).add(ha)),this.expandByPoint(as.copy(t.center).sub(ha))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let mh=0;const en=new fe,da=new Fe,Ai=new X,Je=new gi,os=new gi,vn=new X,Ks=new X,Zs=new X;class be extends mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mh++}),this.uuid=ti(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Nf(t)?cu:lu)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return en.makeRotationFromQuaternion(t),this.applyMatrix4(en),this}rotateX(t){return en.makeRotationX(t),this.applyMatrix4(en),this}rotateY(t){return en.makeRotationY(t),this.applyMatrix4(en),this}rotateZ(t){return en.makeRotationZ(t),this.applyMatrix4(en),this}translate(t,e,n){return en.makeTranslation(t,e,n),this.applyMatrix4(en),this}scale(t,e,n){return en.makeScale(t,e,n),this.applyMatrix4(en),this}lookAt(t){return da.lookAt(t),da.updateMatrix(),this.applyMatrix4(da.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ai).negate(),this.translate(Ai.x,Ai.y,Ai.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new se(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ue("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Je.setFromBufferAttribute(r),this.morphTargetsRelative?(Ks.addVectors(this.boundingBox.min,Je.min),Zs.addVectors(this.boundingBox.max,Je.max),this.boundingBox.expandByPoint(Ks),this.boundingBox.expandByPoint(Zs)):(this.boundingBox.expandByPoint(Je.min),this.boundingBox.expandByPoint(Je.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ue('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ts);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ue("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){const n=this.boundingSphere.center;if(Je.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];os.setFromBufferAttribute(o),this.morphTargetsRelative?(Ks.addVectors(Je.min,os.min),Zs.addVectors(Je.max,os.max),Je.expandByPoint(Ks),Je.expandByPoint(Zs)):(Je.expandByPoint(os.min),Je.expandByPoint(os.max))}Je.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)vn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(vn));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)vn.fromBufferAttribute(o,c),l&&(Ai.fromBufferAttribute(t,c),vn.add(Ai)),s=Math.max(s,n.distanceToSquared(vn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ue('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ue("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new mn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let N=0;N<n.count;N++)o[N]=new X,l[N]=new X;const u=new X,f=new X,h=new X,m=new It,_=new It,v=new It,d=new X,p=new X;function x(N,b,I){c[N]=c[b]=c[I]=1,u.fromBufferAttribute(n,N),f.fromBufferAttribute(n,b),h.fromBufferAttribute(n,I),m.fromBufferAttribute(r,N),_.fromBufferAttribute(r,b),v.fromBufferAttribute(r,I),f.sub(u),h.sub(u),_.sub(m),v.sub(m);const k=1/(_.x*v.y-v.x*_.y);isFinite(k)&&(d.copy(f).multiplyScalar(v.y).addScaledVector(h,-_.y).multiplyScalar(k),p.copy(h).multiplyScalar(_.x).addScaledVector(f,-v.x).multiplyScalar(k),o[N].add(d),o[b].add(d),o[I].add(d),l[N].add(p),l[b].add(p),l[I].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let N=0,b=w.length;N<b;++N){const I=w[N],k=I.start,C=I.count;for(let H=k,O=Math.min(t.count,k+C);H<O;H+=3)x(t.getX(H+0),t.getX(H+1),t.getX(H+2))}const M=new X,A=new X,S=new X,g=new X;function y(N){S.fromBufferAttribute(s,N),g.copy(S);const b=o[N];M.copy(b),M.sub(S.multiplyScalar(S.dot(b))).normalize(),M.lengthSq()===0&&(Math.abs(g.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(g,M).normalize()),A.crossVectors(g,b);const k=A.dot(l[N])<0?-1:1;a.setXYZW(N,M.x,M.y,M.z,k)}for(let N=0,b=n.count;N<b;++N)c[N]&&y(N);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new mn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,m=n.count;h<m;h++)n.setXYZ(h,0,0,0);const s=new X,r=new X,a=new X,o=new X,l=new X,c=new X,u=new X,f=new X;if(t)for(let h=0,m=t.count;h<m;h+=3){const _=t.getX(h+0),v=t.getX(h+1),d=t.getX(h+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,d),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,d),o.add(u),l.add(u),c.add(u),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let h=0,m=e.count;h<m;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)vn.fromBufferAttribute(t,e),vn.normalize(),t.setXYZ(e,vn.x,vn.y,vn.z)}toNonIndexed(){function t(o,l){const c=o.array,u=o.itemSize,f=o.normalized,h=new c.constructor(l.length*u);let m=0,_=0;for(let v=0,d=l.length;v<d;v++){o.isInterleavedBufferAttribute?m=l[v]*o.data.stride+o.offset:m=l[v]*u;for(let p=0;p<u;p++)h[_++]=c[m++]}return new mn(h,u,f)}if(this.index===null)return Qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new be,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){const h=c[u],m=t(h,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){const m=c[f];u.push(m.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(e))}const r=t.morphAttributes;for(const c in r){const u=[],f=r[c];for(let h=0,m=f.length;h<m;h++)u.push(f[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,u=a.length;c<u;c++){const f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class gh{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=su,this.updateRanges=[],this.version=0,this.uuid=ti()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Il(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Il(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Il(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ti()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const He=new X;class Fr{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Hr(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Nr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new mn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Fr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Nr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Fo(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Oo(t,this.data.array)}}const pa=new X,_h=new X,xh=new jt;class bn{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=pa.subVectors(n,e).cross(_h.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const s=t.delta(pa),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||xh.getNormalMatrix(t),s=this.coplanarPoint(pa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let vh=0;class ei extends mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vh++}),this.uuid=ti(),this.name="",this.type="Material",this.blending=Ms,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zc,this.blendDst=kc,this.blendEquation=Oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=Cs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Kr,this.stencilZFail=Kr,this.stencilZPass=Kr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){Qt(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new bn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new It().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new It().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class uu extends ei{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new qt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ri;const ls=new X,Ci=new X,Pi=new X,Li=new It,cs=new It,fu=new fe,Js=new X,us=new X,$s=new X,Nl=new It,ma=new It,Ul=new It;class Mh extends Fe{constructor(t=new uu){if(super(),this.isSprite=!0,this.type="Sprite",Ri===void 0){Ri=new be;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new gh(e,5);Ri.setIndex([0,1,2,0,2,3]),Ri.setAttribute("position",new Fr(n,3,0,!1)),Ri.setAttribute("uv",new Fr(n,2,3,!1))}this.geometry=Ri,this.material=t,this.center=new It(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ue('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ci.setFromMatrixScale(this.matrixWorld),fu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Pi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ci.multiplyScalar(-Pi.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;Qs(Js.set(-.5,-.5,0),Pi,a,Ci,s,r),Qs(us.set(.5,-.5,0),Pi,a,Ci,s,r),Qs($s.set(.5,.5,0),Pi,a,Ci,s,r),Nl.set(0,0),ma.set(1,0),Ul.set(1,1);let o=t.ray.intersectTriangle(Js,us,$s,!1,ls);if(o===null&&(Qs(us.set(-.5,.5,0),Pi,a,Ci,s,r),ma.set(0,1),o=t.ray.intersectTriangle(Js,$s,us,!1,ls),o===null))return;const l=t.ray.origin.distanceTo(ls);l<t.near||l>t.far||e.push({distance:l,point:ls.clone(),uv:Un.getInterpolation(ls,Js,us,$s,Nl,ma,Ul,new It),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}}function Qs(i,t,e,n,s,r){Li.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(cs.x=r*Li.x-s*Li.y,cs.y=s*Li.x+r*Li.y):cs.copy(Li),i.copy(t),i.x+=cs.x,i.y+=cs.y,i.applyMatrix4(fu)}const In=new X,ga=new X,js=new X,tr=new X;class Go{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,In)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=In.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(In.copy(this.origin).addScaledVector(this.direction,e),In.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ga.copy(t).add(e).multiplyScalar(.5),js.copy(e).sub(t).normalize(),tr.copy(this.origin).sub(ga);const r=t.distanceTo(e)*.5,a=-this.direction.dot(js),o=tr.dot(this.direction),l=-tr.dot(js),c=tr.lengthSq(),u=Math.abs(1-a*a);let f,h,m,_;if(u>0)if(f=a*l-o,h=a*o-l,_=r*u,f>=0)if(h>=-_)if(h<=_){const v=1/u;f*=v,h*=v,m=f*(f+a*h+2*o)+h*(a*f+h+2*l)+c}else h=r,f=Math.max(0,-(a*h+o)),m=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(a*h+o)),m=-f*f+h*(h+2*l)+c;else h<=-_?(f=Math.max(0,-(-a*r+o)),h=f>0?-r:Math.min(Math.max(-r,-l),r),m=-f*f+h*(h+2*l)+c):h<=_?(f=0,h=Math.min(Math.max(-r,-l),r),m=h*(h+2*l)+c):(f=Math.max(0,-(a*r+o)),h=f>0?r:Math.min(Math.max(-r,-l),r),m=-f*f+h*(h+2*l)+c);else h=a>0?-r:r,f=Math.max(0,-(a*h+o)),m=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(ga).addScaledVector(js,h),m}intersectSphere(t,e){if(t.radius<0)return null;In.subVectors(t.center,this.origin);const n=In.dot(this.direction),s=In.dot(In)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-h.z)*f,l=(t.max.z-h.z)*f):(o=(t.max.z-h.z)*f,l=(t.min.z-h.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,In)!==null}intersectTriangle(t,e,n,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,f=t.x-a.x,h=t.y-a.y,m=t.z-a.z,_=e.x-a.x,v=e.y-a.y,d=e.z-a.z,p=n.x-a.x,x=n.y-a.y,w=n.z-a.z,M=Math.abs(l),A=Math.abs(c),S=Math.abs(u);let g,y,N,b,I,k,C,H,O,F,z,K;if(M>=A&&M>=S?(N=l,k=f,O=_,K=p,l>=0?(g=c,y=u,b=h,I=m,C=v,H=d,F=x,z=w):(g=u,y=c,b=m,I=h,C=d,H=v,F=w,z=x)):A>=S?(N=c,k=h,O=v,K=x,c>=0?(g=u,y=l,b=m,I=f,C=d,H=_,F=w,z=p):(g=l,y=u,b=f,I=m,C=_,H=d,F=p,z=w)):(N=u,k=m,O=d,K=w,u>=0?(g=l,y=c,b=f,I=h,C=_,H=v,F=p,z=x):(g=c,y=l,b=h,I=f,C=v,H=_,F=x,z=p)),N===0)return null;const D=g/N,J=y/N,mt=1/N,ut=b-D*k,Ct=I-J*k,at=C-D*O,ft=H-J*O,dt=F-D*K,W=z-J*K,U=dt*ft-W*at,q=ut*W-Ct*dt,st=at*Ct-ft*ut;if(s){if(U<0||q<0||st<0)return null}else if((U<0||q<0||st<0)&&(U>0||q>0||st>0))return null;const j=U+q+st;if(j===0)return null;const tt=mt*(U*k+q*O+st*K);return(j>0?tt<0:tt>0)?null:this.at(tt/j,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ae extends ei{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=Ao,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Fl=new fe,li=new Go,er=new ts,Ol=new X,nr=new X,ir=new X,sr=new X,Bl=new X,zl=new X,kl=new X,rr=new It,ar=new It,or=new It,_a=new ve,lr=new ve,Gl=new X,cr=new X;class le extends Fe{constructor(t=new be,e=new Ae){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){const s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);const l=this.morphTargetInfluences;if(a&&l){lr.setScalar(0);for(let c=0,u=a.length;c<u;c++){const f=l[c];f!==0&&(_a.fromBufferAttribute(a[c],e),o?lr.addScaledVector(_a,f):lr.addScaledVector(_a.sub(n),f))}n.add(lr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),er.copy(n.boundingSphere),er.applyMatrix4(r),li.copy(t.ray).recast(t.near),!(er.containsPoint(li.origin)===!1&&(li.intersectSphere(er,Ol)===null||li.origin.distanceToSquared(Ol)>(t.far-t.near)**2))&&(Fl.copy(r).invert(),li.copy(t.ray).applyMatrix4(Fl),!(n.boundingBox!==null&&li.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,li)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,v=h.length;_<v;_++){const d=h[_],p=a[d.materialIndex],x=Math.max(d.start,m.start),w=Math.min(o.count,Math.min(d.start+d.count,m.start+m.count));for(let M=x,A=w;M<A;M+=3){const S=o.getX(M),g=o.getX(M+1),y=o.getX(M+2);s=ur(this,p,t,n,c,u,f,S,g,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{const _=Math.max(0,m.start),v=Math.min(o.count,m.start+m.count);for(let d=_,p=v;d<p;d+=3){const x=o.getX(d),w=o.getX(d+1),M=o.getX(d+2);s=ur(this,a,t,n,c,u,f,x,w,M),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,v=h.length;_<v;_++){const d=h[_],p=a[d.materialIndex],x=Math.max(d.start,m.start),w=Math.min(l.count,Math.min(d.start+d.count,m.start+m.count));for(let M=x,A=w;M<A;M+=3){const S=M,g=M+1,y=M+2;s=ur(this,p,t,n,c,u,f,S,g,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{const _=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let d=_,p=v;d<p;d+=3){const x=d,w=d+1,M=d+2;s=ur(this,a,t,n,c,u,f,x,w,M),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}}function Sh(i,t,e,n,s,r,a,o){let l;if(t.side===We?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===hi,o),l===null)return null;cr.copy(o),cr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(cr);return c<e.near||c>e.far?null:{distance:c,point:cr.clone(),object:i}}function ur(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,nr),i.getVertexAttribute("position",l,ir),i.getVertexAttribute("position",c,sr);const u=Sh(i,t,e,n,nr,ir,sr,Gl);if(u){const f=new X;Un.getBarycoord(Gl,nr,ir,sr,f),s&&(i.getVertexAttribute("uv",o,rr),i.getVertexAttribute("uv",l,ar),i.getVertexAttribute("uv",c,or),u.uv=new It().addScaledVector(rr,f.x).addScaledVector(ar,f.y).addScaledVector(or,f.z)),r&&(i.getVertexAttribute("uv1",o,rr),i.getVertexAttribute("uv1",l,ar),i.getVertexAttribute("uv1",c,or),u.uv1=new It().addScaledVector(rr,f.x).addScaledVector(ar,f.y).addScaledVector(or,f.z)),a&&(i.getVertexAttribute("normal",o,Bl),i.getVertexAttribute("normal",l,zl),i.getVertexAttribute("normal",c,kl),u.normal=new X().addScaledVector(Bl,f.x).addScaledVector(zl,f.y).addScaledVector(kl,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new X,materialIndex:0};Un.getNormal(nr,ir,sr,h.normal),u.face=h,u.barycoord=f}return u}class hu extends Ue{constructor(t=null,e=1,n=1,s,r,a,o,l,c=ye,u=ye,f,h){super(null,a,o,l,c,u,s,r,f,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Hl extends mn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Di=new fe,Vl=new fe,fr=[],Wl=new gi,yh=new fe,fs=new le,hs=new ts;class Or extends le{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Hl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,yh)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new gi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Di),Wl.copy(t.boundingBox).applyMatrix4(Di),this.boundingBox.union(Wl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ts),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Di),hs.copy(t.boundingSphere).applyMatrix4(Di),this.boundingSphere.union(hs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(fs.geometry=this.geometry,fs.material=this.material,fs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hs.copy(this.boundingSphere),hs.applyMatrix4(n),t.ray.intersectsSphere(hs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Di),Vl.multiplyMatrices(n,Di),fs.matrixWorld=Vl,fs.raycast(t,fr);for(let a=0,o=fr.length;a<o;a++){const l=fr[a];l.instanceId=r,l.object=this,e.push(l)}fr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Hl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new hu(new Float32Array(s*this.count),s,this.count,Lo,je));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const ci=new ts,bh=new It(.5,.5),hr=new X;class Us{constructor(t=new bn,e=new bn,n=new bn,s=new bn,r=new bn,a=new bn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=hn,n=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],f=r[5],h=r[6],m=r[7],_=r[8],v=r[9],d=r[10],p=r[11],x=r[12],w=r[13],M=r[14],A=r[15];if(s[0].setComponents(c-a,m-u,p-_,A-x).normalize(),s[1].setComponents(c+a,m+u,p+_,A+x).normalize(),s[2].setComponents(c+o,m+f,p+v,A+w).normalize(),s[3].setComponents(c-o,m-f,p-v,A-w).normalize(),n)s[4].setComponents(l,h,d,M).normalize(),s[5].setComponents(c-l,m-h,p-d,A-M).normalize();else if(s[4].setComponents(c-l,m-h,p-d,A-M).normalize(),e===hn)s[5].setComponents(c+l,m+h,p+d,A+M).normalize();else if(e===Ls)s[5].setComponents(l,h,d,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ci.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ci.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ci)}intersectsSprite(t){ci.center.set(0,0,0);const e=bh.distanceTo(t.center);return ci.radius=.7071067811865476+e,ci.applyMatrix4(t.matrixWorld),this.intersectsSphere(ci)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(hr.x=s.normal.x>0?t.max.x:t.min.x,hr.y=s.normal.y>0?t.max.y:t.min.y,hr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(hr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Xl=new fe;class Ho{constructor(){this.coordinateSystem=hn,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){const r=e[s];Xl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Us),n[s].setFromProjectionMatrix(Xl,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Us),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new Ho().copy(this)}}class Vo extends ei{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const ql=new fe,vo=new Go,dr=new ts,pr=new X;class du extends Fe{constructor(t=new be,e=new Vo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),dr.copy(n.boundingSphere),dr.applyMatrix4(s),dr.radius+=r,t.ray.intersectsSphere(dr)===!1)return;ql.copy(s).invert(),vo.copy(t.ray).applyMatrix4(ql);const o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){const h=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let _=h,v=m;_<v;_++){const d=c.getX(_);pr.fromBufferAttribute(f,d),Yl(pr,d,l,s,t,e,this)}}else{const h=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let _=h,v=m;_<v;_++)pr.fromBufferAttribute(f,_),Yl(pr,_,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Yl(i,t,e,n,s,r,a){const o=vo.distanceSqToPoint(i);if(o<e){const l=new X;vo.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class pu extends Ue{constructor(t=[],e=Qn,n,s,r,a,o,l,c,u){super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Eh extends Ue{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ji extends Ue{constructor(t,e,n=Tn,s,r,a,o=ye,l=ye,c,u=Gn,f=1){if(u!==Gn&&u!==Nn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:t,height:e,depth:f};super(h,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Bo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class mu extends Ji{constructor(t,e=Tn,n=Qn,s,r,a=ye,o=ye,l,c=Gn){const u={width:t,height:t,depth:1},f=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class gu extends Ue{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Vn extends be{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],f=[];let h=0,m=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new se(c,3)),this.setAttribute("normal",new se(u,3)),this.setAttribute("uv",new se(f,2));function _(v,d,p,x,w,M,A,S,g,y,N){const b=M/g,I=A/y,k=M/2,C=A/2,H=S/2,O=g+1,F=y+1;let z=0,K=0;const D=new X;for(let J=0;J<F;J++){const mt=J*I-C;for(let ut=0;ut<O;ut++){const Ct=ut*b-k;D[v]=Ct*x,D[d]=mt*w,D[p]=H,c.push(D.x,D.y,D.z),D[v]=0,D[d]=0,D[p]=S>0?1:-1,u.push(D.x,D.y,D.z),f.push(ut/g),f.push(1-J/y),z+=1}}for(let J=0;J<y;J++)for(let mt=0;mt<g;mt++){const ut=h+mt+O*J,Ct=h+mt+O*(J+1),at=h+(mt+1)+O*(J+1),ft=h+(mt+1)+O*J;l.push(ut,Ct,ft),l.push(Ct,at,ft),K+=6}o.addGroup(m,K,N),m+=K,h+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Wo extends be{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],u=e/2,f=Math.PI/2*t,h=e,m=2*f+h,_=n*2+r,v=s+1,d=new X,p=new X;for(let x=0;x<=_;x++){let w=0,M=0,A=0,S=0;if(x<=n){const N=x/n,b=N*Math.PI/2;M=-u-t*Math.cos(b),A=t*Math.sin(b),S=-t*Math.cos(b),w=N*f}else if(x<=n+r){const N=(x-n)/r;M=-u+N*e,A=t,S=0,w=f+N*h}else{const N=(x-n-r)/n,b=N*Math.PI/2;M=u+t*Math.sin(b),A=t*Math.cos(b),S=t*Math.sin(b),w=f+h+N*f}const g=Math.max(0,Math.min(1,w/m));let y=0;x===0?y=-.5/s:x===_&&(y=.5/s);for(let N=0;N<=s;N++){const b=N/s,I=b*Math.PI*2,k=Math.sin(I),C=Math.cos(I);p.x=-A*C,p.y=M,p.z=A*k,o.push(p.x,p.y,p.z),d.set(-A*C,S,A*k),d.normalize(),l.push(d.x,d.y,d.z),c.push(b+y,g)}if(x>0){const N=(x-1)*v;for(let b=0;b<s;b++){const I=N+b,k=N+b+1,C=x*v+b,H=x*v+b+1;a.push(I,k,C),a.push(k,H,C)}}}this.setIndex(a),this.setAttribute("position",new se(o,3)),this.setAttribute("normal",new se(l,3)),this.setAttribute("uv",new se(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wo(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class $i extends be{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new X,u=new It;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,h=3;f<=e;f++,h+=3){const m=n+f/e*s;c.x=t*Math.cos(m),c.y=t*Math.sin(m),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/t+1)/2,u.y=(a[h+1]/t+1)/2,l.push(u.x,u.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new se(a,3)),this.setAttribute("normal",new se(o,3)),this.setAttribute("uv",new se(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $i(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class De extends be{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],f=[],h=[],m=[];let _=0;const v=[],d=n/2;let p=0;x(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new se(f,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(m,2));function x(){const M=new X,A=new X;let S=0;const g=(e-t)/n;for(let y=0;y<=r;y++){const N=[],b=y/r,I=b*(e-t)+t;for(let k=0;k<=s;k++){const C=k/s,H=C*l+o,O=Math.sin(H),F=Math.cos(H);A.x=I*O,A.y=-b*n+d,A.z=I*F,f.push(A.x,A.y,A.z),M.set(O,g,F).normalize(),h.push(M.x,M.y,M.z),m.push(C,1-b),N.push(_++)}v.push(N)}for(let y=0;y<s;y++)for(let N=0;N<r;N++){const b=v[N][y],I=v[N+1][y],k=v[N+1][y+1],C=v[N][y+1];(t>0||N!==0)&&(u.push(b,I,C),S+=3),(e>0||N!==r-1)&&(u.push(I,k,C),S+=3)}c.addGroup(p,S,0),p+=S}function w(M){const A=_,S=new It,g=new X;let y=0;const N=M===!0?t:e,b=M===!0?1:-1;for(let k=1;k<=s;k++)f.push(0,d*b,0),h.push(0,b,0),m.push(.5,.5),_++;const I=_;for(let k=0;k<=s;k++){const H=k/s*l+o,O=Math.cos(H),F=Math.sin(H);g.x=N*F,g.y=d*b,g.z=N*O,f.push(g.x,g.y,g.z),h.push(0,b,0),S.x=O*.5+.5,S.y=F*.5*b+.5,m.push(S.x,S.y),_++}for(let k=0;k<s;k++){const C=A+k,H=I+k;M===!0?u.push(H,H+1,C):u.push(H+1,H,C),y+=3}c.addGroup(p,y,M===!0?1:2),p+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new De(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class kn extends De{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new kn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Bs extends be{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new se(r,3)),this.setAttribute("normal",new se(r.slice(),3)),this.setAttribute("uv",new se(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const w=new X,M=new X,A=new X;for(let S=0;S<e.length;S+=3)m(e[S+0],w),m(e[S+1],M),m(e[S+2],A),l(w,M,A,x)}function l(x,w,M,A){const S=A+1,g=[];for(let y=0;y<=S;y++){g[y]=[];const N=x.clone().lerp(M,y/S),b=w.clone().lerp(M,y/S),I=S-y;for(let k=0;k<=I;k++)k===0&&y===S?g[y][k]=N:g[y][k]=N.clone().lerp(b,k/I)}for(let y=0;y<S;y++)for(let N=0;N<2*(S-y)-1;N++){const b=Math.floor(N/2);N%2===0?(h(g[y][b+1]),h(g[y+1][b]),h(g[y][b])):(h(g[y][b+1]),h(g[y+1][b+1]),h(g[y+1][b]))}}function c(x){const w=new X;for(let M=0;M<r.length;M+=3)w.x=r[M+0],w.y=r[M+1],w.z=r[M+2],w.normalize().multiplyScalar(x),r[M+0]=w.x,r[M+1]=w.y,r[M+2]=w.z}function u(){const x=new X;for(let w=0;w<r.length;w+=3){x.x=r[w+0],x.y=r[w+1],x.z=r[w+2];const M=d(x)/2/Math.PI+.5,A=p(x)/Math.PI+.5;a.push(M,1-A)}_(),f()}function f(){for(let x=0;x<a.length;x+=6){const w=a[x+0],M=a[x+2],A=a[x+4],S=Math.max(w,M,A),g=Math.min(w,M,A);S>.9&&g<.1&&(w<.2&&(a[x+0]+=1),M<.2&&(a[x+2]+=1),A<.2&&(a[x+4]+=1))}}function h(x){r.push(x.x,x.y,x.z)}function m(x,w){const M=x*3;w.x=t[M+0],w.y=t[M+1],w.z=t[M+2]}function _(){const x=new X,w=new X,M=new X,A=new X,S=new It,g=new It,y=new It;for(let N=0,b=0;N<r.length;N+=9,b+=6){x.set(r[N+0],r[N+1],r[N+2]),w.set(r[N+3],r[N+4],r[N+5]),M.set(r[N+6],r[N+7],r[N+8]),S.set(a[b+0],a[b+1]),g.set(a[b+2],a[b+3]),y.set(a[b+4],a[b+5]),A.copy(x).add(w).add(M).divideScalar(3);const I=d(A);v(S,b+0,x,I),v(g,b+2,w,I),v(y,b+4,M,I)}}function v(x,w,M,A){A<0&&x.x===1&&(a[w]=x.x-1),M.x===0&&M.z===0&&(a[w]=A/2/Math.PI+.5)}function d(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bs(t.vertices,t.indices,t.radius,t.detail)}}class Fs extends Bs{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Fs(t.radius,t.detail)}}class Wn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const u=n[s],h=n[s+1]-u,m=(a-u)/h;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new It:new X);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new X,s=[],r=[],a=[],o=new X,l=new fe;for(let m=0;m<=t;m++){const _=m/t;s[m]=this.getTangentAt(_,new X)}r[0]=new X,a[0]=new X;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();const _=Math.acos(ee(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(o,_))}a[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(ee(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(m=-m);for(let _=1;_<=t;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],m*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class _u extends Wn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new It){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,m=c-this.aY;l=h*u-m*f+this.aX,c=h*f+m*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class wh extends _u{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Xo(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,f){let h=(a-r)/c-(o-r)/(c+u)+(o-a)/u,m=(o-a)/u-(l-a)/(u+f)+(l-o)/f;h*=u,m*=u,s(a,o,h,m)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const Kl=new X,Zl=new X,xa=new Xo,va=new Xo,Ma=new Xo;class xu extends Wn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new X){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(Zl.subVectors(s[0],s[1]).add(s[0]),c=Zl);const f=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Kl.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Kl),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let _=Math.pow(c.distanceToSquared(f),m),v=Math.pow(f.distanceToSquared(h),m),d=Math.pow(h.distanceToSquared(u),m);v<1e-4&&(v=1),_<1e-4&&(_=v),d<1e-4&&(d=v),xa.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,_,v,d),va.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,_,v,d),Ma.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,_,v,d)}else this.curveType==="catmullrom"&&(xa.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),va.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),Ma.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return n.set(xa.calc(l),va.calc(l),Ma.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new X().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Jl(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Th(i,t){const e=1-i;return e*e*t}function Ah(i,t){return 2*(1-i)*i*t}function Rh(i,t){return i*i*t}function bs(i,t,e,n){return Th(i,t)+Ah(i,e)+Rh(i,n)}function Ch(i,t){const e=1-i;return e*e*e*t}function Ph(i,t){const e=1-i;return 3*e*e*i*t}function Lh(i,t){return 3*(1-i)*i*i*t}function Dh(i,t){return i*i*i*t}function Es(i,t,e,n,s){return Ch(i,t)+Ph(i,e)+Lh(i,n)+Dh(i,s)}class Ih extends Wn{constructor(t=new It,e=new It,n=new It,s=new It){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new It){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Es(t,s.x,r.x,a.x,o.x),Es(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Nh extends Wn{constructor(t=new X,e=new X,n=new X,s=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new X){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Es(t,s.x,r.x,a.x,o.x),Es(t,s.y,r.y,a.y,o.y),Es(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Uh extends Wn{constructor(t=new It,e=new It){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new It){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new It){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Fh extends Wn{constructor(t=new X,e=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new X){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new X){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Oh extends Wn{constructor(t=new It,e=new It,n=new It){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new It){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(bs(t,s.x,r.x,a.x),bs(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class vu extends Wn{constructor(t=new X,e=new X,n=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new X){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(bs(t,s.x,r.x,a.x),bs(t,s.y,r.y,a.y),bs(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class qo extends Wn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new It){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Jl(o,l.x,c.x,u.x,f.x),Jl(o,l.y,c.y,u.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new It().fromArray(s))}return this}}var Bh=Object.freeze({__proto__:null,ArcCurve:wh,CatmullRomCurve3:xu,CubicBezierCurve:Ih,CubicBezierCurve3:Nh,EllipseCurve:_u,LineCurve:Uh,LineCurve3:Fh,QuadraticBezierCurve:Oh,QuadraticBezierCurve3:vu,SplineCurve:qo});class zs extends Bs{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new zs(t.radius,t.detail)}}class Yo extends be{constructor(t=[new It(0,-.5),new It(.5,0),new It(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ee(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],u=1/e,f=new X,h=new It,m=new X,_=new X,v=new X;let d=0,p=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:d=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,m.x=p*1,m.y=-d,m.z=p*0,v.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:d=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,m.x=p*1,m.y=-d,m.z=p*0,_.copy(m),m.x+=v.x,m.y+=v.y,m.z+=v.z,m.normalize(),l.push(m.x,m.y,m.z),v.copy(_)}for(let x=0;x<=e;x++){const w=n+x*u*s,M=Math.sin(w),A=Math.cos(w);for(let S=0;S<=t.length-1;S++){f.x=t[S].x*M,f.y=t[S].y,f.z=t[S].x*A,a.push(f.x,f.y,f.z),h.x=x/e,h.y=S/(t.length-1),o.push(h.x,h.y);const g=l[3*S+0]*M,y=l[3*S+1],N=l[3*S+0]*A;c.push(g,y,N)}}for(let x=0;x<e;x++)for(let w=0;w<t.length-1;w++){const M=w+x*t.length,A=M,S=M+t.length,g=M+t.length+1,y=M+1;r.push(A,S,y),r.push(g,y,S)}this.setIndex(r),this.setAttribute("position",new se(a,3)),this.setAttribute("uv",new se(o,2)),this.setAttribute("normal",new se(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yo(t.points,t.segments,t.phiStart,t.phiLength)}}class Me extends Bs{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Me(t.radius,t.detail)}}class jn extends be{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,f=t/o,h=e/l,m=[],_=[],v=[],d=[];for(let p=0;p<u;p++){const x=p*h-a;for(let w=0;w<c;w++){const M=w*f-r;_.push(M,-x,0),v.push(0,0,1),d.push(w/o),d.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<o;x++){const w=x+c*p,M=x+c*(p+1),A=x+1+c*(p+1),S=x+1+c*p;m.push(w,M,S),m.push(M,A,S)}this.setIndex(m),this.setAttribute("position",new se(_,3)),this.setAttribute("normal",new se(v,3)),this.setAttribute("uv",new se(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ko extends be{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],u=[];let f=t;const h=(e-t)/s,m=new X,_=new It;for(let v=0;v<=s;v++){for(let d=0;d<=n;d++){const p=r+d/n*a;m.x=f*Math.cos(p),m.y=f*Math.sin(p),l.push(m.x,m.y,m.z),c.push(0,0,1),_.x=(m.x/e+1)/2,_.y=(m.y/e+1)/2,u.push(_.x,_.y)}f+=h}for(let v=0;v<s;v++){const d=v*(n+1);for(let p=0;p<n;p++){const x=p+d,w=x,M=x+n+1,A=x+n+2,S=x+1;o.push(w,M,S),o.push(M,A,S)}}this.setIndex(o),this.setAttribute("position",new se(l,3)),this.setAttribute("normal",new se(c,3)),this.setAttribute("uv",new se(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ko(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ke extends be{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const u=[],f=new X,h=new X,m=[],_=[],v=[],d=[];for(let p=0;p<=n;p++){const x=[],w=p/n,M=a+w*o,A=t*Math.cos(M),S=Math.sqrt(t*t-A*A);let g=0;p===0&&a===0?g=.5/e:p===n&&l===Math.PI&&(g=-.5/e);for(let y=0;y<=e;y++){const N=y/e,b=s+N*r;f.x=-S*Math.cos(b),f.y=A,f.z=S*Math.sin(b),_.push(f.x,f.y,f.z),h.copy(f).normalize(),v.push(h.x,h.y,h.z),d.push(N+g,1-w),x.push(c++)}u.push(x)}for(let p=0;p<n;p++)for(let x=0;x<e;x++){const w=u[p][x+1],M=u[p][x],A=u[p+1][x],S=u[p+1][x+1];(p!==0||a>0)&&m.push(w,M,S),(p!==n-1||l<Math.PI)&&m.push(M,A,S)}this.setIndex(m),this.setAttribute("position",new se(_,3)),this.setAttribute("normal",new se(v,3)),this.setAttribute("uv",new se(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ke(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ne extends be{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],u=[],f=[],h=new X,m=new X,_=new X;for(let v=0;v<=n;v++){const d=a+v/n*o;for(let p=0;p<=s;p++){const x=p/s*r;m.x=(t+e*Math.cos(d))*Math.cos(x),m.y=(t+e*Math.cos(d))*Math.sin(x),m.z=e*Math.sin(d),c.push(m.x,m.y,m.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),_.subVectors(m,h).normalize(),u.push(_.x,_.y,_.z),f.push(p/s),f.push(v/n)}}for(let v=1;v<=n;v++)for(let d=1;d<=s;d++){const p=(s+1)*v+d-1,x=(s+1)*(v-1)+d-1,w=(s+1)*(v-1)+d,M=(s+1)*v+d;l.push(p,x,M),l.push(x,w,M)}this.setIndex(l),this.setAttribute("position",new se(c,3)),this.setAttribute("normal",new se(u,3)),this.setAttribute("uv",new se(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ne(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class Zo extends be{constructor(t=new vu(new X(-1,-1,0),new X(-1,1,0),new X(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new X,l=new X,c=new It;let u=new X;const f=[],h=[],m=[],_=[];v(),this.setIndex(_),this.setAttribute("position",new se(f,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(m,2));function v(){for(let w=0;w<e;w++)d(w);d(r===!1?e:0),x(),p()}function d(w){u=t.getPointAt(w/e,u);const M=a.normals[w],A=a.binormals[w];for(let S=0;S<=s;S++){const g=S/s*Math.PI*2,y=Math.sin(g),N=-Math.cos(g);l.x=N*M.x+y*A.x,l.y=N*M.y+y*A.y,l.z=N*M.z+y*A.z,l.normalize(),h.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,f.push(o.x,o.y,o.z)}}function p(){for(let w=1;w<=e;w++)for(let M=1;M<=s;M++){const A=(s+1)*(w-1)+(M-1),S=(s+1)*w+(M-1),g=(s+1)*w+M,y=(s+1)*(w-1)+M;_.push(A,S,y),_.push(S,g,y)}}function x(){for(let w=0;w<=e;w++)for(let M=0;M<=s;M++)c.x=w/e,c.y=M/s,m.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Zo(new Bh[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function Qi(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];if($l(s))s.isRenderTargetTexture?(Qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if($l(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ve(i){const t={};for(let e=0;e<i.length;e++){const n=Qi(i[e]);for(const s in n)t[s]=n[s]}return t}function $l(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function zh(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Mu(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}const kh={clone:Qi,merge:Ve};var Gh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class gn extends ei{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gh,this.fragmentShader=Hh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Qi(t.uniforms),this.uniformsGroups=zh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new qt().setHex(s.value);break;case"v2":this.uniforms[n].value=new It().fromArray(s.value);break;case"v3":this.uniforms[n].value=new X().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ve().fromArray(s.value);break;case"m3":this.uniforms[n].value=new jt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new fe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class Vh extends gn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class nn extends ei{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lr,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Wh extends nn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new It(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new qt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new qt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new qt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return ee(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return dn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){dn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Xh extends ei{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new qt(16777215),this.specular=new qt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lr,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=Ao,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class qh extends ei{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Tf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Yh extends ei{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Sa={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Ql(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Ql(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Ql(i){try{const t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}class Kh{constructor(t,e,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){const f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){const m=c[f],_=c[f+1];if(m.global&&(m.lastIndex=0),m.test(u))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Zh=new Kh;class Jo{constructor(t){this.manager=t!==void 0?t:Zh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}Jo.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ii=new WeakMap;class Jh extends Jo{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=Sa.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let f=Ii.get(a);f===void 0&&(f=[],Ii.set(a,f)),f.push({onLoad:e,onError:s})}return a}const o=Ds("img");function l(){u(),e&&e(this);const f=Ii.get(this)||[];for(let h=0;h<f.length;h++){const m=f[h];m.onLoad&&m.onLoad(this)}Ii.delete(this),r.manager.itemEnd(t)}function c(f){u(),s&&s(f),Sa.remove(`image:${t}`);const h=Ii.get(this)||[];for(let m=0;m<h.length;m++){const _=h[m];_.onError&&_.onError(f)}Ii.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Sa.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}}class $h extends Jo{constructor(t){super(t)}load(t,e,n,s){const r=new Ue,a=new Jh(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class $o extends Fe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new qt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class Qo extends $o{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const ya=new fe,jl=new X,tc=new X;class Su{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new It(512,512),this.mapType=Qe,this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Us,this._frameExtents=new It(1,1),this._viewportCount=1,this._viewports=[new ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;jl.setFromMatrixPosition(t.matrixWorld),e.position.copy(jl),tc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(tc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){ya.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(ya,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ls||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(ya)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const mr=new X,gr=new ji,Mn=new X;class yu extends Fe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(mr,gr,Mn),Mn.x===1&&Mn.y===1&&Mn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mr,gr,Mn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){const s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(mr,gr,Mn),Mn.x===1&&Mn.y===1&&Mn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mr,gr,Mn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const Zn=new X,ec=new It,nc=new It;class qe extends yu{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Is*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ss*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Is*2*Math.atan(Math.tan(Ss*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Zn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Zn.x,Zn.y).multiplyScalar(-t/Zn.z),Zn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zn.x,Zn.y).multiplyScalar(-t/Zn.z)}getViewSize(t,e){return this.getViewBounds(t,ec,nc),e.subVectors(nc,ec)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ss*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Qh extends Su{constructor(){super(new qe(90,1,.5,500)),this.isPointLightShadow=!0}}class jh extends $o{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Qh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class bu extends yu{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class td extends Su{constructor(){super(new bu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Br extends $o{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.target=new Fe,this.shadow=new td}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const Ni=-90,Ui=1;class jo extends Fe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new qe(Ni,Ui,t,e);s.layers=this.layers,this.add(s);const r=new qe(Ni,Ui,t,e);r.layers=this.layers,this.add(r);const a=new qe(Ni,Ui,t,e);a.layers=this.layers,this.add(a);const o=new qe(Ni,Ui,t,e);o.layers=this.layers,this.add(o);const l=new qe(Ni,Ui,t,e);l.layers=this.layers,this.add(l);const c=new qe(Ni,Ui,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===hn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ls)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;t.isWebGLRenderer===!0?d=t.state.buffers.depth.getReversed():d=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(f,h,m),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class ed extends qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}const ic=new fe;class Eu{constructor(t,e,n=0,s=1/0){this.ray=new Go(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new zo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ue("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ic.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ic),this}intersectObject(t,e=!0,n=[]){return Mo(t,this,n,e),n.sort(sc),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Mo(t[s],this,n,e);return n.sort(sc),n}}function sc(i,t){return i.distance-t.distance}function Mo(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)Mo(r[a],t,e,!0)}}function rc(i,t,e,n){const s=nd(n);switch(e){case jc:return i*t;case Lo:return i*t/s.components*s.byteLength;case Do:return i*t/s.components*s.byteLength;case pi:return i*t*2/s.components*s.byteLength;case Io:return i*t*2/s.components*s.byteLength;case tu:return i*t*3/s.components*s.byteLength;case wn:return i*t*4/s.components*s.byteLength;case No:return i*t*4/s.components*s.byteLength;case Er:case wr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Tr:case Ar:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Va:case Xa:return Math.max(i,16)*Math.max(t,8)/4;case Ha:case Wa:return Math.max(i,8)*Math.max(t,8)/2;case qa:case Ya:case Za:case Ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ka:case Cr:case $a:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ja:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case to:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case eo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case no:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case io:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case so:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ro:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ao:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case oo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case lo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case co:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case uo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case fo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ho:case po:case mo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case go:case _o:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Pr:case xo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function nd(i){switch(i){case Qe:case Zc:return{byteLength:1,components:1};case Ps:case Jc:case An:return{byteLength:2,components:1};case Co:case Po:return{byteLength:2,components:4};case Tn:case Ro:case je:return{byteLength:4,components:1};case $c:case Qc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:To}}));typeof window<"u"&&(window.__THREE__?Qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=To);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function wu(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function id(i){const t=new WeakMap;function e(l,c){const u=l.array,f=l.usage,h=u.byteLength,m=i.createBuffer();i.bindBuffer(c,m),i.bufferData(c,u,f),l.onUploadCallback();let _;if(u instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)_=i.HALF_FLOAT;else if(u instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)_=i.SHORT;else if(u instanceof Uint32Array)_=i.UNSIGNED_INT;else if(u instanceof Int32Array)_=i.INT;else if(u instanceof Int8Array)_=i.BYTE;else if(u instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:m,type:_,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){const f=c.array,h=c.updateRanges;if(i.bindBuffer(u,l),h.length===0)i.bufferSubData(u,0,f);else{h.sort(s);let m=0;for(let _=1;_<h.length;_++){const v=h[m],d=h[_];d.start<=v.start+v.count+1?v.count=Math.max(v.count,d.start+d.count-v.start):(++m,h[m]=d)}h.length=m+1;for(let _=0,v=h.length;_<v;_++){const d=h[_];i.bufferSubData(u,d.start*f.BYTES_PER_ELEMENT,f,d.start,d.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var sd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rd=`#ifdef USE_ALPHAHASH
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
#endif`,ad=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,od=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ld=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ud=`#ifdef USE_AOMAP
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
#endif`,fd=`#ifdef USE_AOMAP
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
#endif`,dd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,md=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_d=`#ifdef USE_IRIDESCENCE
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
#endif`,xd=`#ifdef USE_BUMPMAP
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
#endif`,vd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Sd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ed=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,wd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Td=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ad=`#define PI 3.141592653589793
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
} // validated`,Rd=`vec3 transformedNormal = objectNormal;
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
#endif`,Cd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ld=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Id="gl_FragColor = linearToOutputTexel( gl_FragColor );",Nd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ud=`#ifdef USE_ENVMAP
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
#endif`,Fd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Od=`#ifdef USE_ENVMAP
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
#endif`,Bd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zd=`#ifdef USE_ENVMAP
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
#endif`,kd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wd=`#ifdef USE_GRADIENTMAP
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
}`,Xd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Kd=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Zd=`#ifdef USE_ANISOTROPY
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
#endif`,Jd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$d=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tp=`PhysicalMaterial material;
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
#endif`,ep=`uniform sampler2D dfgLUT;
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
}`,np=`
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
#endif`,ip=`#if defined( RE_IndirectDiffuse )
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
#endif`,sp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ap=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,op=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,up=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fp=`#ifdef USE_MAP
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
#endif`,dp=`#if defined( USE_POINTS_UV )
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
#endif`,pp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_p=`#if defined( USE_MORPHCOLORS )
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
#endif`,xp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vp=`#ifdef USE_MORPHTARGETS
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
#endif`,Mp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,yp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,bp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ep=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Tp=`#ifdef USE_NORMALMAP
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
#endif`,Ap=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Pp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Lp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ip=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Np=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Up=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Op=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Hp=`float getShadowMask() {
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
}`,Vp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wp=`#ifdef USE_SKINNING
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
#endif`,Xp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qp=`#ifdef USE_SKINNING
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
#endif`,Yp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Kp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$p=`#ifdef USE_TRANSMISSION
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
#endif`,Qp=`#ifdef USE_TRANSMISSION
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
#endif`,jp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const i0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,s0=`uniform sampler2D t2D;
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
}`,r0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,a0=`uniform float backgroundBlurriness;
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
}`,o0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,l0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c0=`#include <common>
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
}`,u0=`#if DEPTH_PACKING == 3200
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
}`,f0=`#define DISTANCE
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
}`,d0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,p0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m0=`uniform float scale;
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
}`,g0=`uniform vec3 diffuse;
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
}`,_0=`#include <common>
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
}`,x0=`uniform vec3 diffuse;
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
}`,v0=`#define LAMBERT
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
}`,M0=`#define LAMBERT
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
}`,S0=`#define MATCAP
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
}`,y0=`#define MATCAP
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
}`,b0=`#define NORMAL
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
}`,E0=`#define NORMAL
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
}`,w0=`#define PHONG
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
}`,T0=`#define PHONG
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
}`,A0=`#define STANDARD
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
}`,R0=`#define STANDARD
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
}`,C0=`#define TOON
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
}`,P0=`#define TOON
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
}`,L0=`uniform float size;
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
}`,D0=`uniform vec3 diffuse;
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
}`,I0=`#include <common>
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
}`,N0=`uniform vec3 color;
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
}`,U0=`uniform float rotation;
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
}`,F0=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:sd,alphahash_pars_fragment:rd,alphamap_fragment:ad,alphamap_pars_fragment:od,alphatest_fragment:ld,alphatest_pars_fragment:cd,aomap_fragment:ud,aomap_pars_fragment:fd,batching_pars_vertex:hd,batching_vertex:dd,begin_vertex:pd,beginnormal_vertex:md,bsdfs:gd,iridescence_fragment:_d,bumpmap_pars_fragment:xd,clipping_planes_fragment:vd,clipping_planes_pars_fragment:Md,clipping_planes_pars_vertex:Sd,clipping_planes_vertex:yd,color_fragment:bd,color_pars_fragment:Ed,color_pars_vertex:wd,color_vertex:Td,common:Ad,defaultnormal_vertex:Rd,displacementmap_pars_vertex:Cd,displacementmap_vertex:Pd,emissivemap_fragment:Ld,emissivemap_pars_fragment:Dd,colorspace_fragment:Id,colorspace_pars_fragment:Nd,envmap_fragment:Ud,envmap_common_pars_fragment:Fd,envmap_pars_fragment:Od,envmap_pars_vertex:Bd,envmap_physical_pars_fragment:Zd,envmap_vertex:zd,fog_vertex:kd,fog_pars_vertex:Gd,fog_fragment:Hd,fog_pars_fragment:Vd,gradientmap_pars_fragment:Wd,lightmap_pars_fragment:Xd,lights_lambert_fragment:qd,lights_lambert_pars_fragment:Yd,lights_pars_begin:Kd,lights_toon_fragment:Jd,lights_toon_pars_fragment:$d,lights_phong_fragment:Qd,lights_phong_pars_fragment:jd,lights_physical_fragment:tp,lights_physical_pars_fragment:ep,lights_fragment_begin:np,lights_fragment_maps:ip,lights_fragment_end:sp,lightprobes_pars_fragment:rp,logdepthbuf_fragment:ap,logdepthbuf_pars_fragment:op,logdepthbuf_pars_vertex:lp,logdepthbuf_vertex:cp,map_fragment:up,map_pars_fragment:fp,map_particle_fragment:hp,map_particle_pars_fragment:dp,metalnessmap_fragment:pp,metalnessmap_pars_fragment:mp,morphinstance_vertex:gp,morphcolor_vertex:_p,morphnormal_vertex:xp,morphtarget_pars_vertex:vp,morphtarget_vertex:Mp,normal_fragment_begin:Sp,normal_fragment_maps:yp,normal_pars_fragment:bp,normal_pars_vertex:Ep,normal_vertex:wp,normalmap_pars_fragment:Tp,clearcoat_normal_fragment_begin:Ap,clearcoat_normal_fragment_maps:Rp,clearcoat_pars_fragment:Cp,iridescence_pars_fragment:Pp,opaque_fragment:Lp,packing:Dp,premultiplied_alpha_fragment:Ip,project_vertex:Np,dithering_fragment:Up,dithering_pars_fragment:Fp,roughnessmap_fragment:Op,roughnessmap_pars_fragment:Bp,shadowmap_pars_fragment:zp,shadowmap_pars_vertex:kp,shadowmap_vertex:Gp,shadowmask_pars_fragment:Hp,skinbase_vertex:Vp,skinning_pars_vertex:Wp,skinning_vertex:Xp,skinnormal_vertex:qp,specularmap_fragment:Yp,specularmap_pars_fragment:Kp,tonemapping_fragment:Zp,tonemapping_pars_fragment:Jp,transmission_fragment:$p,transmission_pars_fragment:Qp,uv_pars_fragment:jp,uv_pars_vertex:t0,uv_vertex:e0,worldpos_vertex:n0,background_vert:i0,background_frag:s0,backgroundCube_vert:r0,backgroundCube_frag:a0,cube_vert:o0,cube_frag:l0,depth_vert:c0,depth_frag:u0,distance_vert:f0,distance_frag:h0,equirect_vert:d0,equirect_frag:p0,linedashed_vert:m0,linedashed_frag:g0,meshbasic_vert:_0,meshbasic_frag:x0,meshlambert_vert:v0,meshlambert_frag:M0,meshmatcap_vert:S0,meshmatcap_frag:y0,meshnormal_vert:b0,meshnormal_frag:E0,meshphong_vert:w0,meshphong_frag:T0,meshphysical_vert:A0,meshphysical_frag:R0,meshtoon_vert:C0,meshtoon_frag:P0,points_vert:L0,points_frag:D0,shadow_vert:I0,shadow_frag:N0,sprite_vert:U0,sprite_frag:F0};class tl extends pn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new pu(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Vn(5,5,5),r=new gn({name:"CubemapFromEquirect",uniforms:Qi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:We,blending:Wi});r.uniforms.tEquirect.value=e;const a=new le(s,r),o=e.minFilter;return e.minFilter===Ki&&(e.minFilter=Ye),new jo(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}class Tu{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new jo(1,10,null),this._boxMesh=new le(new Vn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Qn||t.mapping===di?(this._cubemapMaterial===null&&(this._cubemapMaterial=oc(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ac(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;const a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=oc(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ac(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function zr(i,t,e){return new tl(i,{minFilter:Ki,generateMipmaps:t,type:An,colorSpace:Dr,depthBuffer:e})}function es(i,t,e){return new gn({name:i,uniforms:t,vertexShader:ne.cube_vert,fragmentShader:e,side:We,blending:Wi,depthTest:!1,depthWrite:!1})}function ac(i){return es(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function oc(i){return es(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const O0=256,lc=256,B0=512;class z0{constructor(t){this._cubeMapGenerator=new Tu(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){const s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ur(6/r),16),O0),o=Math.min(2*a,lc),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=zr(a,!1,!1),n.texture.minFilter=Ye);const f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=k0());const h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){const e=t.image,s=t.mapping===Qn||t.mapping===di?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ur(s),lc),B0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=zr(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function k0(){return es("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const Nt={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new It(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new It(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},En={basic:{uniforms:Ve([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:Ve([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new qt(0)},envMapIntensity:{value:1}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:Ve([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:Ve([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:Ve([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new qt(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:Ve([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:Ve([Nt.points,Nt.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:Ve([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:Ve([Nt.common,Nt.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:Ve([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:Ve([Nt.sprite,Nt.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distance:{uniforms:Ve([Nt.common,Nt.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distance_vert,fragmentShader:ne.distance_frag},shadow:{uniforms:Ve([Nt.lights,Nt.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};En.physical={uniforms:Ve([En.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new It(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new It},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new It},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};const _r={r:0,b:0,g:0},G0=new fe,Au=new jt;Au.set(-1,0,0,0,1,0,0,0,1);function H0(i,t,e,n,s,r){const a=new qt(0);let o=s===!0?0:1,l,c,u=null,f=0,h=null,m=new WeakMap,_=null;function v(A){let S=A.isScene===!0?A.background:null;if(S&&S.isTexture){const g=S.mapping;(g===Qn||g===di||g===yr||g===br)&&A.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=d(A):S=t.get(S)}return S}function d(A){const S=A.background;let g=m.get(A);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},m.set(A,g));const y=A.backgroundBlurriness;if(g.texture!==S||g.version!==S.pmremVersion||g.blurriness!==y){const N=S.image;if(!(N&&(S.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;_===null&&(_=new z0(i)),g.renderTarget=_.fromTexture(S,y,g.renderTarget),g.texture!==S&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),S.addEventListener("dispose",g.onTextureDispose),g.texture=S),g.version=S.pmremVersion,g.blurriness=y}return g.renderTarget.texture}function p(A){let S=!1;const g=v(A);g===null?w(a,o):g&&g.isColor&&(w(g,1),S=!0);const y=i.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(A,S){const g=v(S);g&&g.isCubeTexture?(c===void 0&&(c=new le(new Vn(1,1,1),new gn({name:"BackgroundCubeMaterial",uniforms:Qi(En.backgroundCube.uniforms),vertexShader:En.backgroundCube.vertexShader,fragmentShader:En.backgroundCube.fragmentShader,side:We,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,N,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(G0.makeRotationFromEuler(S.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Au),c.material.toneMapped=oe.getTransfer(g.colorSpace)!==pe,(u!==g||f!==g.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=g,f=g.version,h=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new le(new jn(2,2),new gn({name:"BackgroundMaterial",uniforms:Qi(En.background.uniforms),vertexShader:En.background.vertexShader,fragmentShader:En.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=oe.getTransfer(g.colorSpace)!==pe,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(u!==g||f!==g.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=g,f=g.version,h=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function w(A,S){A.getRGB(_r,Mu(i)),e.buffers.color.setClear(_r.r,_r.g,_r.b,S,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(A,S=1){a.set(A),o=S,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,w(a,o)},render:p,addToRenderList:x,dispose:M}}function V0(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null);let r=s,a=!1;function o(I,k,C,H,O){let F=!1;const z=f(I,H,C,k);r!==z&&(r=z,c(r.object)),F=m(I,H,C,O),F&&_(I,H,C,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),(F||a)&&(a=!1,M(I,k,C,H),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function u(I){return i.deleteVertexArray(I)}function f(I,k,C,H){const O=H.wireframe===!0;let F=n[k.id];F===void 0&&(F={},n[k.id]=F);const z=I.isInstancedMesh===!0?I.id:0;let K=F[z];K===void 0&&(K={},F[z]=K);let D=K[C.id];D===void 0&&(D={},K[C.id]=D);let J=D[O];return J===void 0&&(J=h(l()),D[O]=J),J}function h(I){const k=[],C=[],H=[];for(let O=0;O<e;O++)k[O]=0,C[O]=0,H[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:C,attributeDivisors:H,object:I,attributes:{},index:null}}function m(I,k,C,H){const O=r.attributes,F=k.attributes;let z=0;const K=C.getAttributes();for(const D in K)if(K[D].location>=0){const mt=O[D];let ut=F[D];if(ut===void 0&&(D==="instanceMatrix"&&I.instanceMatrix&&(ut=I.instanceMatrix),D==="instanceColor"&&I.instanceColor&&(ut=I.instanceColor)),mt===void 0||mt.attribute!==ut||ut&&mt.data!==ut.data)return!0;z++}return r.attributesNum!==z||r.index!==H}function _(I,k,C,H){const O={},F=k.attributes;let z=0;const K=C.getAttributes();for(const D in K)if(K[D].location>=0){let mt=F[D];mt===void 0&&(D==="instanceMatrix"&&I.instanceMatrix&&(mt=I.instanceMatrix),D==="instanceColor"&&I.instanceColor&&(mt=I.instanceColor));const ut={};ut.attribute=mt,mt&&mt.data&&(ut.data=mt.data),O[D]=ut,z++}r.attributes=O,r.attributesNum=z,r.index=H}function v(){const I=r.newAttributes;for(let k=0,C=I.length;k<C;k++)I[k]=0}function d(I){p(I,0)}function p(I,k){const C=r.newAttributes,H=r.enabledAttributes,O=r.attributeDivisors;C[I]=1,H[I]===0&&(i.enableVertexAttribArray(I),H[I]=1),O[I]!==k&&(i.vertexAttribDivisor(I,k),O[I]=k)}function x(){const I=r.newAttributes,k=r.enabledAttributes;for(let C=0,H=k.length;C<H;C++)k[C]!==I[C]&&(i.disableVertexAttribArray(C),k[C]=0)}function w(I,k,C,H,O,F,z){z===!0?i.vertexAttribIPointer(I,k,C,O,F):i.vertexAttribPointer(I,k,C,H,O,F)}function M(I,k,C,H){v();const O=H.attributes,F=C.getAttributes(),z=k.defaultAttributeValues;for(const K in F){const D=F[K];if(D.location>=0){let J=O[K];if(J===void 0&&(K==="instanceMatrix"&&I.instanceMatrix&&(J=I.instanceMatrix),K==="instanceColor"&&I.instanceColor&&(J=I.instanceColor)),J!==void 0){const mt=J.normalized,ut=J.itemSize,Ct=t.get(J);if(Ct===void 0)continue;const at=Ct.buffer,ft=Ct.type,dt=Ct.bytesPerElement,W=ft===i.INT||ft===i.UNSIGNED_INT||J.gpuType===Ro;if(J.isInterleavedBufferAttribute){const U=J.data,q=U.isInterleavedBuffer===!0?U.stride:U.itemSize,st=J.offset;if(U.isInstancedInterleavedBuffer||U.isInstancedBufferAttribute){for(let j=0;j<D.locationSize;j++)p(D.location+j,U.meshPerAttribute);I.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let j=0;j<D.locationSize;j++)d(D.location+j);i.bindBuffer(i.ARRAY_BUFFER,at);for(let j=0;j<D.locationSize;j++)w(D.location+j,ut/D.locationSize,ft,mt,q*dt,(st+ut/D.locationSize*j)*dt,W)}else{if(J.isInstancedBufferAttribute){for(let U=0;U<D.locationSize;U++)p(D.location+U,J.meshPerAttribute);I.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let U=0;U<D.locationSize;U++)d(D.location+U);i.bindBuffer(i.ARRAY_BUFFER,at);for(let U=0;U<D.locationSize;U++)w(D.location+U,ut/D.locationSize,ft,mt,ut*dt,ut/D.locationSize*U*dt,W)}}else if(z!==void 0){const mt=z[K];if(mt!==void 0)switch(mt.length){case 2:i.vertexAttrib2fv(D.location,mt);break;case 3:i.vertexAttrib3fv(D.location,mt);break;case 4:i.vertexAttrib4fv(D.location,mt);break;default:i.vertexAttrib1fv(D.location,mt)}}}}x()}function A(){N();for(const I in n){const k=n[I];for(const C in k){const H=k[C];for(const O in H){const F=H[O];for(const z in F)u(F[z].object),delete F[z];delete H[O]}}delete n[I]}}function S(I){if(n[I.id]===void 0)return;const k=n[I.id];for(const C in k){const H=k[C];for(const O in H){const F=H[O];for(const z in F)u(F[z].object),delete F[z];delete H[O]}}delete n[I.id]}function g(I){for(const k in n){const C=n[k];for(const H in C){const O=C[H];if(O[I.id]===void 0)continue;const F=O[I.id];for(const z in F)u(F[z].object),delete F[z];delete O[I.id]}}}function y(I){for(const k in n){const C=n[k],H=I.isInstancedMesh===!0?I.id:0,O=C[H];if(O!==void 0){for(const F in O){const z=O[F];for(const K in z)u(z[K].object),delete z[K];delete O[F]}delete C[H],Object.keys(C).length===0&&delete n[k]}}}function N(){b(),a=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:b,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfObject:y,releaseStatesOfProgram:g,initAttributes:v,enableAttribute:d,disableUnusedAttributes:x}}function W0(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let m=0;m<u;m++)h+=c[m];e.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function X0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==wn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){const y=g===An&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==Qe&&g!==je&&!y&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(Qt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:_,maxTextureSize:v,maxCubemapSize:d,maxAttributes:p,maxVertexUniforms:x,maxVaryings:w,maxFragmentUniforms:M,maxSamples:A,samples:S}}function q0(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new bn,o=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const m=f.length!==0||h||n!==0||s;return s=h,n=f.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){e=u(f,h,0)},this.setState=function(f,h,m){const _=f.clippingPlanes,v=f.clipIntersection,d=f.clipShadows,p=i.get(f);if(!s||_===null||_.length===0||r&&!d)r?u(null):c();else{const x=r?0:n,w=x*4;let M=p.clippingState||null;l.value=M,M=u(_,h,w,m);for(let A=0;A!==w;++A)M[A]=e[A];p.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,h,m,_){const v=f!==null?f.length:0;let d=null;if(v!==0){if(d=l.value,_!==!0||d===null){const p=m+v*4,x=h.matrixWorldInverse;o.getNormalMatrix(x),(d===null||d.length<p)&&(d=new Float32Array(p));for(let w=0,M=m;w!==v;++w,M+=4)a.copy(f[w]).applyMatrix4(x,o),a.normal.toArray(d,M),d[M+3]=a.constant}l.value=d,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,d}}const cc=256,Y0=3,K0=20,Ru=256,Cu=16,Z0=3,J0=new X,$0=new qt;class kr{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Tu(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){const{size:a=256,position:o=J0}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);const f=l.autoClear,h=l.autoClearColor,m=l.autoClearDepth,_=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor($0));const d=new jo(n,s,u);return d.position.copy(o),d.update(l,t),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=m,l.autoClearStencil=_,t.background=v,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(cc,Ur(t))}_fromTexture(t,e){t.mapping===Qn||t.mapping===di?this._setSize(t.image.length===0?cc:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=zr(t,!1,!1),n=Math.log2(t)-Y0;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=zr(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Q0(),this._integrationMaterial=j0());const e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Cu);for(let a=0;a<=n;a++){const o=kr.lodToRoughness(a,n);if(a>n-Z0)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{const l=o>0?Math.log2(e)+.5*Math.log2(6/(Ru*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=tm());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}}function Q0(){return es("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ru}u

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
	`)}function j0(){return es("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Cu}},`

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
	`)}function tm(){return es("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${K0}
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
	`)}function em(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,m=!1){return h==null?null:m?a(h):r(h)}function r(h){if(h&&h.isTexture){const m=h.mapping;if(m===yr||m===br)if(t.has(h)){const _=t.get(h).texture;return o(_,h.mapping)}else{const _=h.image;if(_&&_.height>0){const v=new tl(_.height);return v.fromEquirectangularTexture(i,h),t.set(h,v),h.addEventListener("dispose",c),o(v.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const m=h.mapping,_=m===yr||m===br,v=m===Qn||m===di;if(_||v){let d=e.get(h);const p=d!==void 0?d.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return n===null&&(n=new kr(i)),d=_?n.fromEquirectangular(h,d):n.fromCubemap(h,d),d.texture.pmremVersion=h.pmremVersion,e.set(h,d),d.texture;if(d!==void 0)return d.texture;{const x=h.image;return _&&x&&x.height>0||v&&x&&l(x)?(n===null&&(n=new kr(i)),d=_?n.fromEquirectangular(h):n.fromCubemap(h),d.texture.pmremVersion=h.pmremVersion,e.set(h,d),h.addEventListener("dispose",u),d.texture):null}}}return h}function o(h,m){return m===yr?h.mapping=Qn:m===br&&(h.mapping=di),h}function l(h){let m=0;const _=6;for(let v=0;v<_;v++)h[v]!==void 0&&m++;return m===_}function c(h){const m=h.target;m.removeEventListener("dispose",c);const _=t.get(m);_!==void 0&&(t.delete(m),_.dispose())}function u(h){const m=h.target;m.removeEventListener("dispose",u);const _=e.get(m);_!==void 0&&(e.delete(m),_.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function nm(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&dn("WebGLRenderer: "+n+" extension not supported."),s}}}function im(i,t,e,n){const s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(const d in _.attributes)t.remove(_.attributes[d]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);const v=r.get(_);v&&(t.remove(v),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function u(_){const v=_.attributes;for(const d in v)t.update(v[d],i.ARRAY_BUFFER)}function f(_){const v=_.index,d=_.attributes.position;let p=0;if(d===void 0)return;const x=v!==null?v.count:d.count-1,w=d.count>=65535?cu:lu,M=new w(Math.ceil(x/3)*6,1),A=M.array;if(v!==null){const g=v.array;p=v.version;for(let y=0,N=0;y<x;y+=3){const b=g[y+0],I=g[y+1],k=g[y+2];A[N++]=b,A[N++]=I,A[N++]=I,A[N++]=k,A[N++]=k,A[N++]=b}}else{p=d.version;for(let g=0,y=0;g<x;g+=3){const N=g+0,b=g+1,I=g+2;A[y++]=N,A[y++]=b,A[y++]=b,A[y++]=I,A[y++]=I,A[y++]=N}}M.version=p;const S=r.get(_);S&&t.remove(S),r.set(_,M)}function h(_){const v=r.get(_);if(v){const d=_.index;d!==null&&v.version<d.version&&f(_)}else f(_);return r.get(_)}function m(){for(const _ in s){const v=s[_].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:h,dispose:m}}function sm(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,h){i.drawElements(n,h,r,f*a),e.update(h,n,1)}function c(f,h,m){m!==0&&(i.drawElementsInstanced(n,h,r,f*a,m),e.update(h,n,m))}function u(f,h,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,m);let v=0;for(let d=0;d<m;d++)v+=h[d];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function rm(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:ue("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function am(i,t,e){const n=new WeakMap,s=new ve;function r(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0;let h=n.get(o);if(h===void 0||h.count!==f){let N=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",N)};h!==void 0&&h.texture.dispose();const m=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let w=0;m===!0&&(w=1),_===!0&&(w=2),v===!0&&(w=3);let M=o.attributes.position.count*w,A=1;M>t.maxTextureSize&&(A=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const S=new Float32Array(M*A*4*f),g=new au(S,M,A,f);g.type=je,g.needsUpdate=!0;const y=w*4;for(let b=0;b<f;b++){const I=d[b],k=p[b],C=x[b],H=M*A*4*b;for(let O=0;O<I.count;O++){const F=O*y;m===!0&&(s.fromBufferAttribute(I,O),S[H+F+0]=s.x,S[H+F+1]=s.y,S[H+F+2]=s.z,S[H+F+3]=0),_===!0&&(s.fromBufferAttribute(k,O),S[H+F+4]=s.x,S[H+F+5]=s.y,S[H+F+6]=s.z,S[H+F+7]=0),v===!0&&(s.fromBufferAttribute(C,O),S[H+F+8]=s.x,S[H+F+9]=s.y,S[H+F+10]=s.z,S[H+F+11]=C.itemSize===4?s.w:1)}}h={count:f,texture:g,size:new It(M,A)},n.set(o,h),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let v=0;v<c.length;v++)m+=c[v];const _=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function om(i,t,e,n,s){let r=new WeakMap;function a(c){const u=s.render.frame,f=c.geometry,h=t.get(c,f);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){const m=c.skeleton;r.get(m)!==u&&(m.update(),r.set(m,u))}return h}function o(){r=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}const lm={[Gc]:"LINEAR_TONE_MAPPING",[Hc]:"REINHARD_TONE_MAPPING",[Vc]:"CINEON_TONE_MAPPING",[Wc]:"ACES_FILMIC_TONE_MAPPING",[qc]:"AGX_TONE_MAPPING",[Yc]:"NEUTRAL_TONE_MAPPING",[Xc]:"CUSTOM_TONE_MAPPING"};function cm(i,t,e,n,s,r){const a=new pn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const u=new be;u.setAttribute("position",new se([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new se([0,2,0,0,2,0],2));const f=new Vh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new le(u,f),m=new bu(-1,1,1,-1,0,1);let _=null,v=null,d=!1,p,x=null,w=[],M=!1,A=performance.now();this.setSize=function(S,g){a.setSize(S,g),o!==null&&o.setSize(S,g),l!==null&&l.setSize(S,g);for(let y=0;y<w.length;y++){const N=w[y];N.setSize&&N.setSize(S,g)}},this.setEffects=function(S){w=S,M=w.length>0&&w[0].isRenderPass===!0;const g=a.width,y=a.height;w.length>0&&o===null&&(o=new pn(g,y,{type:An,depthBuffer:!1,stencilBuffer:!1}),l=new pn(g,y,{type:An,depthBuffer:!1,stencilBuffer:!1}));const N=s===!0&&w.some(b=>b.needsDepthTexture===!0);N!==(a.depthTexture!==null)&&(N===!0&&c===null&&(c=new Ji(g,y),r===!0&&(c.format=Nn,c.type=Zi)),a.dispose(),a.depthTexture=N?c:null,a.resolveDepthBuffer=N,a.storeMultisampledDepthBuffer=N);for(let b=0;b<w.length;b++){const I=w[b];I.setSize&&I.setSize(g,y),N&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(S,g){if(d||S.toneMapping===Bn&&w.length===0)return!1;if(x=g,g!==null){const y=g.width,N=g.height;(a.width!==y||a.height!==N)&&this.setSize(y,N)}return M===!1&&S.setRenderTarget(a),p=S.toneMapping,S.toneMapping=Bn,!0},this.hasRenderPass=function(){return M},this.end=function(S){S.toneMapping=p,d=!0;const g=performance.now(),y=(g-A)/1e3;A=g;let N=a,b=o;for(let I=0;I<w.length;I++){const k=w[I];k.enabled!==!1&&(k.render(S,b,N,y),k.needsSwap!==!1&&(N=b,b=b===o?l:o))}if(_!==S.outputColorSpace||v!==S.toneMapping){_=S.outputColorSpace,v=S.toneMapping,f.defines={},oe.getTransfer(_)===pe&&(f.defines.SRGB_TRANSFER="");const I=lm[v];I&&(f.defines[I]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=N.texture,S.setRenderTarget(x),S.render(h,m),x=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}const Pu=new Ue,Lu=new Ji(1,1),Du=new mu(1),Iu=new au,Nu=new sh,Uu=new pu,uc=[],fc=[],hc=new Float32Array(16),dc=new Float32Array(9),pc=new Float32Array(4);function ns(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=uc[s];if(r===void 0&&(r=new Float32Array(s),uc[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Re(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ce(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Vr(i,t){let e=fc[t];e===void 0&&(e=new Int32Array(t),fc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function um(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function fm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2fv(this.addr,t),Ce(e,t)}}function hm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Re(e,t))return;i.uniform3fv(this.addr,t),Ce(e,t)}}function dm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4fv(this.addr,t),Ce(e,t)}}function pm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;pc.set(n),i.uniformMatrix2fv(this.addr,!1,pc),Ce(e,n)}}function mm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;dc.set(n),i.uniformMatrix3fv(this.addr,!1,dc),Ce(e,n)}}function gm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;hc.set(n),i.uniformMatrix4fv(this.addr,!1,hc),Ce(e,n)}}function _m(i,t){const e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function xm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2iv(this.addr,t),Ce(e,t)}}function vm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;i.uniform3iv(this.addr,t),Ce(e,t)}}function Mm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4iv(this.addr,t),Ce(e,t)}}function Sm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function ym(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2uiv(this.addr,t),Ce(e,t)}}function bm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;i.uniform3uiv(this.addr,t),Ce(e,t)}}function Em(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4uiv(this.addr,t),Ce(e,t)}}function Wr(i){return i.version===0&&(i.compareFunction=iu,i.needsUpdate=!0),i}function wm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Wr(Lu):r=Pu,e.setTexture2D(t||r,s)}function Tm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Nu,s)}function Am(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Wr(Du):r=Uu,e.setTextureCube(t||r,s)}function Rm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Iu,s)}function Cm(i){switch(i){case 5126:return um;case 35664:return fm;case 35665:return hm;case 35666:return dm;case 35674:return pm;case 35675:return mm;case 35676:return gm;case 5124:case 35670:return _m;case 35667:case 35671:return xm;case 35668:case 35672:return vm;case 35669:case 35673:return Mm;case 5125:return Sm;case 36294:return ym;case 36295:return bm;case 36296:return Em;case 35678:case 36198:case 36298:case 36306:case 35682:return wm;case 35679:case 36299:case 36307:return Tm;case 35680:case 36300:case 36308:case 36293:return Am;case 36289:case 36303:case 36311:case 36292:return Rm}}function Pm(i,t){i.uniform1fv(this.addr,t)}function Lm(i,t){const e=ns(t,this.size,2);i.uniform2fv(this.addr,e)}function Dm(i,t){const e=ns(t,this.size,3);i.uniform3fv(this.addr,e)}function Im(i,t){const e=ns(t,this.size,4);i.uniform4fv(this.addr,e)}function Nm(i,t){const e=ns(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Um(i,t){const e=ns(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Fm(i,t){const e=ns(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Om(i,t){i.uniform1iv(this.addr,t)}function Bm(i,t){i.uniform2iv(this.addr,t)}function zm(i,t){i.uniform3iv(this.addr,t)}function km(i,t){i.uniform4iv(this.addr,t)}function Gm(i,t){i.uniform1uiv(this.addr,t)}function Hm(i,t){i.uniform2uiv(this.addr,t)}function Vm(i,t){i.uniform3uiv(this.addr,t)}function Wm(i,t){i.uniform4uiv(this.addr,t)}function Xm(i,t,e){const n=this.cache,s=t.length,r=Vr(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Wr(Lu):a=Pu;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function qm(i,t,e){const n=this.cache,s=t.length,r=Vr(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Nu,r[a])}function Ym(i,t,e){const n=this.cache,s=t.length,r=Vr(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Wr(Du):a=Uu;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Km(i,t,e){const n=this.cache,s=t.length,r=Vr(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Iu,r[a])}function Zm(i){switch(i){case 5126:return Pm;case 35664:return Lm;case 35665:return Dm;case 35666:return Im;case 35674:return Nm;case 35675:return Um;case 35676:return Fm;case 5124:case 35670:return Om;case 35667:case 35671:return Bm;case 35668:case 35672:return zm;case 35669:case 35673:return km;case 5125:return Gm;case 36294:return Hm;case 36295:return Vm;case 36296:return Wm;case 35678:case 36198:case 36298:case 36306:case 35682:return Xm;case 35679:case 36299:case 36307:return qm;case 35680:case 36300:case 36308:case 36293:return Ym;case 36289:case 36303:case 36311:case 36292:return Km}}class Jm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Cm(e.type)}}class $m{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Zm(e.type)}}class Qm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const ba=/(\w+)(\])?(\[|\.)?/g;function mc(i,t){i.seq.push(t),i.map[t.id]=t}function jm(i,t,e){const n=i.name,s=n.length;for(ba.lastIndex=0;;){const r=ba.exec(n),a=ba.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){mc(e,c===void 0?new Jm(o,i,t):new $m(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new Qm(o),mc(e,f)),e=f}}}class Rr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);jm(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function gc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const tg=37297;let eg=0;function ng(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const _c=new jt;function ig(i){oe._getMatrix(_c,oe.workingColorSpace,i);const t=`mat3( ${_c.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(i)){case Ir:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return Qt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function xc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+ng(i.getShaderSource(t),o)}else return r}function sg(i,t){const e=ig(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const rg={[Gc]:"Linear",[Hc]:"Reinhard",[Vc]:"Cineon",[Wc]:"ACESFilmic",[qc]:"AgX",[Yc]:"Neutral",[Xc]:"Custom"};function ag(i,t){const e=rg[t];return e===void 0?(Qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const xr=new X;function og(){oe.getLuminanceCoefficients(xr);const i=xr.x.toFixed(4),t=xr.y.toFixed(4),e=xr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(gs).join(`
`)}function cg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ug(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function gs(i){return i!==""}function vc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Mc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const fg=/^[ \t]*#include +<([\w\d./]+)>/gm;function So(i){return i.replace(fg,hg)}function hg(i,t){const e=ne[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return So(e)}const dg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sc(i){return i.replace(dg,pg)}function pg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function yc(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}const mg={[vs]:"SHADOWMAP_TYPE_PCF",[ms]:"SHADOWMAP_TYPE_VSM"};function gg(i){return mg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const _g={[di]:"ENVMAP_MODE_REFRACTION"};function xg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":_g[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const vg={[Ao]:"ENVMAP_BLENDING_MULTIPLY",[bf]:"ENVMAP_BLENDING_MIX",[Ef]:"ENVMAP_BLENDING_ADD"};function Mg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":vg[i.combine]||"ENVMAP_BLENDING_NONE"}function Sg(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=gg(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=xg(e),f=Mg(e),h=lg(e),m=cg(r),_=s.createProgram();let v,d,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(gs).join(`
`),v.length>0&&(v+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(gs).join(`
`),d.length>0&&(d+=`
`)):(v=[yc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(gs).join(`
`),d=[yc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Bn?"#define TONE_MAPPING":"",e.toneMapping!==Bn?ne.tonemapping_pars_fragment:"",e.toneMapping!==Bn?ag("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,sg("linearToOutputTexel",e.outputColorSpace),og(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(gs).join(`
`)),a=So(a),a=vc(a,e),a=Mc(a,e),o=So(o),o=vc(o,e),o=Mc(o,e),a=Sc(a),o=Sc(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,v=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,d=["#define varying in",e.glslVersion===vl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===vl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const x=p+v+a,w=p+d+o,M=gc(s,s.VERTEX_SHADER,x),A=gc(s,s.FRAGMENT_SHADER,w);s.attachShader(_,M),s.attachShader(_,A),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function S(b){if(i.debug.checkShaderErrors){const I=s.getProgramInfoLog(_)||"",k=s.getShaderInfoLog(M)||"",C=s.getShaderInfoLog(A)||"",H=I.trim(),O=k.trim(),F=C.trim();let z=!0,K=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,M,A);else{const D=xc(s,M,"vertex"),J=xc(s,A,"fragment");ue("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+H+`
`+D+`
`+J)}else H!==""?Qt("WebGLProgram: Program Info Log:",H):(O===""||F==="")&&(K=!1);K&&(b.diagnostics={runnable:z,programLog:H,vertexShader:{log:O,prefix:v},fragmentShader:{log:F,prefix:d}})}s.deleteShader(M),s.deleteShader(A),g=new Rr(s,_),y=ug(s,_)}let g;this.getUniforms=function(){return g===void 0&&S(this),g};let y;this.getAttributes=function(){return y===void 0&&S(this),y};let N=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(_,tg)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=eg++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=M,this.fragmentShader=A,this}let yg=0;class bg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Eg(t),e.set(t,n)),n}}class Eg{constructor(t){this.id=yg++,this.code=t,this.usedTimes=0}}function wg(i){return i===pi||i===Cr||i===Pr}function Tg(i,t,e,n,s,r){const a=new zo,o=new bg,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(g){return l.add(g),g===0?"uv":`uv${g}`}function _(g,y,N,b,I,k){const C=b.fog,H=I.geometry,O=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?b.environment:null,F=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,z=t.get(g.envMap||O,F),K=h[g.type];let D=n.precision;g.precision!==null&&(D=n.getMaxPrecision(g.precision),D!==g.precision&&Qt("WebGLProgram.getParameters:",g.precision,"not supported, using",D,"instead."));const J=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,mt=J!==void 0?J.length:0;let ut=0;H.morphAttributes.position!==void 0&&(ut=1),H.morphAttributes.normal!==void 0&&(ut=2),H.morphAttributes.color!==void 0&&(ut=3);let Ct,at,ft,dt;if(K){const Rt=En[K];Ct=Rt.vertexShader,at=Rt.fragmentShader}else{Ct=g.vertexShader,at=g.fragmentShader;const Rt=o.getVertexShaderStage(g),Zt=o.getFragmentShaderStage(g);o.update(g,Rt,Zt),ft=Rt.id,dt=Zt.id}const W=i.getRenderTarget(),U=i.state.buffers.depth.getReversed(),q=I.isInstancedMesh===!0,st=I.isBatchedMesh===!0,j=!!g.map,tt=!!g.matcap,St=!!z,xt=St&&z.isPMREMTexture===!0,yt=!!g.aoMap,rt=!!g.lightMap,vt=!!g.bumpMap&&g.wireframe===!1,Mt=!!g.normalMap,Pt=!!g.displacementMap,Ut=!!g.emissiveMap,Ht=!!g.metalnessMap,Xt=!!g.roughnessMap,Wt=g.anisotropy>0,Y=g.clearcoat>0,_e=g.diffuseRoughness>0,Jt=g.dispersion>0,te=g.retroreflectivity>0,At=g.iridescence>0,he=g.sheen>0,zt=g.transmission>0,Yt=Wt&&!!g.anisotropyMap,L=Y&&!!g.clearcoatMap,E=Y&&!!g.clearcoatNormalMap,nt=Y&&!!g.clearcoatRoughnessMap,bt=_e&&!!g.diffuseRoughnessMap,$=At&&!!g.iridescenceMap,ht=At&&!!g.iridescenceThicknessMap,B=he&&!!g.sheenColorMap,V=he&&!!g.sheenRoughnessMap,T=!!g.specularMap,G=!!g.specularColorMap,et=!!g.specularIntensityMap,P=zt&&!!g.transmissionMap,Z=zt&&!!g.thicknessMap,it=!!g.gradientMap,ot=!!g.alphaMap,wt=g.alphaTest>0,Et=!!g.alphaHash,Ot=!!g.extensions;let pt=Bn;g.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(pt=i.toneMapping);const Bt=xt?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Tt={shaderID:K,shaderType:g.type,shaderName:g.name,vertexShader:Ct,fragmentShader:at,defines:g.defines,customVertexShaderID:ft,customFragmentShaderID:dt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:D,batching:st,batchingColor:st&&I._colorsTexture!==null,instancing:q,instancingColor:q&&I.instanceColor!==null,instancingMorph:q&&I.morphTexture!==null,outputColorSpace:W===null?i.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:oe.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:j,matcap:tt,envMap:St,envMapMode:St&&z.mapping,envMapPMREM:xt,envMapMaxLod:xt?Bt.length-1:null,envMapSize:xt?Bt[0].width:null,aoMap:yt,lightMap:rt,bumpMap:vt,normalMap:Mt,displacementMap:Pt,emissiveMap:Ut,normalMapObjectSpace:Mt&&g.normalMapType===Af,normalMapTangentSpace:Mt&&g.normalMapType===Lr,packedNormalMap:Mt&&g.normalMapType===Lr&&wg(g.normalMap.format),metalnessMap:Ht,roughnessMap:Xt,anisotropy:Wt,anisotropyMap:Yt,clearcoat:Y,clearcoatMap:L,clearcoatNormalMap:E,clearcoatRoughnessMap:nt,diffuseRoughness:_e,diffuseRoughnessMap:bt,dispersion:Jt,retroreflection:te,iridescence:At,iridescenceMap:$,iridescenceThicknessMap:ht,sheen:he,sheenColorMap:B,sheenRoughnessMap:V,specularMap:T,specularColorMap:G,specularIntensityMap:et,transmission:zt,transmissionMap:P,thicknessMap:Z,gradientMap:it,opaque:g.transparent===!1&&g.blending===Ms&&g.alphaToCoverage===!1,alphaMap:ot,alphaTest:wt,alphaHash:Et,combine:g.combine,mapUv:j&&m(g.map.channel),aoMapUv:yt&&m(g.aoMap.channel),lightMapUv:rt&&m(g.lightMap.channel),bumpMapUv:vt&&m(g.bumpMap.channel),normalMapUv:Mt&&m(g.normalMap.channel),displacementMapUv:Pt&&m(g.displacementMap.channel),emissiveMapUv:Ut&&m(g.emissiveMap.channel),metalnessMapUv:Ht&&m(g.metalnessMap.channel),roughnessMapUv:Xt&&m(g.roughnessMap.channel),anisotropyMapUv:Yt&&m(g.anisotropyMap.channel),clearcoatMapUv:L&&m(g.clearcoatMap.channel),clearcoatNormalMapUv:E&&m(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&m(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:bt&&m(g.diffuseRoughnessMap.channel),iridescenceMapUv:$&&m(g.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&m(g.iridescenceThicknessMap.channel),sheenColorMapUv:B&&m(g.sheenColorMap.channel),sheenRoughnessMapUv:V&&m(g.sheenRoughnessMap.channel),specularMapUv:T&&m(g.specularMap.channel),specularColorMapUv:G&&m(g.specularColorMap.channel),specularIntensityMapUv:et&&m(g.specularIntensityMap.channel),transmissionMapUv:P&&m(g.transmissionMap.channel),thicknessMapUv:Z&&m(g.thicknessMap.channel),alphaMapUv:ot&&m(g.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Mt||Wt),vertexNormals:!!H.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!H.attributes.uv&&(j||ot),fog:!!C,useFog:g.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||H.attributes.normal===void 0&&Mt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:U,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:mt,morphTextureStride:ut,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter(Rt=>Rt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:pt,decodeVideoTexture:j&&g.map.isVideoTexture===!0&&oe.getTransfer(g.map.colorSpace)===pe,decodeVideoTextureEmissive:Ut&&g.emissiveMap.isVideoTexture===!0&&oe.getTransfer(g.emissiveMap.colorSpace)===pe,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===fn,flipSided:g.side===We,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Ot&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&g.extensions.multiDraw===!0||st)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Tt.vertexUv1s=l.has(1),Tt.vertexUv2s=l.has(2),Tt.vertexUv3s=l.has(3),l.clear(),Tt}function v(g){const y=[];if(g.shaderID?y.push(g.shaderID):(y.push(g.customVertexShaderID),y.push(g.customFragmentShaderID)),g.defines!==void 0)for(const N in g.defines)y.push(N),y.push(g.defines[N]);return g.isRawShaderMaterial===!1&&(d(y,g),p(y,g)),y.push(g.customProgramCacheKey),y.join()}function d(g,y){g.push(y.precision),g.push(y.outputColorSpace),g.push(y.envMapMode),g.push(y.envMapPMREM),g.push(y.envMapMaxLod),g.push(y.envMapSize),g.push(y.mapUv),g.push(y.alphaMapUv),g.push(y.lightMapUv),g.push(y.aoMapUv),g.push(y.bumpMapUv),g.push(y.normalMapUv),g.push(y.displacementMapUv),g.push(y.emissiveMapUv),g.push(y.metalnessMapUv),g.push(y.roughnessMapUv),g.push(y.anisotropyMapUv),g.push(y.clearcoatMapUv),g.push(y.clearcoatNormalMapUv),g.push(y.clearcoatRoughnessMapUv),g.push(y.diffuseRoughnessMapUv),g.push(y.iridescenceMapUv),g.push(y.iridescenceThicknessMapUv),g.push(y.sheenColorMapUv),g.push(y.sheenRoughnessMapUv),g.push(y.specularMapUv),g.push(y.specularColorMapUv),g.push(y.specularIntensityMapUv),g.push(y.transmissionMapUv),g.push(y.thicknessMapUv),g.push(y.combine),g.push(y.fogExp2),g.push(y.sizeAttenuation),g.push(y.morphTargetsCount),g.push(y.numSunLights),g.push(y.numDirLights),g.push(y.numPointLights),g.push(y.numSpotLights),g.push(y.numSpotLightMaps),g.push(y.numHemiLights),g.push(y.numRectAreaLights),g.push(y.numSunLightShadows),g.push(y.numDirLightShadows),g.push(y.numPointLightShadows),g.push(y.numSpotLightShadows),g.push(y.numSpotLightShadowsWithMaps),g.push(y.numLightProbeGrids),g.push(y.shadowMapType),g.push(y.toneMapping),g.push(y.numClippingPlanes),g.push(y.numClipIntersection),g.push(y.depthPacking)}function p(g,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function x(g){const y=h[g.type];let N;if(y){const b=En[y];N=kh.clone(b.uniforms)}else N=g.uniforms;return N}function w(g,y){let N=u.get(y);return N!==void 0?++N.usedTimes:(N=new Sg(i,y,g,s),c.push(N),u.set(y,N)),N}function M(g){if(--g.usedTimes===0){const y=c.indexOf(g);c[y]=c[c.length-1],c.pop(),u.delete(g.cacheKey),g.destroy()}}function A(g){o.remove(g)}function S(){o.dispose()}return{getParameters:_,getProgramCacheKey:v,getUniforms:x,acquireProgram:w,releaseProgram:M,releaseShaderCache:A,programs:c,dispose:S}}function Ag(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Rg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function bc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ec(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(h){let m=0;return h.isInstancedMesh&&(m+=2),h.isSkinnedMesh&&(m+=1),m}function o(h,m,_,v,d,p){let x=i[t];return x===void 0?(x={id:h.id,object:h,geometry:m,material:_,materialVariant:a(h),groupOrder:v,renderOrder:h.renderOrder,z:d,group:p},i[t]=x):(x.id=h.id,x.object=h,x.geometry=m,x.material=_,x.materialVariant=a(h),x.groupOrder=v,x.renderOrder=h.renderOrder,x.z=d,x.group=p),t++,x}function l(h,m,_,v,d,p,x){x.reversedDepth===!0&&(d=-d);const w=o(h,m,_,v,d,p);_.transmission>0?n.push(w):_.transparent===!0?s.push(w):e.push(w)}function c(h,m,_,v,d,p){const x=o(h,m,_,v,d,p);_.transmission>0?n.unshift(x):_.transparent===!0?s.unshift(x):e.unshift(x)}function u(h,m){e.length>1&&e.sort(h||Rg),n.length>1&&n.sort(m||bc),s.length>1&&s.sort(m||bc)}function f(){for(let h=t,m=i.length;h<m;h++){const _=i[h];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function Cg(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new Ec,i.set(n,[a])):s>=r.length?(a=new Ec,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Pg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new X,color:new qt};break;case"SpotLight":e={position:new X,direction:new X,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new X,halfWidth:new X,halfHeight:new X};break}return i[t.id]=e,e}}}function Lg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Dg=0;function Ig(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Ng(i){const t=new Pg,e=Lg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new X,r=new fe,a=new fe;function o(c){let u=0,f=0,h=0,m=0,_=0,v=0,d=0,p=0,x=0,w=0,M=0,A=0,S=0,g=0,y=0,N=0;c.sort(Ig);for(let I=0,k=c.length;I<k;I++){const C=c[I],H=C.color,O=C.intensity,F=C.distance;let z=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===pi?z=C.shadow.map.texture:z=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=H.r*O,f+=H.g*O,h+=H.b*O;else if(C.isSunLight){const K=t.get(C);if(K.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const D=C.shadow,J=e.get(C);J.shadowIntensity=D.intensity,J.shadowBias=D.bias,J.shadowNormalBias=D.normalBias,J.shadowRadius=D.radius,J.shadowMapSize.copy(D.mapSize).multiply(D.getFrameExtents()),n.sunShadow[_]=J,n.sunShadowMap[_]=z;const mt=D.getViewportCount();for(let ut=0;ut<mt;ut++)n.sunShadowMatrix[v+ut]=D.getMatrix(ut),n.sunShadowCascade[v+ut]=D._cascadeData[ut];v+=mt,_++}n.sun[m]=K,m++}else if(C.isDirectionalLight){const K=t.get(C);if(K.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const D=C.shadow,J=e.get(C);J.shadowIntensity=D.intensity,J.shadowBias=D.bias,J.shadowNormalBias=D.normalBias,J.shadowRadius=D.radius,J.shadowMapSize=D.mapSize,n.directionalShadow[d]=J,n.directionalShadowMap[d]=z,n.directionalShadowMatrix[d]=C.shadow.matrix,A++}n.directional[d]=K,d++}else if(C.isSpotLight){const K=t.get(C);K.position.setFromMatrixPosition(C.matrixWorld),K.color.copy(H).multiplyScalar(O),K.distance=F,K.coneCos=Math.cos(C.angle),K.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),K.decay=C.decay,n.spot[x]=K;const D=C.shadow;if(C.map&&(n.spotLightMap[y]=C.map,y++,D.updateMatrices(C),C.castShadow&&N++),n.spotLightMatrix[x]=D.matrix,C.castShadow){const J=e.get(C);J.shadowIntensity=D.intensity,J.shadowBias=D.bias,J.shadowNormalBias=D.normalBias,J.shadowRadius=D.radius,J.shadowMapSize=D.mapSize,n.spotShadow[x]=J,n.spotShadowMap[x]=z,g++}x++}else if(C.isRectAreaLight){const K=t.get(C);K.color.copy(H).multiplyScalar(O),K.halfWidth.set(C.width*.5,0,0),K.halfHeight.set(0,C.height*.5,0),n.rectArea[w]=K,w++}else if(C.isPointLight){const K=t.get(C);if(K.color.copy(C.color).multiplyScalar(C.intensity),K.distance=C.distance,K.decay=C.decay,C.castShadow){const D=C.shadow,J=e.get(C);J.shadowIntensity=D.intensity,J.shadowBias=D.bias,J.shadowNormalBias=D.normalBias,J.shadowRadius=D.radius,J.shadowMapSize=D.mapSize,J.shadowCameraNear=D.camera.near,J.shadowCameraFar=D.camera.far,n.pointShadow[p]=J,n.pointShadowMap[p]=z,n.pointShadowMatrix[p]=C.shadow.matrix,S++}n.point[p]=K,p++}else if(C.isHemisphereLight){const K=t.get(C);K.skyColor.copy(C.color).multiplyScalar(O),K.groundColor.copy(C.groundColor).multiplyScalar(O),n.hemi[M]=K,M++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Nt.LTC_FLOAT_1,n.rectAreaLTC2=Nt.LTC_FLOAT_2):(n.rectAreaLTC1=Nt.LTC_HALF_1,n.rectAreaLTC2=Nt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;const b=n.hash;(b.sunLength!==m||b.directionalLength!==d||b.pointLength!==p||b.spotLength!==x||b.rectAreaLength!==w||b.hemiLength!==M||b.numSunShadows!==_||b.numDirectionalShadows!==A||b.numPointShadows!==S||b.numSpotShadows!==g||b.numSpotMaps!==y)&&(n.sun.length=m,n.directional.length=d,n.spot.length=x,n.rectArea.length=w,n.point.length=p,n.hemi.length=M,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+y-N,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=N,b.sunLength=m,b.directionalLength=d,b.pointLength=p,b.spotLength=x,b.rectAreaLength=w,b.hemiLength=M,b.numSunShadows=_,b.numDirectionalShadows=A,b.numPointShadows=S,b.numSpotShadows=g,b.numSpotMaps=y,n.version=Dg++)}function l(c,u){let f=0,h=0,m=0,_=0,v=0,d=0;const p=u.matrixWorldInverse;for(let x=0,w=c.length;x<w;x++){const M=c[x];if(M.isSunLight){const A=n.sun[f];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(p),f++}else if(M.isDirectionalLight){const A=n.directional[h];A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),h++}else if(M.isSpotLight){const A=n.spot[_];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),_++}else if(M.isRectAreaLight){const A=n.rectArea[v];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(p),a.identity(),r.copy(M.matrixWorld),r.premultiply(p),a.extractRotation(r),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),v++}else if(M.isPointLight){const A=n.point[m];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(p),m++}else if(M.isHemisphereLight){const A=n.hemi[d];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(p),d++}}}return{setup:o,setupView:l,state:n}}function wc(i){const t=new Ng(i),e=[],n=[],s=[];function r(f){u.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){t.setupView(e,f)}const u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Ug(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new wc(i),t.set(s,[o])):r>=a.length?(o=new wc(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const Fg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Og=`uniform sampler2D shadow_pass;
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
}`,Bg=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],zg=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],Tc=new fe,ds=new X,Ea=new X;function kg(i,t,e){let n=new Us;const s=new It,r=new It,a=new ve,o=new qh,l=new Yh,c={},u=e.maxTextureSize,f={[hi]:We,[We]:hi,[fn]:fn},h=new gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new It},radius:{value:4}},vertexShader:Fg,fragmentShader:Og}),m=h.clone();m.defines.HORIZONTAL_PASS=1;const _=new be;_.setAttribute("position",new mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new le(_,h),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vs;let p=this.type;this.render=function(S,g,y){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||S.length===0)return;this.type===sf&&(Qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=vs);const N=i.getRenderTarget(),b=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),k=i.state;k.setBlending(Wi),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const C=p!==this.type;C&&g.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(O=>O.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,O=S.length;H<O;H++){const F=S[H],z=F.shadow;if(z===void 0){Qt("WebGLShadowMap:",F,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);const K=z.getFrameExtents();s.multiply(K),r.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/K.x),s.x=r.x*K.x,z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/K.y),s.y=r.y*K.y,z.mapSize.y=r.y));const D=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=D,z.map===null||C===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===ms){if(F.isPointLight){Qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new pn(s.x,s.y,{format:pi,type:An,minFilter:Ye,magFilter:Ye,generateMipmaps:!1}),z.map.texture.name=F.name+".shadowMap",z.map.depthTexture=new Ji(s.x,s.y,je),z.map.depthTexture.name=F.name+".shadowMapDepth",z.map.depthTexture.format=Gn,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=ye,z.map.depthTexture.magFilter=ye}else F.isPointLight?(z.map=new tl(s.x),z.map.depthTexture=new mu(s.x,Tn)):(z.map=new pn(s.x,s.y),z.map.depthTexture=new Ji(s.x,s.y,Tn)),z.map.depthTexture.name=F.name+".shadowMap",z.map.depthTexture.format=Gn,this.type===vs?(z.map.depthTexture.compareFunction=D?nu:eu,z.map.depthTexture.minFilter=Ye,z.map.depthTexture.magFilter=Ye):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=ye,z.map.depthTexture.magFilter=ye);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);const J=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();F.isPointLight!==!0&&z.updateMatrices(F,y);const mt=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:y.layers;for(let ut=0;ut<J;ut++){const Ct=z.getCamera(ut);if(F.isPointLight){const at=z.camera,ft=z.matrix,dt=F.distance||at.far;dt!==at.far&&(at.far=dt,at.updateProjectionMatrix()),ds.setFromMatrixPosition(F.matrixWorld),at.position.copy(ds),Ea.copy(at.position),Ea.add(Bg[ut]),at.up.copy(zg[ut]),at.lookAt(Ea),at.updateMatrixWorld(),ft.makeTranslation(-ds.x,-ds.y,-ds.z),Tc.multiplyMatrices(at.projectionMatrix,at.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Tc,at.coordinateSystem,at.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,ut),i.clear();else{ut===0&&(i.setRenderTarget(z.map),i.clear());const at=z.getViewport(ut);a.set(r.x*at.x,r.y*at.y,r.x*at.z,r.y*at.w),k.viewport(a)}n=z.getFrustum(ut),M(g,y,Ct,F,mt,this.type)}z.isPointLightShadow!==!0&&this.type===ms&&x(z,y),z.needsUpdate=!1}p=this.type,d.needsUpdate=!1,i.setRenderTarget(N,b,I)};function x(S,g){const y=t.update(v);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,m.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,m.needsUpdate=!0),S.mapPass===null?S.mapPass=new pn(s.x,s.y,{format:pi,type:An}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(g,null,y,h,v,null),m.uniforms.shadow_pass.value=S.mapPass.texture,m.uniforms.resolution.value.set(S.map.width,S.map.height),m.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(g,null,y,m,v,null)}function w(S,g,y,N){let b=null;const I=y.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(I!==void 0)b=I;else if(b=y.isPointLight===!0?l:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){const k=b.uuid,C=g.uuid;let H=c[k];H===void 0&&(H={},c[k]=H);let O=H[C];O===void 0&&(O=b.clone(),H[C]=O,g.addEventListener("dispose",A)),b=O}if(b.visible=g.visible,b.wireframe=g.wireframe,N===ms?b.side=g.shadowSide!==null?g.shadowSide:g.side:b.side=g.shadowSide!==null?g.shadowSide:f[g.side],b.alphaMap=g.alphaMap,b.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,b.map=g.map,b.clipShadows=g.clipShadows,b.clippingPlanes=g.clippingPlanes,b.clipIntersection=g.clipIntersection,b.displacementMap=g.displacementMap,b.displacementScale=g.displacementScale,b.displacementBias=g.displacementBias,b.wireframeLinewidth=g.wireframeLinewidth,b.linewidth=g.linewidth,y.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const k=i.properties.get(b);k.light=y}return b}function M(S,g,y,N,b,I){if(S.visible===!1)return;if(S.layers.test(b)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&I===ms)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,S.matrixWorld);const H=t.update(S),O=S.material;if(Array.isArray(O)){const F=H.groups;for(let z=0,K=F.length;z<K;z++){const D=F[z],J=O[D.materialIndex];if(J&&J.visible){const mt=w(S,J,N,I);S.onBeforeShadow(i,S,g,y,H,mt,D),i.renderBufferDirect(y,null,H,mt,S,D),S.onAfterShadow(i,S,g,y,H,mt,D)}}}else if(O.visible){const F=w(S,O,N,I);S.onBeforeShadow(i,S,g,y,H,F,null),i.renderBufferDirect(y,null,H,F,S,null),S.onAfterShadow(i,S,g,y,H,F,null)}}const C=S.children;for(let H=0,O=C.length;H<O;H++)M(C[H],g,y,N,b,I)}function A(S){S.target.removeEventListener("dispose",A);for(const y in c){const N=c[y],b=S.target.uuid;b in N&&(N[b].dispose(),delete N[b])}}}function Gg(i,t){function e(){let P=!1;const Z=new ve;let it=null;const ot=new ve(0,0,0,0);return{setMask:function(wt){it!==wt&&!P&&(i.colorMask(wt,wt,wt,wt),it=wt)},setLocked:function(wt){P=wt},setClear:function(wt,Et,Ot,pt,Bt){Bt===!0&&(wt*=pt,Et*=pt,Ot*=pt),Z.set(wt,Et,Ot,pt),ot.equals(Z)===!1&&(i.clearColor(wt,Et,Ot,pt),ot.copy(Z))},reset:function(){P=!1,it=null,ot.set(-1,0,0,0)}}}function n(){let P=!1,Z=!1,it=null,ot=null,wt=null;return{setReversed:function(Et){if(Z!==Et){const Ot=t.get("EXT_clip_control");Et?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT),Z=Et;const pt=wt;wt=null,this.setClear(pt)}},getReversed:function(){return Z},setTest:function(Et){Et?U(i.DEPTH_TEST):q(i.DEPTH_TEST)},setMask:function(Et){it!==Et&&!P&&(i.depthMask(Et),it=Et)},setFunc:function(Et){if(Z&&(Et=Of[Et]),ot!==Et){switch(Et){case Ia:i.depthFunc(i.NEVER);break;case Na:i.depthFunc(i.ALWAYS);break;case Ua:i.depthFunc(i.LESS);break;case Cs:i.depthFunc(i.LEQUAL);break;case Fa:i.depthFunc(i.EQUAL);break;case Oa:i.depthFunc(i.GEQUAL);break;case Ba:i.depthFunc(i.GREATER);break;case za:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ot=Et}},setLocked:function(Et){P=Et},setClear:function(Et){wt!==Et&&(wt=Et,Z&&(Et=1-Et),i.clearDepth(Et))},reset:function(){P=!1,it=null,ot=null,wt=null,Z=!1}}}function s(){let P=!1,Z=null,it=null,ot=null,wt=null,Et=null,Ot=null,pt=null,Bt=null;return{setTest:function(Tt){P||(Tt?U(i.STENCIL_TEST):q(i.STENCIL_TEST))},setMask:function(Tt){Z!==Tt&&!P&&(i.stencilMask(Tt),Z=Tt)},setFunc:function(Tt,Rt,Zt){(it!==Tt||ot!==Rt||wt!==Zt)&&(i.stencilFunc(Tt,Rt,Zt),it=Tt,ot=Rt,wt=Zt)},setOp:function(Tt,Rt,Zt){(Et!==Tt||Ot!==Rt||pt!==Zt)&&(i.stencilOp(Tt,Rt,Zt),Et=Tt,Ot=Rt,pt=Zt)},setLocked:function(Tt){P=Tt},setClear:function(Tt){Bt!==Tt&&(i.clearStencil(Tt),Bt=Tt)},reset:function(){P=!1,Z=null,it=null,ot=null,wt=null,Et=null,Ot=null,pt=null,Bt=null}}}const r=new e,a=new n,o=new s;let l={};const c=new WeakMap;let u={},f={},h={},m=new WeakMap,_=[],v=null,d=!1,p=null,x=null,w=null,M=null,A=null,S=null,g=null,y=new qt(0,0,0),N=0,b=!1,I=null,k=null,C=null,H=null,O=null;const F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,K=0;const D=i.getParameter(i.VERSION);D.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(D)[1]),z=K>=1):D.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),z=K>=2);let J=null,mt={};const ut=i.getParameter(i.SCISSOR_BOX),Ct=i.getParameter(i.VIEWPORT),at=new ve().fromArray(ut),ft=new ve().fromArray(Ct);function dt(P,Z,it,ot){const wt=new Uint8Array(4),Et=i.createTexture();i.bindTexture(P,Et),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ot=0;Ot<it;Ot++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,ot,0,i.RGBA,i.UNSIGNED_BYTE,wt):i.texImage2D(Z+Ot,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,wt);return Et}const W={};W[i.TEXTURE_2D]=dt(i.TEXTURE_2D,i.TEXTURE_2D,1),W[i.TEXTURE_CUBE_MAP]=dt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[i.TEXTURE_2D_ARRAY]=dt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),W[i.TEXTURE_3D]=dt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),U(i.DEPTH_TEST),a.setFunc(Cs),Mt(!1),Pt(ml),U(i.CULL_FACE),rt(Wi);function U(P){u[P]!==!0&&(i.enable(P),u[P]=!0)}function q(P){u[P]!==!1&&(i.disable(P),u[P]=!1)}function st(P,Z){return P===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===Z&&h[i.READ_FRAMEBUFFER]===Z?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Z),h[i.DRAW_FRAMEBUFFER]=Z,h[i.READ_FRAMEBUFFER]=Z,!0):h[P]===Z?!1:(i.bindFramebuffer(P,Z),h[P]=Z,!0)}function j(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),h[P]||null}function tt(P,Z){let it=_,ot=!1;if(P){it=m.get(Z),it===void 0&&(it=[],m.set(Z,it));const wt=P.textures;if(it.length!==wt.length||it[0]!==i.COLOR_ATTACHMENT0){for(let Et=0,Ot=wt.length;Et<Ot;Et++)it[Et]=i.COLOR_ATTACHMENT0+Et;it.length=wt.length,ot=!0}}else it[0]!==i.BACK&&(it[0]=i.BACK,ot=!0);ot&&i.drawBuffers(it)}function St(P){return v!==P?(i.useProgram(P),v=P,!0):!1}const xt={[Oi]:i.FUNC_ADD,[af]:i.FUNC_SUBTRACT,[of]:i.FUNC_REVERSE_SUBTRACT};xt[lf]=i.MIN,xt[cf]=i.MAX;const yt={[uf]:i.ZERO,[ff]:i.ONE,[hf]:i.SRC_COLOR,[zc]:i.SRC_ALPHA,[xf]:i.SRC_ALPHA_SATURATE,[gf]:i.DST_COLOR,[pf]:i.DST_ALPHA,[df]:i.ONE_MINUS_SRC_COLOR,[kc]:i.ONE_MINUS_SRC_ALPHA,[_f]:i.ONE_MINUS_DST_COLOR,[mf]:i.ONE_MINUS_DST_ALPHA,[vf]:i.CONSTANT_COLOR,[Mf]:i.ONE_MINUS_CONSTANT_COLOR,[Sf]:i.CONSTANT_ALPHA,[yf]:i.ONE_MINUS_CONSTANT_ALPHA};function rt(P,Z,it,ot,wt,Et,Ot,pt,Bt,Tt){if(P===Wi){d===!0&&(q(i.BLEND),d=!1);return}if(d===!1&&(U(i.BLEND),d=!0),P!==rf){if(P!==p||Tt!==b){if((x!==Oi||A!==Oi)&&(i.blendEquation(i.FUNC_ADD),x=Oi,A=Oi),Tt)switch(P){case Ms:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Rs:i.blendFunc(i.ONE,i.ONE);break;case gl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case _l:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ue("WebGLState: Invalid blending: ",P);break}else switch(P){case Ms:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Rs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case gl:ue("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _l:ue("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ue("WebGLState: Invalid blending: ",P);break}w=null,M=null,S=null,g=null,y.set(0,0,0),N=0,p=P,b=Tt}return}wt=wt||Z,Et=Et||it,Ot=Ot||ot,(Z!==x||wt!==A)&&(i.blendEquationSeparate(xt[Z],xt[wt]),x=Z,A=wt),(it!==w||ot!==M||Et!==S||Ot!==g)&&(i.blendFuncSeparate(yt[it],yt[ot],yt[Et],yt[Ot]),w=it,M=ot,S=Et,g=Ot),(pt.equals(y)===!1||Bt!==N)&&(i.blendColor(pt.r,pt.g,pt.b,Bt),y.copy(pt),N=Bt),p=P,b=!1}function vt(P,Z){P.side===fn?q(i.CULL_FACE):U(i.CULL_FACE);let it=P.side===We;Z&&(it=!it),Mt(it),P.blending===Ms&&P.transparent===!1?rt(Wi):rt(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);const ot=P.stencilWrite;o.setTest(ot),ot&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Ht(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?U(i.SAMPLE_ALPHA_TO_COVERAGE):q(i.SAMPLE_ALPHA_TO_COVERAGE)}function Mt(P){I!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),I=P)}function Pt(P){P!==ef?(U(i.CULL_FACE),P!==k&&(P===ml?i.cullFace(i.BACK):P===nf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):q(i.CULL_FACE),k=P}function Ut(P){P!==C&&(z&&i.lineWidth(P),C=P)}function Ht(P,Z,it){P?(U(i.POLYGON_OFFSET_FILL),(H!==Z||O!==it)&&(H=Z,O=it,a.getReversed()&&(Z=-Z,it=-it),i.polygonOffset(Z,it))):q(i.POLYGON_OFFSET_FILL)}function Xt(P){P?U(i.SCISSOR_TEST):q(i.SCISSOR_TEST)}function Wt(P){P===void 0&&(P=i.TEXTURE0+F-1),J!==P&&(i.activeTexture(P),J=P)}function Y(P,Z,it){it===void 0&&(J===null?it=i.TEXTURE0+F-1:it=J);let ot=mt[it];ot===void 0&&(ot={type:void 0,texture:void 0},mt[it]=ot),(ot.type!==P||ot.texture!==Z)&&(J!==it&&(i.activeTexture(it),J=it),i.bindTexture(P,Z||W[P]),ot.type=P,ot.texture=Z)}function _e(){const P=mt[J];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Jt(){try{i.compressedTexImage2D(...arguments)}catch(P){ue("WebGLState:",P)}}function te(){try{i.compressedTexImage3D(...arguments)}catch(P){ue("WebGLState:",P)}}function At(){try{i.texSubImage2D(...arguments)}catch(P){ue("WebGLState:",P)}}function he(){try{i.texSubImage3D(...arguments)}catch(P){ue("WebGLState:",P)}}function zt(){try{i.compressedTexSubImage2D(...arguments)}catch(P){ue("WebGLState:",P)}}function Yt(){try{i.compressedTexSubImage3D(...arguments)}catch(P){ue("WebGLState:",P)}}function L(){try{i.texStorage2D(...arguments)}catch(P){ue("WebGLState:",P)}}function E(){try{i.texStorage3D(...arguments)}catch(P){ue("WebGLState:",P)}}function nt(){try{i.texImage2D(...arguments)}catch(P){ue("WebGLState:",P)}}function bt(){try{i.texImage3D(...arguments)}catch(P){ue("WebGLState:",P)}}function $(P){return f[P]!==void 0?f[P]:i.getParameter(P)}function ht(P,Z){f[P]!==Z&&(i.pixelStorei(P,Z),f[P]=Z)}function B(P){at.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),at.copy(P))}function V(P){ft.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),ft.copy(P))}function T(P,Z){let it=c.get(Z);it===void 0&&(it=new WeakMap,c.set(Z,it));let ot=it.get(P);ot===void 0&&(ot=i.getUniformBlockIndex(Z,P.name),i.uniformBlockBinding(Z,ot,ot),it.set(P,ot))}function G(P,Z,it){const wt=c.get(Z).get(P);l[wt]!==it&&(i.bindBufferBase(i.UNIFORM_BUFFER,wt,it),l[wt]=it)}function et(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},J=null,mt={},h={},l={},m=new WeakMap,_=[],v=null,d=!1,p=null,x=null,w=null,M=null,A=null,S=null,g=null,y=new qt(0,0,0),N=0,b=!1,I=null,k=null,C=null,H=null,O=null,at.set(0,0,i.canvas.width,i.canvas.height),ft.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:U,disable:q,bindFramebuffer:st,getBoundFramebuffer:j,drawBuffers:tt,useProgram:St,setBlending:rt,setMaterial:vt,setFlipSided:Mt,setCullFace:Pt,setLineWidth:Ut,setPolygonOffset:Ht,setScissorTest:Xt,activeTexture:Wt,bindTexture:Y,unbindTexture:_e,compressedTexImage2D:Jt,compressedTexImage3D:te,texImage2D:nt,texImage3D:bt,pixelStorei:ht,getParameter:$,updateUBOMapping:T,uniformBlockBinding:G,texStorage2D:L,texStorage3D:E,texSubImage2D:At,texSubImage3D:he,compressedTexSubImage2D:zt,compressedTexSubImage3D:Yt,scissor:B,viewport:V,reset:et}}function Hg(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new It,u=new WeakMap,f=new Set;let h;const m=new WeakMap,_=new Set,v=new FinalizationRegistry(L=>_.delete(L));let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(L,E){return d?new OffscreenCanvas(L,E):Ds("canvas")}function x(L,E,nt){let bt=1;const $=Yt(L);if(($.width>nt||$.height>nt)&&(bt=nt/Math.max($.width,$.height)),bt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const ht=Math.floor(bt*$.width),B=Math.floor(bt*$.height);h===void 0&&(h=p(ht,B));const V=E?p(ht,B):h;return V.width=ht,V.height=B,V.getContext("2d").drawImage(L,0,0,ht,B),Qt("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+ht+"x"+B+")."),V}else return"data"in L&&Qt("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),L;return L}function w(L){return L.type===je&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function M(L){i.generateMipmap(L)}function A(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(L,E,nt,bt,$,ht=!1){if(L!==null){if(i[L]!==void 0)return i[L];Qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let B;bt&&(B=t.get("EXT_texture_norm16"),B||Qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let V=E;if(E===i.RED&&(nt===i.FLOAT&&(V=i.R32F),nt===i.HALF_FLOAT&&(V=i.R16F),nt===i.UNSIGNED_BYTE&&(V=i.R8),nt===i.UNSIGNED_SHORT&&B&&(V=B.R16_EXT),nt===i.SHORT&&B&&(V=B.R16_SNORM_EXT)),E===i.RED_INTEGER&&(nt===i.UNSIGNED_BYTE&&(V=i.R8UI),nt===i.UNSIGNED_SHORT&&(V=i.R16UI),nt===i.UNSIGNED_INT&&(V=i.R32UI),nt===i.BYTE&&(V=i.R8I),nt===i.SHORT&&(V=i.R16I),nt===i.INT&&(V=i.R32I)),E===i.RG&&(nt===i.FLOAT&&(V=i.RG32F),nt===i.HALF_FLOAT&&(V=i.RG16F),nt===i.UNSIGNED_BYTE&&(V=i.RG8),nt===i.UNSIGNED_SHORT&&B&&(V=B.RG16_EXT),nt===i.SHORT&&B&&(V=B.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(nt===i.UNSIGNED_BYTE&&(V=i.RG8UI),nt===i.UNSIGNED_SHORT&&(V=i.RG16UI),nt===i.UNSIGNED_INT&&(V=i.RG32UI),nt===i.BYTE&&(V=i.RG8I),nt===i.SHORT&&(V=i.RG16I),nt===i.INT&&(V=i.RG32I)),E===i.RGB_INTEGER&&(nt===i.UNSIGNED_BYTE&&(V=i.RGB8UI),nt===i.UNSIGNED_SHORT&&(V=i.RGB16UI),nt===i.UNSIGNED_INT&&(V=i.RGB32UI),nt===i.BYTE&&(V=i.RGB8I),nt===i.SHORT&&(V=i.RGB16I),nt===i.INT&&(V=i.RGB32I)),E===i.RGBA_INTEGER&&(nt===i.UNSIGNED_BYTE&&(V=i.RGBA8UI),nt===i.UNSIGNED_SHORT&&(V=i.RGBA16UI),nt===i.UNSIGNED_INT&&(V=i.RGBA32UI),nt===i.BYTE&&(V=i.RGBA8I),nt===i.SHORT&&(V=i.RGBA16I),nt===i.INT&&(V=i.RGBA32I)),E===i.RGB&&(nt===i.UNSIGNED_SHORT&&B&&(V=B.RGB16_EXT),nt===i.SHORT&&B&&(V=B.RGB16_SNORM_EXT),nt===i.UNSIGNED_INT_5_9_9_9_REV&&(V=i.RGB9_E5),nt===i.UNSIGNED_INT_10F_11F_11F_REV&&(V=i.R11F_G11F_B10F)),E===i.RGBA){const T=ht?Ir:oe.getTransfer($);nt===i.FLOAT&&(V=i.RGBA32F),nt===i.HALF_FLOAT&&(V=i.RGBA16F),nt===i.UNSIGNED_BYTE&&(V=T===pe?i.SRGB8_ALPHA8:i.RGBA8),nt===i.UNSIGNED_SHORT&&B&&(V=B.RGBA16_EXT),nt===i.SHORT&&B&&(V=B.RGBA16_SNORM_EXT),nt===i.UNSIGNED_SHORT_4_4_4_4&&(V=i.RGBA4),nt===i.UNSIGNED_SHORT_5_5_5_1&&(V=i.RGB5_A1)}return(V===i.R16F||V===i.R32F||V===i.RG16F||V===i.RG32F||V===i.RGBA16F||V===i.RGBA32F)&&t.get("EXT_color_buffer_float"),V}function g(L,E){let nt;return L?E===null||E===Tn||E===Zi?nt=i.DEPTH24_STENCIL8:E===je?nt=i.DEPTH32F_STENCIL8:E===Ps&&(nt=i.DEPTH24_STENCIL8,Qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Tn||E===Zi?nt=i.DEPTH_COMPONENT24:E===je?nt=i.DEPTH_COMPONENT32F:E===Ps&&(nt=i.DEPTH_COMPONENT16),nt}function y(L,E){return w(L)===!0||L.isFramebufferTexture&&L.minFilter!==ye&&L.minFilter!==Ye?Math.log2(Math.max(E.width,E.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?E.mipmaps.length:1}function N(L){const E=new WeakRef(L);n.get(L).__ref=E,_.add(E),v.register(L,E,E)}function b(L){const E=n.get(L).__ref;E!==void 0&&(_.delete(E),v.unregister(E))}function I(L){C(L.target)}function k(L){H(L.target)}function C(L){L.removeEventListener("dispose",I),b(L),F(L),L.isVideoTexture&&u.delete(L),L.isHTMLTexture&&f.delete(L)}function H(L){L.removeEventListener("dispose",k),b(L),K(L)}function O(){for(const L of _){const E=L.deref();E!==void 0&&(E.isRenderTarget===!0?H(E):C(E))}_.clear(),f.clear()}function F(L){const E=n.get(L);if(E.__webglInit===void 0)return;const nt=L.source,bt=m.get(nt);if(bt){const $=bt[E.__cacheKey];$.usedTimes--,$.usedTimes===0&&z(L),Object.keys(bt).length===0&&m.delete(nt)}n.remove(L)}function z(L){const E=n.get(L);i.deleteTexture(E.__webglTexture);const nt=L.source,bt=m.get(nt);delete bt[E.__cacheKey],a.memory.textures--}function K(L){const E=n.get(L);E.__depthDisposeCallback&&E.__depthDisposeCallback();const nt=L.depthTexture;if(nt&&nt.renderTarget===L&&C(nt),L.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(E.__webglFramebuffer[$]))for(let ht=0;ht<E.__webglFramebuffer[$].length;ht++)i.deleteFramebuffer(E.__webglFramebuffer[$][ht]);else i.deleteFramebuffer(E.__webglFramebuffer[$]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[$])}else{if(Array.isArray(E.__webglFramebuffer))for(let $=0;$<E.__webglFramebuffer.length;$++)i.deleteFramebuffer(E.__webglFramebuffer[$]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let $=0;$<E.__webglColorRenderbuffer.length;$++)E.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[$]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const bt=L.textures;for(let $=0,ht=bt.length;$<ht;$++){const B=n.get(bt[$]);B.__webglTexture&&(i.deleteTexture(B.__webglTexture),a.memory.textures--),n.remove(bt[$])}n.remove(L)}let D=0;function J(){D=0}function mt(){return D}function ut(L){D=L}function Ct(){const L=D;return L>=s.maxTextures&&Qt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),D+=1,L}function at(L){const E=[];return E.push(L.wrapS),E.push(L.wrapT),E.push(L.wrapR||0),E.push(L.magFilter),E.push(L.minFilter),E.push(L.anisotropy),E.push(L.internalFormat),E.push(L.format),E.push(L.type),E.push(L.generateMipmaps),E.push(L.mipmapsAutoUpdate),E.push(L.premultiplyAlpha),E.push(L.flipY),E.push(L.unpackAlignment),E.push(L.colorSpace),E.join()}function ft(L,E){const nt=n.get(L);if(L.isVideoTexture&&he(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&nt.__version!==L.version){const bt=L.image;if(bt===null)Qt("WebGLRenderer: Texture marked for update but no image data found.");else if(bt.complete===!1)Qt("WebGLRenderer: Texture marked for update but image is incomplete");else{rt(nt,L,E);return}}else L.isExternalTexture&&(nt.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,nt.__webglTexture,i.TEXTURE0+E)}function dt(L,E){const nt=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&nt.__version!==L.version){rt(nt,L,E);return}else L.isExternalTexture&&(nt.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,nt.__webglTexture,i.TEXTURE0+E)}function W(L,E){const nt=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&nt.__version!==L.version){rt(nt,L,E);return}e.bindTexture(i.TEXTURE_3D,nt.__webglTexture,i.TEXTURE0+E)}function U(L,E){const nt=n.get(L);if(L.version>0&&nt.__version!==L.version){vt(nt,L,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture,i.TEXTURE0+E)}const q={[ka]:i.REPEAT,[On]:i.CLAMP_TO_EDGE,[Ga]:i.MIRRORED_REPEAT},st={[ye]:i.NEAREST,[Yr]:i.NEAREST_MIPMAP_NEAREST,[xl]:i.NEAREST_MIPMAP_LINEAR,[Ye]:i.LINEAR,[wf]:i.LINEAR_MIPMAP_NEAREST,[Ki]:i.LINEAR_MIPMAP_LINEAR},j={[Cf]:i.NEVER,[iu]:i.ALWAYS,[Pf]:i.LESS,[eu]:i.LEQUAL,[Lf]:i.EQUAL,[nu]:i.GEQUAL,[Df]:i.GREATER,[If]:i.NOTEQUAL};function tt(L,E){let nt=E.magFilter,bt=E.minFilter;if(E.type===je&&E.format!==Gn&&E.format!==Nn&&t.has("OES_texture_float_linear")===!1&&((nt!==ye||bt!==ye&&bt!==Yr)&&dn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),nt=ye,bt=bt!==ye&&bt!==Ye&&E.mipmaps.length>0?Yr:ye),i.texParameteri(L,i.TEXTURE_WRAP_S,q[E.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,q[E.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,q[E.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,st[nt]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,st[bt]),E.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,j[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===ye||E.minFilter!==xl&&E.minFilter!==Ki||E.type===je&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const $=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function St(L,E){let nt=!1;L.__webglInit===void 0&&(L.__webglInit=!0,E.addEventListener("dispose",I),N(E));const bt=E.source;let $=m.get(bt);$===void 0&&($={},m.set(bt,$));const ht=at(E);if(ht!==L.__cacheKey){$[ht]===void 0&&($[ht]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,nt=!0),$[ht].usedTimes++;const B=$[L.__cacheKey];B!==void 0&&($[L.__cacheKey].usedTimes--,B.usedTimes===0&&z(E)),L.__cacheKey=ht,L.__webglTexture=$[ht].texture}return nt}function xt(L,E,nt){return Math.floor(Math.floor(L/nt)/E)}function yt(L,E,nt,bt){const ht=L.updateRanges;if(ht.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,nt,bt,E.data);else{ht.sort((et,P)=>et.start-P.start);let B=0;for(let et=1;et<ht.length;et++){const P=ht[B],Z=ht[et],it=P.start+P.count,ot=xt(Z.start,E.width,4),wt=xt(P.start,E.width,4);Z.start<=it+1&&ot===wt&&xt(Z.start+Z.count-1,E.width,4)===ot?P.count=Math.max(P.count,Z.start+Z.count-P.start):(++B,ht[B]=Z)}ht.length=B+1;const V=e.getParameter(i.UNPACK_ROW_LENGTH),T=e.getParameter(i.UNPACK_SKIP_PIXELS),G=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let et=0,P=ht.length;et<P;et++){const Z=ht[et],it=Math.floor(Z.start/4),ot=Math.ceil(Z.count/4),wt=it%E.width,Et=Math.floor(it/E.width),Ot=ot,pt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,wt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Et),e.texSubImage2D(i.TEXTURE_2D,0,wt,Et,Ot,pt,nt,bt,E.data)}L.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,V),e.pixelStorei(i.UNPACK_SKIP_PIXELS,T),e.pixelStorei(i.UNPACK_SKIP_ROWS,G)}}function rt(L,E,nt){let bt=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(bt=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(bt=i.TEXTURE_3D);const $=St(L,E),ht=E.source;e.bindTexture(bt,L.__webglTexture,i.TEXTURE0+nt);const B=n.get(ht);if(ht.version!==B.__version||$===!0){if(e.activeTexture(i.TEXTURE0+nt),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){const pt=oe.getPrimaries(oe.workingColorSpace),Bt=E.colorSpace===$n?null:oe.getPrimaries(E.colorSpace),Tt=E.colorSpace===$n||pt===Bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt)}e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let T=x(E.image,!1,s.maxTextureSize);T=zt(E,T);const G=r.convert(E.format,E.colorSpace),et=r.convert(E.type);let P=S(E.internalFormat,G,et,E.normalized,E.colorSpace,E.isVideoTexture);tt(bt,E);let Z;const it=E.mipmaps,ot=E.isVideoTexture!==!0,wt=B.__version===void 0||$===!0,Et=ht.dataReady,Ot=y(E,T);if(E.isDepthTexture)P=g(E.format===Nn,E.type),wt&&(ot?e.texStorage2D(i.TEXTURE_2D,1,P,T.width,T.height):e.texImage2D(i.TEXTURE_2D,0,P,T.width,T.height,0,G,et,null));else if(E.isDataTexture)if(it.length>0){ot&&wt&&e.texStorage2D(i.TEXTURE_2D,Ot,P,it[0].width,it[0].height);for(let pt=0,Bt=it.length;pt<Bt;pt++)Z=it[pt],ot?Et&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,Z.width,Z.height,G,et,Z.data):e.texImage2D(i.TEXTURE_2D,pt,P,Z.width,Z.height,0,G,et,Z.data);E.generateMipmaps=!1}else ot?(wt&&e.texStorage2D(i.TEXTURE_2D,Ot,P,T.width,T.height),Et&&yt(E,T,G,et)):e.texImage2D(i.TEXTURE_2D,0,P,T.width,T.height,0,G,et,T.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ot&&wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ot,P,it[0].width,it[0].height,T.depth);for(let pt=0,Bt=it.length;pt<Bt;pt++)if(Z=it[pt],E.format!==wn)if(G!==null)if(ot){if(Et)if(E.layerUpdates.size>0){const Tt=rc(Z.width,Z.height,E.format,E.type);for(const Rt of E.layerUpdates){const Zt=Z.data.subarray(Rt*Tt/Z.data.BYTES_PER_ELEMENT,(Rt+1)*Tt/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,Rt,Z.width,Z.height,1,G,Zt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,Z.width,Z.height,T.depth,G,Z.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pt,P,Z.width,Z.height,T.depth,0,Z.data,0,0);else Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?Et&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,Z.width,Z.height,T.depth,G,et,Z.data):e.texImage3D(i.TEXTURE_2D_ARRAY,pt,P,Z.width,Z.height,T.depth,0,G,et,Z.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ot&&wt&&e.texStorage2D(i.TEXTURE_2D,Ot,P,it[0].width,it[0].height);for(let pt=0,Bt=it.length;pt<Bt;pt++)Z=it[pt],E.format!==wn?G!==null?ot?Et&&e.compressedTexSubImage2D(i.TEXTURE_2D,pt,0,0,Z.width,Z.height,G,Z.data):e.compressedTexImage2D(i.TEXTURE_2D,pt,P,Z.width,Z.height,0,Z.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?Et&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,Z.width,Z.height,G,et,Z.data):e.texImage2D(i.TEXTURE_2D,pt,P,Z.width,Z.height,0,G,et,Z.data)}else if(E.isDataArrayTexture)if(ot){if(wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ot,P,T.width,T.height,T.depth),Et)if(E.layerUpdates.size>0){const pt=rc(T.width,T.height,E.format,E.type);for(const Bt of E.layerUpdates){const Tt=T.data.subarray(Bt*pt/T.data.BYTES_PER_ELEMENT,(Bt+1)*pt/T.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Bt,T.width,T.height,1,G,et,Tt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,T.width,T.height,T.depth,G,et,T.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,P,T.width,T.height,T.depth,0,G,et,T.data);else if(E.isData3DTexture)ot?(wt&&e.texStorage3D(i.TEXTURE_3D,Ot,P,T.width,T.height,T.depth),Et&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,T.width,T.height,T.depth,G,et,T.data)):e.texImage3D(i.TEXTURE_3D,0,P,T.width,T.height,T.depth,0,G,et,T.data);else if(E.isFramebufferTexture){if(wt)if(ot)e.texStorage2D(i.TEXTURE_2D,Ot,P,T.width,T.height);else{let pt=T.width,Bt=T.height;for(let Tt=0;Tt<Ot;Tt++)e.texImage2D(i.TEXTURE_2D,Tt,P,pt,Bt,0,G,et,null),pt>>=1,Bt>>=1}}else if(E.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){const pt=i.canvas;if(pt.getAttribute("content")!=="drawable"&&pt.setAttribute("content","drawable"),T.hasAttribute("drawable")||T.setAttribute("drawable",""),T.parentNode!==pt){pt.appendChild(T),f.add(E),pt.onpaint=Zt=>{const ae=Zt.changedElements;for(const Ee of f)ae.includes(Ee.image)&&(Ee.needsUpdate=!0)},pt.requestPaint();return}let Bt;try{Bt=pt.getElementImageDefaultSize(T)}catch(Zt){if(Zt.name!=="InvalidStateError")throw Zt;pt.requestPaint();return}const Tt=Math.ceil(Bt.width),Rt=Math.ceil(Bt.height);if(Tt===0||Rt===0)return;(wt||L.__width!==Tt||L.__height!==Rt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Tt,Rt,0,i.RGBA,i.UNSIGNED_BYTE,null),L.__width=Tt,L.__height=Rt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,T,{width:Tt,height:Rt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(it.length>0){if(ot&&wt){const pt=Yt(it[0]);e.texStorage2D(i.TEXTURE_2D,Ot,P,pt.width,pt.height)}for(let pt=0,Bt=it.length;pt<Bt;pt++)Z=it[pt],ot?Et&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,G,et,Z):e.texImage2D(i.TEXTURE_2D,pt,P,G,et,Z);E.generateMipmaps=!1}else if(ot){if(wt){const pt=Yt(T);e.texStorage2D(i.TEXTURE_2D,Ot,P,pt.width,pt.height)}Et&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,G,et,T)}else e.texImage2D(i.TEXTURE_2D,0,P,G,et,T);w(E)&&E.mipmapsAutoUpdate===!0&&M(bt),B.__version=ht.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function vt(L,E,nt){if(E.image.length!==6)return;const bt=St(L,E),$=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+nt);const ht=n.get($);if($.version!==ht.__version||bt===!0){e.activeTexture(i.TEXTURE0+nt);const B=oe.getPrimaries(oe.workingColorSpace),V=E.colorSpace===$n?null:oe.getPrimaries(E.colorSpace),T=E.colorSpace===$n||B===V?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,T);const G=E.isCompressedTexture||E.image[0].isCompressedTexture,et=E.image[0]&&E.image[0].isDataTexture,P=[];for(let Rt=0;Rt<6;Rt++)!G&&!et?P[Rt]=x(E.image[Rt],!0,s.maxCubemapSize):P[Rt]=et?E.image[Rt].image:E.image[Rt],P[Rt]=zt(E,P[Rt]);const Z=P[0],it=r.convert(E.format,E.colorSpace),ot=r.convert(E.type);let wt=S(E.internalFormat,it,ot,E.normalized,E.colorSpace);const Et=E.isVideoTexture!==!0,Ot=ht.__version===void 0||bt===!0,pt=$.dataReady;let Bt=y(E,Z);tt(i.TEXTURE_CUBE_MAP,E);let Tt;if(E.isDepthTexture){if(wt=g(E.format===Nn,E.type),Ot)if(Et)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,wt,Z.width,Z.height);else for(let Rt=0;Rt<6;Rt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,wt,Z.width,Z.height,0,it,ot,null)}else if(G){Et&&Ot&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Bt,wt,Z.width,Z.height);for(let Rt=0;Rt<6;Rt++){Tt=P[Rt].mipmaps;for(let Zt=0;Zt<Tt.length;Zt++){const ae=Tt[Zt];E.format!==wn?it!==null?Et?pt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Zt,0,0,ae.width,ae.height,it,ae.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Zt,wt,ae.width,ae.height,0,ae.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Et?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Zt,0,0,ae.width,ae.height,it,ot,ae.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Zt,wt,ae.width,ae.height,0,it,ot,ae.data)}}}else{if(Tt=E.mipmaps,Et&&Ot){Tt.length>0&&Bt++;const Rt=Yt(P[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Bt,wt,Rt.width,Rt.height)}for(let Rt=0;Rt<6;Rt++)if(et){Et?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,P[Rt].width,P[Rt].height,it,ot,P[Rt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,wt,P[Rt].width,P[Rt].height,0,it,ot,P[Rt].data);for(let Zt=0;Zt<Tt.length;Zt++){const Ee=Tt[Zt].image[Rt].image;Et?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Zt+1,0,0,Ee.width,Ee.height,it,ot,Ee.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Zt+1,wt,Ee.width,Ee.height,0,it,ot,Ee.data)}}else{Et?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,it,ot,P[Rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,wt,it,ot,P[Rt]);for(let Zt=0;Zt<Tt.length;Zt++){const ae=Tt[Zt];Et?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Zt+1,0,0,it,ot,ae.image[Rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Zt+1,wt,it,ot,ae.image[Rt])}}}w(E)&&E.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),ht.__version=$.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function Mt(L,E,nt,bt,$,ht){const B=r.convert(nt.format,nt.colorSpace),V=r.convert(nt.type),T=S(nt.internalFormat,B,V,nt.normalized,nt.colorSpace),G=n.get(E),et=n.get(nt);if(et.__renderTarget=E,!G.__hasExternalTextures){const P=Math.max(1,E.width>>ht),Z=Math.max(1,E.height>>ht);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?e.texImage3D($,ht,T,P,Z,E.depth,0,B,V,null):e.texImage2D($,ht,T,P,Z,0,B,V,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),At(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,bt,$,et.__webglTexture,0,te(E)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,bt,$,et.__webglTexture,ht),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Pt(L,E,nt){if(i.bindRenderbuffer(i.RENDERBUFFER,L),E.depthBuffer){const bt=E.depthTexture,$=bt&&bt.isDepthTexture?bt.type:null,ht=g(E.stencilBuffer,$),B=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;At(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,te(E),ht,E.width,E.height):nt?i.renderbufferStorageMultisample(i.RENDERBUFFER,te(E),ht,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ht,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,B,i.RENDERBUFFER,L)}else{const bt=E.textures;for(let $=0;$<bt.length;$++){const ht=bt[$],B=r.convert(ht.format,ht.colorSpace),V=r.convert(ht.type),T=S(ht.internalFormat,B,V,ht.normalized,ht.colorSpace);At(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,te(E),T,E.width,E.height):nt?i.renderbufferStorageMultisample(i.RENDERBUFFER,te(E),T,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,T,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ut(L,E,nt){const bt=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const $=n.get(E.depthTexture);$.__renderTarget=E;const ht=bt?E.depthTexture.image[0]:E.depthTexture.image;(!$.__webglTexture||ht.width!==E.width||ht.height!==E.height)&&(ht.width=E.width,ht.height=E.height,E.depthTexture.needsUpdate=!0),bt?U(E.depthTexture,0):ft(E.depthTexture,0);const B=$.__webglTexture,V=te(E),T=bt?i.TEXTURE_CUBE_MAP_POSITIVE_X+nt:i.TEXTURE_2D,G=E.depthTexture.format===Nn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===Gn)At(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,G,T,B,0,V):i.framebufferTexture2D(i.FRAMEBUFFER,G,T,B,0);else if(E.depthTexture.format===Nn)At(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,G,T,B,0,V):i.framebufferTexture2D(i.FRAMEBUFFER,G,T,B,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ht(L){const E=n.get(L),nt=L.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==L.depthTexture){const bt=L.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),bt){const $=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,bt.removeEventListener("dispose",$)};bt.addEventListener("dispose",$),E.__depthDisposeCallback=$}E.__boundDepthTexture=bt}if(L.depthTexture&&!E.__autoAllocateDepthBuffer)if(nt)for(let bt=0;bt<6;bt++)Ut(E.__webglFramebuffer[bt],L,bt);else L.texture.mipmaps.length>0?Ut(E.__webglFramebuffer[0],L,0):Ut(E.__webglFramebuffer,L,0);else if(nt){E.__webglDepthbuffer=[];for(let bt=0;bt<6;bt++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[bt]),E.__webglDepthbuffer[bt]===void 0)E.__webglDepthbuffer[bt]=i.createRenderbuffer(),Pt(E.__webglDepthbuffer[bt],L,!1);else{const $=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=E.__webglDepthbuffer[bt];i.bindRenderbuffer(i.RENDERBUFFER,ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,ht)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),Pt(E.__webglDepthbuffer,L,!1);else{const $=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,ht)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Xt(L,E,nt){const bt=n.get(L);E!==void 0&&Mt(bt.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),nt!==void 0&&Ht(L)}function Wt(L){const E=L.texture,nt=n.get(L),bt=n.get(E);L.addEventListener("dispose",k),N(L);const $=L.textures,ht=L.isWebGLCubeRenderTarget===!0,B=$.length>1;if(B||(bt.__webglTexture===void 0&&(bt.__webglTexture=i.createTexture()),bt.__version=E.version,a.memory.textures++),ht){nt.__webglFramebuffer=[];for(let V=0;V<6;V++)if(E.mipmaps.length>0){nt.__webglFramebuffer[V]=[];for(let T=0;T<E.mipmaps.length;T++)nt.__webglFramebuffer[V][T]=i.createFramebuffer()}else nt.__webglFramebuffer[V]=i.createFramebuffer()}else{if(E.mipmaps.length>0){nt.__webglFramebuffer=[];for(let V=0;V<E.mipmaps.length;V++)nt.__webglFramebuffer[V]=i.createFramebuffer()}else nt.__webglFramebuffer=i.createFramebuffer();if(B)for(let V=0,T=$.length;V<T;V++){const G=n.get($[V]);G.__webglTexture===void 0&&(G.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&At(L)===!1){nt.__webglMultisampledFramebuffer=i.createFramebuffer(),nt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,nt.__webglMultisampledFramebuffer);for(let V=0;V<$.length;V++){const T=$[V];nt.__webglColorRenderbuffer[V]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,nt.__webglColorRenderbuffer[V]);const G=r.convert(T.format,T.colorSpace),et=r.convert(T.type),P=S(T.internalFormat,G,et,T.normalized,T.colorSpace,L.isXRRenderTarget===!0),Z=te(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,P,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+V,i.RENDERBUFFER,nt.__webglColorRenderbuffer[V])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(nt.__webglDepthRenderbuffer=i.createRenderbuffer(),Pt(nt.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ht){e.bindTexture(i.TEXTURE_CUBE_MAP,bt.__webglTexture),tt(i.TEXTURE_CUBE_MAP,E);for(let V=0;V<6;V++)if(E.mipmaps.length>0)for(let T=0;T<E.mipmaps.length;T++)Mt(nt.__webglFramebuffer[V][T],L,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+V,T);else Mt(nt.__webglFramebuffer[V],L,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+V,0);w(E)?M(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(B){for(let V=0,T=$.length;V<T;V++){const G=$[V],et=n.get(G);let P=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(P=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(P,et.__webglTexture),tt(P,G),Mt(nt.__webglFramebuffer,L,G,i.COLOR_ATTACHMENT0+V,P,0),w(G)&&M(P)}e.unbindTexture()}else{let V=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(V=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(V,bt.__webglTexture),tt(V,E),E.mipmaps.length>0)for(let T=0;T<E.mipmaps.length;T++)Mt(nt.__webglFramebuffer[T],L,E,i.COLOR_ATTACHMENT0,V,T);else Mt(nt.__webglFramebuffer,L,E,i.COLOR_ATTACHMENT0,V,0);w(E)?M(V):E.mipmaps.length>0&&i.texParameteri(V,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&Ht(L)}function Y(L){const E=L.textures;for(let nt=0,bt=E.length;nt<bt;nt++){const $=E[nt];if(w($)&&$.mipmapsAutoUpdate===!0){const ht=A(L),B=n.get($).__webglTexture;e.bindTexture(ht,B),M(ht),e.unbindTexture()}}}const _e=[];function Jt(L){if(L.samples>0){if(At(L)===!1){const E=L.textures,nt=L.width,bt=L.height;let $=i.COLOR_BUFFER_BIT;const ht=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,B=n.get(L),V=E.length>1;if(V)for(let G=0;G<E.length;G++)e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+G,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,B.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+G,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,B.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,B.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,B.__webglFramebuffer);for(let G=0;G<E.length;G++){if(L.resolveDepthBuffer&&(L.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),V){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,B.__webglColorRenderbuffer[G]);const et=n.get(E[G]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,et,0)}i.blitFramebuffer(0,0,nt,bt,0,0,nt,bt,$,i.NEAREST),l===!0&&(_e.length=0,_e.push(i.COLOR_ATTACHMENT0+G),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&_e.push(ht),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,_e))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),V)for(let G=0;G<E.length;G++){e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+G,i.RENDERBUFFER,B.__webglColorRenderbuffer[G]);const et=n.get(E[G]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,B.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+G,i.TEXTURE_2D,et,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,B.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){const E=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function te(L){return Math.min(s.maxSamples,L.samples)}function At(L){const E=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function he(L){const E=a.render.frame;u.get(L)!==E&&(u.set(L,E),L.update())}function zt(L,E){const nt=L.colorSpace,bt=L.format,$=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||nt!==Dr&&nt!==$n&&(oe.getTransfer(nt)===pe?(bt!==wn||$!==Qe)&&Qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ue("WebGLTextures: Unsupported texture color space:",nt)),E}function Yt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=Ct,this.resetTextureUnits=J,this.getTextureUnits=mt,this.setTextureUnits=ut,this.setTexture2D=ft,this.setTexture2DArray=dt,this.setTexture3D=W,this.setTextureCube=U,this.rebindTextures=Xt,this.setupRenderTarget=Wt,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=Jt,this.setupDepthRenderbuffer=Ht,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=At,this.dispose=O}function Vg(i,t){function e(n,s=$n){let r;const a=oe.getTransfer(s);if(n===Qe)return i.UNSIGNED_BYTE;if(n===Co)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Po)return i.UNSIGNED_SHORT_5_5_5_1;if(n===$c)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Qc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Zc)return i.BYTE;if(n===Jc)return i.SHORT;if(n===Ps)return i.UNSIGNED_SHORT;if(n===Ro)return i.INT;if(n===Tn)return i.UNSIGNED_INT;if(n===je)return i.FLOAT;if(n===An)return i.HALF_FLOAT;if(n===jc)return i.ALPHA;if(n===tu)return i.RGB;if(n===wn)return i.RGBA;if(n===Gn)return i.DEPTH_COMPONENT;if(n===Nn)return i.DEPTH_STENCIL;if(n===Lo)return i.RED;if(n===Do)return i.RED_INTEGER;if(n===pi)return i.RG;if(n===Io)return i.RG_INTEGER;if(n===No)return i.RGBA_INTEGER;if(n===Er||n===wr||n===Tr||n===Ar)if(a===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Er)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Er)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ar)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ha||n===Va||n===Wa||n===Xa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ha)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Va)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Wa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Xa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===qa||n===Ya||n===Ka||n===Za||n===Ja||n===Cr||n===$a)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===qa||n===Ya)return a===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ka)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Za)return r.COMPRESSED_R11_EAC;if(n===Ja)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Cr)return r.COMPRESSED_RG11_EAC;if(n===$a)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Qa||n===ja||n===to||n===eo||n===no||n===io||n===so||n===ro||n===ao||n===oo||n===lo||n===co||n===uo||n===fo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Qa)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ja)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===to)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===eo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===no)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===io)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===so)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ro)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ao)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===oo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===lo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===co)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===uo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ho||n===po||n===mo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ho)return a===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===po)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===mo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===go||n===_o||n===Pr||n===xo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===go)return r.COMPRESSED_RED_RGTC1_EXT;if(n===_o)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Pr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===xo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Wg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Xg=`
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

}`;class qg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new gu(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new gn({vertexShader:Wg,fragmentShader:Xg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new le(new jn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Yg extends mi{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,h=null,m=null,_=null;const v=typeof XRWebGLBinding<"u",d=new qg,p={},x=e.getContextAttributes();let w=null,M=null;const A=[],S=[],g=new It;let y=null,N=null;const b=new qe;b.viewport=new ve;const I=new qe;I.viewport=new ve;const k=[b,I],C=new ed;let H=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(at){let ft=A[at];return ft===void 0&&(ft=new na,A[at]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(at){let ft=A[at];return ft===void 0&&(ft=new na,A[at]=ft),ft.getGripSpace()},this.getHand=function(at){let ft=A[at];return ft===void 0&&(ft=new na,A[at]=ft),ft.getHandSpace()};function F(at){const ft=S.indexOf(at.inputSource);if(ft===-1)return;const dt=A[ft];dt!==void 0&&(dt.update(at.inputSource,at.frame,c||a),dt.dispatchEvent({type:at.type,data:at.inputSource}))}function z(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",K);for(let at=0;at<A.length;at++){const ft=S[at];ft!==null&&(S[at]=null,A[at].disconnect(ft))}H=null,O=null,d.reset();for(const at in p)delete p[at];if(t.setRenderTarget(w),m=null,h=null,f=null,s=null,M=null,Ct.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(g.width,g.height,!1),N!==null){const at=N.camera;at.fov=N.fov,at.zoom=N.zoom,at.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(at){r=at,n.isPresenting===!0&&Qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(at){o=at,n.isPresenting===!0&&Qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(at){c=at},this.getBaseLayer=function(){return h!==null?h:m},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(at){if(s=at,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",z),s.addEventListener("inputsourceschange",K),x.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(g),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let dt=null,W=null,U=null;x.depth&&(U=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,dt=x.stencil?Nn:Gn,W=x.stencil?Zi:Tn);const q={colorFormat:e.RGBA8,depthFormat:U,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(q),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),M=new pn(h.textureWidth,h.textureHeight,{format:wn,type:Qe,depthTexture:new Ji(h.textureWidth,h.textureHeight,W,void 0,void 0,void 0,void 0,void 0,void 0,dt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const dt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,dt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new pn(m.framebufferWidth,m.framebufferHeight,{format:wn,type:Qe,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ct.setContext(s),Ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function K(at){for(let ft=0;ft<at.removed.length;ft++){const dt=at.removed[ft],W=S.indexOf(dt);W>=0&&(S[W]=null,A[W].disconnect(dt))}for(let ft=0;ft<at.added.length;ft++){const dt=at.added[ft];let W=S.indexOf(dt);if(W===-1){for(let q=0;q<A.length;q++)if(q>=S.length){S.push(dt),W=q;break}else if(S[q]===null){S[q]=dt,W=q;break}if(W===-1)break}const U=A[W];U&&U.connect(dt)}}function D(at,ft){ft===null?at.matrixWorld.copy(at.matrix):at.matrixWorld.multiplyMatrices(ft.matrixWorld,at.matrix),at.matrixWorldInverse.copy(at.matrixWorld).invert()}this.updateCamera=function(at){if(s===null)return;let ft=at.near,dt=at.far;d.texture!==null&&(d.depthNear>0&&(ft=d.depthNear),d.depthFar>0&&(dt=d.depthFar)),C.near=I.near=b.near=ft,C.far=I.far=b.far=dt,(H!==C.near||O!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),H=C.near,O=C.far),C.layers.mask=at.layers.mask|6,b.layers.mask=C.layers.mask&-5,I.layers.mask=C.layers.mask&-3;const W=at.parent,U=C.cameras;D(C,W);for(let q=0;q<U.length;q++)D(U[q],W);C.projectionMatrix.copy(b.projectionMatrix),C.projectionMatrixInverse.copy(b.projectionMatrixInverse),N===null&&at.isPerspectiveCamera&&(N={camera:at,fov:at.fov,zoom:at.zoom}),J(at,C,W)};function J(at,ft,dt){dt===null?at.matrix.copy(ft.matrixWorld):(at.matrix.copy(dt.matrixWorld),at.matrix.invert(),at.matrix.multiply(ft.matrixWorld)),at.matrix.decompose(at.position,at.quaternion,at.scale),at.updateMatrixWorld(!0),at.projectionMatrix.copy(ft.projectionMatrix),at.projectionMatrixInverse.copy(ft.projectionMatrixInverse),at.isPerspectiveCamera&&(at.fov=Is*2*Math.atan(1/at.projectionMatrix.elements[5]),at.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(h===null&&m===null))return l},this.setFoveation=function(at){l=at,h!==null&&(h.fixedFoveation=at),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=at)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(C)},this.getCameraTexture=function(at){return p[at]};let mt=null;function ut(at,ft){if(u=ft.getViewerPose(c||a),_=ft,u!==null){const dt=u.views;m!==null&&(t.setRenderTargetFramebuffer(M,m.framebuffer),t.setRenderTarget(M));let W=!1;dt.length!==C.cameras.length&&(C.cameras.length=0,W=!0);for(let j=0;j<dt.length;j++){const tt=dt[j];let St=null;if(m!==null)St=m.getViewport(tt);else{const yt=f.getViewSubImage(h,tt);St=yt.viewport,j===0&&(t.setRenderTargetTextures(M,yt.colorTexture,yt.depthStencilTexture),t.setRenderTarget(M))}let xt=k[j];xt===void 0&&(xt=new qe,xt.layers.enable(j),xt.viewport=new ve,k[j]=xt),xt.matrix.fromArray(tt.transform.matrix),xt.matrix.decompose(xt.position,xt.quaternion,xt.scale),xt.projectionMatrix.fromArray(tt.projectionMatrix),xt.projectionMatrixInverse.copy(xt.projectionMatrix).invert(),xt.viewport.set(St.x,St.y,St.width,St.height),j===0&&(C.matrix.copy(xt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),W===!0&&C.cameras.push(xt)}const U=s.enabledFeatures;if(U&&U.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();const j=f.getDepthInformation(dt[0]);j&&j.isValid&&j.texture&&d.init(j,s.renderState)}if(U&&U.includes("camera-access")&&v){t.state.unbindTexture(),f=n.getBinding();for(let j=0;j<dt.length;j++){const tt=dt[j].camera;if(tt){let St=p[tt];St||(St=new gu,p[tt]=St);const xt=f.getCameraImage(tt);St.sourceTexture=xt}}}}for(let dt=0;dt<A.length;dt++){const W=S[dt],U=A[dt];W!==null&&U!==void 0&&U.update(W,ft,c||a)}mt&&mt(at,ft),ft.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ft}),_=null}const Ct=new wu;Ct.setAnimationLoop(ut),this.setAnimationLoop=function(at){mt=at},this.dispose=function(){}}}const Kg=new fe,Fu=new jt;Fu.set(-1,0,0,0,1,0,0,0,1);function Zg(i,t){function e(d,p){d.matrixAutoUpdate===!0&&d.updateMatrix(),p.value.copy(d.matrix)}function n(d,p){p.color.getRGB(d.fogColor.value,Mu(i)),p.isFog?(d.fogNear.value=p.near,d.fogFar.value=p.far):p.isFogExp2&&(d.fogDensity.value=p.density)}function s(d,p,x,w,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(d,p):p.isMeshLambertMaterial?(r(d,p),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(d,p),f(d,p)):p.isMeshPhongMaterial?(r(d,p),u(d,p),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(d,p),h(d,p),p.isMeshPhysicalMaterial&&m(d,p,M)):p.isMeshMatcapMaterial?(r(d,p),_(d,p)):p.isMeshDepthMaterial?r(d,p):p.isMeshDistanceMaterial?(r(d,p),v(d,p)):p.isMeshNormalMaterial?r(d,p):p.isLineBasicMaterial?(a(d,p),p.isLineDashedMaterial&&o(d,p)):p.isPointsMaterial?l(d,p,x,w):p.isSpriteMaterial?c(d,p):p.isShadowMaterial?(d.color.value.copy(p.color),d.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(d,p){d.opacity.value=p.opacity,p.color&&d.diffuse.value.copy(p.color),p.emissive&&d.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(d.map.value=p.map,e(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,e(p.alphaMap,d.alphaMapTransform)),p.bumpMap&&(d.bumpMap.value=p.bumpMap,e(p.bumpMap,d.bumpMapTransform),d.bumpScale.value=p.bumpScale,p.side===We&&(d.bumpScale.value*=-1)),p.normalMap&&(d.normalMap.value=p.normalMap,e(p.normalMap,d.normalMapTransform),d.normalScale.value.copy(p.normalScale),p.side===We&&d.normalScale.value.negate()),p.displacementMap&&(d.displacementMap.value=p.displacementMap,e(p.displacementMap,d.displacementMapTransform),d.displacementScale.value=p.displacementScale,d.displacementBias.value=p.displacementBias),p.emissiveMap&&(d.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,d.emissiveMapTransform)),p.specularMap&&(d.specularMap.value=p.specularMap,e(p.specularMap,d.specularMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest);const x=t.get(p),w=x.envMap,M=x.envMapRotation;w&&(d.envMap.value=w,d.envMapRotation.value.setFromMatrix4(Kg.makeRotationFromEuler(M)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(Fu),d.reflectivity.value=p.reflectivity,d.ior.value=p.ior,d.refractionRatio.value=p.refractionRatio),p.lightMap&&(d.lightMap.value=p.lightMap,d.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,d.lightMapTransform)),p.aoMap&&(d.aoMap.value=p.aoMap,d.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,d.aoMapTransform))}function a(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,p.map&&(d.map.value=p.map,e(p.map,d.mapTransform))}function o(d,p){d.dashSize.value=p.dashSize,d.totalSize.value=p.dashSize+p.gapSize,d.scale.value=p.scale}function l(d,p,x,w){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.size.value=p.size*x,d.scale.value=w*.5,p.map&&(d.map.value=p.map,e(p.map,d.uvTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,e(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function c(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.rotation.value=p.rotation,p.map&&(d.map.value=p.map,e(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,e(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function u(d,p){d.specular.value.copy(p.specular),d.shininess.value=Math.max(p.shininess,1e-4)}function f(d,p){p.gradientMap&&(d.gradientMap.value=p.gradientMap)}function h(d,p){d.metalness.value=p.metalness,p.metalnessMap&&(d.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,d.metalnessMapTransform)),d.roughness.value=p.roughness,p.roughnessMap&&(d.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,d.roughnessMapTransform)),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)}function m(d,p,x){d.ior.value=p.ior,p.diffuseRoughness>0&&(d.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),p.sheen>0&&(d.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),d.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(d.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,d.sheenColorMapTransform)),p.sheenRoughnessMap&&(d.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,d.sheenRoughnessMapTransform))),p.clearcoat>0&&(d.clearcoat.value=p.clearcoat,d.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(d.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,d.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(d.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===We&&d.clearcoatNormalScale.value.negate())),p.dispersion>0&&(d.dispersion.value=p.dispersion),p.retroreflectivity>0&&(d.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(d.iridescence.value=p.iridescence,d.iridescenceIOR.value=p.iridescenceIOR,d.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(d.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,d.iridescenceMapTransform)),p.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),p.transmission>0&&(d.transmission.value=p.transmission,d.transmissionSamplerMap.value=x.texture,d.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(d.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,d.transmissionMapTransform)),d.thickness.value=p.thickness,p.thicknessMap&&(d.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=p.attenuationDistance,d.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(d.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(d.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=p.specularIntensity,d.specularColor.value.copy(p.specularColor),p.specularColorMap&&(d.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,d.specularColorMapTransform)),p.specularIntensityMap&&(d.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,d.specularIntensityMapTransform))}function _(d,p){p.matcap&&(d.matcap.value=p.matcap)}function v(d,p){const x=t.get(p).light;d.referencePosition.value.setFromMatrixPosition(x.matrixWorld),d.nearDistance.value=x.shadow.camera.near,d.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Jg(i,t,e,n){let s={},r={};function a(x,w){const M=w.program;n.uniformBlockBinding(x,M,s[x.id])}function o(x,w){let M=s[x.id];M===void 0&&(_(x),M=l(x),s[x.id]=M,x.addEventListener("dispose",d));const A=w.program;n.updateUBOMapping(x,A);const S=t.render.frame;r[x.id]!==S&&(c(x),r[x.id]=S)}function l(x){const w=i.createBuffer(),M=x.__size,A=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,M,A),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(x){const w=s[x.id],M=x.uniforms,A=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let S=0,g=M.length;S<g;S++){const y=M[S];if(Array.isArray(y))for(let N=0,b=y.length;N<b;N++)u(y[N],S,N,A);else u(y,S,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(x,w,M,A){if(h(x,w,M,A)===!0){const S=x.__offset,g=x.value;if(Array.isArray(g)){let y=0;for(let N=0;N<g.length;N++){const b=g[N],I=v(b,!0);f(b,x.__data,y),y+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else f(g,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,x.__data)}}function f(x,w,M){typeof x=="number"||typeof x=="boolean"?w[M]=x:x.isMatrix3?(w[M]=x.elements[0],w[M+1]=x.elements[1],w[M+2]=x.elements[2],w[M+3]=0,w[M+4]=x.elements[3],w[M+5]=x.elements[4],w[M+6]=x.elements[5],w[M+7]=0,w[M+8]=x.elements[6],w[M+9]=x.elements[7],w[M+10]=x.elements[8],w[M+11]=0):ArrayBuffer.isView(x)?w.set(x.subarray(0,w.length-M),M):x.toArray(w,M)}function h(x,w,M,A){const S=x.value,g=w+"_"+M;if(Array.isArray(S)){A[g]===void 0&&(A[g]=[]);const y=A[g];let N=!1;for(let b=0;b<S.length;b++)m(S[b],y,b)===!0&&(N=!0);return N}return m(S,A,g)}function m(x,w,M){if(w[M]===void 0)return typeof x=="number"||typeof x=="boolean"?w[M]=x:ArrayBuffer.isView(x)?w[M]=x.slice():w[M]=x.clone(),!0;{const A=w[M];if(typeof x=="number"||typeof x=="boolean"){if(A!==x)return w[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(A.equals(x)===!1)return A.copy(x),!0}}return!1}function _(x){const w=x.uniforms;let M=0;const A=16;for(let g=0,y=w.length;g<y;g++){const N=Array.isArray(w[g])?w[g]:[w[g]];for(let b=0,I=N.length;b<I;b++){const k=N[b],C=Array.isArray(k.value)?k.value:[k.value],H=Array.isArray(w[g])||Array.isArray(k.value);let O=M;for(let z=0,K=C.length;z<K;z++){const D=C[z],J=v(D,H),mt=M%A,ut=mt%J.boundary,Ct=mt+ut;M+=ut,Ct!==0&&A-Ct<J.storage&&(M+=A-Ct),z===0&&(O=M),M+=J.storage}const F=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new F((M-O)/Float32Array.BYTES_PER_ELEMENT),k.__offset=O}}const S=M%A;return S>0&&(M+=A-S),x.__size=M,x.__cache={},this}function v(x,w){const M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=16,M.storage=48):x.isMatrix4?(M.boundary=16,M.storage=64):x.isTexture?Qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):Qt("WebGLRenderer: Unsupported uniform value type.",x),w===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function d(x){const w=x.target;w.removeEventListener("dispose",d),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function p(){for(const x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:p}}const $g=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Sn=null;function Qg(){return Sn===null&&(Sn=new hu($g,16,16,pi,An),Sn.name="DFG_LUT",Sn.minFilter=Ye,Sn.magFilter=Ye,Sn.wrapS=On,Sn.wrapT=On,Sn.generateMipmaps=!1,Sn.needsUpdate=!0),Sn}class jg{constructor(t={}){const{canvas:e=Uf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:m=Qe}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;const v=m,d=new Set([No,Io,Do]),p=new Set([Qe,Tn,Ps,Zi,Co,Po]),x=new Uint32Array(4),w=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]};let A=null,S=null;const g=[],y=[];let N=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let I=!1,k=null,C=null,H=null,O=null;this._outputColorSpace=$e;let F=0,z=0,K=null,D=-1,J=null;const mt=new ve,ut=new ve;let Ct=null;const at=new qt(0);let ft=0,dt=e.width,W=e.height,U=1,q=null,st=null;const j=new ve(0,0,dt,W),tt=new ve(0,0,dt,W);let St=!1;const xt=new Us,yt=new Ho;let rt=!1,vt=!1;const Mt=new fe,Pt=new X,Ut=new ve,Ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Xt=!1;function Wt(){return K===null?U:1}let Y=n;function _e(R,Q){return e.getContext(R,Q)}let Jt,te,At,he,zt,Yt,L,E,nt,bt,$,ht,B,V,T,G,et,P,Z,it,ot,wt,Et;try{const R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${To}`),e.addEventListener("webglcontextlost",Bt,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",Rt,!1),Y===null){const Q="webgl2";if(Y=_e(Q,R),Y===null)throw _e(Q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ot()}catch(R){throw e.removeEventListener("webglcontextlost",Bt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),ue("WebGLRenderer: "+R.message),R}function Ot(){Jt=new nm(Y),Jt.init(),ot=new Vg(Y,Jt),te=new X0(Y,Jt,t,ot),At=new Gg(Y,Jt),te.reversedDepthBuffer&&h&&At.buffers.depth.setReversed(!0),C=Y.createFramebuffer(),H=Y.createFramebuffer(),O=Y.createFramebuffer(),he=new rm(Y),zt=new Ag,Yt=new Hg(Y,Jt,At,zt,te,ot,he),L=new em(b),E=new id(Y),wt=new V0(Y,E),nt=new im(Y,E,he,wt),bt=new om(Y,nt,E,wt,he),P=new am(Y,te,Yt),T=new q0(zt),$=new Tg(b,L,Jt,te,wt,T),ht=new Zg(b,zt),B=new Cg,V=new Ug(Jt),et=new H0(b,L,At,bt,_,l),G=new kg(b,bt,te),Et=new Jg(Y,he,te,At),Z=new W0(Y,Jt,he),it=new sm(Y,Jt,he),he.programs=$.programs,b.capabilities=te,b.extensions=Jt,b.properties=zt,b.renderLists=B,b.shadowMap=G,b.state=At,b.info=he}v!==Qe&&(N=new cm(v,e.width,e.height,o,s,r));const pt=new Yg(b,Y);this.xr=pt,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){const R=Jt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Jt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(R){R===void 0||R===U||(U=R,this.setSize(dt,W,!1))},this.getSize=function(R){return R.set(dt,W)},this.setSize=function(R,Q,gt=!0){if(pt.isPresenting){Qt("WebGLRenderer: Can't change size while VR device is presenting.");return}dt=R,W=Q,e.width=Math.floor(R*U),e.height=Math.floor(Q*U),gt===!0&&(e.style.width=R+"px",e.style.height=Q+"px"),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,R,Q)},this.getDrawingBufferSize=function(R){return R.set(dt*U,W*U).floor()},this.setDrawingBufferSize=function(R,Q,gt){dt=R,W=Q,U=gt,e.width=Math.floor(R*gt),e.height=Math.floor(Q*gt),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,R,Q)},this.setEffects=function(R){if(v===Qe){ue("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let Q=0;Q<R.length;Q++)if(R[Q].isOutputPass===!0){Qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(mt)},this.getViewport=function(R){return R.copy(j)},this.setViewport=function(R,Q,gt,lt){R.isVector4?j.set(R.x,R.y,R.z,R.w):j.set(R,Q,gt,lt),At.viewport(mt.copy(j).multiplyScalar(Wt()).round())},this.getScissor=function(R){return R.copy(tt)},this.setScissor=function(R,Q,gt,lt){R.isVector4?tt.set(R.x,R.y,R.z,R.w):tt.set(R,Q,gt,lt),At.scissor(ut.copy(tt).multiplyScalar(Wt()).round())},this.getScissorTest=function(){return St},this.setScissorTest=function(R){At.setScissorTest(St=R)},this.setOpaqueSort=function(R){q=R},this.setTransparentSort=function(R){st=R},this.getClearColor=function(R){return R.copy(et.getClearColor())},this.setClearColor=function(){et.setClearColor(...arguments)},this.getClearAlpha=function(){return et.getClearAlpha()},this.setClearAlpha=function(){et.setClearAlpha(...arguments)},this.clear=function(R=!0,Q=!0,gt=!0){let lt=0;if(R){let ct=!1;if(K!==null){const Lt=K.texture.format;ct=d.has(Lt)}if(ct){const Lt=K.texture.type,kt=p.has(Lt),Dt=et.getClearColor(),Ft=et.getClearAlpha(),Kt=Dt.r,$t=Dt.g,re=Dt.b;kt?(x[0]=Kt,x[1]=$t,x[2]=re,x[3]=Ft,Y.clearBufferuiv(Y.COLOR,0,x)):(w[0]=Kt,w[1]=$t,w[2]=re,w[3]=Ft,Y.clearBufferiv(Y.COLOR,0,w))}else lt|=Y.COLOR_BUFFER_BIT}Q&&(lt|=Y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),gt&&(lt|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),lt!==0&&Y.clear(lt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),k=R},this.dispose=function(){e.removeEventListener("webglcontextlost",Bt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),N!==null&&N.dispose(),et.dispose(),B.dispose(),V.dispose(),Yt.dispose(),zt.dispose(),L.dispose(),bt.dispose(),nt.dispose(),wt.dispose(),Et.dispose(),$.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",ni),pt.removeEventListener("sessionend",_i),Rn.stop()};function Bt(R){R.preventDefault(),Nr("WebGLRenderer: Context Lost."),I=!0}function Tt(){Nr("WebGLRenderer: Context Restored."),I=!1;const R=he.autoReset,Q=G.enabled,gt=G.autoUpdate,lt=G.needsUpdate,ct=G.type;Ot(),he.autoReset=R,G.enabled=Q,G.autoUpdate=gt,G.needsUpdate=lt,G.type=ct}function Rt(R){ue("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Zt(R){const Q=R.target;Q.removeEventListener("dispose",Zt),ae(Q)}function ae(R){Ee(R),zt.remove(R)}function Ee(R){const Q=zt.get(R).programs;Q!==void 0&&(Q.forEach(function(gt){$.releaseProgram(gt)}),(R.isShaderMaterial||R.isNodeMaterial)&&$.releaseShaderCache(R))}this.renderBufferDirect=function(R,Q,gt,lt,ct,Lt){Q===null&&(Q=Ht);const kt=ct.isMesh&&ct.matrixWorld.determinantAffine()<0,Dt=Bu(R,Q,gt,lt,ct);At.setMaterial(lt,kt);let Ft=gt.index,Kt=1;if(lt.wireframe===!0){if(Ft=nt.getWireframeAttribute(gt),Ft===void 0)return;Kt=2}const $t=gt.drawRange,re=gt.attributes.position;let Vt=$t.start*Kt,ie=($t.start+$t.count)*Kt;Lt!==null&&(Vt=Math.max(Vt,Lt.start*Kt),ie=Math.min(ie,(Lt.start+Lt.count)*Kt)),Ft!==null?(Vt=Math.max(Vt,0),ie=Math.min(ie,Ft.count)):re!=null&&(Vt=Math.max(Vt,0),ie=Math.min(ie,re.count));const Se=ie-Vt;if(Se<0||Se===1/0)return;wt.setup(ct,lt,Dt,gt,Ft);let ge,me=Z;if(Ft!==null&&(ge=E.get(Ft),me=it,me.setIndex(ge)),ct.isMesh)lt.wireframe===!0?(At.setLineWidth(lt.wireframeLinewidth*Wt()),me.setMode(Y.LINES)):me.setMode(Y.TRIANGLES);else if(ct.isLine){let Oe=lt.linewidth;Oe===void 0&&(Oe=1),At.setLineWidth(Oe*Wt()),ct.isLineSegments?me.setMode(Y.LINES):ct.isLineLoop?me.setMode(Y.LINE_LOOP):me.setMode(Y.LINE_STRIP)}else ct.isPoints?me.setMode(Y.POINTS):ct.isSprite&&me.setMode(Y.TRIANGLES);if(ct.isBatchedMesh)if(Jt.get("WEBGL_multi_draw"))me.renderMultiDraw(ct._multiDrawStarts,ct._multiDrawCounts,ct._multiDrawCount);else{const Oe=ct._multiDrawStarts,Gt=ct._multiDrawCounts,Ge=ct._multiDrawCount,de=Ft?E.get(Ft).bytesPerElement:1,ii=zt.get(lt).currentProgram.getUniforms();for(let Be=0;Be<Ge;Be++)ii.setValue(Y,"_gl_DrawID",Be),me.render(Oe[Be]/de,Gt[Be])}else if(ct.isInstancedMesh)me.renderInstances(Vt,Se,ct.count);else if(gt.isInstancedBufferGeometry){const Oe=gt._maxInstanceCount!==void 0?gt._maxInstanceCount:1/0,Gt=Math.min(gt.instanceCount,Oe);me.renderInstances(Vt,Se,Gt)}else me.render(Vt,Se)};function sn(R,Q,gt,lt){k!==null&&R.isNodeMaterial&&k.setObject(lt,R),rt===!0&&T.setState(R,gt,!1),R.transparent===!0&&R.side===fn&&R.forceSinglePass===!1?(R.side=We,R.needsUpdate=!0,is(R,Q,lt),R.side=hi,R.needsUpdate=!0,is(R,Q,lt),R.side=fn):is(R,Q,lt)}this.compile=function(R,Q,gt=null){gt===null&&(gt=R),k!==null&&k.renderStart(R,Q,gt),S=V.get(gt),S.init(Q),y.push(S),gt.traverseVisible(function(ct){ct.isLight&&ct.layers.test(Q.layers)&&(S.pushLight(ct),ct.castShadow&&S.pushShadow(ct))}),R!==gt&&R.traverseVisible(function(ct){ct.isLight&&ct.layers.test(Q.layers)&&(S.pushLight(ct),ct.castShadow&&S.pushShadow(ct))}),S.setupLights(),k!==null&&k.updateLights(S.state.lightsArray),vt=this.localClippingEnabled,rt=T.init(this.clippingPlanes,vt),rt===!0&&T.setGlobalState(this.clippingPlanes,Q),k!==null&&G.render(S.state.shadowsArray,gt,Q);const lt=new Set;return R.traverse(function(ct){if(!(ct.isMesh||ct.isPoints||ct.isLine||ct.isSprite))return;const Lt=ct.material;if(Lt)if(Array.isArray(Lt))for(let kt=0;kt<Lt.length;kt++){const Dt=Lt[kt];sn(Dt,gt,Q,ct),lt.add(Dt)}else sn(Lt,gt,Q,ct),lt.add(Lt)}),S=y.pop(),k!==null&&k.renderEnd(),lt},this.compileAsync=function(R,Q,gt=null){const lt=this.compile(R,Q,gt);return new Promise(ct=>{function Lt(){if(lt.forEach(function(kt){const Ft=zt.get(kt).currentProgram;(Ft===void 0||Ft.isReady())&&lt.delete(kt)}),lt.size===0){ct(R);return}setTimeout(Lt,10)}Jt.get("KHR_parallel_shader_compile")!==null?Lt():setTimeout(Lt,10)})};let Xe=null;function _n(R){Xe&&Xe(R)}function ni(){Rn.stop()}function _i(){Rn.start()}const Rn=new wu;Rn.setAnimationLoop(_n),typeof self<"u"&&Rn.setContext(self),this.setAnimationLoop=function(R){Xe=R,pt.setAnimationLoop(R),R===null?Rn.stop():Rn.start()},pt.addEventListener("sessionstart",ni),pt.addEventListener("sessionend",_i),this.render=function(R,Q){if(Q!==void 0&&Q.isCamera!==!0){ue("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;k!==null&&k.renderStart(R,Q);const gt=pt.enabled===!0&&pt.isPresenting===!0,lt=N!==null&&(K===null||gt)&&N.begin(b,K);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(Q),Q=pt.getCamera()),R.isScene===!0&&R.onBeforeRender(b,R,Q,K),S=V.get(R,y.length),S.init(Q),S.state.textureUnits=Yt.getTextureUnits(),y.push(S),Mt.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),Q.isArrayCamera?yt.setFromArrayCamera(Q):xt.setFromProjectionMatrix(Mt,hn,Q.reversedDepth),vt=this.localClippingEnabled,rt=T.init(this.clippingPlanes,vt),A=B.get(R,g.length),A.init(),g.push(A),this.info.render.frame++,pt.enabled===!0&&pt.isPresenting===!0){const kt=b.xr.getDepthSensingMesh();kt!==null&&Xr(kt,Q,-1/0,b.sortObjects)}Xr(R,Q,0,b.sortObjects),A.finish(),k!==null&&k.updateLights(S.state.lightsArray),b.sortObjects===!0&&A.sort(q,st),Xt=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,Xt&&et.addToRenderList(A,R),this.info.autoReset===!0&&this.info.reset(),rt===!0&&T.beginShadows();const ct=S.state.shadowsArray;if(G.render(ct,R,Q),rt===!0&&T.endShadows(),(lt&&N.hasRenderPass())===!1){const kt=A.opaque,Dt=A.transmissive;if(S.setupLights(),Q.isArrayCamera){const Ft=Q.cameras;if(Dt.length>0)for(let Kt=0,$t=Ft.length;Kt<$t;Kt++){const re=Ft[Kt];al(kt,Dt,R,re)}Xt&&et.render(R);for(let Kt=0,$t=Ft.length;Kt<$t;Kt++){const re=Ft[Kt];rl(A,R,re,re.viewport)}}else Dt.length>0&&al(kt,Dt,R,Q),Xt&&et.render(R),rl(A,R,Q)}K!==null&&z===0&&(Yt.updateMultisampleRenderTarget(K),Yt.updateRenderTargetMipmap(K)),lt&&N.end(b),R.isScene===!0&&R.onAfterRender(b,R,Q),wt.resetDefaultState(),D=-1,J=null,y.pop(),y.length>0?(S=y[y.length-1],Yt.setTextureUnits(S.state.textureUnits),rt===!0&&T.setGlobalState(b.clippingPlanes,S.state.camera)):S=null,g.pop(),g.length>0?A=g[g.length-1]:A=null,k!==null&&k.renderEnd()};function Xr(R,Q,gt,lt){if(R.visible===!1)return;if(R.layers.test(Q.layers)){if(R.isGroup)gt=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(Q);else if(R.isLight)S.pushLight(R),R.castShadow&&S.pushShadow(R);else if(R.isSprite){const kt=Q.isArrayCamera?yt:xt;if(!R.frustumCulled||R.intersectsFrustum(kt)){lt&&Ut.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Mt);const Dt=bt.update(R),Ft=R.material;Ft.visible&&A.push(R,Dt,Ft,gt,Ut.z,null,Q)}}else if(R.isMesh||R.isLine||R.isPoints){const kt=Q.isArrayCamera?yt:xt;if(!R.frustumCulled||R.intersectsFrustum(kt)){const Dt=bt.update(R),Ft=R.material;if(lt&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ut.copy(R.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),Ut.copy(Dt.boundingSphere.center)),Ut.applyMatrix4(R.matrixWorld).applyMatrix4(Mt)),Array.isArray(Ft)){const Kt=Dt.groups;for(let $t=0,re=Kt.length;$t<re;$t++){const Vt=Kt[$t],ie=Ft[Vt.materialIndex];ie&&ie.visible&&A.push(R,Dt,ie,gt,Ut.z,Vt,Q)}}else Ft.visible&&A.push(R,Dt,Ft,gt,Ut.z,null,Q)}}}const Lt=R.children;for(let kt=0,Dt=Lt.length;kt<Dt;kt++)Xr(Lt[kt],Q,gt,lt)}function rl(R,Q,gt,lt){const{opaque:ct,transmissive:Lt,transparent:kt}=R;S.setupLightsView(gt),rt===!0&&T.setGlobalState(b.clippingPlanes,gt),lt&&At.viewport(mt.copy(lt)),ct.length>0&&ks(ct,Q,gt),Lt.length>0&&ks(Lt,Q,gt),kt.length>0&&ks(kt,Q,gt),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function al(R,Q,gt,lt){if((gt.isScene===!0?gt.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[lt.id]===void 0){const Vt=Jt.has("EXT_color_buffer_half_float")||Jt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[lt.id]=new pn(1,1,{generateMipmaps:!0,type:Vt?An:Qe,minFilter:Ki,samples:Math.max(4,te.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:oe.workingColorSpace})}const Lt=S.state.transmissionRenderTarget[lt.id],kt=lt.viewport||mt;Lt.setSize(kt.z*b.transmissionResolutionScale,kt.w*b.transmissionResolutionScale);const Dt=b.getRenderTarget(),Ft=b.getActiveCubeFace(),Kt=b.getActiveMipmapLevel();b.setRenderTarget(Lt),b.getClearColor(at),ft=b.getClearAlpha(),ft<1&&b.setClearColor(16777215,.5),b.clear(),Xt&&et.render(gt);const $t=b.toneMapping;b.toneMapping=Bn;const re=lt.viewport;if(lt.viewport!==void 0&&(lt.viewport=void 0),S.setupLightsView(lt),rt===!0&&T.setGlobalState(b.clippingPlanes,lt),ks(R,gt,lt),Yt.updateMultisampleRenderTarget(Lt),Yt.updateRenderTargetMipmap(Lt),Jt.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let ie=0,Se=Q.length;ie<Se;ie++){const ge=Q[ie],{object:me,geometry:Oe,material:Gt,group:Ge}=ge;if(Gt.side===fn&&me.layers.test(lt.layers)){const de=Gt.side;Gt.side=We,Gt.needsUpdate=!0,ol(me,gt,lt,Oe,Gt,Ge),Gt.side=de,Gt.needsUpdate=!0,Vt=!0}}Vt===!0&&(Yt.updateMultisampleRenderTarget(Lt),Yt.updateRenderTargetMipmap(Lt))}b.setRenderTarget(Dt,Ft,Kt),b.setClearColor(at,ft),re!==void 0&&(lt.viewport=re),b.toneMapping=$t}function ks(R,Q,gt){const lt=Q.isScene===!0?Q.overrideMaterial:null;for(let ct=0,Lt=R.length;ct<Lt;ct++){const kt=R[ct],{object:Dt,geometry:Ft,group:Kt}=kt;let $t=kt.material;$t.allowOverride===!0&&lt!==null&&($t=lt),Dt.layers.test(gt.layers)&&ol(Dt,Q,gt,Ft,$t,Kt)}}function ol(R,Q,gt,lt,ct,Lt){k!==null&&ct.isNodeMaterial&&k.setObject(R,ct),R.onBeforeRender(b,Q,gt,lt,ct,Lt),R.modelViewMatrix.multiplyMatrices(gt.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),ct.onBeforeRender(b,Q,gt,lt,R,Lt),ct.transparent===!0&&ct.side===fn&&ct.forceSinglePass===!1?(ct.side=We,ct.needsUpdate=!0,b.renderBufferDirect(gt,Q,lt,ct,R,Lt),ct.side=hi,ct.needsUpdate=!0,b.renderBufferDirect(gt,Q,lt,ct,R,Lt),ct.side=fn):b.renderBufferDirect(gt,Q,lt,ct,R,Lt),R.onAfterRender(b,Q,gt,lt,ct,Lt)}function ll(R){let Q=0;for(const gt of R)gt.texture!==null&&Q++;return Q}function is(R,Q,gt){Q.isScene!==!0&&(Q=Ht);const lt=zt.get(R),ct=S.state.lights,Lt=S.state.shadowsArray,kt=ct.state.version,Dt=$.getParameters(R,ct.state,Lt,Q,gt,S.state.lightProbeGridArray),Ft=$.getProgramCacheKey(Dt);let Kt=lt.programs;lt.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?Q.environment:null,lt.fog=Q.fog;const $t=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;lt.envMap=L.get(R.envMap||lt.environment,$t),lt.envMapRotation=lt.environment!==null&&R.envMap===null?Q.environmentRotation:R.envMapRotation,Kt===void 0&&(R.addEventListener("dispose",Zt),Kt=new Map,lt.programs=Kt,lt.programVariants=new Map);let re=Kt.get(Ft);if(re!==void 0){if(lt.currentProgram===re&&lt.lightsStateVersion===kt)return ul(R,Dt),re}else Dt.uniforms=$.getUniforms(R),k!==null&&R.isNodeMaterial&&k.build(R,gt,Dt),R.onBeforeCompile(Dt,b),re=$.acquireProgram(Dt,Ft),Kt.set(Ft,re),lt.uniforms=Dt.uniforms;const Vt=lt.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Vt.clippingPlanes=T.uniform),ul(R,Dt),lt.needsLights=ku(R),lt.lightsStateVersion=kt,lt.needsLights&&(Vt.ambientLightColor.value=ct.state.ambient,Vt.sunLights.value=ct.state.sun,Vt.sunLightShadows.value=ct.state.sunShadow,Vt.directionalLights.value=ct.state.directional,Vt.directionalLightShadows.value=ct.state.directionalShadow,Vt.spotLights.value=ct.state.spot,Vt.spotLightShadows.value=ct.state.spotShadow,Vt.rectAreaLights.value=ct.state.rectArea,Vt.ltc_1.value=ct.state.rectAreaLTC1,Vt.ltc_2.value=ct.state.rectAreaLTC2,Vt.pointLights.value=ct.state.point,Vt.pointLightShadows.value=ct.state.pointShadow,Vt.hemisphereLights.value=ct.state.hemi,Vt.sunShadowMatrix.value=ct.state.sunShadowMatrix,Vt.sunShadowCascade.value=ct.state.sunShadowCascade,Vt.directionalShadowMatrix.value=ct.state.directionalShadowMatrix,Vt.spotLightMatrix.value=ct.state.spotLightMatrix,Vt.spotLightMap.value=ct.state.spotLightMap,Vt.pointShadowMatrix.value=ct.state.pointShadowMatrix),lt.numLightProbeGrids=ll(S.state.lightProbeGridArray),lt.currentProgram=re,lt.uniformsList=null,re}function Ou(R,Q,gt,lt,ct){const Lt=zt.get(R),kt=Lt.currentProgram.id+","+lt+","+ct;let Dt=Lt.programVariants.get(kt);return Dt===void 0?(Dt=is(R,Q,gt),Lt.programVariants.set(kt,Dt)):(Lt.currentProgram=Dt,Lt.uniformsList=null,Lt.outputColorSpace=lt,Lt.toneMapping=ct),Dt}function cl(R){if(R.uniformsList===null){const Q=R.currentProgram.getUniforms();R.uniformsList=Rr.seqWithValue(Q.seq,R.uniforms)}return R.uniformsList}function ul(R,Q){const gt=zt.get(R);gt.outputColorSpace=Q.outputColorSpace,gt.batching=Q.batching,gt.batchingColor=Q.batchingColor,gt.instancing=Q.instancing,gt.instancingColor=Q.instancingColor,gt.instancingMorph=Q.instancingMorph,gt.skinning=Q.skinning,gt.morphTargets=Q.morphTargets,gt.morphNormals=Q.morphNormals,gt.morphColors=Q.morphColors,gt.morphTargetsCount=Q.morphTargetsCount,gt.numClippingPlanes=Q.numClippingPlanes,gt.numIntersection=Q.numClipIntersection,gt.vertexAlphas=Q.vertexAlphas,gt.vertexTangents=Q.vertexTangents,gt.toneMapping=Q.toneMapping}function Bu(R,Q,gt,lt,ct){Q.isScene!==!0&&(Q=Ht),Yt.resetTextureUnits();const Lt=Q.fog,kt=lt.isMeshStandardMaterial||lt.isMeshLambertMaterial||lt.isMeshPhongMaterial?Q.environment:null,Dt=K===null?b.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:oe.workingColorSpace,Ft=lt.isMeshStandardMaterial||lt.isMeshLambertMaterial&&!lt.envMap||lt.isMeshPhongMaterial&&!lt.envMap,Kt=L.get(lt.envMap||kt,Ft),$t=lt.vertexColors===!0&&!!gt.attributes.color&&gt.attributes.color.itemSize===4,re=!!gt.attributes.tangent&&(!!lt.normalMap||lt.anisotropy>0),Vt=!!gt.morphAttributes.position,ie=!!gt.morphAttributes.normal,Se=!!gt.morphAttributes.color;let ge=Bn;lt.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(ge=b.toneMapping);const me=gt.morphAttributes.position||gt.morphAttributes.normal||gt.morphAttributes.color,Oe=me!==void 0?me.length:0,Gt=zt.get(lt),Ge=S.state.lights;if(rt===!0&&(vt===!0||R!==J)){const xe=R===J&&lt.id===D;T.setState(lt,R,xe)}let de=!1,ii=!1;lt.version===Gt.__version?Gt.needsLights&&Gt.lightsStateVersion!==Ge.state.version||ct.isBatchedMesh&&Gt.batching===!1||!ct.isBatchedMesh&&Gt.batching===!0||ct.isBatchedMesh&&Gt.batchingColor===!0&&ct._colorsTexture===null||ct.isBatchedMesh&&Gt.batchingColor===!1&&ct._colorsTexture!==null||ct.isInstancedMesh&&Gt.instancing===!1||!ct.isInstancedMesh&&Gt.instancing===!0||ct.isSkinnedMesh&&Gt.skinning===!1||!ct.isSkinnedMesh&&Gt.skinning===!0||ct.isInstancedMesh&&Gt.instancingColor===!0&&ct.instanceColor===null||ct.isInstancedMesh&&Gt.instancingColor===!1&&ct.instanceColor!==null||ct.isInstancedMesh&&Gt.instancingMorph===!0&&ct.morphTexture===null||ct.isInstancedMesh&&Gt.instancingMorph===!1&&ct.morphTexture!==null||Gt.envMap!==Kt||lt.fog===!0&&Gt.fog!==Lt||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==T.numPlanes||Gt.numIntersection!==T.numIntersection)||Gt.vertexAlphas!==$t||Gt.vertexTangents!==re||Gt.morphTargets!==Vt||Gt.morphNormals!==ie||Gt.morphColors!==Se||Gt.morphTargetsCount!==Oe||Gt.numLightProbeGrids!==ll(S.state.lightProbeGridArray)?de=!0:(Gt.outputColorSpace!==Dt||Gt.toneMapping!==ge)&&(ii=!0):(de=!0,Gt.__version=lt.version);let Be=Gt.currentProgram;(de===!0||ii===!0)&&(Be=ii===!0?Ou(lt,Q,ct,Dt,ge):is(lt,Q,ct),k&&lt.isNodeMaterial&&k.onUpdateProgram(lt,Be,Gt));let Gs=!1,Xn=!1,si=!1;const ce=Be.getUniforms(),Pe=Gt.uniforms;if(At.useProgram(Be.program)&&(Gs=!0,Xn=!0,si=!0),lt.id!==D&&(D=lt.id,Xn=!0),Gs||J!==R){At.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),ce.setValue(Y,"projectionMatrix",R.projectionMatrix),ce.setValue(Y,"viewMatrix",R.matrixWorldInverse);const Te=ce.map.cameraPosition;Te!==void 0&&Te.setValue(Y,Pt.setFromMatrixPosition(R.matrixWorld)),te.logarithmicDepthBuffer&&ce.setValue(Y,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(lt.isMeshPhongMaterial||lt.isMeshToonMaterial||lt.isMeshLambertMaterial||lt.isMeshBasicMaterial||lt.isMeshStandardMaterial||lt.isShaderMaterial)&&ce.setValue(Y,"isOrthographic",R.isOrthographicCamera===!0),J!==R&&(J=R,Xn=!0,si=!0)}if(Gt.needsLights&&(Ge.state.sunShadowMap.length>0&&ce.setValue(Y,"sunShadowMap",Ge.state.sunShadowMap,Yt),Ge.state.directionalShadowMap.length>0&&ce.setValue(Y,"directionalShadowMap",Ge.state.directionalShadowMap,Yt),Ge.state.spotShadowMap.length>0&&ce.setValue(Y,"spotShadowMap",Ge.state.spotShadowMap,Yt),Ge.state.pointShadowMap.length>0&&ce.setValue(Y,"pointShadowMap",Ge.state.pointShadowMap,Yt)),ct.isSkinnedMesh){ce.setOptional(Y,ct,"bindMatrix"),ce.setOptional(Y,ct,"bindMatrixInverse");const xe=ct.skeleton;xe&&(xe.boneTexture===null&&xe.computeBoneTexture(),ce.setValue(Y,"boneTexture",xe.boneTexture,Yt))}ct.isBatchedMesh&&(ce.setOptional(Y,ct,"batchingTexture"),ce.setValue(Y,"batchingTexture",ct._matricesTexture,Yt),ce.setOptional(Y,ct,"batchingIdTexture"),ce.setValue(Y,"batchingIdTexture",ct._indirectTexture,Yt),ce.setOptional(Y,ct,"batchingColorTexture"),ct._colorsTexture!==null&&ce.setValue(Y,"batchingColorTexture",ct._colorsTexture,Yt));const rn=gt.morphAttributes;if((rn.position!==void 0||rn.normal!==void 0||rn.color!==void 0)&&P.update(ct,gt,Be),(Xn||Gt.receiveShadow!==ct.receiveShadow)&&(Gt.receiveShadow=ct.receiveShadow,ce.setValue(Y,"receiveShadow",ct.receiveShadow)),(lt.isMeshStandardMaterial||lt.isMeshLambertMaterial||lt.isMeshPhongMaterial)&&lt.envMap===null&&Q.environment!==null&&(Pe.envMapIntensity.value=Q.environmentIntensity),Pe.dfgLUT!==void 0&&(Pe.dfgLUT.value=Qg()),Xn){if(ce.setValue(Y,"toneMappingExposure",b.toneMappingExposure),Gt.needsLights&&zu(Pe,si),Lt&&lt.fog===!0&&ht.refreshFogUniforms(Pe,Lt),ht.refreshMaterialUniforms(Pe,lt,U,W,S.state.transmissionRenderTarget[R.id]),Gt.needsLights&&Gt.numLightProbeGrids>0){const xe=M;let Te=0;for(const xn of S.state.lightProbeGridArray)xn.texture!==null&&(xe.textures[Te]=xn.texture,xe.min[Te]=xn.boundingBox.min,xe.max[Te]=xn.boundingBox.max,xe.resolution[Te]=xn.resolution,xe.intensity[Te]=xn.intensity,Te++);for(const xn in xe)xe[xn].length=Te;Pe.probesSH.value=xe.textures,Pe.probesMin.value=xe.min,Pe.probesMax.value=xe.max,Pe.probesResolution.value=xe.resolution,Pe.probesIntensity.value=xe.intensity}Rr.upload(Y,cl(Gt),Pe,Yt)}if(lt.isShaderMaterial&&lt.uniformsNeedUpdate===!0&&(Rr.upload(Y,cl(Gt),Pe,Yt),lt.uniformsNeedUpdate=!1),lt.isSpriteMaterial&&ce.setValue(Y,"center",ct.center),ce.setValue(Y,"modelViewMatrix",ct.modelViewMatrix),ce.setValue(Y,"normalMatrix",ct.normalMatrix),ce.setValue(Y,"modelMatrix",ct.matrixWorld),lt.uniformsGroups!==void 0){const xe=lt.uniformsGroups;for(let Te=0,xn=xe.length;Te<xn;Te++){const hl=xe[Te];Et.update(hl,Be),Et.bind(hl,Be)}}return Be}function zu(R,Q){R.ambientLightColor.needsUpdate=Q,R.sunLights.needsUpdate=Q,R.sunLightShadows.needsUpdate=Q,R.directionalLights.needsUpdate=Q,R.directionalLightShadows.needsUpdate=Q,R.pointLights.needsUpdate=Q,R.pointLightShadows.needsUpdate=Q,R.spotLights.needsUpdate=Q,R.spotLightShadows.needsUpdate=Q,R.rectAreaLights.needsUpdate=Q,R.hemisphereLights.needsUpdate=Q}function ku(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(R,Q,gt){const lt=zt.get(R);lt.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,lt.__autoAllocateDepthBuffer===!1&&(lt.__useRenderToTexture=!1),zt.get(R.texture).__webglTexture=Q,zt.get(R.depthTexture).__webglTexture=lt.__autoAllocateDepthBuffer?void 0:gt,lt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,Q){const gt=zt.get(R);gt.__webglFramebuffer=Q,gt.__useDefaultFramebuffer=Q===void 0},this.setRenderTarget=function(R,Q=0,gt=0){K=R,F=Q,z=gt;let lt=null,ct=!1,Lt=!1;if(R){const Dt=zt.get(R);if(Dt.__useDefaultFramebuffer!==void 0){At.bindFramebuffer(Y.FRAMEBUFFER,Dt.__webglFramebuffer),mt.copy(R.viewport),ut.copy(R.scissor),Ct=R.scissorTest,At.viewport(mt),At.scissor(ut),At.setScissorTest(Ct),D=-1;return}else if(Dt.__webglFramebuffer===void 0)Yt.setupRenderTarget(R);else if(Dt.__hasExternalTextures)Yt.rebindTextures(R,zt.get(R.texture).__webglTexture,zt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const $t=R.depthTexture;if(Dt.__boundDepthTexture!==$t){if($t!==null&&zt.has($t)&&(R.width!==$t.image.width||R.height!==$t.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Yt.setupDepthRenderbuffer(R)}}const Ft=R.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(Lt=!0);const Kt=zt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Kt[Q])?lt=Kt[Q][gt]:lt=Kt[Q],ct=!0):R.samples>0&&Yt.useMultisampledRTT(R)===!1?lt=zt.get(R).__webglMultisampledFramebuffer:Array.isArray(Kt)?lt=Kt[gt]:lt=Kt,mt.copy(R.viewport),ut.copy(R.scissor),Ct=R.scissorTest}else mt.copy(j).multiplyScalar(U).round(),ut.copy(tt).multiplyScalar(U).round(),Ct=St;if(gt!==0&&(lt=C),At.bindFramebuffer(Y.FRAMEBUFFER,lt)&&At.drawBuffers(R,lt),At.viewport(mt),At.scissor(ut),At.setScissorTest(Ct),ct){const Dt=zt.get(R.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Dt.__webglTexture,gt)}else if(Lt){const Dt=Q;for(let Ft=0;Ft<R.textures.length;Ft++){const Kt=zt.get(R.textures[Ft]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+Ft,Kt.__webglTexture,gt,Dt)}}else if(R!==null&&gt!==0){const Dt=zt.get(R.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Dt.__webglTexture,gt)}D=-1};function fl(R){const Q=zt.get(R);return(Q.__readFormat!==R.format||Q.__readType!==R.type)&&(Q.__readFormat=R.format,Q.__readType=R.type,Q.__formatReadable=te.textureFormatReadable(R.format),Q.__typeReadable=te.textureTypeReadable(R.type)),Q}this.readRenderTargetPixels=function(R,Q,gt,lt,ct,Lt,kt,Dt=0){if(!(R&&R.isWebGLRenderTarget)){ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=zt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&kt!==void 0&&(Ft=Ft[kt]),Array.isArray(Ft)&&(Ft=Ft[0]),Ft){const Kt=At.getBoundFramebuffer(Y.READ_FRAMEBUFFER);At.bindFramebuffer(Y.READ_FRAMEBUFFER,Ft);try{const $t=R.textures[Dt],re=$t.format,Vt=$t.type;R.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Dt);const ie=fl($t);if(ie.__formatReadable===!1){ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ie.__typeReadable===!1){ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=R.width-lt&&gt>=0&&gt<=R.height-ct&&Y.readPixels(Q,gt,lt,ct,ot.convert(re),ot.convert(Vt),Lt)}finally{At.bindFramebuffer(Y.READ_FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(R,Q,gt,lt,ct,Lt,kt,Dt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=zt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&kt!==void 0&&(Ft=Ft[kt]),Array.isArray(Ft)&&(Ft=Ft[0]),Ft)if(Q>=0&&Q<=R.width-lt&&gt>=0&&gt<=R.height-ct){const Kt=At.getBoundFramebuffer(Y.READ_FRAMEBUFFER);At.bindFramebuffer(Y.READ_FRAMEBUFFER,Ft);const $t=R.textures[Dt],re=$t.format,Vt=$t.type;R.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Dt);const ie=fl($t);if(ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Se=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,Se),Y.bufferData(Y.PIXEL_PACK_BUFFER,Lt.byteLength,Y.STREAM_READ),Y.readPixels(Q,gt,lt,ct,ot.convert(re),ot.convert(Vt),0),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),At.bindFramebuffer(Y.READ_FRAMEBUFFER,Kt);const ge=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await Ff(Y,ge,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,Se),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,Lt),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Y.deleteBuffer(Se),Y.deleteSync(ge),Lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,Q=null,gt=0){const lt=Math.pow(2,-gt),ct=Math.floor(R.image.width*lt),Lt=Math.floor(R.image.height*lt),kt=Q!==null?Q.x:0,Dt=Q!==null?Q.y:0;Yt.setTexture2D(R,0),At.activeTexture(Y.TEXTURE0),Y.copyTexSubImage2D(Y.TEXTURE_2D,gt,0,0,kt,Dt,ct,Lt),At.unbindTexture()},this.copyTextureToTexture=function(R,Q,gt=null,lt=null,ct=0,Lt=0){let kt,Dt,Ft,Kt,$t,re,Vt,ie,Se;const ge=R.isCompressedTexture?R.mipmaps[Lt]:R.image;if(gt!==null)kt=gt.max.x-gt.min.x,Dt=gt.max.y-gt.min.y,Ft=gt.isBox3?gt.max.z-gt.min.z:1,Kt=gt.min.x,$t=gt.min.y,re=gt.isBox3?gt.min.z:0;else{const ce=Math.pow(2,-ct);kt=Math.floor(R.width*ce),Dt=Math.floor(R.height*ce),R.isDataArrayTexture?Ft=ge.depth:R.isData3DTexture?Ft=Math.floor(ge.depth*ce):Ft=1,Kt=0,$t=0,re=0}lt!==null?(Vt=lt.x,ie=lt.y,Se=lt.z):(Vt=0,ie=0,Se=0);const me=ot.convert(Q.format),Oe=ot.convert(Q.type);let Gt;Q.isData3DTexture?(Yt.setTexture3D(Q,0),Gt=Y.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(Yt.setTexture2DArray(Q,0),Gt=Y.TEXTURE_2D_ARRAY):(Yt.setTexture2D(Q,0),Gt=Y.TEXTURE_2D),At.activeTexture(Y.TEXTURE0),At.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,Q.flipY),At.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),At.pixelStorei(Y.UNPACK_ALIGNMENT,Q.unpackAlignment);const Ge=At.getParameter(Y.UNPACK_ROW_LENGTH),de=At.getParameter(Y.UNPACK_IMAGE_HEIGHT),ii=At.getParameter(Y.UNPACK_SKIP_PIXELS),Be=At.getParameter(Y.UNPACK_SKIP_ROWS),Gs=At.getParameter(Y.UNPACK_SKIP_IMAGES);At.pixelStorei(Y.UNPACK_ROW_LENGTH,ge.width),At.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,ge.height),At.pixelStorei(Y.UNPACK_SKIP_PIXELS,Kt),At.pixelStorei(Y.UNPACK_SKIP_ROWS,$t),At.pixelStorei(Y.UNPACK_SKIP_IMAGES,re);const Xn=R.isDataArrayTexture||R.isData3DTexture,si=Q.isDataArrayTexture||Q.isData3DTexture;if(R.isDepthTexture){const ce=zt.get(R),Pe=zt.get(Q),rn=zt.get(ce.__renderTarget),xe=zt.get(Pe.__renderTarget);At.bindFramebuffer(Y.READ_FRAMEBUFFER,rn.__webglFramebuffer),At.bindFramebuffer(Y.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let Te=0;Te<Ft;Te++)Xn&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,zt.get(R).__webglTexture,ct,re+Te),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,zt.get(Q).__webglTexture,Lt,Se+Te)),Y.blitFramebuffer(Kt,$t,Kt+kt,$t+Dt,Vt,ie,Vt+kt,ie+Dt,Y.DEPTH_BUFFER_BIT,Y.NEAREST);At.bindFramebuffer(Y.READ_FRAMEBUFFER,null),At.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(ct!==0||R.isRenderTargetTexture||zt.has(R)){const ce=zt.get(R),Pe=zt.get(Q);At.bindFramebuffer(Y.READ_FRAMEBUFFER,H),At.bindFramebuffer(Y.DRAW_FRAMEBUFFER,O);for(let rn=0;rn<Ft;rn++)Xn?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,ce.__webglTexture,ct,re+rn):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,ce.__webglTexture,ct),si?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Pe.__webglTexture,Lt,Se+rn):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Pe.__webglTexture,Lt),ct!==0?Y.blitFramebuffer(Kt,$t,Kt+kt,$t+Dt,Vt,ie,Vt+kt,ie+Dt,Y.COLOR_BUFFER_BIT,Y.NEAREST):si?Y.copyTexSubImage3D(Gt,Lt,Vt,ie,Se+rn,Kt,$t,kt,Dt):Y.copyTexSubImage2D(Gt,Lt,Vt,ie,Kt,$t,kt,Dt);At.bindFramebuffer(Y.READ_FRAMEBUFFER,null),At.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else si?R.isDataTexture||R.isData3DTexture?Y.texSubImage3D(Gt,Lt,Vt,ie,Se,kt,Dt,Ft,me,Oe,ge.data):Q.isCompressedArrayTexture?Y.compressedTexSubImage3D(Gt,Lt,Vt,ie,Se,ge.width,ge.height,Ft,me,ge.data):Y.texSubImage3D(Gt,Lt,Vt,ie,Se,kt,Dt,Ft,me,Oe,ge):R.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,Lt,Vt,ie,kt,Dt,me,Oe,ge.data):R.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,Lt,Vt,ie,ge.width,ge.height,me,ge.data):Y.texSubImage2D(Y.TEXTURE_2D,Lt,Vt,ie,kt,Dt,me,Oe,ge);At.pixelStorei(Y.UNPACK_ROW_LENGTH,Ge),At.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,de),At.pixelStorei(Y.UNPACK_SKIP_PIXELS,ii),At.pixelStorei(Y.UNPACK_SKIP_ROWS,Be),At.pixelStorei(Y.UNPACK_SKIP_IMAGES,Gs),Lt===0&&Q.generateMipmaps===!0&&Q.mipmapsAutoUpdate===!0&&Y.generateMipmap(Gt),At.unbindTexture()},this.initRenderTarget=function(R){zt.get(R).__webglFramebuffer===void 0&&Yt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Yt.setTextureCube(R,0):R.isData3DTexture?Yt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Yt.setTexture2DArray(R,0):Yt.setTexture2D(R,0),At.unbindTexture()},this.resetState=function(){F=0,z=0,K=null,At.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}}const vr=i=>Object.entries(i).map(([t,e])=>yn(t)+" ×"+e).join(" · "),Ac=i=>i==="fish"?_t("渔夫","Fisher"):i==="ore"?_t("矿工","Miner"):_t("伐木工","Woodcutter"),t_=[["采集","Gather"],["厨房","Cook"],["制作","Craft"],["商店","Shop"],["心愿","Wishes"],["日历","Events"]],e_={fish:["钓到鱼","Catch a fish"],ore:["开采星矿","Mine ore"],cook:["烹饪一次","Cook a meal"],craft:["制作家具","Craft furniture"],sell:["卖出物品","Sell an item"]};function n_({ui:i,garden:t,world:e,names:n,ping:s,reset:r,still:a,note:o}){const l=document.createElement("dialog");l.id="islandLife",document.body.append(l);function c(W,U,q,st){const j=document.createElement(U);return st&&(j.className=st),j.textContent=q,W.append(j),j}function u(W,U,q,st,j=!1){const tt=c(W,"button",q);return tt.dataset.life=U,tt.disabled=j,tt.onclick=st,tt}const f=u(i.querySelector("#islandTools"),"open",_t("生活","Life"),()=>H(0)),h=c(l,"div","","lifeHead");c(h,"strong",_t("月湾 · 岛上生活","Moon Bay · Island Life")),u(h,"close","×",()=>l.close()).ariaLabel=_t("关闭","Close");const m=c(l,"div","","wallet"),_=c(l,"nav",""),v=t_.map((W,U)=>u(_,"tab"+U,_t(...W),()=>H(U))),d=c(l,"div","","lifeContent"),p=c(l,"div","","lifeStatus");p.setAttribute("role","status");let x,w=0,M,A,S="",g=0,y,N=0;const b=performance.now(),I=_t("保存失败，请检查浏览器存储空间","Check browser storage to save"),k=W=>Yi(x,W);function C(W){let U=[];const q=ws(st=>(U=ju(st,n,W),!0));if(!q){f.disabled=!0,o.textContent=I;return}x=q,y=x.life.day,A=y.serial,g=Math.min(...n.map(st=>x.life.jobs[st].since+9e4)),U.length&&(S=U.map(st=>tn(st.who)+" +"+vr({[st.id]:st.n})).join(" · "),l.open||(o.textContent=S))}C(Date.now());function H(W){x&&(r(),clearTimeout(M),w=W,l.open||(C(Date.now()),l.showModal()),J(),p.textContent=S||_t("所有物品自动保存在此浏览器","Items are saved in this browser."),S="",d.scrollTop=0)}l.onclose=()=>{var W;clearTimeout(M),x&&((W=t.refresh)==null||W.call(t,Eo())),r()};function O(W,U){clearTimeout(M);let q;const st=ws(tt=>(q=tf(tt,W,U,n),!!q));if(!st){p.textContent=st===!1?I:_t("材料不足或奖励已领取","Missing supplies or already claimed");return}x=st,y=x.life.day,A=y.serial,s(830);const j=d.scrollTop;J(),d.scrollTop=j,p.textContent=W==="eat"?_t("下一轮采集加成 ×","Extra yield for ")+x.life.boost+_t(" 次"," gathers"):(W==="wish"?tn(U)+_t("很开心！ "," is delighted! "):"")+"✦ +"+vr(q)}const F=W=>c(d,"p",W);function z(W,U){const q=c(d,"div","","lifeRow"),st=c(q,"div","");return c(st,"strong",W),c(st,"small",U),q}function K(){const W=c(d,"div","","activityScene");W.innerHTML='<svg viewBox="0 0 340 124" aria-hidden="true"><circle cx="84" cy="38" r="21" fill="#ffe6b5"/><path d="M0 75L54 42L104 72L193 19L248 59L309 25L340 57V124H0Z" fill="#475982"/><path d="M0 71Q93 59 195 71T340 74V124H0Z" fill="#206888"/><path d="M0 101L39 68L71 65L130 87L76 89L66 124H0Z" fill="#3e928e"/><path d="M204 124L260 46L280 72L310 48L340 91V124Z" fill="#332d5a"/><path d="M258 95L247 67L254 56L269 83L281 61L287 81L273 98Z" fill="#8fe7fa"/><path d="M88 83H159M114 84V100M146 84V98" stroke="#e5a76d" stroke-width="6"/><path d="M35 110H55M126 117H185M175 90H213M66 78H98" stroke="#9ee9eb" stroke-width="2"/><g class="bobber"><path d="M128 78L171 44L189 96" fill="none" stroke="#ffdaa1" stroke-width="2"/><circle cx="189" cy="96" r="5" fill="#ff9868"/></g></svg>';const U=c(d,"div","","lifeActions"),q=u(U,"fish",_t("抛竿","Cast line"),()=>{st.disabled=!0,q.disabled=!0,W.classList.add("cast"),p.textContent=_t("等待浮漂下沉…","Wait for the float to dip…"),M=setTimeout(()=>{s(670),q.disabled=!1,W.classList.add("bite"),q.textContent=_t("收竿！","Reel in!"),p.textContent=_t("上钩了，快收竿！","A bite! Reel it in."),q.onclick=()=>O("catch","fish"),M=setTimeout(()=>{J(),p.textContent=_t("鱼游走了，再试一次吧","It got away. Try again.")},a?12e3:4600)},900+Math.random()*1500)}),st=u(U,"mine",_t("采矿","Mine"),()=>{U.replaceChildren(),W.remove();const j=c(d,"div","","oreGrid");d.prepend(j);let tt=0,St=-1;function xt(){let yt=(St+1+Math.floor(Math.random()*8))%9;St<0&&(yt=Math.floor(Math.random()*9)),St=yt,j.replaceChildren(),p.textContent=_t("点击发光的晶簇","Tap the glowing crystal")+" · "+tt+"/3";for(let rt=0;rt<9;rt++){const vt=u(j,rt===yt?"vein":"rock",rt===yt?"✦":"◆",()=>{if(rt!==yt){p.textContent=_t("这是岩石，找亮起的星星","Look for the bright star.");return}s(430+tt*118),++tt===3?O("catch","ore"):xt()});vt.ariaLabel=rt===yt?_t("晶簇","Crystal"):_t("岩石","Rock")}}xt()});F(_t("钓鱼等浮漂下沉再收竿。采矿连续点亮三颗星。","Reel in when the float dips. Strike three glowing crystals to mine.")),n.length&&F(n.map(j=>tn(j)+" · "+Ac(xs(j,A))).join(" / ")),x.life.boost&&F(_t("料理加成剩余 ","Meal bonus left: ")+x.life.boost)}function D(){m.replaceChildren();for(const W of["coin","fish","ore","wood","dew","dust"])c(m,"span",yn(W)+" "+k(W))}function J(){if(clearTimeout(M),d.replaceChildren(),D(),v.forEach((W,U)=>W.setAttribute("aria-pressed",String(U===w))),w===0)return K();if(w===1||w===2){F(w===1?_t("吃下料理可让每次采集多得一份，效果不能叠加。","Eat for +1 per gather. Finish one meal bonus before the next."):_t("进屋选择空位摆放。收起时家具会退回背包。","Choose an empty spot inside a home. Removed pieces return to your bag."));for(const[W,U]of Object.entries(La)){if(w===1!==["stew","grill"].includes(W))continue;const q=z(yn(W)+" ×"+k(W),vr(U));u(q,W,_t("制作","Make"),()=>O("make",W),!Da(x,U)),w===1&&u(q,"eat"+W,_t("吃","Eat")+" ×"+(W==="stew"?3:5),()=>O("eat",W),!k(W)||!!x.life.boost)}if(w===1&&x.life.boost&&F(_t("加成剩余 ","Boost left: ")+x.life.boost),w===2)for(const[W]of Object.entries(Fn))!Fn[W][2]&&!Fn[W][3]&&W!=="coin"&&k(W)&&F(yn(W)+" ×"+k(W))}else if(w===3){F(_t("价格单位为月币，每次交易一件。","Prices in coins. Trade one item at a time."));for(const[W,[,,U,q]]of Object.entries(Fn)){if(!q)continue;const st=z(yn(W)+" ×"+k(W),"");U&&u(st,"buy"+W,_t("买 ","Buy ")+U,()=>O("buy",W),k("coin")<U),u(st,"sell"+W,_t("卖 ","Sell ")+q,()=>O("sell",W),!k(W))}}else if(w===4){n.length?F(_t("每 90 秒工作一次，离线最多积累 6 轮。渔夫和矿工帮你额外采集一份。每实现 3 个心愿，产量 +1，最高 3。","Residents work every 90 s, up to 6 rounds away. Fishers and miners add one to matching gathers. Each 3 wishes raise work yield by one, up to 3.")):F(_t("与同一伙伴相遇两场梦并达到 5 ♥，即可入住。","Reach 5 ♥ with a friend in two dreams to welcome them home."));for(const W of n){const U=Bc(W,A),q=y.wishes.includes(W),st=z(tn(W)+" · "+Ac(xs(W,A))+"　♡ "+(x.life.thanks[W]||0),q?_t("谢谢你的礼物！","Thanks for the gift!"):_t("今天我想要","Today I’d love ")+yn(U)+" ×1");u(st,"wish-"+W,q?"✓":_t("赠送","Give"),()=>O("wish",W),q||!k(U))}}else{const{tasks:W,season:U,festival:q}=As(Date.now()),[st,j,tt,St]=U,xt=x.life.festivals.includes(q),yt=z("✧ "+_t(j,tt),vr(St)+" → "+yn(st)+" +15 "+yn("coin"));u(yt,"festival",xt?"✓":_t("兑换","Redeem"),()=>O("season",q),xt||!Da(x,St)),F(_t("每年 3、6、9、12 月换季，限定灯可在室内摆放。每日任务于本地午夜刷新。","Seasons change in March, June, September and December. Place the special lamp indoors. Daily tasks reset at local midnight."));for(const rt of W){const vt=y.claimed.includes(rt),Mt=z(_t(...e_[rt]),"+6 "+yn("coin")+" · +1 "+yn("wood"));u(Mt,"claim"+rt,vt?"✓":_t("领取","Claim"),()=>O("daily",rt),vt||!y.progress[rt])}}}const mt=new Le;e.add(mt);const ut=new Le,Ct=new Le;mt.add(ut,Ct);function at(W,U,q,st,j,tt,St=!1){const xt=new le(U,St?new Ae({color:q}):new nn({color:q}));return xt.position.set(st,j,tt),W.add(xt),xt}for(let W=0;W<6;W++)at(ut,new Vn(1,.12,.3),W%2?12028526:8477012,0,.04,W*.32-.4);for(const W of[-.41,.41])at(ut,new De(.06,.07,1.4,8),8409159,W,.06,.92),at(ut,new Ke(.105,9,7),16768904,W,.78,.92,!0);for(let W=0;W<7;W++){const U=W*2.39,q=at(Ct,new Me(.22+W*.024),W%2?7859967:6576263,.41*Math.cos(U),.31,.4*Math.sin(U),W%2);q.scale.y=1.7,q.rotation.z=Math.cos(U)*.34}function ft(){var q,st;const W=Date.now();if(x&&!f.disabled&&W>=N&&(N=W+1e3,W>=g||As(W).serial!==A)&&!((q=t.drag)!=null&&q.active)){const j=A;C(W),l.open&&j!==A?H(w):l.open?(D(),w!==0&&J(),p.textContent=S):x&&((st=t.refresh)==null||st.call(t,x))}mt.visible=t.inside<0;const U=t.radius;ut.position.set(-U*.69,0,U*.67),ut.rotation.y=-.78,Ct.position.set(U*.78,0,U*.56)}function dt(W,U){if(!x||t.inside>=0||Math.floor((U-b)/1e3)%18<13)return;const q=xs(W,A),st=q==="fish"?ut.position:Ct.position;return q==="wood"?[0,1,-t.radius*.84]:[st.x*.9,1.18,st.z*.9]}return{tap(W){if(!mt.visible||f.disabled)return!1;const U=W.intersectObjects(mt.children,!0)[0];return U?(H(0),l.querySelector(U.object.parent===ut?"[data-life=fish]":"[data-life=mine]").click(),!0):!1},get active(){return l.open},show:H,update:ft,target:dt,dispose(){clearTimeout(M),l.onclose=null,l.remove()}}}function i_({world:i,cam:t,ui:e,room:n,keys:s,joy:r,reset:a,garden:o,sun:l,stars:c,still:u,terrain:f,rim:h,woods:m,moon:_,make:v,note:d}){const p=document.createElement("div");p.id="islandTools",e.querySelector("output").after(p);const x=["walk","sky","weather"].map(tt=>{const St=document.createElement("button");return St.dataset.action=tt,p.append(St),St}),[w,M,A]=x;M.title=_t("切换时段，↻ 表示自动","Change time · ↻ means automatic"),A.title=_t("切换天气，↻ 表示自动","Change weather · ↻ means automatic"),w.disabled=!o.walk;const S=new X(0,1.37,3.55),g=new X,y=new X(0,1,0);let N=0,b=-.15,I=performance.now(),k=-1,C=-1,H="",O=0,F=0;const z=()=>Math.floor(Date.now()/6e4)%4,K=[_t("晨曦","Dawn"),_t("白昼","Day"),_t("黄昏","Dusk"),_t("夜晚","Night")],D=[15645074,8441582,10971810,1381440].map(tt=>new qt(tt)),J=[_t("晴","Clear"),_t("雨","Rain"),_t("雪","Snow")],mt=v(new $i(36,64),2251143,0,-.56,0);mt.rotation.x=-Math.PI/2;const ut=[];for(let tt=0;tt<4;tt++){const St=v(new Ko(1,1.008,96),8781814,0,-.535,0,!0);St.rotation.x=-Math.PI/2,St.material.transparent=!0,ut.push(St)}const Ct=new Float32Array(540);for(let tt=0;tt<Ct.length;tt++)Ct[tt]=Math.random()*18-9;const at=new be;at.setAttribute("position",new mn(Ct,3));const ft=new du(at,new Vo({color:15137279,size:.056,transparent:!0,opacity:.78}));i.add(ft);const dt=new Or(new Ke(1,10,7),new Ae({color:16772572,transparent:!0,opacity:.52,depthWrite:!1}),48),W=new fe;for(let tt=0;tt<48;tt++){const St=Math.floor(tt/4),xt=St*2.4,yt=15+St%3*2,rt=tt%4;dt.setMatrixAt(tt,W.makeScale(1.9,.36+rt%3*.32,1.1).setPosition(Math.sin(xt)*yt+rt*.97,2+St%5*.82,Math.cos(xt)*yt))}const U=new Or(new jn(1,1),new Ae({color:11335167,transparent:!0,opacity:.49}),380);for(let tt=0;tt<380;tt++){const St=4.55+tt*17%83/5;U.setMatrixAt(tt,W.makeRotationX(-Math.PI/2).scale(new X(.08+tt%8*.08,.028,1)).setPosition(Math.sin(tt*2.4)*St,-.51,Math.cos(tt*2.4)*St))}i.add(dt,U);const q=[mt,...ut,ft,dt,U],st=i.children.find(tt=>tt.isHemisphereLight);w.onclick=()=>{a(),o.walk(),o.walking&&(N=0,b=-.12,S.set(0,1.35,o.radius-.41),o.blocked(S.x,S.z)&&S.set(0,1.35,0)),d.textContent=o.walking?_t("摇杆或 WASD 移动 · 拖动环顾 · 点房屋进入","Stick or WASD to move · Drag to look · Tap a home"):_t("直接拖动物件 · 点选旋转","Drag items to move · Tap to rotate")},M.onclick=()=>{k=k===-1?(O+1)%4:k===z()?-1:(k+1)%4},A.onclick=()=>{C=C===-1?(F+1)%3:C===Math.floor(Date.now()/9e4)%3?-1:(C+1)%3};function j(tt){const St=Math.min(.08,(tt-I)/1e3);I=tt;const xt=o.inside>=0,yt=o.walking;O=k<0?z():k,F=C<0?Math.floor(Date.now()/9e4)%3:C;const rt=[xt,yt,O,F,k,C,o.radius].join("/");if(rt!==H){H=rt,n.classList.toggle("islandWalk",yt),e.classList.toggle("roaming",yt),w.textContent=yt?_t("俯视","Overview"):_t("漫游","Walk"),M.textContent=(k<0?"↻ ":"")+K[O],A.textContent=(C<0?"↻ ":"")+J[F],p.hidden=xt,e.querySelector("h2").textContent="✧ "+(xt?o.cabin.id==="cottage"?_t("松果屋","Pine Lodge"):_t("观星塔","Star Tower"):_t("月湾小岛","Moon Bay Island"))+" ✧",mt.material.color.set([5020602,3515050,5925023,1520745][O]),dt.material.color.set([16769206,16775152,16162230,5722765][O]);for(const Pt of[...f,...q])Pt.visible=!xt;ft.visible=!xt&&F>0,ft.material.size=F===1?.042:.091,c.visible=!xt&&O!==1;const Mt=o.radius/4.3;h.forEach(Pt=>Pt.scale.set(Mt,Pt.geometry.type==="TorusGeometry"?Mt:1,Mt)),m.forEach(Pt=>{var Ut;(Ut=Pt.userData).original??(Ut.original=Pt.position.clone()),Pt.position.x=Pt.userData.original.x*Mt*1.09,Pt.position.z=Pt.userData.original.z*Mt*1.09}),l.intensity=xt?2.6:[1.9,2.45,1.7,1.32][O],l.color.set(xt?16770748:[16766362,16775135,16755846,10466815][O]),st.intensity=xt?2:F?1.48:1.9,_.material.color.set(O===1?16772511:16770762),i.fog.density=xt?.007:(F===1?.033:.016)*(yt?1:1/Mt);for(const Pt of f)(Pt===_||Pt.userData.celestial)&&(Pt.position.z=-o.radius-2.2)}i.background.lerp(xt?D[3]:D[O],u?1:1-Math.exp(-St*2.5)),i.fog.color.copy(i.background);const vt=u?0:tt/1e3;if(!yt&&!xt&&!o.editing){const Mt=u?0:Math.sin(tt/9500)*.085;_.rotation.y=Mt}if(dt.rotation.y=vt*.009,U.rotation.y=vt*.012,U.material.opacity=.33+.15*Math.sin(vt*1.93),ut.forEach((Mt,Pt)=>{const Ut=(vt*.17+Pt*.25)%1;Mt.scale.setScalar(o.radius+.2+Ut*3),Mt.material.opacity=.5*(1-Ut)}),ft.visible&&!u){for(let Mt=1;Mt<Ct.length;Mt+=3)Ct[Mt]-=St*(F===1?7:1.2),Ct[Mt]<-.5&&(Ct[Mt]+=9);at.attributes.position.needsUpdate=!0,ft.rotation.y=vt*(F===1?.04:.12)}if(t.aspect=innerWidth/innerHeight,t.clearViewOffset(),t.fov=yt?71:42,yt){const Mt=Pt=>Number(s.has(Pt));N+=St*1.85*(Mt("ArrowLeft")-Mt("ArrowRight")),g.set(r.x+Mt("KeyD")-Mt("KeyA"),0,r.y+Mt("KeyS")-Mt("KeyW")+Mt("ArrowDown")-Mt("ArrowUp")).clampLength(0,1).applyAxisAngle(y,N).multiplyScalar(St*2.7);for(const Pt of["x","z"])S[Pt]+=g[Pt],(Math.hypot(S.x,S.z)>o.radius-.16||o.blocked(S.x,S.z))&&(S[Pt]-=g[Pt]);t.position.copy(S),t.rotation.set(b,N,0,"YXZ")}else{const Mt=xt||o.editing,Pt=xt?3.6:o.radius+.23,Ut=Mt?Math.max(2*Pt/(.66*t.aspect),Pt*5.5):Math.max(10,8.65/t.aspect)*o.radius/4.3,Ht=Mt?1.045:.39;t.position.set(0,(Mt?.55:1)+Ut*Math.sin(Ht),Ut*Math.cos(Ht)),t.lookAt(0,Mt?.55:1,0),innerHeight<=550&&t.aspect>1?t.setViewOffset(innerWidth,innerHeight,innerWidth*.21,0,innerWidth,innerHeight):Mt&&t.setViewOffset(innerWidth,innerHeight,0,innerHeight*.055,innerWidth,innerHeight)}t.updateProjectionMatrix(),t.updateMatrixWorld()}return{frame:j,look(tt,St){N-=tt*.005,b=Ns.clamp(b-St*.005,-1.1,1.15)},activity(tt,St){var xt;return o.inside>=0?((xt=o.cabin.room)==null?void 0:xt.find(rt=>(rt==null?void 0:rt.id)===(O===3?"bed":O===1?"desk":"seat")))?O===3?_t("在云朵床上打盹","is napping on the cloud bed"):O===1?_t("正在绘制星图","is charting the stars"):_t("在贝壳椅上休息","is resting in the shell chair"):_t("正在房间里探险","is exploring the room"):F===1?_t("在听雨声","is listening to the rain"):F===2?_t("在追逐小雪花","is chasing snowflakes"):O===3?_t("在数星星","is counting stars"):tt%2?_t("正在海边散步","is strolling by the sea"):_t("在寻找今天的第一束花","is looking for flowers")},routine(tt,St){var xt;if(o.inside>=0){const yt=((xt=o.cabin.room)==null?void 0:xt.filter(Boolean))||[],rt=yt.find(vt=>vt.id===(O===3?"bed":O===1?"desk":"seat"))||yt[tt%yt.length];return rt?[rt.pos[0]+(tt%2?.34:-.34)+Math.sin((rt.angle||0)*Math.PI/4)*.43,O===3?.82:1.14,rt.pos[1]+Math.cos((rt.angle||0)*Math.PI/4)*.43+tt%3*.39]:[Math.sin(tt*2.4)*1.67,.92,Math.cos(tt*2.4)*1.5]}if(F===2&&Math.floor(St/6e3)%4===3){const yt=tt*2.4+(u?0:St/1800);return[Math.sin(yt)*o.radius*.65,1.3+.24*Math.sin(yt*3),Math.cos(yt)*o.radius*.65]}if(o.plots&&(O===3||F===1)&&Math.floor((St+tt*750)/6e3)%4!==1){const yt=o.plots[0].flatMap((rt,vt)=>rt?[vt]:[]);if(yt.length){const[rt,vt]=Vi({plots:o.plots},0,yt[tt%yt.length]),Pt=(o.plots[0][yt[tt%yt.length]].angle||0)*Math.PI/4;return[rt+Math.sin(Pt)*.96+(tt%2?.42:-.42),.54,vt+Math.cos(Pt)*.96]}}},dispose(){n.classList.remove("islandWalk"),a()}}}function Rc(i,t){const e=(a,o,l,c,u,f,h,m=!1)=>{const _=new le(new Vn(c,u,f),m?new Ae({color:h}):new nn({color:h,roughness:.6}));return i.add(_),_.position.set(a,o,l),_};if(t==="room"||t==="tower"){for(let o=0;o<12;o++)e(0,-.09,o*.5-2.75,6,.18,.49,o%2?9791323:8937812);const a=t==="tower"?3557748:7030879;for(const o of[-2,2])e(o,1.42,-3,2,2.84,.12,a);for(const o of[.4,2.62])e(0,o,-3,2,o<1?.8:.42,.1,a);e(0,1.6,-3.08,2,1.64,.05,t==="tower"?7912959:16760455,!0);for(const o of[-1,1]){const l=t==="tower"?4343428:12341871;for(let c=0;c<3;c++)e(o*(1.01+c*.112),1.54,-2.85,.145,1.95-c*.08,.11,l).rotation.z=o*.065;e(o*1.13,1.22,-2.75,.41,.08,.09,16435324),e(o*2,1.72,-2.85,.24,.47,.19,16766064,!0);for(const c of[1.47,1.98])e(o*2,c,-2.85,.33,.08,.28,16435324);e(o*2,2.36,-2.84,.032,.72,.035,16435324);for(let c=0;c<5;c++)e(1.4*o,.038,-.45+c*.43,.18,.03,.055,15052704)}e(0,.81,-2.87,2.65,.11,.35,8867659);for(const o of[-1,0,1])e(o,1.62,-2.99,.07,1.7,.12,16435324);e(0,1.6,-3,2,.06,.13,16435324);for(const o of[-3,3])e(o,.32,0,.1,.64,6,a),e(o,.68,0,.16,.07,6,16435324),e(o,1.42,-3,.17,2.86,.19,8867659);e(0,2.87,-3,6.2,.13,.2,16435324),e(0,.012,.4,2.75,.022,2.3,4279684);for(const o of[-1,1])e(o*1.28,.03,.4,.035,.01,2.2,16435324)}else if(t==="tank"){e(0,.27,0,1.12,.54,.59,4337745),e(0,.84,0,1.08,.61,.52,1674665,!0);for(const a of[.54,1.16])e(0,a,0,1.14,.06,.61,16435324);for(const a of[-.52,.52])e(a,.84,.27,.045,.61,.045,16435324);for(let a=0;a<3;a++){const o=a*.29-.26,l=.78+.13*Math.sin(a*3.8);e(o,l,.278,.18,.09,.025,16767879,!0),e(o-.11,l,.28,.062,.062,.026,16748169,!0).rotation.z=.78}}else if(t==="clock"){e(0,.7,0,.61,1.4,.47,8867659),e(0,.4,.24,.26,.52,.04,4337745),e(0,.46,.28,.022,.43,.02,16435324),e(0,.29,.28,.13,.13,.03,16435324).rotation.z=.78,e(0,1.43,0,.71,.11,.52,16435324);const a=new le(new $i(.246,24),new Ae({color:16770493}));a.position.set(0,1.04,.25),i.add(a),e(0,1.11,.27,.033,.16,.02,4337745),e(.06,1.04,.27,.145,.033,.02,4337745)}else if(t==="bed")e(0,.22,0,1.04,.4,1.35,8867659),e(0,.49,0,1.08,.2,1.36,16773338),e(0,.64,.19,1.1,.15,.9,8094669),e(0,.65,-.46,.77,.18,.32,16767715),e(0,.52,-.68,1.12,.92,.09,16435324);else if(t==="desk"){e(0,.69,0,1.09,.12,.77,8867659);for(const a of[-.44,.44])for(const o of[-.3,.3])e(a,.35,o,.09,.7,.09,16435324);e(0,.76,0,.73,.025,.45,16768409),e(.17,.78,0,.27,.018,.28,5204372).rotation.y=.55}else if(t==="shelf"){e(0,.88,-.17,1.19,1.76,.13,4337745);for(const a of[-.61,.61])e(a,.88,0,.08,1.76,.41,8867659);for(let a=0;a<4;a++)if(e(0,.1+a*.53,0,1.32,.09,.42,16435324),a<3)for(let o=0;o<6;o++)e(-.47+.18*o,.34+a*.53,.05,.157,.33+o%3*.05,.28,[10016712,13260656,4351896][(a+o)%3])}else if(t==="seat"){e(0,.24,0,.69,.46,.62,4337745),e(0,.51,0,.7,.14,.62,16030632);for(let a=-2;a<=2;a++)e(.14*a,.77,-.29,.145,.66-.06*Math.abs(a),.16,16760753).rotation.z=-a*.095}else{e(0,.07,0,.42,.14,.42,8867659),e(0,.59,0,.08,1.16,.08,16435324);const a=new le(new Ke(.29,18,12),new Ae({color:16770469}));if(t!=="light"){const l={winter:10678271,spring:16752076,summer:4386748,fall:16745545}[t];a.material.color.setHex(l);for(let c=0;c<6;c++)e(.27*Math.cos(c*1.047),1.22+.27*Math.sin(c*1.047),0,.124,.124,.11,l,!0).rotation.z=.78}a.position.y=1.22,i.add(a);const o=new le(new Ne(.36,.025,6,24),new Ae({color:16435324}));o.position.y=1.22,o.rotation.x=1.1,i.add(o)}}function s_(i,t,e,n){let s;function r(l,c){const u=l.intersectObjects(i.children,!0).find(_=>{var v;return(v=_.object.parent)==null?void 0:v.userData.handle});if(!u)return;const f=u.object.parent,[h,m]=f.userData.handle;s={group:f,row:h,i:m,inside:c,plane:new bn(new X(0,1,0),-u.point.y),offset:f.position.clone().sub(u.point),origin:f.position.clone()}}function a(l,c){if(!s)return;const u=l.ray.intersectPlane(s.plane,new X);if(!u)return;u.add(s.offset);const f=[u.x,u.z].map(h=>Math.round(h*100)/100);s.valid=qi(c,s.row,s.i,f,s.inside),s.group.position.set(f[0],s.valid?0:.24,f[1]),s.to=f,t(s.valid?_t("松开放置","Release to place"):_t("此处放不下，松开撤回","No space here. Release to undo."))}function o(l){if(!s)return!1;const{row:c,i:u,group:f,inside:h,to:m,origin:_,valid:v}=s;return f.position.copy(_),s=null,!l&&v?(n(c,u),e(d=>{if(!qi(d,c,u,m,h))return!1;const p=h<0?d.plots[c][u]:d.plots[0][h].room[u];return p?(p.pos=m,!0):!1},_t("已移动","Moved"))):l||t(_t("已放回原位","Returned to the original spot")),!0}return{start:r,move:a,finish:o,get active(){return!!s}}}function r_({ui:i,note:t,world:e,make:n,orb:s,glow:r,dispose:a,ping:o,pets:l}){const c=i.querySelector("section"),u=document.createElement("output");u.id="supplies",i.querySelector("div").after(u);const f=document.createElement("div"),h=document.createElement("div");f.id="projects",h.id="workbench",c.prepend(f,h);const m=[_t("建屋","Build"),_t("花圃","Plant"),_t("装饰","Decor"),_t("奇遇","Tales")];let _=-1,v=0,d,p=!1,x=-1,w=-1,M=-1,A=!1;const S=()=>_>=0&&_<3||M>=0,g=new Le;e.add(g);const y=_t("收集梦境碎片、穿越星门或完成剧情，带回更多材料。","Collect fragments, cross gates or finish a dream for supplies."),N=_t("无法保存，请检查浏览器存储空间。","Check your browser storage to save."),b=dt=>t.textContent=dt;try{d=Eo()}catch{p=!0,b(N)}const I=(dt,W,U,q)=>{const st=document.createElement("button");return st.textContent=W,st.onclick=U,q&&(st.dataset.action=q),dt.append(st),st},k=m.map((dt,W)=>I(f,dt,()=>{_=_===W?-1:W,v=0,_>=0&&_<3&&(v=Math.max(0,d.plots[_].findIndex(U=>!U))),D(),J()},"tab"+W));if(p)return f.hidden=!0,d={level:0},{update(){},target(){},tap(){},feast(){},inside:-1,radius:4.3};const C=s_(g,b,K,(dt,W)=>{_=dt,v=W}),H=I(f,"",()=>{_=_===4?-1:4,D(),J()},"expand"),O=dt=>{M=dt,_=0,v=0,A=!1,D(),J(),b(_t("拖动家具摆放，点击选中","Drag furniture to place it. Tap to select."))};function F(){M=-1,_=-1,A=!1,D(),J(),b(_t("返回小岛","Back on the island"))}const z=dt=>_t(zi[dt][1],zi[dt][2]);function K(dt,W){const U=ws(dt);if(!U){b(U===!1?N:y);return}d=U,o(784),b(W),D(),J()}function D(){var xt,yt;if(C.finish(!0),f.hidden=M>=0,i.classList.toggle("interior",M>=0),H.textContent=_t("扩建","Grow"),u.textContent=Ic.map((rt,vt)=>["♧","◊","✧"][vt]+" "+_t(...rt)+" "+d.bag[vt]).join("　"),k.forEach((rt,vt)=>rt.setAttribute("aria-pressed",String(vt===_))),k[3].textContent=m[3]+" "+d.events.length+"/3",h.replaceChildren(),h.hidden=_<0,c.classList.toggle("working",_>=0),_<0)return;const dt=document.createElement("div");h.append(dt);function W(rt){v=(v+rt+U)%U,D(),J()}const U=M>=0?Pa.length:_===4?1:_===3?Sr.length:d.plots[_].length;I(dt,"‹",()=>W(-1),"prev").ariaLabel=_t("上一个","Previous");const q=document.createElement("strong");dt.append(q),q.textContent=_===4?_t("岛屿","Island")+" Lv."+(1+(d.level||0)):(M>=0?_t("家具","Furniture"):m[_])+"　"+(v+1)+" / "+U,I(dt,"›",()=>W(1),"next").ariaLabel=_t("下一个","Next"),I(dt,"×",()=>{if(M>=0)return F();_=-1,D(),J()},"close").ariaLabel=_t("关闭","Close");const st=document.createElement("small");if(h.append(st),_===4){dt.querySelectorAll("button").forEach((vt,Mt)=>vt.hidden=Mt<2);const rt=Nc[d.level||0];st.textContent=rt?_t("增加一栋房屋、一块花圃和一件装饰的空间","Adds space for a home, a garden bed and a decoration."):_t("已扩建到最大面积","Your island is fully expanded."),rt&&(I(h,_t("扩建 · ","Expand · ")+fi(rt),()=>K(Ju,_t("新岸线升起了！","A new shoreline rises!")),"grow").disabled=rt.some((vt,Mt)=>vt>d.bag[Mt]));return}const j=()=>I(h,_t("↻ 旋转","↻ Rotate"),()=>K(rt=>{const vt=M>=0?rt.plots[0][M].room[v]:rt.plots[_][v];return vt?(vt.angle=((vt.angle||0)+1)%8,!0):!1},_t("已旋转 45°","Rotated 45°")),"rotate");if(M>=0){const rt=d.plots[0][M],vt=(xt=rt.room)==null?void 0:xt[v];if(st.textContent=z(rt.id)+" · "+(vt?_t(...ki[vt.id]):_t("选择家具后拖动摆放","Choose a piece, then drag to place.")),vt)j(),I(h,_t("收起","Remove"),()=>K(Mt=>{const Pt=Mt.plots[0][M].room[v];return Pt?(ki[Pt.id][3]&&Ts(Mt,Pt.id,1),Mt.plots[0][M].room[v]=null,!0):!1},_t("已收起","Removed")),"remove");else for(const[Mt,Pt]of Object.entries(ki))Pt[3]&&!Yi(d,Mt)||I(h,_t(...Pt),()=>K(Ut=>{var Wt;const Ht=(Wt=Ut.plots[0][M]).room??(Wt.room=Array(Pa.length).fill(null)),Xt=Uc(Ut,0,v,M,Mt);if(Ht[v]||!Xt)return!1;if(Pt[3]){if(!Yi(Ut,Mt))return!1;Ts(Ut,Mt,-1)}return Ht[v]={id:Mt,pos:Xt},!0},_t("已摆放","Placed")),Mt);I(h,_t("出门","Outside"),F,"outside");return}if(_===3){const rt=d.events.find(Pt=>Pt.which===v),vt=Sr[v],Mt=[_t("建好房屋，等伙伴回家休息。","Build a home and wait for a resident to rest."),_t("留一朵盛开的花，等伙伴来访。","Leave a flower in bloom for a visitor."),_t("摆放装饰，等两位伙伴相聚。","Place a decoration and let two friends meet.")];st.textContent=rt?rt.actors.map(tn).join(" × ")+" · "+_t(vt[0],vt[1])+" — "+_t(vt[2],vt[3])+" +"+fi(vt[4]):"◇ "+Mt[v];return}const tt=d.plots[_][v];function St(rt,vt,Mt){return I(h,vt,()=>K(Pt=>dl(Pt,_,v,rt),Mt),rt)}if(tt)if(_===1){st.id="growing";const rt=un(tt);st.textContent=z(tt.id)+" · "+(rt?_t("盛开","In bloom"):Math.ceil((tt.due-Date.now())/1e3)+" s")+(tt.tended?_t(" · 伙伴照料 −15 秒"," · Tended −15 s"):"");const vt="+"+fi(tt.id==="lily"?[0,3,1]:[2,1,1]);rt?St("harvest",_t("收获 ","Harvest ")+vt,vt):St("water",tt.water?_t("已浇水","Watered"):_t("浇水 −30 秒","Water −30 s"),_t("嫩芽舒展开了。","The leaves unfurl.")).disabled=!!tt.water}else{const rt=fi(zi[tt.id][3]);if(st.textContent=z(tt.id)+" · "+_t("拖动或点空地移动","Drag or tap empty ground"),j(),_===0&&I(h,_t("进屋","Enter"),()=>O(v),"enter"),(yt=tt.room)!=null&&yt.some(Boolean)){st.textContent+=_t(" · 拆除前请收起家具"," · Remove furniture before reclaiming");return}St("store",_t("拆回材料 ","Reclaim ")+rt,"+"+rt)}else{st.textContent=y;for(const[rt,[vt,,,Mt]]of Object.entries(zi)){if(vt!==_)continue;const Pt=St(rt,z(rt)+" · "+fi(Mt),z(rt)+" ✧ "+_t("已放置","Placed"));Pt.disabled=Mt.some((Ut,Ht)=>d.bag[Ht]<Ut)}}}function J(){var tt;if(a(g),g.clear(),M>=0){const St=d.plots[0][M],xt=new Le;g.add(xt),Rc(xt,St.id==="cottage"?"room":"tower");for(const yt of[-2,2])r(xt,16758384,1.7,1.68,.74).position.set(yt,1.68,-2.72);(tt=St.room)==null||tt.forEach((yt,rt)=>{if(!yt)return;const vt=new Le;if(g.add(vt),vt.position.set(yt.pos[0],0,yt.pos[1]),vt.rotation.y=(yt.angle||0)*Math.PI/4,vt.userData.handle=[0,rt],Rc(vt,yt.id),yt.id==="light"&&r(vt,16764800,1.6,1.2,.76),rt===v){const Mt=new le(new Ne(ki[yt.id][2],.025,6,32),new Ae({color:7929855}));Mt.rotation.x=Math.PI/2,Mt.position.y=.065,vt.add(Mt)}});return}let dt,W=null;const U=St=>(St.userData.plot=W,dt?(St.position.sub(dt.position),dt.add(St)):g.add(St),St),q=(...St)=>U(s(...St)),st=(St,xt,yt,rt,vt,Mt)=>U(n(new De(rt,rt*1.15,vt,10),Mt,St,xt,yt)),j=16763765;d.plots.forEach((St,xt)=>St.forEach((yt,rt)=>{const[vt,Mt]=Vi(d,xt,rt);dt=new Le,g.add(dt),dt.position.set(vt,0,Mt),dt.rotation.y=((yt==null?void 0:yt.angle)||0)*Math.PI/4,yt&&(dt.userData.handle=[xt,rt]),W=[xt,rt];const Pt=d.plots[xt][rt],Ut=xt===_&&rt===v;if((Ut||!Pt&&_===xt)&&(U(n(new Ne([.87,.53,.52][xt],Ut?.045:.015,5,32),Ut?8454143:j,vt,.09,Mt,!0)).rotation.x=Math.PI/2),!!Pt)if(xt===0){const Ht=Pt.id==="observatory",Xt=Ht?1.82:1.16;st(vt,Xt/2,Mt,.64,Xt,Ht?5334686:11693157);for(const Y of[.1,Xt])st(vt,Y,Mt,.71,.085,j);if(Ht)q(.71,3575219,vt,Xt,Mt).scale.y=1.03,U(n(new Ne(.53,.035,6,28),j,vt,Xt+.69,Mt,!0)).rotation.z=.5;else for(let Y=0;Y<3;Y++)U(n(new kn(1-.2*Y,.86,10),[4732788,8474777,13137308][Y],vt,Xt+.39+Y*.33,Mt));q(.095,j,vt,Xt+1.51,Mt,!0);const Wt=q(.3,j,vt,.38,Mt+.62,!0);Wt.scale.set(.8,1.55,.4),r(Wt,j,1.9,0,.8);for(const Y of[-.46,.46])q(.11,j,vt+Y,Xt-.29,Mt+.46,!0)}else if(xt===1){st(vt,.08,Mt,.44,.17,9918068);const Ht=un(Pt),Xt=Pt.id==="lily",Wt=Ht?.77:Pt.water?.52:.33;st(vt,Wt/2,Mt,.04,Wt,6344864);for(const Jt of[-1,1])q(.19,5952660,vt+Jt*.15,.28,Mt).scale.set(1,.4,.52);const Y=Xt?16756191:8584683;if(Ht)for(let Jt=0;Jt<6;Jt++){const te=Jt*Math.PI/3,At=q(.138,Y,vt+Math.cos(te)*.21,Wt+Math.sin(te)*.19,Mt,!0);At.scale.set(Xt?1.45:1,Xt?.72:1.55,.8),At.rotation.z=te}const _e=q(.14,Ht?j:Y,vt,Wt,Mt+.06,!0);Ht&&r(_e,Y,1.7,0,.8)}else{const Ht=Pt.id==="crystal";if(st(vt,.54,Mt,.045,1.08,j),q(.08,16764531,vt,.64,Mt+.16,!0).scale.set(.6,1.25,1.65),Pt.id==="chime"){st(vt,1.16,Mt,.39,.09,j);for(let Wt=-1;Wt<=1;Wt++)st(vt+Wt*.23,.85,Mt,.034,.65-.17*Math.abs(Wt),8519679)}else{const Wt=Ht?7728895:j,Y=U(n(Ht?new Me(.37):new Ke(.253,12,8),Wt,vt,1.13,Mt,!0));Y.scale.y=1.37,r(Y,Wt,2.25,0,.94)}}})),dt=null,W=null;for(const St of d.events)if(St.which===2&&(U(n(new Ne(.72,.032,6,40),j,0,1.19,0,!0)).rotation.x=1.2),St.which===1)for(let xt=0;xt<9;xt++)q(.044,16449400,Math.sin(xt*2.4)*1.94,.6+.54*Math.sin(xt),1.6+.5*Math.cos(xt),!0);w=d.plots[1].map(St=>+un(St)).join("")}D(),J();const mt=performance.now();function ut(dt){var st;const W=dt.intersectObjects(g.children,!0).find(j=>{var tt;return((tt=j.object.parent)==null?void 0:tt.userData.handle)||j.object.userData.plot});if(!W){if(!S()||!(M>=0?(st=d.plots[0][M].room)==null?void 0:st[v]:d.plots[_][v]))return;const tt=dt.ray.intersectPlane(new bn(new X(0,1,0),0),new X);if(!tt)return;const St=[tt.x,tt.z];if(!qi(d,_,v,St,M)){b(_t("这里没有足够的空间","Not enough space here"));return}K(xt=>{var rt;const yt=M>=0?(rt=xt.plots[0][M].room)==null?void 0:rt[v]:xt.plots[_][v];return!yt||!qi(xt,_,v,St,M)?!1:(yt.pos=St,!0)},_t("已移动","Moved"));return}const[U,q]=W.object.parent.userData.handle||W.object.userData.plot;if(A&&U===0)return O(q);A=!1,_=U,v=q,D(),J()}function Ct(){const dt=new Date().toDateString();if(!d.plots[0].some(Boolean)||d.daily===dt||!l().length)return;const W=l()[0].name,U=ws(q=>q.daily===dt||!q.plots[0].some(Boolean)?!1:(q.daily=dt,q.bag[1]++,q.bag[2]++,!0));U?(d=U,D(),b(tn(W)+_t("分享星果，送来今日礼物 · 月露 +1 · 星砂 +1"," shared star fruit. Daily gift · Dew +1 · Dust +1"))):U===!1&&b(N)}function at(dt,W){const U=Math.floor((dt-mt)/6e3)%4;if(U===3)return;const q=d.plots[U],st=q.flatMap((yt,rt)=>yt?[rt]:[]);if(!st.length)return;const j=st[(U===2?Math.floor(W/2):W)%st.length],[tt,St]=Vi(d,U,j),xt=(q[j].angle||0)*Math.PI/4;return U===0?[tt+Math.sin(xt)*1.1+(W%2?1:-1)*.42,.6,St+Math.cos(xt)*1.1]:[tt+(W%2?1:-1)*(.47+.2*Math.floor(W/2)),U===0?.62:1.3,St+(U===0?1.03:.35)]}function ft(dt,W){if(C.active||M>=0)return;const U=Math.floor(dt/1e3);if(U===x)return;x=U;const q=dt-mt,st=l().map(xt=>xt.name),j=Math.floor(q/6e3)%4;if(!W&&st.length&&q%6e3>1900&&j<3){const xt=d.plots[1].findIndex(yt=>yt&&!yt.tended&&!un(yt));if(j===1&&xt>=0&&K(yt=>dl(yt,1,xt,"tend"),tn(st[0])+_t("帮花圃浇了水。"," watered the garden.")),!d.events.some(yt=>yt.which===j)&&d.plots[j].some(yt=>yt&&(j!==1||un(yt)))&&(j!==2||st.length>=2)){const yt=Sr[j];K(rt=>Ku(rt,j,st),"✧ "+_t(yt[0],yt[1])+" · "+_t(yt[2],yt[3])+" +"+fi(yt[4]))}}w!==d.plots[1].map(xt=>+un(xt)).join("")&&(J(),D());const tt=h.querySelector("#growing"),St=d.plots[1][v];tt&&St&&!un(St)&&(tt.textContent=tt.textContent.replace(/\d+ s/,Math.ceil((St.due-Date.now())/1e3)+" s"))}return{target:at,update:ft,tap:ut,feast:Ct,drag:C,move(dt){C.move(dt,d)},refresh(dt){d=dt,D()},get editing(){return S()},get inside(){return M},get walking(){return A},get radius(){return wo(d)},get plots(){return d.plots},get cabin(){return d.plots[0][M]},walk(){A=!A,_=-1,D(),J()},blocked(dt,W){return d.plots[0].some((U,q)=>{if(!U)return!1;const[st,j]=Vi(d,0,q);return Math.hypot(dt-st,W-j)<.88})}}}function yo(i,t,e,n,s){let r=7;for(const p of i)r=r*31+p.charCodeAt(0)>>>0;const a=new Le;t.add(a);const o=new qt().setHSL(r%360/360,.83,.73),l=s.form;l&&o.lerp(new qt(l.color),.72);const c=new nn({color:o,emissive:o,emissiveIntensity:.47,roughness:.18}),u=new Ae({color:16770471}),f=new Ae({color:1188675}),h=new Ke(1,14,10);function m(p,x,w,M,A,S,g,y=h){const N=new le(y,p);return N.position.set(x,w,M),N.scale.set(A,S,g),a.add(N),N}m(c,0,0,0,.155,.142,.14);const _=[];for(const p of[-1,1])m(f,p*.054,0,.13,.013,.023,.012),_.push(m(u,p*.182,.035,-.022,.111,.035,.046)),/狐|猫|兔|狗|鹿/.test(i)&&(m(c,p*.095,.128,0,.062,/兔/.test(i)?.225:.124,.055,new kn(1,1,6)).rotation.z=-p*.24);m(u,0,.238,0,1,1,1,new Ne(.12,.009,6,26)).rotation.x=1.3;const v=new Le;if(a.add(v),l){const p=new Me(1);for(let x=0;x<6;x++){const w=x*Math.PI/3;if(l.id==="wind"){const M=x%2?1:-1,A=Math.floor(x/2);m(c,M*(.26-A*.025),.1-A*.06,-.04,.165-A*.02,.028,.03,p).rotation.z=M*(.65-A*.32)}else{const M=l.id==="bloom",A=m(x%2?u:c,Math.cos(w)*.19,M?.22:Math.sin(w)*.24,M?Math.sin(w)*.19:-.08,.04,M?.074:.038,.035,p);v.add(A)}}l.id==="moon"&&v.add(m(u,0,0,-.08,1,1,1,new Ne(.24,.007,5,32))),s.master&&m(u,0,.36,0,.05,.085,.05,p)}if(n(a,o,1.24,0,.67),!e)return a;const d=e.register(a,i);return d.spirit=!0,(p,x,w,M,A,S=1)=>{const g=S*(innerWidth<620?.48:1.28);a.position.set(p.x+g*Math.cos(x)-2.15*Math.sin(x),p.y+.36+.09*Math.sin(w*2),p.z-g*Math.sin(x)-2.15*Math.cos(x)),M&&a.position.lerp(A,.22),c.emissiveIntensity=M?1.2+.4*Math.sin(w*7):.47,v.rotation[(l==null?void 0:l.id)==="moon"?"z":"y"]=w*.7,a.rotation.y=x-S*.22,_.forEach((y,N)=>y.rotation.z=(N?1:-1)*(.45+.53*Math.sin(w*6)))}}function a_(i,t,e,n,s,r,a,o,l,c){const u=new ko,f=new qe(42,1,.1,80);u.background=new qt(1381440),u.fog=new Os(3154003,.036),u.add(new Qo(16772863,8939770,2));const h=new Br(16772016,2.3);h.position.set(-4,7,4),u.add(h);const m=(U,q,st,j,tt,St=!1)=>{const xt=new le(U,St?new Ae({color:q}):new nn({color:q}));return xt.position.set(st,j,tt),u.add(xt),xt},_=(U,q,st)=>m(new De(U,U*.92,.22,64),st,0,q,0),v=(U,q,st,j,tt,St)=>m(new Ke(U,20,12),q,st,j,tt,St),d=16766615;_(4.4,-.32,5720451),_(4.3,-.15,3372407);for(const U of[1.05,4.29])m(new Ne(U,.035,6,80),d,0,.01,0,!0).rotation.x=Math.PI/2;const p=[u.children[2],u.children[3],u.children[5]];_(1,.01,3775424);const x=v(1.12,16770748,0,3,-5,!0);e(x,d,7,0,.88);for(const U of[1.45,1.58])m(new Ne(U,.014,6,80),d,0,3,-5,!0);for(const U of u.children.slice(u.children.indexOf(x)))U.userData.celestial=!0;const w=n(u,950,9,8,16769195,.08);for(let U=0;U<13;U++){const q=U*.31-.3,st=Math.cos(q)*3.82,j=-Math.sin(q)*3.82,tt=.6+U*7%5*.19;m(new De(.045,.11,tt),7753847,st,tt/2,j),v(.55,U%2?9788065:3438978,st,tt,j).scale.y=1.3,v(.34,14323112,st-.28,tt+.32,j+.15)}const M=u.children.slice(u.children.indexOf(w)+1),A=v(.15,16756067,0,.65,0,!0);e(A,d,1.7,0,.95);for(let U=0;U<8;U++){const q=U*Math.PI/4,st=v(.15,16754887,.38*Math.sin(q),.29,.38*Math.cos(q));st.scale.set(.85,.45,1.85),st.rotation.order="YXZ",st.rotation.y=q,st.rotation.x=-.28}const S=new Or(new Me(.065),new Ae,160);u.add(S);for(let U=0;U<S.count;U++){const q=3.15+.88*Math.abs(Math.sin(U*7));S.setMatrixAt(U,new fe().makeTranslation(q*Math.cos(U*2.4),.1+.09*Math.sin(U),q*Math.sin(U*2.4))),S.setColorAt(U,new qt([16756703,16769689,9108462][U%3]))}const g=u.children.slice(2);p.push(S);const y=document.createElement("div");y.id="haven",y.innerHTML='<h2>✧　月湾家园　✧</h2><div></div><section style="position:static;transform:none"><p aria-live="polite"></p><button>召集</button><button>星契组队</button><button>下一组</button><button>回馆</button></section>',i.append(y);const[N,b,I,k]=y.querySelectorAll("button"),C=y.querySelector("p"),H=Gu(),O=Lc(H),F=[...new Set([...O,...Object.keys(H.friends).filter(U=>Gi(U,H).unlocked)])];let z=0,K=[],D=0;const J=U=>U.traverse(q=>{var st,j;q.isInstancedMesh&&q.dispose(),(st=q.geometry)==null||st.dispose(),(j=q.material)==null||j.dispose()});function mt(){for(const q of K)u.remove(q),J(q);K=F.slice(z,z+6).map(q=>{const st=yo(q,u,null,e,Gi(q,H));return st.name=q,st.scale.setScalar(2.3),st});const U=Aa(O,H);y.querySelector("div").textContent=F.length+" 位居民　"+(U?O.join(" × ")+" · "+U.rank:"轻触星灵，听听它的心事"),C.textContent=K.length?K.map(q=>q.name).join("　"):"在两场梦里结识同一位伙伴，积累 5 ♥ 后入住",I.hidden=F.length<=6,N.hidden=!K.length,Mr(y)}mt();const ut=r_({ui:y,note:C,world:u,make:m,orb:v,glow:e,dispose:J,ping:r,pets:()=>K}),Ct=i_({world:u,cam:f,ui:y,room:i,keys:o,joy:l,reset:c,garden:ut,sun:h,stars:w,still:s,terrain:g,rim:p,woods:M,moon:x,make:m,note:C}),at=n_({ui:y,garden:ut,world:u,names:F,ping:r,reset:c,still:s,note:C});I.onclick=()=>{z=z+6>=F.length?0:z+6,mt()},N.onclick=()=>{D=performance.now()+6500,r(784),C.textContent=K.map(U=>U.name).join("、")+"围在月泉边分享星果。",Mr(C),ut.feast()},b.onclick=()=>{a(),Hu()},k.onclick=a;const ft=new Eu,dt=new X;function W(U){return ft.setFromCamera(new It(U.clientX/innerWidth*2-1,1-U.clientY/innerHeight*2),f),ft}return{start(U){var q;ut.walking||(q=ut.drag)==null||q.start(W(U),ut.inside)},move(U,q,st,j){var tt;ut.walking?Ct.look(q,st):j>=6&&((tt=ut.move)==null||tt.call(ut,W(U)))},finish(U){var q;(q=ut.drag)==null||q.finish(U)},tap(U){if(ft.setFromCamera(new It(U.clientX/innerWidth*2-1,1-U.clientY/innerHeight*2),f),ut.editing&&ut.inside<0)return ut.tap(ft);const q=ft.intersectObjects(K,!0)[0];if(!q)return at.tap(ft)||ut.tap(ft);let st=q.object;for(;st.parent!==u;)st=st.parent;st.userData.happy=performance.now()+2e3,r(660);const j=K.find(St=>St!==st),tt=j&&Aa([st.name,j.name],H);C.textContent=tt!=null&&tt.count?st.name+"「和"+j.name+"一起走过 "+tt.count+" 场梦了。下次去"+tt.site+"吧！」":st.name+"「"+Gi(st.name,H).voice+"」",Mr(C),(ut.inside>=0||ut.walking)&&(C.textContent=tn(st.name)+" · "+Ct.activity(K.indexOf(st),performance.now())),j&&(j.userData.happy=performance.now()+1500)},frame(U){at.update(),at.active||ut.update(U,U<D),Ct.frame(U);const q=s?0:U*.001;A.position.y=.64+.08*Math.sin(q*2),A.scale.setScalar(U<D?1.8:1),w.rotation.y=q*.035,K.forEach((st,j)=>{const tt=U<D&&ut.inside<0,St=U<st.userData.happy,xt=j*6.283/K.length+1.57+q*.36,yt=(q+j*.28)%24,rt=yt>18&&!tt,vt=yt>11&&!rt&&!tt,Mt=rt?(j%2?2:-2)+(Math.floor(j/2)-1)*.55:vt?j%2?.57:-.57:Math.sin(xt)*(tt?1.28:2.32),Pt=rt?-.72+Math.floor(j/2)*.44:vt?1.7-Math.floor(j/2)*1.48:Math.cos(xt)*(tt?1.28:2),Ut=(rt?.42:1.02)+(St?.65:0)+Math.sin(q*(vt?6:2)+j)*.12,Ht=!tt&&(at.target(st.name,U)||Ct.routine(j,U)||ut.target(U,j));st.scale.setScalar(ut.inside>=0?1.57:2.3),Ht&&ut.inside>=0&&(Ht[0]=Ns.clamp(Ht[0],-2.6,2.6),Ht[2]=Ns.clamp(Ht[2],-2.6,2.6)),st.position.lerp(Ht?dt.set(Ht[0],Ht[1]+(St?.65:0)+Math.sin(q*2)*.08,Ht[2]):dt.set(Mt,Ut,Pt),s||!st.userData.ready?1:.055),st.userData.ready=!0,st.rotation.y=vt||tt?-Math.sign(Mt)*1.12:Math.sin(xt)*.36,Ht&&(st.rotation.y=j%2?-1:1),st.rotation.z=(Ht?Ht[1]<1:rt)?1.02:Math.sin(q*3+j)*.13}),t.render(u,f)},dispose(){at.dispose(),Ct.dispose(),J(u),y.remove()}}}function o_(i,t,e,n){const s=document.createElement("div");s.id="quest",s.innerHTML='<div class="chapter"></div><button id="journey"></button><div id="choice" hidden><button>Keep</button><button>Release</button></div><div id="reply" role="status"></div>',i.append(s);const[r,a,o,l]=s.children,c=document.createElement("div");c.id="seal";const u=document.createElement("div");c.append(u);for(const d of t.symbols){const p=document.createElement("button");p.textContent=d,p.onclick=()=>{t.rune(d,e),v()},c.append(p)}const f=document.createElement("button");f.id="cast",f.onclick=()=>{n(),t.cast(e),v()},l.before(c,f);const h=(d,p)=>{p=tn(p),d.textContent!==p&&(d.textContent=p)},m=document.createElement("div");m.id="conversation",m.setAttribute("role","dialog"),i.append(m),m.hidden=!0;let _=null;const v=()=>{var w,M,A;const d=t.talk.current;if(d!==_&&(_=d,m.hidden=!d,i.classList.toggle("talking",!!d),m.replaceChildren(),d)){n(),t.stop();const S=document.createElement("strong"),g=document.createElement("p");S.textContent="✧　"+d.name+(d.rank?"　"+d.rank:""),g.textContent=d.line,m.append(S,g),d.options.forEach(([y],N)=>{const b=document.createElement("button");b.textContent=y,b.onclick=()=>{t.talk.current===d&&(e(620+N*100),t.talk.choose(N),v())},m.append(b)}),Mr(m),m.scrollTop=0,m.querySelector("button").focus({preventScroll:!0})}if(d)return;const p=t.step;h(r,"✧ "+t.title+"　"+Math.min(t.index+1,t.steps.length)+" / "+t.steps.length);const x=t.talk.partner;if(f.hidden=!x||!p||t.nearby&&!t.locked||!t.locked&&t.guide,f.hidden||h(f,t.talk.pair?"♢ "+t.talk.pair.names.join(" × ")+" · "+(t.talk.pair.count>=3?"三术合一":t.talk.pair.name):"✧ "+t.talk.visitor+" · "+(t.locked?((w=x.form)==null?void 0:w.id)==="moon"?"月读解印":"点亮一纹":((M=x.form)==null?void 0:M.id)==="wind"?"乘风追踪":((A=x.form)==null?void 0:A.id)==="bloom"?"花域寻踪":"星术引路")),c.hidden=!t.locked,t.locked&&h(u,"Tap in order　"+t.code.map((S,g)=>g<t.progress?"✓":S).join("  ")),a.hidden=!p||t.locked,o.hidden=!!p||!!t.answer,p){const S=p.prompt;h(a,t.nearby?"✦ "+S+" · Act":t.guide?"Stop · "+S:"Go to "+p.label+"　"+t.distance),a.classList.toggle("ready",t.nearby)}h(l,t.message||(!p&&!t.answer?"Where should the starlight go?":"")),s.hidden=!!t.answer&&!t.message};return a.onclick=()=>{n(),t.act(e),v()},o.children[0].onclick=()=>{t.finish("keep",e),v()},o.children[1].onclick=()=>{t.finish("release",e),v()},{update:v,activate:()=>{a.hidden||a.click()}}}const l_=/小魔女|魔法师|巫师|女巫|星术师|王子|公主|女王|国王|小精灵|精灵|旅人|探险家|水手|妈妈|爸爸|奶奶|爷爷|朋友|同学|姐姐|妹妹|哥哥|弟弟|陌生人|小女孩|小男孩|老师|外婆|外公|伙伴|小孩|孩子/g,c_=/[黑白橙橘金灰]?(?:色的?|小)?(?:狐狸|猫咪|猫(?!头鹰)|狗狗|狗|兔子|兔)/g,u_=/猫头鹰|夜枭|白鹿|小鹿|梅花鹿|鹿|鲸鱼|鲸|海豚/g,f_=/跳舞|起舞|旋转|挥手|招手|奔跑|跑步|追赶|追逐|逃跑|跳跃|蹦跳|跳起来|鞠躬|低头|哭泣|哭了|睡着|睡觉|打盹|躲藏|带路|跟随|点头|唱歌|飞翔|飞舞|飞行|飞起来/g,h_=/(?:没有|并没有|并未|并不|不会|没|别|不再|从未|不是|不想|不敢|无法|不能|不)(?:一只|一个|在|再|任何|看到|看见|正在|了|地)*$/,bo=i=>{var t;return((t=i.match(/猫头鹰|狐狸|猫|狗|兔|鹿|鲸|海豚/))==null?void 0:t[0])||i};function d_(i){var v,d;const t=i.replace(/(?:没有|没|并无|不存在|未曾)(?:看见|看到|遇到|遇见|出现)?(?:一只|一个|任何|了)?(?:猫头鹰|白鹿|小鹿|鹿|白狐狸|狐狸|小猫|猫|狗|兔子|鲸鱼|灯塔|城堡|木屋|神社|下雨|下雪|妈妈|爸爸|妹妹|哥哥)/g,""),e=[...new Set(t.match(l_)||[])].slice(0,4),n=[...new Set(t.match(c_)||[])].slice(0,3),s=[...e,...n,...t.match(u_)||[]].sort((p,x)=>x.length-p.length),r=new RegExp([...s,"我们","我","她","他","它"].join("|"),"g"),a=new Map;let o=[],l,c;for(const p of t.split(/[，。！？、；,!?\n]|然后|接着|后来|最后|随后/)){const x=[...p.matchAll(r),...p.matchAll(f_)].sort((M,A)=>M.index-A.index);let w=-1;for(const M of x){const A=M[0],S=p.slice(0,M.index);if(!h_.test(S))if(s.includes(A)||/^(我|我们|他|她|它)$/.test(A)){let g=A;if(A==="它"&&(g=c),(A==="他"||A==="她")&&(g=l),e.includes(g)?l=g:s.includes(g)&&(c=g),A==="我们"){o=e;continue}if(!g)continue;o=w>=0&&/^(和|与|跟|还有)$/.test(p.slice(w,M.index))?[...o,g]:[g],w=M.index+A.length}else for(const g of o){if(g==="我")continue;const y=bo(g);a.has(y)||a.set(y,[]),a.get(y).push(A)}}}const u=/丢失|遗失|弄丢|丢了|找不到|寻找|找回|搜寻|藏着|藏起/.test(t),f=/迷路|受伤|走散|被困|害怕|哭泣|救出|救了|救下/.test(t),h=(v=t.match(/钥匙|项链|花束|戒指|贝壳|羽毛|信封|[一封]信(?!号)|宝石|星星|月亮|灯笼|提灯|愿灯|水晶|铃铛|蝴蝶|花瓣/))==null?void 0:v[0],m=h!=null&&h.endsWith("信")?"信笺":h||(f?"暖光":"星砂"),_=(d=t.match(/(?:交给|还给|送给|递给|送到|给了)(?:了)?([^，。！？]{1,12})/))==null?void 0:d[1];return{text:t,people:e,animals:n,actions:a,action:p=>{var x;return((x=a.get(bo(p)))==null?void 0:x.join(" "))||""},lost:u,rescue:f,item:m,gift:h,recipient:_}}const wa={星角鹿:/白鹿|小鹿|鹿/,月光猫头鹰:/猫头鹰|夜枭/,星鲸:/鲸鱼|鲸|海豚|鱼/,朱砂鸟居:/神社|鸟居|古寺|寺庙|樱花/,引航灯塔:/灯塔|海岸|海边|海岛|航海/,松林小屋:/木屋|雪夜|雪村|小屋|山村|风车/,星塔:/城堡|宫殿|塔楼|城市|小镇/,愿灯:/提灯|灯笼|愿灯|一盏/,星瓶:/星瓶|花瓶|魔法瓶/};function p_(i,t,e){var v,d;const{text:n,item:s,lost:r,rescue:a,recipient:o}=i,l=[],c=[],u=new Set;for(const p of t){const{name:x}=p;if(u.has(x))continue;u.add(x);const w=n.search(wa[x]||x);if(w<0)continue;const M=/鸟居|灯塔|小屋|星塔|愿灯|星瓶/.test(x),A=x==="松林小屋"?((v=n.match(/小屋|木屋|风车/))==null?void 0:v[0])||"木屋":x==="引航灯塔"?"灯塔":x==="朱砂鸟居"?n.includes("神社")?"神社":"鸟居":wa[x]?n.match(wa[x])[0]:x,S=i.action(x),g=M?/灯|塔/.test(x)?"点亮":A==="风车"?"转动":/小屋/.test(x)?"敲门":"唤醒":a?"安抚":/睡/.test(S)?"轻唤":/跳舞|起舞/.test(S)?"共舞":/挥手|招手/.test(S)?"挥手":"结伴",y={at:w,target:p,label:A,verb:g,kind:M?"place":"meet"};(M?c:l).push(y)}l.sort((p,x)=>p.at-x.at),c.sort((p,x)=>p.at-x.at);const f=o&&l.find(p=>o.includes(p.label)||o.includes(bo(p.label))),h=l.filter(p=>p!==f).slice(0,2),m={kind:"collect",label:s,verb:r?"找回":"拾取",at:i.gift?n.indexOf(i.gift):1/0};if(h.push(m),c.length&&h.push(...c.slice(0,2)),h.sort((p,x)=>p.at-x.at),a&&c.length&&l.length&&!f){const p=c[c.length-1],x=h.indexOf(p);x>=0&&h.splice(x,1),h.push({...p,verb:"护送至"})}f?h.push({...f,kind:"give",verb:"交给"}):r&&l.length&&!a&&h.push({...l[0],kind:"give",verb:"归还"}),(h.length===1||s==="钥匙"||e||/穿过|追逐|带路|跟着|逃离/.test(n))&&h.splice(h.at(-1).kind==="give"?h.length-1:h.length,0,{kind:"cross",label:e?"云上星环":"回声之门",verb:s==="钥匙"?"解锁":"穿过"});const _=f?s+"的归途":a?"迷途相遇":r?"失落的"+s:e?"逐风之旅":c.length?c[0].label+"之约":l.length?l[0].label+"的邀请":"拾光之旅";for(const p of h){const{verb:x,label:w}=p;p.prompt={归还:"把"+s+"还给"+w,共舞:"与"+w+"共舞",结伴:"邀请"+w+"同行",挥手:"向"+w+"挥手",敲门:"敲响"+w+"的门",护送至:"护送"+((d=l[0])==null?void 0:d.label)+"到"+w}[x]||x+w}return{title:_,steps:h}}function m_(i,t,e){var z,K;const{text:n,item:s}=t,a=((z=e.find(D=>D.kind==="place"))==null?void 0:z.label)||(/海|鲸/.test(n)?"潮汐深处":/森林|树/.test(n)?"林间":"夜空"),[o,l,c]=/雪|冬/.test(n)?["雪中火种","积雪下面，有一团火一直没有熄灭。","❄"]:/海|船|鲸/.test(n)?["潮汐贝壳","退潮的时候，有只贝壳叫了你的名字。","≈"]:/花|神社|鹿/.test(n)?["月下花种","有一颗种子只在月光下发芽。","❀"]:["迷途星核","有颗星星一直找不到回家的路。","✦"],u=((K=e.find(D=>D.kind==="meet"||D.kind==="give"))==null?void 0:K.label)||"守梦人";function f(D){return/狐/.test(D)?"嘘，听听我尾巴上的铃声。":/鹿/.test(D)?"我角上的光，能照见藏起来的路。":/猫头鹰/.test(D)?"咕，我在树梢看见了另一条路。":/猫/.test(D)?"喵，月亮把秘密藏在了爪印里。":/狗/.test(D)?"汪！我闻到一条熟悉的小路。":/兔/.test(D)?"我的耳朵听见了地下的回声。":/鲸/.test(D)?"跟着我的歌声，别怕深水。":/奶奶|外婆|妈妈/.test(D)?"慢些走，我还记得你小时候的愿望。":/妹妹|弟弟/.test(D)?"你终于来了！我想给你看个秘密。":"我在"+a+"等你很久了。"}const h=t.rescue?"我一路走到这里，却找不到回去的路。":t.lost?"我知道"+s+"掉在哪里了。":/伤心|难过|孤独|哭/.test(n)?"你不用一个人走完这段路。":"你也听见那阵回声了吗？",m=e.find(D=>["meet","give"].includes(D.kind))||e[0],_=[],v=new Set,d=Vu(i),p=d?Aa(Lc()):null,x=e.filter(D=>D.kind==="meet"||D.kind==="give").map(D=>D.label).find(D=>{var J;return(J=qr(i,D))==null?void 0:J.memories.some(mt=>mt.id!==i.id)}),w=d||x,M=w&&qr(i,w),A=M==null?void 0:M.memories.find(D=>D.id!==i.id),S=d?M:null,g=S==null?void 0:S.form,y=d&&A;function N(D,J){const mt=qr(i,D);return mt?mt.line+" "+J:J}let b="direct",I=null;function k(D,J,mt){const ut=Gi(D);I={name:D,line:J,options:mt,rank:i.id==="SKY"||D==="守梦人"?"":ut.rank+" ♥ "+ut.score}}function C(D,J){const mt=D.label;if(D===m)k(u,N(u,f(u)+h),[["一起继续走",J],["问起另一条路",()=>{k(u,l+" 如果绕道去找它，你愿意吗？",[["去找"+o,()=>{b="detour",e.splice(e.indexOf(D)+1,0,{kind:"secret",label:o,verb:"探查",prompt:"探查"+o}),J()}],["先完成约定",J]])}]]),A&&I.options.push([y?"✦ 与"+w+"缔结星契":"✧ 追寻"+w+"的旧梦",()=>{k(w,M.line+" 那场梦留下了一盏灯。我们把它带来吧。",[["接起两场梦",()=>{b=y?"pact":"memory",e.splice(e.indexOf(D)+1,0,{kind:"beacon",label:"旧梦之灯",prompt:"唤回《"+A.title+"》",memory:!0}),J()}],["留在此刻",J]])}]),g&&I.options.push(["✦ "+w+" · "+g.site,()=>{e.splice(e.indexOf(D)+1,0,{kind:"beacon",trial:!0,label:g.site,prompt:"与"+w+"探查"+g.site}),J()}]),p!=null&&p.count&&I.options.push(["♢ 双人秘境 · "+p.site,()=>{e.splice(e.indexOf(D)+1,0,{kind:"beacon",duo:!0,label:p.site,prompt:p.action}),J()}]);else if(D.duo)k(d,p.line,[["听听"+p.names[1]+"的想法",()=>k(p.names[1],p.reply,[[p.action,()=>{b="duet",J()}],["留待下次",J]])]]);else if(D.trial){const ut=()=>k(w,S.voice+" 《"+A.title+"》的光落在这里。"+g.story,[[g.answers[0],()=>{b="trial",J()}],[g.answers[1],()=>k(w,"光慢慢暗了下去。要不要再试一次？",[["再试一次",ut],["让它安睡",J]])]]);ut()}else if(D.memory)k(w,(A.gift?"你送的"+A.gift:"那束星光")+"还在。要把它带到下一场梦吗？",[["一起守护它",J],["把光送回过去",()=>{b=y?"homecoming":"echo",J()}]]);else if(D.kind==="secret")k(u,"它在你手心里发亮。你想把这点光留给谁？",[["送给"+u,()=>{b="bond",_s(i,u,"gift",o),J()}],["让它照亮"+a,()=>{b="beacon",e.splice(e.indexOf(D)+1,0,{kind:"beacon",label:"许愿台",prompt:"在许愿台点灯"}),J()}]]);else if(D.kind==="meet"||D.kind==="give"){const ut=D.kind==="give";k(mt,ut?"这是给我的"+s+"吗？我还以为再也见不到它了。":f(mt)+"要我陪你走一段吗？",[[ut?"把它交给你":"请跟我来",J],["说起"+u,()=>k(mt,(b==="bond"?"我认得那束光。":"原来你们遇见了。")+"我会在这里留一盏灯。",[["点亮约定之灯",()=>{e.splice(e.indexOf(D)+1,0,{kind:"beacon",label:"约定之灯",prompt:"点亮约定之灯"}),J()}]])]])}else J()}function H(D,J){I||k(D,N(D,f(D)),[["下一步去哪儿？",()=>k(D,J?"去找"+J.label+"吧。青色星芒会指路。":"你的故事已经走到尽头，下次也许会不同。",[["谢谢你",()=>{}]])],["晚点见",()=>{}]])}function O(D){const J=I==null?void 0:I.options[D];if(!J)return;const mt=Xu(I.name);_s(i,mt,"choice",J[0]),I.main&&v.add(mt),I.main&&_.push(I.name+" · "+J[0]),I=null,J[1]()}function F(D){if(b==="duet")return{named:p.ends[D?0:1],ending:p.names.join("和")+"在"+p.site+"一同"+p.action+"。"+(D?"你把这段回忆带回了伙伴家园。":"它化作星光，为后来的人指路。"),choices:_.slice()};if(b==="trial")return{named:(S.master?"星耀 · ":"")+g.ending[D?0:1],ending:w+"与你唤醒了"+g.site+"。"+g.result[D?0:1]+(S.master?" 从此，两场梦之间多了一扇只有你们能打开的星门。":""),choices:_.slice()};if(A&&["memory","pact","homecoming","echo"].includes(b))return{named:{memory:["昨日来信","隔梦相望"],echo:["回声邮局","逆流的星"],pact:["双梦守望者","并翼星河"],homecoming:["归途灯塔","穿梦信使"]}[b][D?0:1],ending:w+(["homecoming","echo"].includes(b)?"把灯送回了《"+A.title+"》。":"把《"+A.title+"》的灯带到了这里。")+(D?"两场梦在瓶中相连。":"天上多了一道星桥。"),choices:_.slice(),source:A.id};const J=b==="bond"?D?"掌心的约定":"两颗同行星":b==="beacon"?D?"不灭的灯":"星河归途":D?"瓶底留光":"夜空来信",mt=b==="bond"?u+"收下了"+o+"，"+(D?"把一半光藏进了你的口袋。":"你们的影子化作并肩的双星。"):b==="beacon"?a+(D?"从此有了一盏永不熄灭的灯。":"亮起了一条通向银河的小路。"):u+(D?"在瓶底留下一枚印记。":"抬头看着光点飞回星空。");return{named:J,ending:mt,choices:_.slice()}}return{visitor:d,pair:p,partner:S,complete(D){var mt;const J=[];if(d&&v.add(d),p){v.add(p.names[1]);const ut=Wu(p,i);J.push(ut?"双人同行 "+ut+" 场 · "+p.site:"小队羁绊未保存")}for(const ut of v){if(ut==="守梦人"||i.id==="SKY")continue;if(!_s(i,ut,"finish",D.named)){J.push("羁绊未保存");continue}const Ct=Gi(ut);J.push(ut+" ♥ "+Ct.score+(Ct.unlocked?ut===d||ut===(p==null?void 0:p.names[1])?" · "+Ct.stage+(((mt=Ct.form)==null?void 0:mt.name)||""):" · 可邀请同行":""))}return J.join("　")},get current(){return I},get branch(){return b},sign:c,begin(D,J){C(D,J),I&&D!==m&&["give","meet"].includes(D.kind)&&(I.line=N(I.name,I.line)),I&&(I.main=!0)},chat:H,choose(D){const J=I==null?void 0:I.main;O(D),J&&I&&(I.main=!0)},ending:F}}const ps=Math.PI*2;function g_({d:i,story:t,art:e,scene:n,group:s,put:r,shape:a,glow:o,sparks:l,heights:c,flying:u,gold:f,white:h,burst:m}){const{title:_,steps:v}=p_(t,e.targets,u),d=m_(i,t,v),p=d.visitor?yo(d.visitor,n,e,o,d.partner):null,x=d.pair,w=x==null?void 0:x.names[1],M=w&&Gi(w),A=w&&yo(w,n,e,o,M),S=($,ht)=>{var B,V,T;return((V=(B=d.partner)==null?void 0:B.form)==null?void 0:V.id)===$||((T=M==null?void 0:M.form)==null?void 0:T.id)===$||(x==null?void 0:x.index)===ht||(x==null?void 0:x.count)>=3},g=S("wind",0),y=S("moon",1),N=S("bloom",2);let b=null;function I($){if(!(!p||!Y()||d.current)){if(b=Y(),_s(i,d.visitor,"skill",!0),w&&_s(i,w,"skill",!0),$(880),At){const ht=y?Jt.length:1;for(let B=0;B<ht&&At;B++)zt(Jt[te],$);return}Ht=!yt,vt=x?x.names.join(" × ")+" · "+x.name+" · "+(x.count>=3?"三术合一":x.power):d.visitor+"「"+d.partner.voice+"」",Mt=Pt+2300}}const k=new Ae({color:8911615}),C=s(n),H=s(n),O=s(n),F=($,ht,B,V)=>r($,new le(new Ne(ht,B,6,40),V)),z=new Me(1),K=new Vn,{item:D}=t;if(D==="钥匙"){F(C,.16,.037,f).position.y=.2,a(C,K,f,0,-.16,0,.052,.46,.052);for(const $ of[-.34,-.21])a(C,K,f,.078,$,0,.15,.044,.052);C.rotation.z=-.54}else if(/信/.test(D)){a(C,K,h,0,0,0,.65,.4,.06);for(const $ of[-1,1])a(C,K,f,$*.152,.082,.04,.364,.019,.014).rotation.z=$*.58;a(C,z,k,0,0,.06,.091)}else if(/星|光|砂/.test(D))for(let $=0;$<5;$++){const ht=ps*$/5;a(C,z,f,.149*Math.sin(ht),.149*Math.cos(ht),0,.14,.24,.116).rotation.z=-ht}else if(/花|蝶|贝壳|羽毛/.test(D)){const $=new Ae({color:16759271});for(let ht=0;ht<7;ht++){const B=ps*ht/7;a(C,z,$,.15*Math.sin(B),.15*Math.cos(B),0,.109,.192,.074).rotation.z=-B}a(C,z,f,0,0,.07,.133)}else F(C,.31,.019,f),a(C,z,k,0,0,0,.18,.28,.18);o(C,5372666,1.83,0,.94),F(H,1.46,.037,k),F(H,1.56,.018,f);for(let $=0;$<10;$++){const ht=ps*$/10;a(H,z,h,Math.sin(ht)*1.51,Math.cos(ht)*1.51,0,.064,.143,.064).rotation.z=-ht}const J=a(O,z,k,0,.35,0,.12,.24,.12);o(O,6160375,1.4,.35,.91),F(O,.42,.017,k).rotation.x=Math.PI/2;let mt=123;for(const $ of i.id+i.text)mt=Math.imul(mt,31)+$.codePointAt(0)>>>0;const ut=()=>(mt=Math.imul(mt,1664525)+1013904223>>>0)/4294967296,Ct=l(n,165,2.25,4.5,10027007,.14,ut);Ct.visible=!1;const at=ut()>.5?1:-1;C.position.set(at*(1.1+ut()*1.45),0,-3-ut()*5),H.position.set(-at*(1.3+ut()*1.3),0,-8-ut()*4),H.rotation.y=at*.22;const ft=($,ht)=>u?ht:c($.x,$.z)+1.42,dt=ft(C.position,6+ut()*3);H.position.y=ft(H.position,8+ut()*4);const W=s(n),U=s(W),q=new Ae({color:16750543});for(let $=0;$<8;$++){const ht=$*ps/8;a(U,z,$%2?q:f,.27*Math.sin(ht),.27*Math.cos(ht),0,.125,.29,.093).rotation.z=-ht}o(U,16751324,2.5,0,.89);const st=s(W);F(st,.39,.024,f),a(st,z,h,0,0,0,.22,.46,.22),o(st,16764528,3,0,.93);const j=new X,tt=new X,St=new X;let xt=0,yt=!1,rt="",vt="",Mt=0,Pt=0,Ut,Ht=!1,Xt=0;const Wt=new X,Y=()=>v[xt],_e=["☾","✦","❀"],Jt=Array.from({length:3},()=>_e[Math.floor(ut()*3)]);let te=0,At=!1;const he=s(H);F(he,.62,.043,f),a(he,new Ke(.174,20,12),f,0,.12,0,1),a(he,K,f,0,-.11,0,.16,.41,.13),he.visible=D==="钥匙";function zt($,ht){if(!(!At||!yt)){if($!==Jt[te]){if(N&&b===Y()){vt="花冠护住了已点亮的星纹",Mt=Pt+1800,ht(440);return}te=0,vt="星纹熄灭了，按顺序再试一次",Mt=Pt+1600,ht(262);return}te++,ht(540+te*112),vt="",Mt=0,te===Jt.length&&(At=!1,he.visible=!1,Yt(ht))}}function Yt($){const ht=Y();if(!(!ht||d.current)){if(!yt){Ht=!Ht;return}if(Ht=!1,ht.kind==="cross"&&D==="钥匙"&&te<Jt.length){At=!0,vt="",Mt=0;return}d.begin(ht,()=>L(ht,$))}}function L($,ht){const B=$.target;B&&(B.reaction=Pt+2250),$.kind==="meet"?(Ut&&Ut!==B&&(Ut.arrived=Wt.clone()),Ut=B,Wt.copy(B.p.position),vt=$.verb==="安抚"?$.label+"放松下来，跟上了你":$.label+"回应了你，与你同行"):$.kind==="secret"?(vt=d.branch==="bond"?"伙伴接住了光，身边亮起一圈星尘。":"远处浮现了一座许愿台。",Ut&&d.branch==="bond"&&o(Ut.p,16751057,2.8,1,.85)):$.kind==="beacon"?(vt="暖光穿过了整片夜空。",o(n,16758872,8,0,.9).position.copy(j)):$.kind==="give"?(vt=$.label+"接过了"+D+"，向你点头",Ut===B&&(Ut=null)):$.kind==="collect"?vt="你拾起了"+D:$.kind==="cross"?vt="门后传来你自己的回声":(vt=$.verb==="护送至"?"暖光照亮了归途，伙伴平安到家了":$.label+"亮起了引路的光",$.verb==="护送至"&&Ut&&(Ut.arrived=j.clone(),Ut.arrived.z+=1.45,Ut=null)),m(j,Pt),ht(550+xt*82),Mt=Pt+2100,yt=!1,xt++,W.visible=O.visible=C.visible=H.visible=!1}function E($,ht){if(rt||Y())return;rt=$==="keep"?"收藏":"放飞";const B={title:_,answer:rt,...d.ending($==="keep"),route:v.map(et=>et.prompt)},{ending:V}=B;function T(et){const P=et.endings||[et.adventure].filter(Boolean);et.endings=[B,...P.filter(Z=>(Z.named||Z.answer)!==B.named)],et.adventure=B}T(i);let G=!1;try{const et="dream.v1."+i.id,P=localStorage.getItem(et);if(P){const Z=JSON.parse(P);Z.text===i.text&&(T(Z),i.endings=Z.endings,localStorage.setItem(et,JSON.stringify(Z)),G=!0)}}catch{}vt=[Ca(i,"end"),V+(G?" 已写入档案 ":"")+d.complete(B)].filter(Boolean).join("　"),Mt=Pt+6500,Xt=Pt,ht(1174),Ct.position.copy(tt),Ct.position.y-=1.3,Ct.visible=!0}function nt($,ht,B,V){Pt=B,A==null||A(ht,V,$,!!Y()&&b===Y(),j,-1),p==null||p(ht,V,$,!!Y()&&b===Y(),j),tt.copy(ht);const T=Y();for(const ot of e.targets)if(ot.arrived){const{x:wt,z:Et}=ot.arrived;ot.p.position.set(wt,c(wt,Et),Et),ot.p.rotation.y=.12*Math.sin($)}if(Ut&&(T==null?void 0:T.kind)==="give"&&T.target===Ut&&(Ut.arrived=Wt.clone(),Ut=null),Ut){const ot=innerWidth<600,wt=ot?.75:1.1,Et=ot?3.6:2.4,Ot=St.set(ht.x-wt*Math.cos(V)-Et*Math.sin(V),0,ht.z+wt*Math.sin(V)-Et*Math.cos(V)),pt=$>0,Bt=pt?Math.min(1,(B-(Ut.last||B))*.004):1;Ut.last=B,Wt.lerp(Ot,Bt);const Tt=Ut.p,Rt=/鲸|猫头鹰/.test(Ut.name);Tt.position.set(Wt.x,(u?ht.y-(Rt?-.32:1.08):c(Wt.x,Wt.z)+(Rt?2.24:0))+(pt?.08*Math.abs(Math.sin($*6)):0),Wt.z),Tt.rotation.y=V+.34*Math.sin($*2),Rt&&/鲸/.test(Ut.name)&&Tt.scale.setScalar(.37)}if(Ct.visible){const ot=(B-Xt)/4400;Ct.rotation.y=$*.85,Ct.material.opacity=Math.max(0,1-ot),rt==="放飞"&&$?Ct.position.y=tt.y-1.3+5*ot:Ct.scale.setScalar(1-.68*Math.min(ot,1)),ot>=1&&(Ct.visible=!1)}if(O.visible=!!T,C.visible=(T==null?void 0:T.kind)==="collect",H.visible=(T==null?void 0:T.kind)==="cross",W.visible=(T==null?void 0:T.kind)==="secret"||(T==null?void 0:T.kind)==="beacon",!T)return;if(W.visible){const ot=T.kind==="secret";U.visible=ot,st.visible=!ot,W.position.set(ot?-at*4:at*5,0,ot?6:-5),W.position.y=ft(W.position,ot?7:5)+.13*Math.sin($*2),W.rotation.y=Math.atan2(ht.x-W.position.x,ht.z-W.position.z),U.rotation.z=$*.55,j.copy(W.position)}else if(C.visible)C.position.y=dt+.15*Math.sin($*1.8),C.rotation.y=.76*Math.sin($),j.copy(C.position);else if(H.visible)j.copy(H.position);else{const ot=T.target;j.copy(ot.p.position),T.kind==="place"?(j.y=ft(j,4.8),/星塔|灯塔|小屋/.test(ot.name)&&(j.z+=2.3)):/鲸|猫头鹰/.test(ot.name)||(j.y+=1.25)}O.position.copy(j),O.position.y+=T.kind==="cross"?1.86:C.visible?.66:.95,J.position.y=.35+.11*Math.sin($*3),O.rotation.y=$;const G=j.x-ht.x,et=j.z-ht.z,P=Math.hypot(G,et,u?j.y-ht.y:0);yt=P<bt.stopDistance+.46,H.visible&&D==="钥匙"&&(H.rotation.y=Math.atan2(-G,-et)),yt?Ht=!1:At=!1;const Z=Math.atan2(G,-et)+V,it="↑↗→↘↓↙←↖"[(Math.round(Z*8/ps)%8+8)%8];bt.distance=it+" "+Math.ceil(P)+" m"}const bt={talk:d,frameSpeaker($){var et,P;O.visible=!1;const ht=(et=d.current)==null?void 0:et.name,B=e.targets.find(Z=>Z.name===ht)||((P=v.find(Z=>Z.label===ht))==null?void 0:P.target);if(!B)return;const V=B.p.position.clone();V.y+=B.spirit||/猫头鹰|鲸/.test(B.name)?0:/鹿/.test(B.name)?1.35:/猫|狗|兔|狐/.test(B.name)?1.05:1.35;const T=B.spirit?1.15:/鲸/.test(B.name)?6:$.aspect<.7?2.9:2.45,G=/鲸/.test(B.name)?new X().subVectors($.position,V):new X(0,0,1).applyQuaternion(B.p.quaternion);G.y=0,G.lengthSq()<.001&&(G.z=1),G.setLength(T),$.position.copy(V).add(G),$.position.y+=.24,V.y-=T*.13,$.lookAt(V)},cast:I,get boost(){return Ht&&b===Y()?g?(x==null?void 0:x.index)===0||(x==null?void 0:x.count)>=3?3:2:1.35:1},get stopDistance(){var $,ht;return N&&b===Y()&&(($=Y())==null?void 0:$.kind)!=="cross"?4:((ht=Y())==null?void 0:ht.kind)==="cross"?D==="钥匙"?3.65:.65:2},title:_,steps:v,code:Jt,symbols:_e,rune:zt,get locked(){return At},get progress(){return te},update:nt,act:Yt,finish:E,get destination(){return Ht?j:null},get guide(){return Ht},stop(){Ht=!1},get nearby(){return yt},get step(){return Y()},get index(){return xt},get answer(){return rt},get message(){return Pt<Mt?vt:""}};return bt}const Ta=Math.PI*2;function __({scene:i,group:t,shape:e,ball:n,box:s,cone:r,ink:a,gold:o,white:l,heights:c,material:u,lit:f,glow:h,moving:m,rng:_,text:v,art:d,compact:p,batch:x,flying:w}){const M=C=>C.test(v),A=u(8009282),S=u(12987942),g=u(16772561),y=u(2184310),N=(C,H)=>t(i,C,c(C,H),H),b=(C,H,O,F,z,K,D,J)=>e(C,s,H,O,F,z,K,D,J),I=(C,H,O,F,z)=>{const K=new X(...O),D=new X(...F),J=D.clone().sub(K),mt=K.lerp(D,.5);e(C,new De(.64,1,1,7),H,mt.x,mt.y,mt.z,z,J.length(),z).quaternion.setFromUnitVectors(new X(0,1,0),J.normalize())},k=M(/狐狸|猫咪|小狗|兔子/)?1.65:0;if(M(/鹿/)){const C=N(k,-1.45),H=d.register(C,"星角鹿"),O=u(M(/白鹿|雪鹿/)?16773858:13138759);e(C,n,O,0,.88,0,.34,.38,.61),e(C,n,O,0,1.19,.33,.235,.47,.233).rotation.x=.27;const F=t(C,0,1.57,.46);e(F,n,O,0,0,0,.33,.32,.34),e(F,n,g,0,-.108,.235,.207,.154,.183),e(F,n,a,0,-.066,.402,.076,.048,.04);for(const z of[-1,1]){e(F,n,O,z*.353,.154,0,.091,.205,.081).rotation.z=-z*.86,e(F,n,a,z*.168,.024,.282,.047,.067,.035),e(F,n,l,z*.16,.045,.31,.014);for(const J of[-.33,.31])I(C,O,[.16*z,.07,J],[.196*z,.88,J],.069),e(C,n,a,z*.16,.066,J,.075,.071,.09);for(let J=0;J<5;J++)e(C,n,l,z*(.25+.056*Math.sin(J*.79)),1+J%2*.081,J*.122-.26,.03);const K=[[z*.13,.2,0],[z*.23,.51,-.06],[z*.45,.68,-.1],[z*.52,.88,-.08]];for(let J=1;J<K.length;J++)I(F,o,K[J-1],K[J],.046-J*.006);I(F,o,K[1],[z*.17,.76,-.1],.023),I(F,o,K[2],[z*.36,.93,-.08],.021);const D=e(F,new Me(.048),o,...K[3],1,1.53,1);h(D,16761975,.61,0,.83)}m.push(z=>{C.rotation.y=-.42+.18*Math.sin(z),F.rotation.x=Math.sin(z*.82)*.11+H.energy*.48,F.rotation.z=.09*Math.sin(z*1.44),w&&(C.position.y=4+.2*Math.sin(z))})}if(M(/猫头鹰|夜枭/)){const C=t(i),H=d.register(C,"月光猫头鹰");e(C,n,A,0,0,0,.34,.435,.28),e(C,n,g,0,-.12,.1,.26,.29,.22);for(const O of[-1,1]){e(C,r,A,O*.205,.374,0,.139,.228,.13).rotation.z=-O*.33;for(const[z,K,D]of[[g,.194,.184],[o,.312,.109],[a,.365,.084],[l,.44,.019]])e(C,n,z,O*.14,.119,K,D);const F=t(C,O*.263,.022,0);for(let z=0;z<4;z++)e(F,n,z%2?y:A,O*(.21+z*.037),.04-z*.064,0,.288,.076,.08);m.push(z=>F.rotation.z=O*Math.sin(z*5)*.54)}e(C,r,o,0,.005,.366,.057,.152,.058).rotation.x=-2.93,m.push(O=>C.position.set(1+.58*Math.sin(O*.73),(w?5.6:2.14)+.21*Math.cos(O*1.5)+H.energy,-1.36))}if(M(/神社|鸟居|古寺|寺庙|樱花/)){const C=N(0,-6.8),H=d.register(C,"朱砂鸟居");for(const F of[-1,1]){b(C,S,2*F,2,0,.34,4.9,.35),b(C,a,2*F,.3,0,.44,1,.46),b(C,o,2*F,.82,0,.45,.075,.47),b(C,a,2*F,4.06,0,.69,.18,.6);for(let z=0;z<3;z++){const K=F*(1.34-z*.388);b(C,A,K,3.23,0,.023,.55,.023);const D=e(C,n,S,K,2.92,0,.165,.203,.165);e(C,n,o,K,2.731,0,.096,.041,.096),h(D,16750135,5,0,.89)}}b(C,S,0,3.55,0,5.64,.24,.22),b(C,S,0,4.33,0,6.16,.27,.48),b(C,a,0,4.53,0,6.7,.22,.71),b(C,A,0,3.97,.16,.58,.84,.13),e(C,new Me(.16),o,0,3.96,.26,1,1.55,.5);for(const F of[-1,1])b(C,a,F*3.39,4.62,0,.86,.21,.71).rotation.z=F*.24;const O=h(C,16756313,4,3.25,.25);m.push(F=>O.material.opacity=.19+.07*Math.sin(F)+H.energy*.62)}if(M(/灯塔|海岸|海边|海岛|航海/)){const C=N(4,-9),H=d.register(C,"引航灯塔");e(C,new Fs(1),a,0,-.25,0,3,1.12,2.7);for(let K=0;K<6;K++)e(C,new De(1-(K+1)*.065,1-K*.065,1,16),K%2?g:S,0,K+1,0,1);e(C,new De(1,1,.2,16),y,0,6.55,0,1),e(C,new De(.58,.58,1,12),o,0,7.1,0,1),e(C,r,S,0,8,0,1,.95,1);for(let K=0;K<6;K++)b(C,a,.58*Math.sin(K*Ta/6),7.1,.58*Math.cos(K*Ta/6),.08,1.16,.08);const O=h(C,16767626,6,7,.9),F=t(C,0,7,0),z=e(F,r,new Ae({color:16772513,transparent:!0,opacity:.09,depthWrite:!1,blending:Rs}),0,0,6,1.5,12,1.5);z.rotation.x=-Math.PI/2,m.push(K=>{F.rotation.y=K*.59,O.material.opacity=.59+.32*Math.cos(K*.59)+H.energy})}if(M(/木屋|雪夜|雪村|小屋|山村|风车/)){const C=N(2.5,-6),H=d.register(C,"松林小屋");b(C,A,0,1,0,3.6,2.55,3);for(const F of[-1,1])b(C,M(/雪/)?g:y,F,2.75,0,2.7,.25,3.65).rotation.z=-F*.62,b(C,o,F*1.08,1.3,1.51,.72,.83,.06),b(C,A,F*1.08,1.3,1.56,.07,.85,.056),b(C,A,F*1.08,1.3,1.56,.74,.07,.056);e(C,new kn(2.53,1.39,4),A,0,2.78,0,1,1,.83).rotation.y=Math.PI/4,b(C,a,0,.74,1.536,.83,1.73,.09),b(C,A,1,3.31,0,.52,1.7,.62);const O=h(C,16758097,3,1.27,.62);if(O.position.z=1.64,m.push(F=>O.material.opacity=.46+.06*Math.sin(F*3)+H.energy),M(/风车/)){const F=t(C,0,3.03,1.96);for(let z=0;z<4;z++){const K=t(F);K.rotation.z=z*Ta/4,b(K,A,0,1.31,0,.105,2.62,.1),b(K,g,.25,1.71,0,.44,1.65,.07)}e(F,n,o,0,0,.1,.23),m.push(z=>F.rotation.z=z*.48)}}if(M(/樱花|桃花|枫叶|秋天|落叶/)){const C=M(/枫叶|秋天|落叶/),H=f(C?16750139:16759519),O=Array.from({length:p?120:260},()=>[_()*22-11,_()*9,_()*22-11]),F=x(new zs(.052),H,O.length,(K,D)=>{K.position.set(...O[D]),K.scale.set(.82,1.44,.32),K.rotation.set(0,D*.23,D)}),z=new Fe;m.push(K=>{for(let D=0;D<F.count;D++){const[J,mt,ut]=O[D];z.position.set(J+.58*Math.sin(K+D),(mt+9-K*.57%9)%9,ut+.39*Math.cos(D+K)),z.rotation.set(K+D,D,K*.83+D),z.scale.set(.82,1.44,.32),z.updateMatrix(),F.setMatrixAt(D,z.matrix)}F.instanceMatrix.needsUpdate=!0})}}const x_=[{kind:"人物",name:"紫色星月礼裙，宽裙摆收腰",radii:[9,7,5,3,5,4],color:"紫",detail:"星月",finish:"绒毛"},{kind:"人物",name:"青色羽翼斗篷",radii:[8,1,3,6,4,2],color:"青",detail:"羽翼",finish:"金属"},{kind:"人物",name:"粉色荷花裙",radii:[9,7,5,3,5,4],color:"粉",detail:"花瓣",finish:"水晶"},{kind:"人物",name:"银色收腰长袍",radii:[9,7,5,3,5,4],color:"银",detail:"花瓣",finish:"金属"},{kind:"动物",name:"橙色狐狸，圆肚细颈",radii:[9,7,5,3,5,4],color:"橙",detail:"花瓣",finish:"金属"},{kind:"动物",name:"白色猫咪",radii:[9,7,5,3,5,4],color:"白",detail:"花瓣",finish:"金属"},{kind:"动物",name:"金色小狗",radii:[9,7,5,3,5,4],color:"金",detail:"花瓣",finish:"金属"},{kind:"动物",name:"银灰兔子",radii:[9,7,5,3,5,4],color:"银",detail:"花瓣",finish:"绒毛"},{kind:"建筑",name:"蓝色流线尖塔",radii:[9,6,4,3,2,1],color:"蓝",detail:"流苏",finish:"金属"},{kind:"建筑",name:"紫色洋葱圆顶",radii:[9,6,4,3,2,1],color:"紫",detail:"花瓣",finish:"金属"},{kind:"建筑",name:"青色宝塔飞檐",radii:[9,6,4,3,2,1],color:"青",detail:"花瓣",finish:"金属"},{kind:"建筑",name:"红色锥形钟楼",radii:[9,6,4,3,2,1],color:"红",detail:"花瓣",finish:"金属"},{kind:"物件",name:"金色流苏提灯",radii:[9,6,4,3,2,1],color:"金",detail:"流苏",finish:"金属"},{kind:"物件",name:"蓝水晶花瓶",radii:[9,7,5,3,5,4],color:"蓝",detail:"花瓣",finish:"水晶"},{kind:"物件",name:"粉色莲花灯",radii:[4,7,8,7,5,3],color:"粉",detail:"花瓣",finish:"金属"},{kind:"物件",name:"银色魔法瓶",radii:[9,7,5,3,5,4],color:"银",detail:"花瓣",finish:"金属"}];function v_(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new be;l.morphTargetsRelative=o;let c=0;for(let u=0;u<i.length;++u){const f=i[u];let h=0,m=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const _ in f.attributes){if(!n.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+_+'" attribute exists among all geometries, or in none of them.'),null;r[_]===void 0&&(r[_]=[]),r[_].push(f.attributes[_]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const _ in f.morphAttributes){if(!s.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[_].length!==i[0].morphAttributes[_].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+_+'" morph attribute.'),null;a[_]===void 0&&(a[_]=[]),a[_].push(f.morphAttributes[_]),m++}if(m!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let _;if(e)_=f.index.count;else if(f.attributes.position!==void 0)_=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,_,u),c+=_}}if(e){let u=0;const f=[];for(let h=0;h<i.length;++h){const m=i[h].index;for(let _=0;_<m.count;++_)f.push(m.getX(_)+u);u+=i[h].attributes.position.count}l.setIndex(f)}for(const u in r){const f=Cc(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(const u in a){const f=a[u][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<f;++h){const m=[];for(let v=0;v<a[u].length;++v)m.push(a[u][v][h]);const _=Cc(m);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(_)}}}return l}function Cc(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const u=i[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;const f=u.isInterleavedBufferAttribute?je:u.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}const a=new t(r),o=new mn(a,e,n);let l=0;for(let c=0;c<i.length;++c){const u=i[c];if(u.isInterleavedBufferAttribute){const f=l/e;for(let h=0,m=u.count;h<m;h++)for(let _=0;_<e;_++){const v=u.getComponent(h,_);o.setComponent(h+f,_,v)}}else a.set(u.array,l);l+=u.count*e}return s!==void 0&&(o.gpuType=s),o}const M_=new Float64Array(1);new Int32Array(M_.buffer);const Bi=Math.PI*2,S_={金:16759368,银:11782911,白:16774370,蓝:3565252,青:1617071,绿:5815156,紫:10247900,粉:15892648,红:12598352,橙:15429937,黑:2498617,棕:8737331};function Fi(i,t,e,n,s,r=0,a=!1){const o=new qo(i.map((m,_)=>new It(m,t*_/(i.length-1)))),l=[],c=[],u=a?32:64,f=a?14:32;o.getPoints(f).forEach(({x:m,y:_},v)=>{for(let d=0;d<u;d++){const p=Bi*d/u,x=e*m*(1+s*Math.cos(n*p+r*v/f));l.push(Math.cos(p)*x,_,Math.sin(p)*x);const w=v*u+d,M=v*u+(d+1)%u;v&&c.push(w-u,w,M,M,M-u,w-u)}});const h=new be;return h.setAttribute("position",new se(l,3)),h.setIndex(c),h.computeVertexNormals(),h}function y_({scene:i,group:t,shape:e,put:n,ball:s,ink:r,white:a,gold:o,glow:l,moving:c,rng:u,text:f,heights:h,flying:m,compact:_}){const v=[],d=new nn({color:16762999,metalness:.52,roughness:.23,emissive:5580808}),p=(b,I=.44)=>new nn({color:b,roughness:I,side:fn});function x(b,I=null){const k=x_.filter(O=>O.kind===b),C=k[I??Math.floor(u()*k.length)],H=new qt(S_[C.color]).offsetHSL((u()-.5)*.045,0,0);return{...C,color:H,fold:6+Math.floor(u()*8),curve:C.radii.map(O=>O/9*(.91+u()*.18))}}const w=(b,I,k,C=d,H=.012)=>{const O=n(b,new le(new Ne(I,H,8,44),C),0,k);return O.rotation.x=Math.PI/2,O};function M(b,I,k,C){const H=new xu(I.map(O=>new X(...O)));return n(b,new le(new Zo(H,18,k,7),C))}function A(b,I){const k={p:b,name:I,energy:0};return v.push(k),k}function S(b,I){const k=/紫色|紫裙/.test(f)?0:/粉色/.test(f)?2:null,C=x("人物",k),{color:H,curve:O,fold:F}=C,z=/魔女|魔法师|巫师|女巫|星术师/.test(I),K=/公主|王子|国王|女王/.test(I),D=/探险家|旅人|水手/.test(I),J=/精灵/.test(I);z&&H.set(5719725),K&&H.set(12337516),D&&H.set(3437690),J&&H.set(4832412);const mt=p(H,C.finish==="金属"?.3:.56),ut=p(/奶奶|爷爷|老人/.test(I)?13222869:3482423),Ct=p(16762777),at=p(16157831),ft=t(b,0,1.5,0),dt=A(b,I);if(z){e(ft,s,mt,0,.263,-.04,.52,.052,.46),n(ft,new le(Fi([1,.85,.57,.43,.2,.012],.67,.316,8,.04),mt),0,.245,-.04).rotation.z=.19,w(ft,.29,.348,d,.027),e(ft,new Me(.071),o,-.13,.916,-.04,1,1.62,1);const j=t(b,.58,.15,.18);e(j,new De(.025,.034,1.59,7),d,0,.72,0,1);const tt=e(j,new Me(.13),o,0,1.64,0,1,1.55,1);l(tt,9559807,1.13,0,.82),c.push(St=>{tt.rotation.y=St,j.position.y=.19+.06*Math.sin(St*2)})}else if(K){w(ft,.235,.286,d,.039);for(let j=0;j<9;j++){const tt=j*Bi/9;e(ft,new kn(.076,.202,5),d,Math.sin(tt)*.23,.38,Math.cos(tt)*.23,1,j%3?1:1.47,1)}e(ft,new Me(.063),o,0,.352,.281,1,1.44,1)}else if(D)e(ft,s,mt,0,.222,0,.42,.044,.39),e(ft,s,mt,0,.281,0,.291,.164,.284),w(ft,.288,.301,d,.021),e(b,s,ut,0,.881,-.235,.308,.331,.183);else if(J){for(const j of[-1,1])e(ft,s,Ct,.294*j,.01,0,.064,.174,.064).rotation.z=-j*.95,e(ft,s,d,.357*j,.1,0,.022);w(ft,.24,.433,o,.012)}const W=[.44,.37,.275,.172,.196,.15].map((j,tt)=>j*(.75+.32*O[tt])),U=.34+u()*.13;n(b,new le(Fi(W,1.22-U,1,F,.076,1.8),mt),0,U),w(b,W[0],U+.01,d,.019),w(b,W[3]+.012,U+(1.22-U)*.6,d,.029),e(b,s,Ct,0,1.236,0,.093,.13,.092),e(ft,s,Ct,0,0,0,.26,.274,.246),e(ft,s,ut,0,.066,-.068,.302,.285,.265);for(let j=-4;j<=4;j++){const tt=j*.285;e(ft,s,ut,.232*Math.sin(tt),.184+.027*Math.sin(j),.218*Math.cos(tt),.077,.108+.03*Math.cos(j),.06).rotation.z=.39}const q=[],st=[];for(const j of[-1,1]){const tt=j;e(ft,s,ut,tt*.245,.01,.04,.062,.193,.11),e(ft,s,ut,tt*.237,.221,-.086,.118,.118,.118),e(ft,s,d,tt*.25,-.14,.106,.025,.047,.025),st.push(e(ft,s,r,tt*.103,.001,.226,.035,.05,.023)),e(ft,s,a,tt*.095,.019,.246,.011),e(ft,s,at,tt*.147,-.062,.196,.042,.019,.013),M(ft,[[.065*tt,.079,.233],[.108*tt,.091,.218],[.144*tt,.078,.199]],.009,ut);const St=t(b,tt*.173,1.158,0);e(St,s,mt,0,-.061,0,.107,.125,.107),e(St,s,Ct,0,-.279,0,.055,.185,.056),w(St,.058,-.39,d,.011),e(St,s,Ct,0,-.47,0,.06,.083,.053),e(St,s,Ct,.044,-.455,.029,.03,.048,.026);const xt=t(b,tt*.102,.57,0);e(xt,s,a,0,-.26,0,.075,.275,.077),e(xt,s,mt,0,-.504,.034,.094,.072,.139),e(xt,s,d,0,-.48,.144,.043,.027,.025),q.push({arm:St,leg:xt,sign:j});for(let yt=0;yt<5;yt++){const rt=yt*Bi/5;e(ft,s,yt%2?o:mt,tt*.217+Math.cos(rt)*.042,.178+.043*Math.sin(rt),.186,.034,.032,.027)}}M(ft,[[-.039,-.084,.231],[0,-.097,.232],[.039,-.084,.231]],.007,p(11289675)),w(b,.171,1.202),e(b,new Me(.054),o,0,1.12,.202,1,1.4,1);for(let j=0;j<F;j++){const tt=Bi*j/F;e(b,new Me(.028),o,Math.sin(tt)*W[0],U-.024,Math.cos(tt)*W[0],1,1.55,1)}if(J||m||C.detail==="羽翼")for(const j of[-1,1])for(let tt=0;tt<6;tt++){const St=e(b,s,p(tt%2?16768957:16774655),j*(.38+tt*.029),.83+tt*.07,-.21,.085,.34+tt*.036,.046);St.rotation.z=j*(-1.99+tt*.23)}return c.push(j=>{ft.rotation.z=.05*Math.sin(j*1.5)+dt.energy*.26,ft.rotation.y=.12*Math.sin(j*.9),st.forEach(tt=>tt.scale.y=.05*(Math.cos(j*2+1.3)>.996?.14:1))}),{limbs:q,state:dt}}function g(b,I,k){const C=/狐/.test(b),H=/兔/.test(b),O=/狗|犬/.test(b),F=x("动物",C?0:O?2:H?3:1),z=p(/白/.test(b)?16774107:/黑/.test(b)?3156288:/橘|橙/.test(b)?14846526:F.color,.86),K=p(16773849),D=p(16160662),J=[0,1.62,-.75][I],mt=[-1,-2.35,-3.76][I],ut=/睡|打盹/.test(k),Ct=/跳|蹦/.test(k),at=/跑|追/.test(k),ft=t(i,J,0,mt),dt=t(ft,0,1.07,.05),W=A(ft,b);n(ft,new le(Fi(F.curve.map((q,st)=>[.24,.35,.37,.315,.24,.175][st]*(.74+.42*q)),.87,1,F.fold,.018),z),0,.06),e(ft,s,K,0,.49,.256,.196,.314,.117),e(dt,s,z,0,0,0,.468,.389,.394);for(const q of[-1,1]){const st=t(dt,.305*q,.235,0);st.rotation.z=q*(O?-2.78:-.26);const j=H?.75:O?.43:C?.405:.295;for(const tt of[!1,!0]){const St=Fi(O?[.65,1,.89,.03]:H?[.55,1,.79,.01]:[1,.81,.48,.01],j*(tt?.7:1),tt?.091:.15,6,.016),xt=n(st,new le(St,tt?D:z),0,.012,tt?.082:0);xt.scale.z=.63}if(e(dt,s,K,q*.092,-.092,.344,.147,.104,.091),e(dt,s,r,q*.17,.019,.366,.068,.089,.04),e(dt,s,a,q*.154,.05,.402,.019),e(dt,s,D,q*.277,-.075,.313,.058,.026,.022),e(ft,s,K,q*.19,.12,.29,.145,.105,.164),!O&&!H)for(let tt=0;tt<3;tt++)M(dt,[[q*.148,-.1,.424],[q*.33,-.098+tt*.026,.419],[q*.54,-.141+tt*.06,.394]],.004,a)}e(dt,s,r,0,-.058,.446,.05,.035,.034);const U=t(ft,.227,.16,-.16);M(U,[[0,0,0],[.31,.14,.01],[.49,.53,.01],[.37,.78,0]],C?.173:.083,z),e(U,s,K,.37,.78,0,C?.169:.086),w(ft,.265,.743,d,.03),e(ft,s,o,0,.67,.298,.064),c.push(q=>{ft.position.x=J+(at?Math.sin(q*1.8)*1.2:0),ft.position.z=mt+(at?Math.cos(q*1.8)*.66:0),ft.position.y=(Ct||at?Math.abs(Math.sin(q*4))*(Ct?.54:.14):0)+(m?4.24+.14*Math.sin(q):h(ft.position.x,ft.position.z))+W.energy*.4,dt.rotation.z=.091*Math.sin(q*1.44)+W.energy*.36;const st=ut?1-W.energy:0;dt.rotation.x=st*.56+W.energy*.21,ft.scale.y=1-st*.41+Math.sin(q*2)*.015,U.rotation.z=Math.sin(q*(O?6:2)+W.energy*3)*(.24+.52*W.energy),ft.rotation.y=.19*Math.sin(q)})}function y(b,I,k,C){const H=t(i,b,h(b,I)-.24,I),O=x("建筑",C%4),F=.78+u()*.61,z=C%2?8:12,K=p(new qt(6574474).lerp(O.color,.2)),D=p(O.color.clone().multiplyScalar(.6)),J=new De(F,F*1.1,k,z);n(H,new le(J,K),0,k/2);const mt=O.curve.map((W,U)=>W*[1,.95,.72,.6,.44,.2][U]+(C%4===1?Math.sin(U*.63)*.35:0)),ut=k+F*2.14;n(H,new le(Fi(mt,F*2.14,F*1.26,z,.056,0,_),D),0,k),e(H,new Me(.12),o,0,ut,0,1,2.8,1);const Ct=[],at=[];for(let W=0;W<Math.floor(k);W++)for(let U=0;U<8;U++){const q=Bi*(U+.5)/8,st=new Wo(.105,.32,_?1:3,_?4:6);st.translate(Math.sin(q)*F*(1.075-W*.1/k),W+.6,Math.cos(q)*F*(1.075-W*.1/k)),at.push(st)}for(const W of[.36,k-.25,k,k+.12])Ct.push(new Ne(F*(W<1?1.1:1.055),.041,_?4:6,_?18:32).rotateX(Math.PI/2).translate(0,W,0));for(const[W,U]of[[Ct,d],[at,o]])n(H,new le(v_(W),U)),W.forEach(q=>q.dispose());const ft=A(H,"星塔"),dt=l(H,16759648,2.9,ut,.46);c.push(W=>dt.material.opacity=.38+.14*Math.sin(W+C)+ft.energy)}function N(){const b=x("物件",/灯/.test(f)?0:/花瓶/.test(f)?1:3),I=t(i,1.66,m?5.12:1.43,-.32),k=A(I,/灯/.test(f)?"愿灯":"星瓶"),C=new Wh({color:b.color,emissive:b.color,emissiveIntensity:.42,roughness:.15,clearcoat:1,transparent:!0,opacity:.65,side:fn});n(I,new le(Fi(b.curve,.62,.31,b.fold,.145,2),C),0,-.31);for(const O of[-1,1])w(I,.31*b.curve[O<0?0:5],.31*O,d,.022);e(I,new Me(.119),o,0,0,0,1,1.65,1);const H=l(I,b.color,1.96,0,.65);M(I,[[-.14,.29,0],[-.17,.47,0],[0,.59,0],[.17,.47,0],[.14,.29,0]],.015,d);for(let O=0;O<6;O++){const F=Bi*O/6,z=.3*b.curve[0];e(I,new Me(.04),d,z*Math.sin(F),-.38,z*Math.cos(F),1,2.5,1)}c.push(O=>{I.rotation.y=O*.63+k.energy*3,I.position.y=(m?5.1:1.42)+.095*Math.sin(O),H.material.opacity=.58+.21*Math.sin(O*2)+k.energy})}return{person:S,animal:g,tower:y,relic:N,register:A,targets:v}}const ui=Math.PI*2;function b_(i,t,e,n,s=!1){const r=new ko,a=d_(i.text+qu(i.text)),o=a.text,l=i.plan,c=Yu(o,l),u=l?[...l.places,...l.objects,...l.events,l.mood,l.action,o].join(" "):o,f=B=>B.test(u),h=f(/樱花|桃花|秋天|枫叶|落叶/),m=f(/灯塔|海|鲸|船|潜水|游泳|沙滩|湖|水面|河流|水下|大水/),_=h||f(/鹿|神社|木屋|树|森|林|花|草|山|公园|猫|狗|兔|狐狸/),v=f(/雪|冰川|冬天/),d=f(/城|宫殿|塔楼|学校|街|楼|家|房|村|车站|小镇|教室/),p=c||f(/飞|云端|天空|宇宙|星空|太空/),x=f(/雨|风暴/),w=f(/落日|夕阳|晚霞|黄昏|日出|火焰/),M=f(/黑暗|害怕|逃|追赶|恐怖|噩梦|焦虑|紧张|恐惧|不安/),A=new qt(h?"#ff97c9":w?"#ff9969":v?"#a6e9ff":M?"#da5985":i.hue),S=new qt(h?"#ffaccb":w?"#ff9261":M?"#8e477e":_?"#81d8cb":m?"#68bfff":"#c28aff").lerp(A,.22),g=t()*30;r.fog=new Os(S,.032);const y=B=>new nn({color:B,roughness:.62}),N=B=>new Ae({color:B});function b(B,V,T=0,G=0,et=0){return V.position.set(T,G,et),B.add(V),V}const I=(...B)=>b(B[0],new Le,...B.slice(1)),k=new Vn,C=new Ke(1,s?14:24,s?10:16),H=new Fs(1),O=new kn(1,1,9);function F(B,V,T,G,et,P,Z,it=Z,ot=Z){const wt=b(B,new le(V,T),G,et,P);return wt.scale.set(Z,it,ot),wt}const z=N(16770976),K=N(16775137),D=y(1381938),J=y(4405873),mt=y(v?13171455:2583668);r.add(new Qo(16772863,10060478,1.22));const ut=b(r,new Br(16768693,2.35),-8,14,6);ut.castShadow=!0,Object.assign(ut.shadow.camera,{left:-16,right:16,bottom:-16,top:16,near:.3,far:45}),ut.shadow.camera.updateProjectionMatrix(),ut.shadow.mapSize.set(1024,1024),ut.shadow.normalBias=.026,ut.shadow.bias=-35e-5,b(r,new Br(A,2.25),4,4,-7);const Ct=b(r,new jh(16759399,0,5),0,0,0),at={value:0},ft=new gn({side:We,depthWrite:!1,uniforms:{clock:at,base:{value:S},light:{value:A},seed:{value:g}},vertexShader:`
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
 }`}),dt=F(r,new Ke(1,64,32),ft,0,0,0,54),W=n(r,4800,42,32,16775935,.14,t),U=F(r,C,K,-5,8,-25,3.15);e(U,A,4.8,0,.85);const q=(B,V)=>m?0:Math.sin(B*.33+g)*Math.cos(V*.41)*.53+.25*Math.sin(V*.68+B*.15),st=new jn(86,86,s?80:148,s?80:148);st.rotateX(-Math.PI/2);const j=st.attributes.position;for(let B=0;B<j.count;B++)j.setY(B,q(j.getX(B),j.getZ(B)));st.computeVertexNormals();const tt=y(v?11131642:_?1393746:4206693),St=new gn({uniforms:{clock:at,base:{value:S}},vertexShader:`
 varying vec3 v;uniform float clock;void main(){v=position;v.y=.06*sin(v.x*1.7+clock)+.07*cos(v.z*2.-clock);gl_Position=projectionMatrix*modelViewMatrix*vec4(v,1.);}`,fragmentShader:`
 varying vec3 v;uniform float clock;uniform vec3 base;
 void main(){vec3 n=normalize(cameraPosition-v);float d=length(cameraPosition-v);
 float wave=sin(16.*v.z+clock+2.*sin(v.x*2.+clock+v.z)+sin(8.*v.x+v.z*9.)+sin(v.x*14.-v.z*17.+clock));
 float b=pow(max(dot(normalize(-n.xz),normalize(vec2(-5.,-25.)+vec2(wave*3.,0.))),0.),75.);
 vec3 col=mix(vec3(.006,.028,.115),base,.08+.042*wave+.56*exp(-.26*d)+smoothstep(4.,45.,d)*.9);
 col+=vec3(1.,.78,.55)*b*smoothstep(.25,1.,wave)*smoothstep(2.,12.,d);
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 }`});b(r,new le(st,m?St:tt)).receiveShadow=!0;const xt=new Fe;function yt(B,V,T,G){const et=b(r,new Or(B,V,s?Math.ceil(T*(T>800?.38:T>=120?.73:1)):T));for(let P=0;P<T;P++)G(xt,P),xt.updateMatrix(),P<et.count&&et.setMatrixAt(P,xt.matrix);return et}yt(O,J,64,(B,V)=>{const T=V*ui/64,G=26+t()*10,et=4+t()*12;B.position.set(Math.cos(T)*G,-1,Math.sin(T)*G),B.scale.set(4+t()*5,et*2,6)});const rt=[];if(_||v||!m&&!d&&!p){for(let B=0;B<245;B++){const V=t()*46-23,T=t()*46-23;if(Math.abs(V)<3||Math.hypot(V,T-4)<5)continue;const G=1+t()*4;h&&Math.abs(V)<3.2+.65*G&&T>-12&&T<7||f(/木屋|风车|雪夜/)&&Math.hypot(V-2.5,T+6)<5||rt.push([V,q(V,T)-.2,T,G])}yt(k,D,rt.length,(B,V)=>{const[T,G,et,P]=rt[V];B.position.set(T,G+P*.26,et),B.scale.set(.16,P*.9,.16)}),yt(h?new Fs(1):O,h?y(f(/枫叶|秋天|落叶/)?15297323:16753103):v?y(13493758):mt,rt.length*3,(B,V)=>{const[T,G,et,P]=rt[Math.floor(V/3)],Z=V%3;B.position.set(T,G+P*(.46+.22*Z),et),B.scale.setScalar(P*(.28-Z*.045)),B.scale.y=P*.56,h&&(B.position.x+=Math.sin(V*3.7)*.38*P,B.position.y=G+P*(.67+Z*.13),B.scale.set(.37*P,.26*P,.34*P))})}const vt=[],Mt=[];let Pt=0;const Ut=f(/快乐|开心|温馨|温暖|喜悦|幸福|兴奋|愉悦/),Ht=f(/平静|宁静|安详|思念|想念|怀念/);Ut&&S.lerp(new qt("#ffc584"),.42),Ht&&A.lerp(new qt("#9fdfff"),.36);const Xt=[...a.people,...(l==null?void 0:l.people)||[]],Wt=y_({scene:r,group:I,shape:F,put:b,ball:C,ink:D,white:K,gold:z,glow:e,moving:vt,rng:t,text:o,heights:q,flying:c,compact:s});f(/灯笼|提灯|灯盏|魔法瓶|花瓶|水晶瓶|愿灯|一盏|神灯/)&&Wt.relic(),__({scene:r,group:I,shape:F,ball:C,box:k,cone:O,ink:D,gold:z,white:K,heights:q,material:y,lit:N,glow:e,moving:vt,rng:t,text:o,art:Wt,compact:s,batch:yt,flying:c});for(const[B,V]of[...new Set(Xt)].filter(T=>T&&!/^(无|自己|我|没有|未知)$/.test(T)).slice(0,4).entries()){const T=a.action(V),G=/追逐|奔跑|跑步|追赶|逃跑/.test(T),et=/跳舞|起舞|旋转/.test(T),P=/跳跃|蹦跳|跳起来/.test(T),Z=/低头|鞠躬|哭|点头/.test(T),it=I(r),{limbs:ot,state:wt}=Wt.person(it,V);/小孩|孩子|小朋友/.test(V)&&it.scale.setScalar(.73);const Et=(B%2?1:-1)*((s?1.14:1.65)+Math.floor(B/2)*1.4),Ot=-1-B*.8;vt.push(pt=>{const Bt=Math.sin(pt*(G?7:2)+B),Tt=Et+(G?1.5*Math.sin(pt):0);it.position.set(Tt,c?4.15+.32*Math.sin(pt+B):q(Tt,Ot),Ot),(P||et)&&(it.position.y+=Math.abs(Math.sin(pt*3.1))*(P?.46:.15)),it.rotation.x=Z?.27+.22*Math.sin(pt*2.5):0,it.rotation.z=et?.12*Math.sin(pt*3):0,it.rotation.y=et?pt*1.5:-Et*.23;for(const{arm:Rt,leg:Zt,sign:ae}of ot)Rt.rotation.z=ae===1&&(/挥手|招手/.test(T)||wt.energy>.08)?2.54+.42*Math.sin(pt*5):ae*(c?1.42:et?1.8+Bt*.55:.27),Rt.rotation.x=ae*Bt*(G?.78:.1),Zt.rotation.x=-ae*Bt*(G?.76:.09)}),e(it,16768407,1.3,1.25,.22)}if(c){for(let G=0;G<7;G++){const et=G*ui/7,P=I(r,Math.sin(et)*12,5+Math.sin(et*.5)*6,-Math.cos(et)*12);P.rotation.y=-et,Mt.push(P);for(const Z of[1.86,2.01])b(P,new le(new Ne(Z,.022,8,80),Z<2?z:K));for(let Z=0;Z<12;Z++){const it=ui*Z/12,ot=F(P,new Me(.08),K,Math.sin(it)*1.935,Math.cos(it)*1.935,0,1,Z%3?1:2.8,1);ot.rotation.z=-it,(!s||Z%3===0)&&e(ot,A,.93,0,.63)}vt.push(Z=>P.rotation.z=Z*.16+G)}const B=N(16772863);B.transparent=!0,B.opacity=.062,B.depthWrite=!1;const V=Array.from({length:24},()=>[t()*44-22,1+t()*10,t()*44-22]);yt(new Ke(1,9,6),B,120,(G,et)=>{const[P,Z,it]=V[Math.floor(et/5)];G.position.set(P+et%5-2,Z+t()*.6,it+t()),G.scale.set(1.3+t(),.5+t()*.48,1.2)});const T=I(r);for(let G=0;G<9;G++){const et=I(T,t()*11-5,6+t()*2,-7-t()*6);for(const P of[-1,1]){const Z=I(et);F(Z,C,K,P*.21,0,0,.245,.025,.091),vt.push(it=>Z.rotation.z=P*(.26+.7*Math.sin(it*4+G)))}}vt.push(G=>{T.rotation.y=G*.12,T.position.y=Math.sin(G*.6)*1.4})}if(f(/灯|思念|心愿|愿望|怀念|庙|古镇|节日|烟火|烟花/))for(let B=0;B<24;B++){const V=I(r,t()*26-13,0,t()*26-13),T=t()*7+2;F(V,new De(.17,.11,.39,8),z,0,0,0,1),F(V,k,D,0,-.2,0,.21,.022,.21),e(V,16750402,2.4,0,.7),vt.push(G=>V.position.y=T+Math.sin(G*.54+B)*.64)}if(f(/火车|列车|地铁|车厢|铁轨/)){const B=I(r);for(let V=0;V<5;V++){const T=I(B,(V-2)*3,0,0);F(T,k,y(8926030),0,.91,0,2.92,1.35,1.4),F(T,k,D,0,1.6,0,3.01,.14,1.53);for(const G of[-.95,0,.95])F(T,k,z,G,1.12,0,.57,.48,1.42);for(const G of[-.91,.91])F(T,C,D,G,.27,0,.29,.29,.77)}vt.push(V=>B.position.set((V*2+25)%50-25,c?5:.4,-6))}function Y(B,V,T,G){if(c&&Math.hypot(B,T-4)<6)return;const et=I(r,B,V,T);F(et,O,J,0,-G*.54,0,G,G*1.3,G).rotation.z=Math.PI,F(et,H,mt,0,0,0,G*1.06,G*.23,G*1.06),vt.push(P=>et.position.y=V+.25*Math.sin(P*.5+B))}if(p||!_&&!d&&!m)for(let B=0;B<14;B++)Y((t()-.5)*38,4+t()*8,(t()-.5)*36,.65+t()*1.8);if(d)for(let B=0;B<15;B++)Wt.tower((B%2?1:-1)*(4+t()*5),12-B*1.9,2+t()*6,B);if(f(/城堡|宫殿|古堡/)){Wt.tower(0,-15,9,0);for(const B of[-1,1])Wt.tower(B*2.1,-14,6,1)}if(f(/鲸|鱼|海豚/)){const B=I(r),V=Wt.register(B,"星鲸"),T=new nn({color:8709887,emissive:3579903,emissiveIntensity:.8});for(let it=0;it<54;it++){const ot=t()*3.45-1.75,wt=t()*2.4+.23,Et=Math.sqrt(1-(ot/2.35)**2);F(B,C,T,ot,.89*Et*Math.sin(wt),.939*Et*Math.cos(wt),.012+t()*.021)}const G=n(B,200,1.62,.84,10087167,.091,t);G.position.y=.26;const et=y(3701428),P=y(12774906);F(B,C,et,0,0,0,2.35,.88,.93),F(B,C,P,-.25,-.31,0,1.94,.61,.84),F(B,C,et,1.95,.14,0,1.54,.42,.44).rotation.z=.23;const Z=I(B,3.25,.49,0);for(const it of[-1,1])F(Z,C,et,.15,0,it*.66,.55,.12,1).rotation.y=it*.5,F(B,C,et,.1,-.37,it*.99,.53,.14,.94).rotation.z=-.37,F(B,C,D,-1.34,-.08,it*.764,.089),F(B,C,K,-1.37,-.06,it*.84,.024);for(let it=0;it<16;it++)F(B,C,K,t()*2-1,.87,t()*.13-.065,.023);vt.push(it=>{B.position.set(Math.sin(it*.23)*5,(c?5.4:2.48)+V.energy+Math.sin(it*.65)*.68,-4+Math.cos(it*.23)),B.rotation.set(.27,it*.23+.35,.1*Math.cos(it)),Z.rotation.z=.36*Math.sin(2*it)})}if(a.animals.forEach((B,V)=>Wt.animal(B,V,a.action(B))),f(/船|帆/)){const B=I(r,-3.5,0,-4);F(B,H,J,0,.1,0,1.4,.42,.64),F(B,k,D,0,1.24,0,.07,2.5,.07),F(B,O,K,.35,1.48,0,.74,1.88,.1),vt.push(V=>B.rotation.z=.09*Math.sin(V))}if(!m&&!v&&(_||f(/花|草|花园/))){let V=function(){return new nn({color:16757983,emissive:7481687})};const B=Array.from({length:840},()=>{const T=t()*32-16,G=t()*32-16;return[T,q(T,G),G,.14+t()*.29]});yt(new kn(.014,1,4),mt,B.length,(T,G)=>{const[et,P,Z,it]=B[G];T.position.set(et,P+it*.48,Z),T.scale.set(1,it,1)}),yt(new zs(1),V(),B.length*5,(T,G)=>{const[et,P,Z,it]=B[Math.floor(G/5)],ot=G*ui/5;T.position.set(et+Math.sin(ot)*.048,P+it,Z+Math.cos(ot)*.048),T.scale.set(.036,.038,.064),T.rotation.set(-.38,ot,0,"YXZ")}),yt(H,z,B.length,(T,G)=>{const[et,P,Z,it]=B[G];T.position.set(et,P+it+.026,Z),T.rotation.set(0,0,0),T.scale.setScalar(.032)}),yt(new kn(1,1,3),mt,6200,T=>{const G=t()*32-16,et=t()*32-16,P=.06+t()*.23;T.position.set(G,q(G,et)+P*.4,et),T.rotation.set(0,t()*ui,.3),T.scale.set(.025,P,.024)})}const _e=n(r,1700,26,13,x?11787519:16770202,v?.17:.092,t);(x||v)&&vt.push(B=>{const V=_e.geometry.attributes.position;for(let T=0;T<V.count;T++)V.setY(T,(T*1.618+13-B*(x?4:.67)%13)%13);V.needsUpdate=!0});const Jt=i.text.split(/[，。！？、；,!?\n]+/).map(B=>B.trim()).filter(Boolean).flatMap(B=>B.match(/.{1,26}/gu)||[]).slice(0,8);Jt.length||Jt.push(i.title);function te(B){const V=b(B,new le(new Ne(.25,.009,8,36),z));V.rotation.x=.56}let At=null;const he=Jt.map((B,V)=>{const T=V*ui/Jt.length+.2,G=6+V%3*2,et=Math.sin(T)*G,P=4-Math.cos(T)*G,Z=c?5+V%4*2.3:q(et,P)+1.35,it=F(r,new Me(.14),z,et,Z,P);return it.scale.set(1,1.75,1),e(it,16760160,1.25,0,1),te(it),vt.push(ot=>{it.rotation.y=ot,it.position.y=Z+.15*Math.sin(ot+V)}),it});if(r.traverse(B=>{!s&&B.isMesh&&B.material.isMeshStandardMaterial&&(B.castShadow=!0,B.receiveShadow=!0)}),s&&!m&&!c){const B=new gn({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 p;void main(){p=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 p;void main(){gl_FragColor=vec4(.015,.009,.065,.49*(1.-smoothstep(.0,.49,length(p))));}"}),V=new jn(1.5,1.2);for(const T of Wt.targets){if(/星鲸|夜枭|猫头鹰|星塔|灯塔|小屋|鸟居|星瓶|愿灯/.test(T.name))continue;const G=b(r,new le(V,B));G.rotation.x=-Math.PI/2,vt.push(()=>{const{x:et,z:P}=T.p.position;G.position.set(et,q(et,P)+.045,P),G.rotation.order="YXZ",G.rotation.x=-Math.PI/2-Math.atan(q(et,P+.5)-q(et,P-.5)),G.rotation.y=Math.atan(q(et+.5,P)-q(et-.5,P))})}}const zt=n(r,172,1,1,16768135,.16,t);zt.visible=!1;let Yt=-1/0,L=null;function E(B,V){Yt=V,zt.position.copy(B),Ct.position.copy(B),Ct.position.y+=.44}const nt=g_({d:i,story:a,art:Wt,scene:r,group:I,put:b,shape:F,glow:e,sparks:n,heights:q,flying:c,gold:z,white:K,burst:E}),bt=new Set;let $="",ht=0;return{scene:r,flying:c,quest:nt,touch(B,V,T){var P;const G=B.intersectObjects(Wt.targets.map(Z=>Z.p),!0).find(Z=>Z.object.isMesh);if(!G)return;let et=G.object;for(;et&&et.parent!==r;)et=et.parent;if(L=Wt.targets.find(Z=>Z.p===et),!!L){if(nt.nearby&&((P=nt.step)==null?void 0:P.target)===L){nt.act(T);return}!/塔|小屋|鸟居|灯|星瓶/.test(L.name)&&!nt.locked&&nt.talk.chat(L.name,nt.step),$="✧ "+tn(L.name)+" · Spark activated",ht=V+1900,E(G.point,V),T(920)}},get passed(){return Pt},get nearest(){return At},update(B,V,T,G,et=0){at.value=B,dt.position.copy(V),W.rotation.y=B*.009;const P=Math.max(0,(T-Yt)/1350),Z=Math.max(0,1-P);for(const pt of Wt.targets)pt.energy=Math.max(pt===L?Z:0,Math.min(1,Math.max(0,((pt.reaction||0)-T)/1800)));zt.visible=P<1,zt.visible&&(zt.scale.setScalar(.12+P*1.7),zt.material.opacity=Z,zt.rotation.y=P*2),Ct.intensity=Z*3,!x&&!v&&(_e.rotation.y=B*.026,_e.position.y=.31*Math.sin(B*.64)),vt.forEach(pt=>pt(B));const it=V.y;V.y=0,V.clampLength(0,20);const ot=q(V.x,V.z)+1.6;V.y=c?Ns.clamp(it,ot,16):ot,nt.update(B,V,T,et);for(const pt of Mt){if(!pt.visible)continue;const Bt=pt.worldToLocal(V.clone());if(Math.abs(Bt.z)<.46&&Math.hypot(Bt.x,Bt.y)<1.86){pt.visible=!1,E(pt.position,T),Pt++,G(550+60*Pt),$=Pt===7?"All seven gates lit":"Star gates · "+Pt+" / 7";const Tt=Ca(i,"gate"+Mt.indexOf(pt));Tt&&($+=" · "+Tt),ht=T+1800}}let wt=1/0;At=null,he.forEach((pt,Bt)=>{if(bt.has(Bt))return;const Tt=V.distanceTo(pt.position);Tt<1.85?(E(pt.position,T),bt.add(Bt),pt.visible=!1,$=[Jt[Bt],Ca(i,"piece"+Bt)].filter(Boolean).join(" · "),ht=T+5500,G(680+Bt*50)):Tt<wt&&(wt=Tt,At=pt.position)});const Et=At?Math.atan2(At.x-V.x,V.z-At.z)+et:0,Ot="↑↗→↘↓↙←↖"[(Math.round(Et*8/ui)%8+8)%8];return[T<ht?"「"+$+"」":bt.size===Jt.length?"All fragments found":Ot+"  Find a spark · "+Math.ceil(wt)+" m",bt.size+" / "+Jt.length]},dispose(){r.traverse(B=>{var V,T;(V=B.geometry)==null||V.dispose(),(T=B.material)==null||T.dispose(),B.isInstancedMesh&&B.dispose()}),ut.shadow.dispose(),tt.dispose(),St.dispose()}}}const E_=""+new URL("atlas-small-1HOPauSb.webp",import.meta.url).href,w_=""+new URL("atlas-CKfR4c88.webp",import.meta.url).href,Jn=Math.PI*2,Ie=i=>document.querySelector(i);function Pc(i){let t=17;for(const e of i)t=Math.imul(t,31)+e.charCodeAt(0)>>>0;return()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296}function A_(i,t,e,n,s,r,a){const o=new jg({canvas:i,antialias:!0}),l=new ko,c=new qe(68,1,.04,65);l.background=new qt(1381440),l.fog=new Os(2170960,.055);const u=c.position;u.set(0,1.56,t.length?-1:2);let f=(e==null?void 0:e.yaw)||0,h=(e==null?void 0:e.pitch)??(t.length?0:.28),m=(e==null?void 0:e.idx)||0,_=null;e&&u.copy(e.pos);const v=new AbortController,d=(T,G,et)=>T.addEventListener(G,et,{signal:v.signal}),p=matchMedia("(pointer:coarse), (max-width:700px)").matches;let x=p?1.25:1.6;function w(){o.setPixelRatio(Math.min(devicePixelRatio,x)),o.setSize(innerWidth,innerHeight),c.aspect=innerWidth/innerHeight,c.updateProjectionMatrix()}w(),d(window,"resize",w);function M(T,G,et,P=0,Z=0,it=0){const ot=new le(G,et);return T.add(ot),ot.position.set(P,Z,it),ot}const A=T=>new Ae(T),S=new nn({color:16761964,metalness:.48,roughness:.25}),g=new nn({color:2433086});l.add(new Qo(16772607,11638271,1.6));const y=new Br(16768687,2.6);y.position.set(3,5,3),l.add(y);function N(T,G,et,P=.015,Z=S){const it=M(T,new Ne(G,P,8,80),Z,0,et);return it.rotation.x=Math.PI/2,it}const b=new $h().load(p?E_:w_,()=>{I[1].needsUpdate=!0}),I=[0,1].map(T=>{const G=T?b.clone():b;return G.colorSpace=$e,G.repeat.x=.497,G.offset.x=T*.5+.001,G.anisotropy=4,G}),k=new jn(4.31,8.58),C=new De(.14,.19,8.6,12);for(let T=0;T<12;T++){const G=new Le;l.add(G),G.rotation.y=Jn*T/12;const et=I[+(T%3===0)];M(G,k,A({map:et,color:13024746}),0,4.29,-8),M(G,k,A({map:et,color:8879817}),0,-4.29,-8).scale.y=-1,M(G,C,g,2.14,4.3,-7.89);for(const P of[.22,7.98,8.4])M(G,new De(.25,.26,.12,12),S,2.14,P,-7.89)}M(l,new $i(8.5,100),A({color:593193,transparent:!0,opacity:.77}),0,0).rotation.x=-Math.PI/2;for(const T of[1.2,1.32,3.21,3.28,4.75,4.83,7.5])N(l,T,.012,.01);for(let T=0;T<48;T++){const G=Jn*T/48,et=M(l,new Me(.08),S,Math.sin(G)*3.06,.018,Math.cos(G)*3.06);et.rotation.y=G,et.scale.set(.48,.12,T%4?1:3)}for(const T of[5.8,6.1,8.48])N(l,T===8.48?8:2.7,T,.045);const H=document.createElement("canvas");H.width=H.height=128;const O=H.getContext("2d"),F=O.createRadialGradient(64,64,0,64,64,64);F.addColorStop(0,"white"),F.addColorStop(.28,"#ffffff60"),F.addColorStop(1,"#ffffff00"),O.fillStyle=F,O.fillRect(0,0,128,128);const z=new Eh(H);function K(T,G,et,P,Z){const it=new Mh(new uu({map:z,color:G,transparent:!0,opacity:Z,blending:Rs,depthWrite:!1}));return it.scale.setScalar(et),it.position.y=P,T.add(it),it}function D(T,G,et,P,Z,it,ot=Math.random){const wt=[];for(let pt=0;pt<G;pt++){const Bt=ot()*Jn,Tt=Math.sqrt(ot())*et;wt.push(Math.sin(Bt)*Tt,ot()*P,Math.cos(Bt)*Tt)}const Et=new be;Et.setAttribute("position",new se(wt,3));const Ot=new du(Et,new Vo({color:Z,size:it,map:z,transparent:!0,depthWrite:!1,blending:Rs}));return T.add(Ot),Ot}const J=D(l,2600,8,11,16768415,.073);D(l,2600,14,3,11656703,.12).position.y=8.5;const mt=[];for(let T=0;T<3;T++)N(l,1.25+T*.28,4.8,.019).rotation.set(.55+T*.9,T*1.7,.4);const ut=M(l,new Ke(.44,36,24),A({color:16772541}),0,4.8);K(ut,16759912,4,0,.83);for(let T=0;T<12;T++){const G=T*Jn/12,et=M(l,new Me(.1),A({color:16766090}),Math.sin(G)*2.7,5.94,Math.cos(G)*2.7);et.scale.y=1.7}function Ct(T,G){const et=Pc(T.id+T.text),P=G*Jn/12,Z=new Le;l.add(Z),Z.position.set(Math.sin(P)*4,0,-Math.cos(P)*4);const it=new qt(T.hue).offsetHSL((et()-.5)*.12,0,-.09);for(const[Xe,_n,ni,_i,Rn]of[[.47,.56,.08,.16,g],[.22,.37,.48,.68,g],[.44,.22,.87,.17,S],[.46,.46,.98,.09,g]])M(Z,new De(Xe,_n,_i,32),Rn,0,ni);for(const[Xe,_n]of[[.55,.065],[.47,.16],[.32,.4],[.245,.74],[.46,1.025]])N(Z,Xe,_n);N(Z,.34,1.03,.012,A({color:it}));const ot=new Le;Z.add(ot),ot.position.y=1.56;const wt=.24+et()*.105,Et=.85+et()*.42,Ot=et()*.13,pt=[[0,-.31],[.16,-.3],[wt,-.21],[wt+.028,-Ot],[wt,.08],[.12,.24],[.085,.29],[.09,.39]],Bt=new qo(pt.map(([Xe,_n])=>new It(Xe,_n*Et))),Tt=new Yo(Bt.getPoints(44),48),Rt=new gn({transparent:!0,depthWrite:!1,uniforms:{tint:{value:it}},vertexShader:`
 varying vec3 N,V;
 void main(){vec4 p=modelViewMatrix*vec4(position,1.);N=normalMatrix*normal;V=-p.xyz;gl_Position=projectionMatrix*p;}`,fragmentShader:`
 varying vec3 N,V;uniform vec3 tint;
 void main(){vec3 n=normalize(N),v=normalize(V);float f=pow(1.-abs(dot(n,v)),2.);
 float s=pow(max(0.,dot(reflect(-v,n),normalize(vec3(-.6,.7,.3)))),28.);
 gl_FragColor=vec4(tint*(.52+f)+vec3(f*.85+s),.23+.73*f+.68*s);
 #include <colorspace_fragment>
 }`});M(ot,Tt,Rt);const Zt=M(ot,new zs(.084+et()*.04,0),new Xh({color:it,emissive:it,emissiveIntensity:.65,flatShading:!0})),ae=N(ot,.177,0,.005);ae.rotation.z=et()*3,ae.rotation.x=et()*2,D(ot,85,wt*.74,.34,16777215,.026,et).position.y=-.18,K(ot,it,1.6,0,.48),K(ot,it,.68,0,.95);const Ee=.39*Et;for(const Xe of[Ee,Ee-.085])N(ot,.104,Xe,.019);M(ot,new De(.083,.07,.112,20),S,0,Ee+.052),M(ot,new Me(.058),A({color:it}),0,Ee+.15),N(ot,.161,-.298*Et,.014);const sn=M(ot,new Ke(.43,12,8),A({visible:!1}));sn.userData.i=G,mt.push({base:Z,body:ot,core:Zt,hit:sn,phase:et()*Jn})}const at=Math.floor(m/12)*12;t.slice(at,at+12).forEach(Ct);const ft=new Le;l.add(ft);for(let T=0;T<36;T++){const G=Jn*T/36,et=2.5+Math.sin(7*G)*1.3,P=M(ft,new Me(.06),A({color:T%2?16768161:10091263}),Math.sin(G)*et,3.4+Math.cos(G*5)*.64,Math.cos(G)*et);P.scale.y=1.8,K(P,P.material.color,.78,0,.7)}const dt=Ie("#help"),W=Ie("#focusDream"),U=Ie("#stick"),q=new Set,st=new It,j=new Eu,tt=getComputedStyle(U).display!=="none";function St(T){if(m=(T+t.length)%t.length,Math.floor(m/12)*12!==at){a({idx:m,pos:new X(0,1.56,0),yaw:-m%12*Jn/12,pitch:0});return}_=mt[m-at].base.position.clone().multiplyScalar(.51),_.y=1.56,s(460+m%12*24)}let xt=!1,yt,rt=null,vt=null,Mt,Pt=0;const Ut=Ie("#room"),Ht=Ie("#back");let Xt=null;const Wt=document.createElement("button");Wt.id="gate",Wt.textContent=tn("✧ 伙伴家园");const Y=$u(Ut,Wt,t.length>0);function _e(){Xt==null||Xt.dispose(),Xt=null,Ut.classList.remove("visiting")}Wt.onclick=()=>{rt||Xt||vt||(zt(),Y.close(),Ut.classList.add("visiting"),Xt=a_(Ut,o,K,D,n,s,_e,q,st,zt))};function Jt(T){Y.close();const G=t[T],et=mt[T-at];Mt={idx:T,pos:u.clone(),yaw:f,pitch:h},_=null,zt(),L=null,o.shadowMap.enabled=!p,o.shadowMap.type=vs,rt=b_(G,Pc(G.id+G.text),K,D,p),yt=o_(Ut,rt.quest,s,()=>xt=!1);const P=et.body.getWorldPosition(new X),Z=new qe(68,c.aspect,.04,80);if(Z.position.set(0,rt.flying?5:1.6,c.aspect<.6?5.35:4),rt.flying){const Et=document.createElement("div");Et.id="flight",Et.innerHTML='<button aria-label="Up">↑</button><button aria-label="Down">↓</button>',Ut.append(Et);for(const[Ot,pt]of[...Et.children].entries()){const Bt=Ot?"lower":"raise";pt.onpointerdown=Tt=>{pt.setPointerCapture(Tt.pointerId),q.add(Bt)},pt.onlostpointercapture=()=>q.delete(Bt)}}const it=new pn(p?384:640,p?384:640),ot=M(l,new $i(1,64),A({map:it.texture,transparent:!0,depthTest:!1,fog:!1}));ot.renderOrder=100,ot.position.copy(P),vt={begin:performance.now(),center:P,view:Z,rt:it,portal:ot,from:c.quaternion.clone(),to:null};const wt=c.clone();wt.lookAt(P),vt.to=wt.quaternion,Ut.className="entering",Ht.textContent="‹ Museum",Ht.onclick=()=>a(Mt),Ie("#add").textContent="Journal",Ie("#add").onclick=()=>r(G,Mt),Ie(".heading").firstChild.textContent="✧　"+tn(G.title)+"　✧",Ie(".heading div").textContent="",W.textContent="Follow light",W.onclick=()=>{if(G.id==="SKY"&&(rt.passed>=7||!rt.nearest))return a(Mt);rt.quest.stop(),xt=!xt},i.setAttribute("aria-label","Dream world")}function te(){if(!vt)return;const{rt:T,portal:G}=vt;l.remove(G),G.geometry.dispose(),G.material.dispose(),T.dispose(),vt=null}function At(T){const{begin:G,center:et,view:P,rt:Z,portal:it,from:ot,to:wt}=vt,Et=n?1:Math.min(1,Math.max(0,(T-G)/2700)),Ot=Et*Et*(3-2*Et);u.lerpVectors(Mt.pos,et,Ot*.982),c.quaternion.slerpQuaternions(ot,wt,Math.min(1,Ot*3)),it.quaternion.copy(c.quaternion),it.scale.setScalar(.105+.32*Ot),it.material.opacity=Math.min(1,Et*4);const pt=c.aspect;P.aspect=pt,P.updateProjectionMatrix();const Bt=2*u.distanceTo(et)*Math.tan(c.fov*Math.PI/360),Tt=it.scale.x*2/Bt;Z.texture.repeat.set(Tt/pt,Tt),Z.texture.offset.set(.5-Tt/pt/2,.5-Tt/2),rt.update(n?0:Et,P.position,T,s),o.setRenderTarget(Z),o.render(rt.scene,P),o.setRenderTarget(null),o.render(l,c),(Tt>Math.hypot(1,pt)||Et===1)&&(te(),f=h=0,u.copy(P.position),Pt=n?0:Et,Ut.className="dreaming",zt(),s(1046))}function he(T){if(rt)return;const G=mt[T-at];if(Math.hypot(u.x-G.base.position.x,u.z-G.base.position.z)>2.65){St(T);return}s(880),Jt(T)}Ie("#prev").onclick=()=>St(m-1),Ie("#next").onclick=()=>St(m+1),W.onclick=()=>t.length?he(m):Ie("#add").click();for(const T of["#prev","#next"])Ie(T).hidden=t.length<2;d(window,"keydown",T=>{if(!document.querySelector("#friends,#islandLife[open]")){if(Xt){T.code==="Escape"?_e():q.add(T.code);return}if(T.code==="KeyE"&&t.length&&!T.repeat){rt&&!vt?yt.activate():he(m);return}if(rt&&T.code==="Escape"){a(Mt);return}rt!=null&&rt.flying&&T.code==="Space"&&T.preventDefault(),q.add(T.code)}}),d(window,"keyup",T=>q.delete(T.code));function zt(){q.clear(),st.set(0,0),U.firstChild.style.transform=""}d(window,"blur",zt);function Yt(T){const G=U.getBoundingClientRect();st.set(T.clientX-G.left-48,T.clientY-G.top-48).clampLength(0,34),U.firstChild.style.transform="translate("+st.x+"px,"+st.y+"px)",st.divideScalar(34)}U.onpointerdown=T=>{U.setPointerCapture(T.pointerId),Yt(T)},U.onpointermove=T=>{U.hasPointerCapture(T.pointerId)&&Yt(T)},U.onlostpointercapture=()=>{st.set(0,0),U.firstChild.style.transform=""};let L;i.onpointerdown=T=>{L||(i.setPointerCapture(T.pointerId),Xt==null||Xt.start(T),L={x:T.clientX,y:T.clientY,id:T.pointerId,total:0})},i.onpointermove=T=>{if((L==null?void 0:L.id)!==T.pointerId)return;const G=T.clientX-L.x,et=T.clientY-L.y;if(L.total+=Math.hypot(G,et),L.x=T.clientX,L.y=T.clientY,Xt)return Xt.move(T,G,et,L.total);L.total>5&&(_=null,f-=G*.005,h=Ns.clamp(h-et*.004,-1.18,1.4))},i.onpointercancel=T=>{T.pointerId===(L==null?void 0:L.id)&&(Xt==null||Xt.finish(!0),L=null)},i.onpointerup=T=>{if((L==null?void 0:L.id)!==T.pointerId)return;const G=L.total<6;if(L=null,Xt==null||Xt.finish(G),!G||vt)return;if(Xt)return Xt.tap(T);if(j.setFromCamera(new It(2*T.clientX/innerWidth-1,1-2*T.clientY/innerHeight),c),rt){rt.touch(j,performance.now(),s);return}const et=j.intersectObjects(mt.map(P=>P.hit),!1)[0];et&&he(at+et.object.userData.i)};let E=performance.now();const nt=new X,bt=new X,$=new X(0,1,0);let ht=0,B=0;function V(T){var Bt;const G=Math.min(.075,(T-E)/1e3);if(E=T,Xt)return Xt.frame(T);if(vt){At(T);return}if(p&&!document.hidden&&(ht++,B+=G,ht===60)){const Tt=B>2.25?Math.max(.85,x-.2):B<1.25?Math.min(1.25,x+.1):x;Tt!==x&&(x=Tt,w()),ht=B=0}const et=n?0:T*.001;J.rotation.y=et*.018,ft.rotation.y=et*.038;const P=Tt=>Number(q.has(Tt)),Z=P("ArrowLeft")-P("ArrowRight");if(f+=Z*G*1.8,nt.set(P("KeyD")-P("KeyA")+st.x,0,P("KeyS")-P("KeyW")+P("ArrowDown")-P("ArrowUp")+st.y).clampLength(0,1),rt!=null&&rt.quest.talk.current){xt=!1,zt(),yt.update();const Tt=u.clone(),Rt=c.quaternion.clone();rt.quest.frameSpeaker(c),o.render(rt.scene,c),u.copy(Tt),c.quaternion.copy(Rt);return}if(rt){const Tt=rt.flying?Math.sign(P("Space")+P("raise")-P("ShiftLeft")-P("ShiftRight")-P("lower")):0;(nt.lengthSq()||Z||L||Tt)&&(xt=!1,rt.quest.stop());const Rt=rt.quest.destination||(xt?rt.nearest:null);if(Rt){nt.subVectors(Rt,u),rt.flying||(nt.y=0);const _n=Math.atan2(-nt.x,-nt.z)-f;f+=Math.atan2(Math.sin(_n),Math.cos(_n))*(n?1:1-Math.exp(-G*5)),h*=Math.exp(-G*5);const ni=nt.length(),_i=rt.quest.destination?rt.quest.stopDistance:.6;u.addScaledVector(nt.normalize(),n?Math.max(0,ni-_i):Math.min(ni,G*4.4*rt.quest.boost))}else rt.flying&&(nt.applyAxisAngle(new X(1,0,0),h),Tt&&(nt.y=Tt)),u.addScaledVector(nt.applyAxisAngle($,f),G*(rt.flying?6.4:4.2));c.rotation.set(h,f,0,"YXZ"),Pt+=n?0:G;const[Zt,ae]=rt.update(Pt,u,T,s,f);yt.update(),(Zt.startsWith("「")||!rt.nearest)&&(xt=!1);const Ee=((Bt=t[m])==null?void 0:Bt.id)==="SKY"&&(rt.passed>=7||!rt.nearest);W.hidden=!Ee&&(!rt.nearest||Zt.startsWith("「"));const sn=Ee?"✧ My museum":xt?"Stop":"Follow light";W.textContent!==sn&&(W.textContent=sn),dt.textContent!==Zt&&(dt.textContent=Zt);const Xe=rt.flying?(tt?"Hold ↑ ↓ to fly":"Space up · Shift down")+"　"+u.y.toFixed(1)+" m　✦ "+ae+"　◎ "+rt.passed+"/7":"Fragments　"+ae;Ie(".heading div").textContent!==Xe&&(Ie(".heading div").textContent=Xe),o.render(rt.scene,c);return}if((nt.lengthSq()||Z)&&(_=null),_){const Tt=n?1:1-Math.exp(-G*5);u.lerp(_,Tt);const Rt=Math.atan2(-_.x,-_.z)-f;f+=Math.atan2(Math.sin(Rt),Math.cos(Rt))*Tt,h*=1-Tt,u.distanceTo(_)<.01&&Math.cos(Rt)>.999&&(_=null)}else u.addScaledVector(nt.applyAxisAngle($,f),G*2.9);u.y=0,u.clampLength(0,7.35);for(const Tt of mt)nt.subVectors(u,Tt.base.position),nt.length()<.83&&u.copy(Tt.base.position).add(nt.setLength(.83));u.y=1.56,c.rotation.set(h,f,0,"YXZ"),c.getWorldDirection(bt);let it=.86;mt.forEach(({body:Tt,base:Rt,core:Zt,phase:ae},Ee)=>{Tt.position.y=1.56+.053*Math.sin(et*1.45+ae),Tt.rotation.y=et*.47+ae,Zt.rotation.x=et+ae,nt.subVectors(Rt.position,u),nt.y=0;const sn=nt.normalize().dot(bt);!_&&sn>it&&(it=sn,m=at+Ee)});const ot=mt[m-at],wt=ot&&Math.hypot(u.x-ot.base.position.x,u.z-ot.base.position.z)<=2.65,Et=ot?(wt?"Visit":"Approach")+" · "+tn(t[m].title):"Write a dream",Ot=t[m],pt=Ot?(t.length>12?"Room "+(at/12+1)+" · ":"")+Ot.date+"　·　"+Ot.symbols.split(" · ")[0]+"　·　"+(m+1)+" / "+t.length:"Write a dream to light a bottle";Ie(".heading div").textContent!==pt&&(Ie(".heading div").textContent=pt),W.textContent!==Et&&(W.textContent=Et,dt.textContent=tt?"Move with joystick · Drag to look · Tap a bottle":"WASD to move · Drag to look · Press E"),o.render(l,c)}return e!=null&&e.direct&&(c.rotation.set(h,f,0,"YXZ"),Jt(m)),e!=null&&e.direct||Y.start(),o.setAnimationLoop(V),()=>{te(),_e(),rt==null||rt.dispose(),v.abort(),o.setAnimationLoop(null),l.traverse(T=>{var G,et;(G=T.geometry)==null||G.dispose(),(et=T.material)==null||et.dispose()}),I.forEach(T=>T.dispose()),z.dispose(),o.dispose(),o.forceContextLoss()}}export{A_ as explore};
