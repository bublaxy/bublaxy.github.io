import{s as R,l as Cn,j as ps,c as Mn,t as ur,p as mn,a as ye,f as Jn,i as Hs,b as sa,d as ru,e as Kr,g as so,r as pf,h as yo,k as mf,m as Vi,n as Ri,o as gf,q as xf,u as Bl,v as _f,w as Zr,x as vf,y as ra,z as Mf,A as bo,B as Sf,C as Xs,D as yf,E as oa,F as bf,G as wf}from"./index-BDMH1ySl.js";const li={fish:["银鳞鱼","Silverscale",4,2],ore:["星矿","Star ore",5,3],wood:["星木","Wood",4,2],dew:["月露","Dew",3,1],dust:["星砂","Dust",6,3],stew:["月露鱼汤","Moon soup",0,8],grill:["星火烤鱼","Star roast",0,12],tank:["星海鱼缸","Star aquarium",0,17],clock:["潮汐钟","Tide clock",0,21],spring:["樱花灯","Bloom lantern"],summer:["珊瑚灯","Coral lantern"],fall:["枫叶灯","Maple lantern"],winter:["冰晶灯","Frost lantern"],coin:["月币","Coins"]},aa={stew:{fish:1,dew:1},grill:{fish:2,dust:1},tank:{fish:1,ore:2,wood:1},clock:{ore:3,wood:2,dust:1}},Ef=[["winter","冰湖星祭","Frozen Lake Festival",{ore:3,stew:1}],["spring","花朝集会","Blossom Fair",{wood:2,fish:2}],["summer","潮汐夜市","Summer Tides",{fish:3,dew:1}],["fall","丰收晚宴","Harvest Feast",{grill:1,wood:2}]],Rn=i=>R(...li[i]),Fi=(i,t)=>{var n;const e=["wood","dew","dust"].indexOf(t);return e>=0?i.bag[e]:((n=i.life)==null?void 0:n.stock[t])||0},la=(i,t)=>Object.entries(t).every(([e,n])=>Fi(i,e)>=n);function Ve(i,t,e){if(["tank","clock","spring","summer","fall","winter"].includes(t)&&(e>0||Fi(i,t)>0)){const s=i.keepsakes??(i.keepsakes=[]);s.includes(t)||s.push(t)}const n=["wood","dew","dust"].indexOf(t);n>=0?i.bag[n]+=e:i.life.stock[t]=Fi(i,t)+e}function Oi(i){const t=new Date(i),e=t.getMonth(),n=t.getFullYear(),s=Math.floor(Date.UTC(n,e,t.getDate())/864e5),r=Ef[Math.floor((e+1)%12/3)];return{serial:s,season:r,festival:r[0]+(n+(e===11?1:0)),tasks:["fish","ore",["cook","sell","craft"][s%3]]}}function gn(i,t){const e=i.life??(i.life={stock:{coin:10},jobs:{},festivals:[],thanks:{},boost:0}),{serial:n}=Oi(t);return(!e.day||e.day.serial!==n)&&(e.day={serial:n,progress:{},claimed:[],wishes:[]}),e}function ou(i){return Array.from(i).reduce((t,e)=>t+e.codePointAt(0),0)}const au=(i,t)=>["fish","ore","stew","grill"][(ou(i)+t)%4],qs=(i,t)=>["fish","ore","wood"][(ou(i)+t)%3];function Tf(i,t,e){var r;const n=gn(i,e),s=[];for(const o of t){const a=(r=n.jobs)[o]??(r[o]={since:e}),c=Math.max(0,Math.floor((e-a.since)/9e4));if(!c)continue;const l=qs(o,Oi(a.since).serial),u=Math.min(c,6)*(1+Math.min(2,Math.floor((n.thanks[o]||0)/3)));Ve(i,l,u),s.push({who:o,id:l,n:u}),a.since+=c*9e4}return s}function Af(i,t,e,n=[],s=Date.now()){var d,x;const r=gn(i,s),o=r.day,{festival:a,season:c,tasks:l}=Oi(s);let u={},f={},p=t;if(t==="catch"&&["fish","ore"].includes(e)){i.gathers=Math.min(2,(i.gathers||0)+1);const M=n.some(m=>qs(m,o.serial)===e);f[e]=1+Number(M)+ +(r.boost>0),r.boost&&r.boost--,p=e}else if(t==="make"&&Object.hasOwn(aa,e))u=aa[e],f[e]=1,p=["stew","grill"].includes(e)?"cook":"craft";else if(t==="eat"&&["stew","grill"].includes(e)){if(r.boost||!Fi(i,e))return;u[e]=1,r.boost=e==="stew"?3:5}else if(t==="buy"&&((d=li[e])!=null&&d[2]))u.coin=li[e][2],f[e]=1;else if(t==="sell"&&((x=li[e])!=null&&x[3]))u[e]=1,f.coin=li[e][3];else if(t==="wish"&&n.includes(e)){if(o.wishes.includes(e))return;u[au(e,o.serial)]=1,f={coin:12,dust:1}}else if(t==="daily"&&l.includes(e)){if(o.claimed.includes(e)||!o.progress[e])return;f={coin:6,wood:1}}else if(t==="season"&&e===a){if(r.festivals.includes(a))return;u=c[3],f={[c[0]]:1,coin:15}}else return;if(la(i,u)){t==="wish"&&(o.wishes.push(e),r.thanks[e]=(r.thanks[e]||0)+1),t==="daily"&&o.claimed.push(e),t==="season"&&r.festivals.push(a),o.progress[p]=(o.progress[p]||0)+1;for(const[M,m]of Object.entries(u))Ve(i,M,-m);for(const[M,m]of Object.entries(f))Ve(i,M,m);return f}}const ca=[["风羽","Wind feather","狮鹫说，第五座岛从海图上消失的那天，风里只剩半句歌。","The griffin heard half a song the day a fifth island vanished from the chart."],["潮珠","Tide pearl","水母从鲸歌里捞出后半句：有人替我们守着被遗忘的梦。","The medusa finds the missing verse in a whale song. Someone still guards our forgotten dreams."],["月种","Moon seed","古树根下埋着守梦人的信：我快忘了自己的名字。","A letter lies beneath the roots. “I guard your dreams, but my own name is fading.”"],["霜钥","Frost key","冰镜浮现一个名字：织夜。四枚信物能唤醒它，谁来接过它的长夜？","A name appears in the ice. Nightweaver. Four seals can wake it, but who will take its watch?"]];function tr(i){const t=i.voyage;return ca.map((e,n)=>{var s,r,o,a,c,l,u;return!!((r=(s=i.saga)==null?void 0:s.tokens)!=null&&r.includes(n)||(a=(o=i.album)==null?void 0:o.chapters)!=null&&a.includes(n)||(l=n?(c=t==null?void 0:t.islands)==null?void 0:c[n]:t==null?void 0:t.ruins)!=null&&l.won||!n&&((u=i.album)!=null&&u.lore)&&!i.album.chapters)})}function lu(i){var e,n;const t=tr(i).flatMap((s,r)=>s?[r]:[]);return!t.length||t.length===((n=(e=i.saga)==null?void 0:e.tokens)==null?void 0:n.length)?!1:((i.saga??(i.saga={})).tokens=t,!0)}const Rf=[["长夜的灯","Lamp of night","你接过灯，织夜第一次入睡。天亮时，窗边多了一封它写给你的梦。","You take the lamp. Nightweaver sleeps for the first time and leaves a dream on your sill."],["流星归海","Starfall","你打开星门，旧梦化作流星。织夜跟着最后一颗星，走进了你的家园。","You open the gate. Dreams fall like stars. Nightweaver follows the last one to your home."],["轮值星河","Shared watch","伙伴把灯分成四盏。四岛从此轮流守夜，你和织夜终于能一起做梦。","Your companions split the lamp in four. The islands take turns keeping watch. You and Nightweaver dream together."],["第五个黎明","The fifth dawn","伙伴唤出织夜的名字。梦群循声归来，在你们脚下织出永不消失的第五岛。","Your friends call Nightweaver by name. Returning dreams weave a fifth island that will never fade."]];function Cf(i,t,e){var o;if(!((o=i.saga)!=null&&o.victory)||!tr(i).every(Boolean)||![0,1].includes(t))return!1;const n=i.saga,s=t+(e>=5?2:0);n.last=s;const r=n.endings??(n.endings=[]);if(r.includes(s)||(gn(i,Date.now()),Ve(i,"dust",10),r.push(s)),!n.reward){const a=i.visitors??(i.visitors=[]);a.includes("织夜")||a.push("织夜"),Ve(i,"coin",300),n.reward=!0}return!0}const il=[["霜晶湾","Frost Bay","霜铃兔","Frost Hare","霜羽","Frost plume",10481663,4678030,"❄"],["樱雾岛","Bloom Isle","樱羽雀","Bloom Finch","花羽","Bloom plume",16755928,5600377,"✿"],["珊瑚礁","Coral Reef","潮汐鲸","Tide Whale","海羽","Tide plume",5832676,2124160,"≈"],["琥珀林","Amber Grove","枫灯狐","Maple Fox","枫羽","Maple plume",16759396,8409690,"❖"]];function ms(i=Date.now()){const{serial:t}=Oi(i),e=Math.floor((t+3)/7),n=e*7-3,s=Math.floor((new Date(n*864e5).getUTCMonth()+1)%12/3);let r=e;function o(){return r=Math.imul(r,1664525)+1013904223>>>0,r/4294967296}function a(p){for(let d=p.length-1;d>0;d--){const x=Math.floor(o()*(d+1));[p[d],p[x]]=[p[x],p[d]]}return p}const c=a([0,1,2,3]),l=a([0,1,2,3]),u=a([0,1,2,3]).concat(e%4),f=new Date((n+7)*864e5);return{week:e,season:s,order:c,layout:l,echo:u,pattern:e%4,end:f.getUTCMonth()+1+"/"+f.getUTCDate(),angle:(o()-.5)*.55}}const _o=(i,t)=>{var e;return((e=i.voyage)==null?void 0:e.week)===t?i.voyage:{week:t,lit:0,petals:[],chest:!1,echo:0}};function Pf(i,t,e,n=Date.now()){var o,a;const s=ms(n);if(t!==s.week||((o=i.voyage)==null?void 0:o.week)>t)return!1;const r=_o(i,t);if(e==="chest"){if(r.chest||r.lit!==4)return!1;r.chest=!0;const c=i.beacons??(i.beacons=[]);c.includes(s.season)||c.push(s.season),gn(i,n),Ve(i,"beacon"+s.season,1),Ve(i,"coin",20)}else if(Number.isInteger(e)&&e>=4&&e<=6){if(r.petals.includes(e))return!1;if(r.petals.push(e),r.petals.length===3){const c=i.visitors??(i.visitors=[]),l=il[s.season][2];c.includes(l)||c.push(l),gn(i,n),Ve(i,"dust",3)}}else if(Number.isInteger(e)&&e>=0&&e<4)if(r.chest){if(r.echo>=5)return!1;if(r.echo=s.echo[r.echo]===e?r.echo+1:0,r.echo===5){const c=(a=i.album??(i.album={})).plumes??(a.plumes=[]);c.includes(s.season)||c.push(s.season),gn(i,n),Ve(i,"coin",35)}}else{if(r.lit===4)return!1;r.lit=s.order[r.lit]===e?r.lit+1:0}else return!1;return i.voyage=r,!0}const je=6,fs=32,Lf=[3,7,14,12],zl=i=>/鹿|鲸|狗/.test(i)?"ward":/狐|猫(?!头鹰)/.test(i)?"track":/鸟|雀|猫头鹰/.test(i)?"insight":"swift";function ua(i){let t=i*1987;const e=d=>(t=Math.imul(t,1664525)+1013904223>>>0,Math.floor(t/4294967296*d)),n=Array.from({length:je*je},()=>[]),s=[fs],r=new Set(s);for(;s.length;){const d=s.at(-1),x=[d-1,d+1,d-je,d+je].filter(m=>m>=0&&m<je*je&&!r.has(m)&&(Math.abs(d-m)===je||Math.floor(d/je)===Math.floor(m/je)));if(!x.length){s.pop();continue}const M=x[e(x.length)];n[d].push(M),n[M].push(d),r.add(M),s.push(M)}function o(d,x){const M=[d],m=new Map([[d,null]]);for(const _ of M)for(const y of n[_])m.has(y)||(m.set(y,_),M.push(y));const h=[];for(let _=x;_!=null&&_!==d;_=m.get(_))h.unshift(_);return h}const a=n.map((d,x)=>x).sort((d,x)=>o(fs,d).length-o(fs,x).length),c=a.at(-1),l=[a[9+e(5)],a[21+e(6)]],u=a.filter(d=>d!==c&&d!==fs&&!l.includes(d)&&n[d].length===1).at(-1)??a[18],f=l.map(()=>1+e(13)),p=[e(3),e(3),e(3),e(3)];return{links:n,guardian:c,locks:l,secret:u,path:o,lamps:f,strikes:p}}function fa(i,t,e=0){var s;const n=_o(i,t);return(e?(s=n.islands)==null?void 0:s[e]:n.ruins)||{lit:[],chest:!1,won:!1}}function Df(i,t,e,n=Date.now(),s=0){var a;if(!Number.isInteger(s)||s<0||s>4||s===4&&!tr(i).every(Boolean)||ms(n).week!==t||((a=i.voyage)==null?void 0:a.week)>t)return!1;const r=_o(i,t),o=fa(i,t,s);if(e===0||e===1){if(o.lit.includes(e))return!1;o.lit.push(e)}else if(e==="chest"){if(o.chest)return!1;o.chest=!0,gn(i,n),Ve(i,"relic",1),Ve(i,"dust",5)}else if(e==="won"){if(o.won||o.lit.length!==2)return!1;o.won=!0,gn(i,n),Ve(i,"coin",60),(i.album??(i.album={})).aegis=!0}else return!1;return o.chest&&o.won&&cu(i,s,n),s?(r.islands??(r.islands={}))[s]=o:r.ruins=o,i.voyage=r,lu(i),s===4&&o.won&&(i.saga.victory=!0),!0}function cu(i,t,e){const n=i.album??(i.album={});n.lore=!0;const s=n.chapters??(n.chapters=[]);return s.includes(t)?!1:(s.push(t),gn(i,e),Ve(i,"totem"+t,1),!0)}function If(i){var t;return!((t=i.album)!=null&&t.lore)||i.album.chapters?!1:cu(i,0,Date.now())}const uu=i=>[0,1,2,3].every(t=>{var e;return(e=i==null?void 0:i.endings)==null?void 0:e.includes(t)}),Ui=i=>{var t,e;return((e=(t=i.saga)==null?void 0:t.night)==null?void 0:e.rooms.filter(n=>n.won).length)||0};function Nf(i){const t=i.saga;if(!(t!=null&&t.reward)||t.night)return!1;const e=[0,1,2,3,4];for(let n=4;n>0;n--){const s=Math.floor(Math.random()*(n+1));[e[n],e[s]]=[e[s],e[n]]}return t.night={seed:Math.floor(Math.random()*1e8),rooms:e.map(n=>({event:n,lit:[],won:!1,chest:!1}))},!0}function Uf(i,t){const e=ua(i+t*3571);return e.strikes.push(...ua(i+t*3571+1).strikes.slice(0,t===4?4:2)),e}const kl=(i,t)=>(i.event+t+(t%2?1:0)+Math.floor(t/3))%3;function Ff(i,t,e){var s,r;const n=(r=(s=i.saga)==null?void 0:s.night)==null?void 0:r.rooms[t];if(!n||t>Ui(i))return!1;if(e===0||e===1){if(n.lit.includes(e))return!1;n.lit.push(e)}else if(e==="chest"){if(n.chest)return!1;n.chest=!0,gn(i,Date.now()),Ve(i,"dust",15)}else if(e==="listen"||e==="guard"){if(n.choice||n.lit.length!==2)return!1;n.choice=e}else if(e==="won"){if(!n.choice||n.won||n.lit.length!==2)return!1;n.won=!0,gn(i,Date.now()),Ve(i,"coin",100),t===4&&Ve(i,"totem5",1)}else return!1;return!0}function Of(i){var t;return!((t=i.saga)!=null&&t.victory)||!uu(i.saga)||i.saga.dawn?!1:(gn(i,Date.now()),Ve(i,"totem6",1),i.saga.dawn=!0,!0)}const Bf=[["无声的钟","Silent bell","钟摆停在你出生前一刻。","The pendulum stopped just before your birth.","钟里藏着你第一次笑的声音。","Inside the bell you hear your very first laugh."],["逆流来信","Letter upstream","一封湿透的信逆流而上，收件人是织夜。","A sodden letter floats upstream to Nightweaver.","信上只有一行：这次，换我等你回家。","One line remains. “My turn to wait for you at home.”"],["睡着的树","Sleeping tree","树在梦里轻声喊你的名字。","A tree whispers your name in its sleep.","树根缠着一枚旧路标，箭头指向你的枕边。","Roots cradle a signpost pointing to your pillow."],["雪中足迹","Snow prints","身后的脚印比你们多一双。","An extra trail of footsteps follows you.","是年幼的织夜。它一直害怕独自醒来。","A younger Nightweaver was afraid to wake alone."],["掉色的星","Fading star","星星的光从织夜指尖漏下。","Starlight slips through Nightweaver’s fingers.","每一束光都是一个醒来后仍记得它的人。","Each ray belongs to someone who remembered it after waking."]];/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const sl="188",zf=0,Gl=1,kf=2,Ys=1,Gf=2,Vs=3,Bi=0,xn=1,On=2,hs=0,Ks=1,er=2,Hl=3,Vl=4,Hf=5,cs=100,Vf=101,Wf=102,Xf=103,qf=104,Yf=200,Kf=201,Zf=202,Jf=203,fu=204,hu=205,$f=206,Qf=207,jf=208,th=209,eh=210,nh=211,ih=212,sh=213,rh=214,ha=0,da=1,pa=2,nr=3,ma=4,ga=5,xa=6,_a=7,rl=0,oh=1,ah=2,ui=0,du=1,pu=2,mu=3,gu=4,xu=5,_u=6,vu=7,Mu=300,yi=301,zi=302,Jr=303,$r=304,va=1e3,ci=1001,Ma=1002,ke=1003,wo=1004,Wl=1005,Sn=1006,lh=1007,gs=1008,En=1009,Su=1010,yu=1011,ir=1012,ol=1013,Qn=1014,Tn=1015,jn=1016,al=1017,ll=1018,xs=1020,bu=35902,wu=35899,Eu=1021,Tu=1022,$n=1023,hi=1026,oi=1027,cl=1028,ul=1029,ki=1030,fl=1031,hl=1033,Qr=33776,jr=33777,to=33778,eo=33779,Sa=35840,ya=35841,ba=35842,wa=35843,Ea=36196,Ta=37492,Aa=37496,Ra=37488,Ca=37489,ro=37490,Pa=37491,La=37808,Da=37809,Ia=37810,Na=37811,Ua=37812,Fa=37813,Oa=37814,Ba=37815,za=37816,ka=37817,Ga=37818,Ha=37819,Va=37820,Wa=37821,Xa=36492,qa=36494,Ya=36495,Ka=36283,Za=36284,oo=36285,Ja=36286,ch=3200,ao=0,uh=1,Si="",wn="srgb",lo="srgb-linear",co="linear",Re="srgb",Eo=7680,fh=519,hh=512,dh=513,ph=514,Au=515,mh=516,gh=517,Ru=518,Cu=519,Pu=35044,Xl="300 es",Bn=2e3,sr=2001;function xh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function rr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function _h(){const i=rr("canvas");return i.style.display="block",i}const ql={};function uo(...i){const t="THREE."+i.shift();console.log(t,...i)}function Lu(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function le(...i){i=Lu(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Se(...i){i=Lu(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function zn(...i){const t=i.join(" ");t in ql||(ql[t]=!0,le(...i))}function vh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Mh={[ha]:ha,[pa]:xa,[ma]:ma,[nr]:ga,[da]:da,[xa]:pa,[_a]:_a,[ga]:nr};class Gi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Yl=1234567;const Zs=Math.PI/180,or=180/Math.PI;function wi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]+"-"+rn[t&255]+rn[t>>8&255]+"-"+rn[t>>16&15|64]+rn[t>>24&255]+"-"+rn[e&63|128]+rn[e>>8&255]+"-"+rn[e>>16&255]+rn[e>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function de(i,t,e){return Math.max(t,Math.min(e,i))}function dl(i,t){return(i%t+t)%t}function Sh(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function yh(i,t,e){return i!==t?(e-i)/(t-i):0}function Js(i,t,e){return(1-e)*i+e*t}function bh(i,t,e,n){return Js(i,t,1-Math.exp(-e*n))}function wh(i,t=1){return t-Math.abs(dl(i,t*2)-t)}function Eh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Th(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Ah(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Rh(i,t){return i+Math.random()*(t-i)}function Ch(i){return i*(.5-Math.random())}function Ph(i){i!==void 0&&(Yl=i);let t=Yl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Lh(i){return i*Zs}function Dh(i){return i*or}function Ih(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Nh(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function fo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Uh(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),u=o((t+n)/2),f=r((t-n)/2),p=o((t-n)/2),d=r((n-t)/2),x=o((n-t)/2);switch(s){case"XYX":i.set(a*u,c*f,c*p,a*l);break;case"YZY":i.set(c*p,a*u,c*f,a*l);break;case"ZXZ":i.set(c*f,c*p,a*u,a*l);break;case"XZX":i.set(a*u,c*x,c*d,a*l);break;case"YXY":i.set(c*d,a*u,c*x,a*l);break;case"ZYZ":i.set(c*x,c*d,a*u,a*l);break;default:le("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function vo(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function pl(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;const e=vo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function ml(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;const e=vo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}const _s={DEG2RAD:Zs,RAD2DEG:or,generateUUID:wi,clamp:de,euclideanModulo:dl,mapLinear:Sh,inverseLerp:yh,lerp:Js,damp:bh,pingpong:wh,smoothstep:Eh,smootherstep:Th,randInt:Ah,randFloat:Rh,randFloatSpread:Ch,seededRandom:Ph,degToRad:Lh,radToDeg:Dh,isPowerOfTwo:Ih,ceilPowerOfTwo:Nh,floorPowerOfTwo:fo,setQuaternionFromProperEuler:Uh,normalize:ml,denormalize:pl},Il=class Il{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Il.prototype.isVector2=!0;let Ht=Il;class Es{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],f=n[s+3],p=r[o+0],d=r[o+1],x=r[o+2],M=r[o+3];if(f!==M||c!==p||l!==d||u!==x){let m=c*p+l*d+u*x+f*M;m<0&&(p=-p,d=-d,x=-x,M=-M,m=-m);let h=1-a;if(m<.9995){const _=Math.acos(m),y=Math.sin(_);h=Math.sin(h*_)/y,a=Math.sin(a*_)/y,c=c*h+p*a,l=l*h+d*a,u=u*h+x*a,f=f*h+M*a}else{c=c*h+p*a,l=l*h+d*a,u=u*h+x*a,f=f*h+M*a;const _=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=_,l*=_,u*=_,f*=_}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],f=r[o],p=r[o+1],d=r[o+2],x=r[o+3];return t[e]=a*x+u*f+c*d-l*p,t[e+1]=c*x+u*p+l*f-a*d,t[e+2]=l*x+u*d+a*p-c*f,t[e+3]=u*x-a*f-c*p-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),f=a(r/2),p=c(n/2),d=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=p*u*f+l*d*x,this._y=l*d*f-p*u*x,this._z=l*u*x+p*d*f,this._w=l*u*f-p*d*x;break;case"YXZ":this._x=p*u*f+l*d*x,this._y=l*d*f-p*u*x,this._z=l*u*x-p*d*f,this._w=l*u*f+p*d*x;break;case"ZXY":this._x=p*u*f-l*d*x,this._y=l*d*f+p*u*x,this._z=l*u*x+p*d*f,this._w=l*u*f-p*d*x;break;case"ZYX":this._x=p*u*f-l*d*x,this._y=l*d*f+p*u*x,this._z=l*u*x-p*d*f,this._w=l*u*f+p*d*x;break;case"YZX":this._x=p*u*f+l*d*x,this._y=l*d*f+p*u*x,this._z=l*u*x-p*d*f,this._w=l*u*f-p*d*x;break;case"XZY":this._x=p*u*f-l*d*x,this._y=l*d*f-p*u*x,this._z=l*u*x+p*d*f,this._w=l*u*f+p*d*x;break;default:le("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],f=e[10],p=n+a+f;if(p>0){const d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>f){const d=2*Math.sqrt(1+n-a-f);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>f){const d=2*Math.sqrt(1+a-n-f);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{const d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(de(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){const l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,e=Math.sin(e*l)/u,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Nl=class Nl{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Kl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Kl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),u=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+c*l+o*f-a*u,this.y=n+c*u+a*l-r*f,this.z=s+c*f+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return To.copy(this).projectOnVector(t),this.sub(To)}reflect(t){return this.sub(To.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Nl.prototype.isVector3=!0;let K=Nl;const To=new K,Kl=new Es,Ul=class Ul{constructor(t,e,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){const u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],f=n[7],p=n[2],d=n[5],x=n[8],M=s[0],m=s[3],h=s[6],_=s[1],y=s[4],v=s[7],b=s[2],S=s[5],g=s[8];return r[0]=o*M+a*_+c*b,r[3]=o*m+a*y+c*S,r[6]=o*h+a*v+c*g,r[1]=l*M+u*_+f*b,r[4]=l*m+u*y+f*S,r[7]=l*h+u*v+f*g,r[2]=p*M+d*_+x*b,r[5]=p*m+d*y+x*S,r[8]=p*h+d*v+x*g,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],f=u*o-a*l,p=a*c-u*r,d=l*r-o*c,x=e*f+n*p+s*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/x;return t[0]=f*M,t[1]=(s*l-u*n)*M,t[2]=(a*n-s*o)*M,t[3]=p*M,t[4]=(u*e-s*c)*M,t[5]=(s*r-a*e)*M,t[6]=d*M,t[7]=(n*c-l*e)*M,t[8]=(o*e-n*r)*M,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return zn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ao.makeScale(t,e)),this}rotate(t){return zn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ao.makeRotation(-t)),this}translate(t,e){return zn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ao.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ul.prototype.isMatrix3=!0;let ue=Ul;const Ao=new ue,Zl=new ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jl=new ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fh(){const i={enabled:!0,workingColorSpace:lo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Re&&(s.r=fi(s.r),s.g=fi(s.g),s.b=fi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Re&&(s.r=ds(s.r),s.g=ds(s.g),s.b=ds(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Si?co:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[lo]:{primaries:t,whitePoint:n,transfer:co,toXYZ:Zl,fromXYZ:Jl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:wn},outputColorSpaceConfig:{drawingBufferColorSpace:wn}},[wn]:{primaries:t,whitePoint:n,transfer:Re,toXYZ:Zl,fromXYZ:Jl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:wn}}}),i}const _e=Fh();function fi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ds(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Wi;class Oh{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Wi===void 0&&(Wi=rr("canvas")),Wi.width=t.width,Wi.height=t.height;const s=Wi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Wi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=rr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=fi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(fi(e[n]/255)*255):e[n]=fi(e[n]);return{data:e,width:t.width,height:t.height}}else return le("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Bh=0;class gl{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Bh++}),this.uuid=wi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ro(s[o].image)):r.push(Ro(s[o]))}else r=Ro(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Ro(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Oh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(le("Texture: Unable to serialize Texture."),{})}let zh=0;const Co=new K;class tn extends Gi{constructor(t=tn.DEFAULT_IMAGE,e=tn.DEFAULT_MAPPING,n=ci,s=ci,r=Sn,o=gs,a=$n,c=En,l=tn.DEFAULT_ANISOTROPY,u=Si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zh++}),this.uuid=wi(),this.name="",this.source=new gl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ht(0,0),this.repeat=new Ht(1,1),this.center=new Ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ue,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Co).x}get height(){return this.source.getSize(Co).y}get depth(){return this.source.getSize(Co).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){le(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){le(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Mu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case va:t.x=t.x-Math.floor(t.x);break;case ci:t.x=t.x<0?0:1;break;case Ma:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case va:t.y=t.y-Math.floor(t.y);break;case ci:t.y=t.y<0?0:1;break;case Ma:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=Mu;tn.DEFAULT_ANISOTROPY=1;const Fl=class Fl{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){const e=de(t.w,-1,1);this.w=2*Math.acos(e);const n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],u=c[4],f=c[8],p=c[1],d=c[5],x=c[9],M=c[2],m=c[6],h=c[10];if(Math.abs(u-p)<.01&&Math.abs(f-M)<.01&&Math.abs(x-m)<.01){if(Math.abs(u+p)<.1&&Math.abs(f+M)<.1&&Math.abs(x+m)<.1&&Math.abs(l+d+h-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(l+1)/2,v=(d+1)/2,b=(h+1)/2,S=(u+p)/4,g=(f+M)/4,E=(x+m)/4;return y>v&&y>b?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=S/n,r=g/n):v>b?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=S/s,r=E/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=g/r,s=E/r),this.set(n,s,r,e),this}let _=Math.sqrt((m-x)*(m-x)+(f-M)*(f-M)+(p-u)*(p-u));return Math.abs(_)<.001&&(_=1),this.x=(m-x)/_,this.y=(f-M)/_,this.z=(p-u)/_,this.w=Math.acos((l+d+h-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this.w=de(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this.w=de(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Fl.prototype.isVector4=!0;let Ue=Fl;class kh extends Gi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ue(0,0,t,e),this.scissorTest=!1,this.viewport=new Ue(0,0,t,e),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new tn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:Sn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){const a=this.textures[r],c=a.images?a.images[0]:a.image;c.width=t,c.height=e,c.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new gl(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class kn extends kh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Du extends tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ke,this.minFilter=ke,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Gh extends tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ke,this.minFilter=ke,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const xo=class xo{constructor(t,e,n,s,r,o,a,c,l,u,f,p,d,x,M,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,u,f,p,d,x,M,m)}set(t,e,n,s,r,o,a,c,l,u,f,p,d,x,M,m){const h=this.elements;return h[0]=t,h[4]=e,h[8]=n,h[12]=s,h[1]=r,h[5]=o,h[9]=a,h[13]=c,h[2]=l,h[6]=u,h[10]=f,h[14]=p,h[3]=d,h[7]=x,h[11]=M,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new xo().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,s=1/Xi.setFromMatrixColumn(t,0).length(),r=1/Xi.setFromMatrixColumn(t,1).length(),o=1/Xi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const p=o*u,d=o*f,x=a*u,M=a*f;e[0]=c*u,e[4]=-c*f,e[8]=l,e[1]=d+x*l,e[5]=p-M*l,e[9]=-a*c,e[2]=M-p*l,e[6]=x+d*l,e[10]=o*c}else if(t.order==="YXZ"){const p=c*u,d=c*f,x=l*u,M=l*f;e[0]=p+M*a,e[4]=x*a-d,e[8]=o*l,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=d*a-x,e[6]=M+p*a,e[10]=o*c}else if(t.order==="ZXY"){const p=c*u,d=c*f,x=l*u,M=l*f;e[0]=p-M*a,e[4]=-o*f,e[8]=x+d*a,e[1]=d+x*a,e[5]=o*u,e[9]=M-p*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const p=o*u,d=o*f,x=a*u,M=a*f;e[0]=c*u,e[4]=x*l-d,e[8]=p*l+M,e[1]=c*f,e[5]=M*l+p,e[9]=d*l-x,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const p=o*c,d=o*l,x=a*c,M=a*l;e[0]=c*u,e[4]=M-p*f,e[8]=x*f+d,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=d*f+x,e[10]=p-M*f}else if(t.order==="XZY"){const p=o*c,d=o*l,x=a*c,M=a*l;e[0]=c*u,e[4]=-f,e[8]=l*u,e[1]=p*f+M,e[5]=o*u,e[9]=d*f-x,e[2]=x*f-d,e[6]=a*u,e[10]=M*f+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Hh,t,Vh)}lookAt(t,e,n){const s=this.elements;return yn.subVectors(t,e),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),xi.crossVectors(n,yn),xi.lengthSq()===0&&(Math.abs(n.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),xi.crossVectors(n,yn)),xi.normalize(),mr.crossVectors(yn,xi),s[0]=xi.x,s[4]=mr.x,s[8]=yn.x,s[1]=xi.y,s[5]=mr.y,s[9]=yn.y,s[2]=xi.z,s[6]=mr.z,s[10]=yn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],f=n[5],p=n[9],d=n[13],x=n[2],M=n[6],m=n[10],h=n[14],_=n[3],y=n[7],v=n[11],b=n[15],S=s[0],g=s[4],E=s[8],I=s[12],w=s[1],D=s[5],F=s[9],C=s[13],G=s[2],z=s[6],B=s[10],k=s[14],X=s[3],P=s[7],Z=s[11],dt=s[15];return r[0]=o*S+a*w+c*G+l*X,r[4]=o*g+a*D+c*z+l*P,r[8]=o*E+a*F+c*B+l*Z,r[12]=o*I+a*C+c*k+l*dt,r[1]=u*S+f*w+p*G+d*X,r[5]=u*g+f*D+p*z+d*P,r[9]=u*E+f*F+p*B+d*Z,r[13]=u*I+f*C+p*k+d*dt,r[2]=x*S+M*w+m*G+h*X,r[6]=x*g+M*D+m*z+h*P,r[10]=x*E+M*F+m*B+h*Z,r[14]=x*I+M*C+m*k+h*dt,r[3]=_*S+y*w+v*G+b*X,r[7]=_*g+y*D+v*z+b*P,r[11]=_*E+y*F+v*B+b*Z,r[15]=_*I+y*C+v*k+b*dt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],f=t[6],p=t[10],d=t[14],x=t[3],M=t[7],m=t[11],h=t[15],_=c*d-l*p,y=a*d-l*f,v=a*p-c*f,b=o*d-l*u,S=o*p-c*u,g=o*f-a*u;return e*(M*_-m*y+h*v)-n*(x*_-m*b+h*S)+s*(x*y-M*b+h*g)-r*(x*v-M*S+m*g)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],u=t[10];return e*(o*u-a*l)-n*(r*u-a*c)+s*(r*l-o*c)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],f=t[9],p=t[10],d=t[11],x=t[12],M=t[13],m=t[14],h=t[15],_=e*a-n*o,y=e*c-s*o,v=e*l-r*o,b=n*c-s*a,S=n*l-r*a,g=s*l-r*c,E=u*M-f*x,I=u*m-p*x,w=u*h-d*x,D=f*m-p*M,F=f*h-d*M,C=p*h-d*m,G=_*C-y*F+v*D+b*w-S*I+g*E;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/G;return t[0]=(a*C-c*F+l*D)*z,t[1]=(s*F-n*C-r*D)*z,t[2]=(M*g-m*S+h*b)*z,t[3]=(p*S-f*g-d*b)*z,t[4]=(c*w-o*C-l*I)*z,t[5]=(e*C-s*w+r*I)*z,t[6]=(m*v-x*g-h*y)*z,t[7]=(u*g-p*v+d*y)*z,t[8]=(o*F-a*w+l*E)*z,t[9]=(n*w-e*F-r*E)*z,t[10]=(x*S-M*v+h*_)*z,t[11]=(f*v-u*S-d*_)*z,t[12]=(a*I-o*D-c*E)*z,t[13]=(e*D-n*I+s*E)*z,t[14]=(M*y-x*b-m*_)*z,t[15]=(u*b-f*y+p*_)*z,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,f=a+a,p=r*l,d=r*u,x=r*f,M=o*u,m=o*f,h=a*f,_=c*l,y=c*u,v=c*f,b=n.x,S=n.y,g=n.z;return s[0]=(1-(M+h))*b,s[1]=(d+v)*b,s[2]=(x-y)*b,s[3]=0,s[4]=(d-v)*S,s[5]=(1-(p+h))*S,s[6]=(m+_)*S,s[7]=0,s[8]=(x+y)*g,s[9]=(m-_)*g,s[10]=(1-(p+M))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Xi.set(s[0],s[1],s[2]).length();const a=Xi.set(s[4],s[5],s[6]).length(),c=Xi.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Dn.copy(this);const l=1/o,u=1/a,f=1/c;return Dn.elements[0]*=l,Dn.elements[1]*=l,Dn.elements[2]*=l,Dn.elements[4]*=u,Dn.elements[5]*=u,Dn.elements[6]*=u,Dn.elements[8]*=f,Dn.elements[9]*=f,Dn.elements[10]*=f,e.setFromRotationMatrix(Dn),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,s,r,o,a=Bn,c=!1){const l=this.elements,u=2*r/(e-t),f=2*r/(n-s),p=(e+t)/(e-t),d=(n+s)/(n-s);let x,M;if(c)x=r/(o-r),M=o*r/(o-r);else if(a===Bn)x=-(o+r)/(o-r),M=-2*o*r/(o-r);else if(a===sr)x=-o/(o-r),M=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=M,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Bn,c=!1){const l=this.elements,u=2/(e-t),f=2/(n-s),p=-(e+t)/(e-t),d=-(n+s)/(n-s);let x,M;if(c)x=1/(o-r),M=o/(o-r);else if(a===Bn)x=-2/(o-r),M=-(o+r)/(o-r);else if(a===sr)x=-1/(o-r),M=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=x,l[14]=M,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};xo.prototype.isMatrix4=!0;let Ee=xo;const Xi=new K,Dn=new Ee,Hh=new K(0,0,0),Vh=new K(1,1,1),xi=new K,mr=new K,yn=new K,$l=new Ee,Ql=new Es;class di{constructor(t=0,e=0,n=0,s=di.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],f=s[2],p=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(de(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-de(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(de(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-de(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(de(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-de(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:le("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return $l.makeRotationFromQuaternion(t),this.setFromRotationMatrix($l,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ql.setFromEuler(this),this.setFromQuaternion(Ql,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}di.DEFAULT_ORDER="XYZ";class xl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Wh=0;const jl=new K,qi=new Es,ti=new Ee,gr=new K,Ps=new K,Xh=new K,qh=new Es,tc=new K(1,0,0),ec=new K(0,1,0),nc=new K(0,0,1),ic={type:"added"},Yh={type:"removed"},Yi={type:"childadded",child:null},Po={type:"childremoved",child:null};let Lo=!0,Do=!0;class en extends Gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wh++}),this.uuid=wi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=en.DEFAULT_UP.clone();const t=new K,e=new di,n=new Es,s=new K(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ee},normalMatrix:{value:new ue}}),this.matrix=new Ee,this.matrixWorld=new Ee,this.matrixAutoUpdate=Lo,this.matrixWorldAutoUpdate=Do,this.matrixWorldNeedsUpdate=!1,this.layers=new xl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return qi.setFromAxisAngle(t,e),this.quaternion.multiply(qi),this}rotateOnWorldAxis(t,e){return qi.setFromAxisAngle(t,e),this.quaternion.premultiply(qi),this}rotateX(t){return this.rotateOnAxis(tc,t)}rotateY(t){return this.rotateOnAxis(ec,t)}rotateZ(t){return this.rotateOnAxis(nc,t)}translateOnAxis(t,e){return jl.copy(t).applyQuaternion(this.quaternion),this.position.add(jl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(tc,t)}translateY(t){return this.translateOnAxis(ec,t)}translateZ(t){return this.translateOnAxis(nc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?gr.copy(t):gr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ps.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(Ps,gr,this.up):ti.lookAt(gr,Ps,this.up),this.quaternion.setFromRotationMatrix(ti),s&&(ti.extractRotation(s.matrixWorld),qi.setFromRotationMatrix(ti),this.quaternion.premultiply(qi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Se("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ic),Yi.child=t,this.dispatchEvent(Yi),Yi.child=null):Se("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Yh),Po.child=t,this.dispatchEvent(Po),Po.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ti.multiply(t.parent.matrixWorld)),t.applyMatrix4(ti),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ic),Yi.child=t,this.dispatchEvent(Yi),Yi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ps,t,Xh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ps,qh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),f=o(t.shapes),p=o(t.skeletons),d=o(t.animations),x=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),p.length>0&&(n.skeletons=p),d.length>0&&(n.animations=d),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Lo}static set DEFAULT_MATRIX_AUTO_UPDATE(t){zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Lo=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Do}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Do=t}}en.DEFAULT_UP=new K(0,1,0);class Fe extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Kh={type:"move"};class Io{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const M of t.hand.values()){const m=e.getJointPose(M,n),h=this._getHandJoint(l,M);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}const u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],p=u.position.distanceTo(f.position),d=.02,x=.005;l.inputState.pinching&&p>d+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&p<=d-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Kh)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Fe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Iu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},In={h:0,s:0,l:0},Ci={h:0,s:0,l:0};function No(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class te{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=wn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,_e.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=_e.workingColorSpace){return this.r=t,this.g=e,this.b=n,_e.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=_e.workingColorSpace){if(t=dl(t,1),e=de(e,0,1),n=de(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=No(o,r,t+1/3),this.g=No(o,r,t),this.b=No(o,r,t-1/3)}return _e.colorSpaceToWorking(this,s),this}setStyle(t,e=wn){function n(r){r!==void 0&&parseFloat(r)<1&&le("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:le("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);le("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=wn){const n=Iu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):le("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=fi(t.r),this.g=fi(t.g),this.b=fi(t.b),this}copyLinearToSRGB(t){return this.r=ds(t.r),this.g=ds(t.g),this.b=ds(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=wn){return _e.workingToColorSpace(on.copy(this),t),Math.round(de(on.r*255,0,255))*65536+Math.round(de(on.g*255,0,255))*256+Math.round(de(on.b*255,0,255))}getHexString(t=wn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=_e.workingColorSpace){_e.workingToColorSpace(on.copy(this),e);const n=on.r,s=on.g,r=on.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const f=o-a;switch(l=u<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=_e.workingColorSpace){return _e.workingToColorSpace(on.copy(this),e),t.r=on.r,t.g=on.g,t.b=on.b,t}getStyle(t=wn){_e.workingToColorSpace(on.copy(this),t);const e=on.r,n=on.g,s=on.b;return t!==wn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(In),this.setHSL(In.h+t,In.s+e,In.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(In),t.getHSL(Ci),In.s===0&&(In.h=Ci.h),Ci.s===0&&(Ci.h=In.h);const n=Js(In.h,Ci.h,e),s=Js(In.s,Ci.s,e),r=Js(In.l,Ci.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const on=new te;te.NAMES=Iu;class Ts{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new te(t),this.density=e}clone(){return new Ts(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class fr extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new di,this.environmentIntensity=1,this.environmentRotation=new di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Nn=new K,ei=new K,Uo=new K,ni=new K,Ki=new K,Zi=new K,sc=new K,Fo=new K,Oo=new K,Bo=new K,zo=new Ue,ko=new Ue,Go=new Ue;class ai{constructor(t=new K,e=new K,n=new K){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Nn.subVectors(t,e),s.cross(Nn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Nn.subVectors(s,e),ei.subVectors(n,e),Uo.subVectors(t,e);const o=Nn.dot(Nn),a=Nn.dot(ei),c=Nn.dot(Uo),l=ei.dot(ei),u=ei.dot(Uo),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;const p=1/f,d=(l*c-a*u)*p,x=(o*u-a*c)*p;return r.set(1-d-x,x,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ni)===null?!1:ni.x>=0&&ni.y>=0&&ni.x+ni.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,ni)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ni.x),c.addScaledVector(o,ni.y),c.addScaledVector(a,ni.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return zo.setScalar(0),ko.setScalar(0),Go.setScalar(0),zo.fromBufferAttribute(t,e),ko.fromBufferAttribute(t,n),Go.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(zo,r.x),o.addScaledVector(ko,r.y),o.addScaledVector(Go,r.z),o}static isFrontFacing(t,e,n,s){return Nn.subVectors(n,e),ei.subVectors(t,e),Nn.cross(ei).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Nn.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),Nn.cross(ei).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ai.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ai.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return ai.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return ai.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ai.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Ki.subVectors(s,n),Zi.subVectors(r,n),Fo.subVectors(t,n);const c=Ki.dot(Fo),l=Zi.dot(Fo);if(c<=0&&l<=0)return e.copy(n);Oo.subVectors(t,s);const u=Ki.dot(Oo),f=Zi.dot(Oo);if(u>=0&&f<=u)return e.copy(s);const p=c*f-u*l;if(p<=0&&c>=0&&u<=0&&c-u>0)return o=c/(c-u),e.copy(n).addScaledVector(Ki,o);Bo.subVectors(t,r);const d=Ki.dot(Bo),x=Zi.dot(Bo);if(x>=0&&d<=x)return e.copy(r);const M=d*l-c*x;if(M<=0&&l>=0&&x<=0)return a=l/(l-x),e.copy(n).addScaledVector(Zi,a);const m=u*x-d*f;if(m<=0&&f-u>=0&&d-x>=0)return sc.subVectors(r,s),a=(f-u)/(f-u+(d-x)),e.copy(s).addScaledVector(sc,a);const h=1/(m+M+p);return o=M*h,a=p*h,e.copy(n).addScaledVector(Ki,o).addScaledVector(Zi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Hi{constructor(t=new K(1/0,1/0,1/0),e=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Un.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Un.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Un.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Un):Un.fromBufferAttribute(r,o),Un.applyMatrix4(t.matrixWorld),this.expandByPoint(Un);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),xr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xr.copy(n.boundingBox)),xr.applyMatrix4(t.matrixWorld),this.union(xr)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Un),Un.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ls),_r.subVectors(this.max,Ls),Ji.subVectors(t.a,Ls),$i.subVectors(t.b,Ls),Qi.subVectors(t.c,Ls),!Ho(Zh,Ji,$i,Qi,_r)))return!1;_i.subVectors($i,Ji),vi.subVectors(Qi,$i),Pi.subVectors(Ji,Qi);let e=[0,-_i.z,_i.y,0,-vi.z,vi.y,0,-Pi.z,Pi.y,_i.z,0,-_i.x,vi.z,0,-vi.x,Pi.z,0,-Pi.x,-_i.y,_i.x,0,-vi.y,vi.x,0,-Pi.y,Pi.x,0];return Ho(e,Ji,$i,Qi,_r)?(vr.crossVectors(_i,vi),e=[vr.x,vr.y,vr.z],Ho(e,Ji,$i,Qi,_r)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Un).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Un).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ii),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ii=[new K,new K,new K,new K,new K,new K,new K,new K],Un=new K,xr=new Hi,Ji=new K,$i=new K,Qi=new K,_i=new K,vi=new K,Pi=new K,Ls=new K,_r=new K,vr=new K,Li=new K,Zh=[1,0,0,0,1,0,0,0,1];function Ho(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Li.fromArray(i,r);const a=s.x*Math.abs(Li.x)+s.y*Math.abs(Li.y)+s.z*Math.abs(Li.z),c=t.dot(Li),l=e.dot(Li),u=n.dot(Li);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const Xe=new K,Mr=new Ht;let Jh=0;class Gn extends Gi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Jh++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Pu,this.updateRanges=[],this.gpuType=Tn,this.version=0,this._normalizationScale=t!==void 0?vo(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Mr.fromBufferAttribute(this,e),Mr.applyMatrix3(t),this.setXY(e,Mr.x,Mr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix3(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):pl(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):ml(t,this.array)}}class Nu extends Gn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Uu extends Gn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ge extends Gn{constructor(t,e,n){super(new Float32Array(t),e,n)}}const $h=new Hi,Ds=new K,Vo=new K;class As{constructor(t=new K,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):$h.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ds.subVectors(t,this.center);const e=Ds.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ds,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Vo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ds.copy(t.center).add(Vo)),this.expandByPoint(Ds.copy(t.center).sub(Vo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Qh=0;const An=new Ee,Wo=new en,ji=new K,bn=new Hi,Is=new Hi,Xn=new K,Sr=new K,yr=new K;class Ge extends Gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qh++}),this.uuid=wi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(xh(t)?Uu:Nu)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ue().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return An.makeRotationFromQuaternion(t),this.applyMatrix4(An),this}rotateX(t){return An.makeRotationX(t),this.applyMatrix4(An),this}rotateY(t){return An.makeRotationY(t),this.applyMatrix4(An),this}rotateZ(t){return An.makeRotationZ(t),this.applyMatrix4(An),this}translate(t,e,n){return An.makeTranslation(t,e,n),this.applyMatrix4(An),this}scale(t,e,n){return An.makeScale(t,e,n),this.applyMatrix4(An),this}lookAt(t){return Wo.lookAt(t),Wo.updateMatrix(),this.applyMatrix4(Wo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ji).negate(),this.translate(ji.x,ji.y,ji.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ge(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&le("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Se("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];bn.setFromBufferAttribute(r),this.morphTargetsRelative?(Sr.addVectors(this.boundingBox.min,bn.min),yr.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(Sr),this.boundingBox.expandByPoint(yr)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Se('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new As);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Se("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(t){const n=this.boundingSphere.center;if(bn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Is.setFromBufferAttribute(a),this.morphTargetsRelative?(Sr.addVectors(bn.min,Is.min),yr.addVectors(bn.max,Is.max),bn.expandByPoint(Sr),bn.expandByPoint(yr)):(bn.expandByPoint(Is.min),bn.expandByPoint(Is.max))}bn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Xn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Xn));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Xn.fromBufferAttribute(a,l),c&&(ji.fromBufferAttribute(t,l),Xn.add(ji)),s=Math.max(s,n.distanceToSquared(Xn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Se('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Se("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Gn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));const a=[],c=[],l=new Uint8Array(n.count);for(let I=0;I<n.count;I++)a[I]=new K,c[I]=new K;const u=new K,f=new K,p=new K,d=new Ht,x=new Ht,M=new Ht,m=new K,h=new K;function _(I,w,D){l[I]=l[w]=l[D]=1,u.fromBufferAttribute(n,I),f.fromBufferAttribute(n,w),p.fromBufferAttribute(n,D),d.fromBufferAttribute(r,I),x.fromBufferAttribute(r,w),M.fromBufferAttribute(r,D),f.sub(u),p.sub(u),x.sub(d),M.sub(d);const F=1/(x.x*M.y-M.x*x.y);isFinite(F)&&(m.copy(f).multiplyScalar(M.y).addScaledVector(p,-x.y).multiplyScalar(F),h.copy(p).multiplyScalar(x.x).addScaledVector(f,-M.x).multiplyScalar(F),a[I].add(m),a[w].add(m),a[D].add(m),c[I].add(h),c[w].add(h),c[D].add(h))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let I=0,w=y.length;I<w;++I){const D=y[I],F=D.start,C=D.count;for(let G=F,z=Math.min(t.count,F+C);G<z;G+=3)_(t.getX(G+0),t.getX(G+1),t.getX(G+2))}const v=new K,b=new K,S=new K,g=new K;function E(I){S.fromBufferAttribute(s,I),g.copy(S);const w=a[I];v.copy(w),v.sub(S.multiplyScalar(S.dot(w))).normalize(),v.lengthSq()===0&&(Math.abs(g.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(g,v).normalize()),b.crossVectors(g,w);const F=b.dot(c[I])<0?-1:1;o.setXYZW(I,v.x,v.y,v.z,F)}for(let I=0,w=n.count;I<w;++I)l[I]&&E(I);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Gn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,d=n.count;p<d;p++)n.setXYZ(p,0,0,0);const s=new K,r=new K,o=new K,a=new K,c=new K,l=new K,u=new K,f=new K;if(t)for(let p=0,d=t.count;p<d;p+=3){const x=t.getX(p+0),M=t.getX(p+1),m=t.getX(p+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,M),o.fromBufferAttribute(e,m),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,M),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(M,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let p=0,d=e.count;p<d;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Xn.fromBufferAttribute(t,e),Xn.normalize(),t.setXYZ(e,Xn.x,Xn.y,Xn.z)}toNonIndexed(){function t(a,c){const l=a.array,u=a.itemSize,f=a.normalized,p=new l.constructor(c.length*u);let d=0,x=0;for(let M=0,m=c.length;M<m;M++){a.isInterleavedBufferAttribute?d=c[M]*a.data.stride+a.offset:d=c[M]*u;for(let h=0;h<u;h++)p[x++]=l[d++]}return new Gn(p,u,f)}if(this.index===null)return le("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ge,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let u=0,f=l.length;u<f;u++){const p=l[u],d=t(p,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let f=0,p=l.length;f<p;f++){const d=l[f];u.push(d.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(e))}const r=t.morphAttributes;for(const l in r){const u=[],f=r[l];for(let p=0,d=f.length;p<d;p++)u.push(f[p].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,u=o.length;l<u;l++){const f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class jh{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Pu,this.updateRanges=[],this.version=0,this.uuid=wi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=rc(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=rc(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function rc(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=wi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const hn=new K;class ho{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?vo(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyMatrix4(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyNormalMatrix(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.transformDirection(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){uo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Gn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new ho(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){uo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):pl(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):ml(t,this.data.array)}}const Xo=new K,td=new K,ed=new ue;class Fn{constructor(t=new K(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Xo.subVectors(n,e).cross(td.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const s=t.delta(Xo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||ed.getNormalMatrix(t),s=this.coplanarPoint(Xo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let nd=0;class Ei extends Gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:nd++}),this.uuid=wi(),this.name="",this.type="Material",this.blending=Ks,this.side=Bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fu,this.blendDst=hu,this.blendEquation=cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Eo,this.stencilZFail=Eo,this.stencilZPass=Eo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){le(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){le(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new te().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Fn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ht().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ht().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Fu extends Ei{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new te(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ts;const Ns=new K,es=new K,ns=new K,is=new Ht,Us=new Ht,Ou=new Ee,br=new K,Fs=new K,wr=new K,oc=new Ht,qo=new Ht,ac=new Ht;class id extends en{constructor(t=new Fu){if(super(),this.isSprite=!0,this.type="Sprite",ts===void 0){ts=new Ge;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new jh(e,5);ts.setIndex([0,1,2,0,2,3]),ts.setAttribute("position",new ho(n,3,0,!1)),ts.setAttribute("uv",new ho(n,2,3,!1))}this.geometry=ts,this.material=t,this.center=new Ht(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Se('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),es.setFromMatrixScale(this.matrixWorld),Ou.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ns.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&es.multiplyScalar(-ns.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;Er(br.set(-.5,-.5,0),ns,o,es,s,r),Er(Fs.set(.5,-.5,0),ns,o,es,s,r),Er(wr.set(.5,.5,0),ns,o,es,s,r),oc.set(0,0),qo.set(1,0),ac.set(1,1);let a=t.ray.intersectTriangle(br,Fs,wr,!1,Ns);if(a===null&&(Er(Fs.set(-.5,.5,0),ns,o,es,s,r),qo.set(0,1),a=t.ray.intersectTriangle(br,wr,Fs,!1,Ns),a===null))return;const c=t.ray.origin.distanceTo(Ns);c<t.near||c>t.far||e.push({distance:c,point:Ns.clone(),uv:ai.getInterpolation(Ns,br,Fs,wr,oc,qo,ac,new Ht),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}}function Er(i,t,e,n,s,r){is.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Us.x=r*is.x-s*is.y,Us.y=s*is.x+r*is.y):Us.copy(is),i.copy(t),i.x+=Us.x,i.y+=Us.y,i.applyMatrix4(Ou)}const si=new K,Yo=new K,Tr=new K,Ar=new K;class _l{constructor(t=new K,e=new K(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,si)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=si.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(si.copy(this.origin).addScaledVector(this.direction,e),si.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Yo.copy(t).add(e).multiplyScalar(.5),Tr.copy(e).sub(t).normalize(),Ar.copy(this.origin).sub(Yo);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Tr),a=Ar.dot(this.direction),c=-Ar.dot(Tr),l=Ar.lengthSq(),u=Math.abs(1-o*o);let f,p,d,x;if(u>0)if(f=o*c-a,p=o*a-c,x=r*u,f>=0)if(p>=-x)if(p<=x){const M=1/u;f*=M,p*=M,d=f*(f+o*p+2*a)+p*(o*f+p+2*c)+l}else p=r,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*c)+l;else p=-r,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*c)+l;else p<=-x?(f=Math.max(0,-(-o*r+a)),p=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+p*(p+2*c)+l):p<=x?(f=0,p=Math.min(Math.max(-r,-c),r),d=p*(p+2*c)+l):(f=Math.max(0,-(o*r+a)),p=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+p*(p+2*c)+l);else p=o>0?-r:r,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Yo).addScaledVector(Tr,p),d}intersectSphere(t,e){if(t.radius<0)return null;si.subVectors(t.center,this.origin);const n=si.dot(this.direction),s=si.dot(si)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,p=this.origin;return l>=0?(n=(t.min.x-p.x)*l,s=(t.max.x-p.x)*l):(n=(t.max.x-p.x)*l,s=(t.min.x-p.x)*l),u>=0?(r=(t.min.y-p.y)*u,o=(t.max.y-p.y)*u):(r=(t.max.y-p.y)*u,o=(t.min.y-p.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-p.z)*f,c=(t.max.z-p.z)*f):(a=(t.max.z-p.z)*f,c=(t.min.z-p.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,si)!==null}intersectTriangle(t,e,n,s,r){const o=this.origin,a=this.direction,c=a.x,l=a.y,u=a.z,f=t.x-o.x,p=t.y-o.y,d=t.z-o.z,x=e.x-o.x,M=e.y-o.y,m=e.z-o.z,h=n.x-o.x,_=n.y-o.y,y=n.z-o.z,v=Math.abs(c),b=Math.abs(l),S=Math.abs(u);let g,E,I,w,D,F,C,G,z,B,k,X;if(v>=b&&v>=S?(I=c,F=f,z=x,X=h,c>=0?(g=l,E=u,w=p,D=d,C=M,G=m,B=_,k=y):(g=u,E=l,w=d,D=p,C=m,G=M,B=y,k=_)):b>=S?(I=l,F=p,z=M,X=_,l>=0?(g=u,E=c,w=d,D=f,C=m,G=x,B=y,k=h):(g=c,E=u,w=f,D=d,C=x,G=m,B=h,k=y)):(I=u,F=d,z=m,X=y,u>=0?(g=c,E=l,w=f,D=p,C=x,G=M,B=h,k=_):(g=l,E=c,w=p,D=f,C=M,G=x,B=_,k=h)),I===0)return null;const P=g/I,Z=E/I,dt=1/I,_t=w-P*F,bt=D-Z*F,nt=C-P*z,lt=G-Z*z,Tt=B-P*X,$=k-Z*X,it=Tt*lt-$*nt,V=_t*$-bt*Tt,pt=nt*bt-lt*_t;if(s){if(it<0||V<0||pt<0)return null}else if((it<0||V<0||pt<0)&&(it>0||V>0||pt>0))return null;const Y=it+V+pt;if(Y===0)return null;const Q=dt*(it*F+V*z+pt*X);return(Y>0?Q<0:Q>0)?null:this.at(Q/Y,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Le extends Ei{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.combine=rl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const lc=new Ee,Di=new _l,Rr=new As,cc=new K,Cr=new K,Pr=new K,Lr=new K,uc=new K,fc=new K,hc=new K,Dr=new Ht,Ir=new Ht,Nr=new Ht,Ko=new Ue,Ur=new Ue,dc=new K,Fr=new K;class fe extends en{constructor(t=new Ge,e=new Le){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){const s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);const c=this.morphTargetInfluences;if(o&&c){Ur.setScalar(0);for(let l=0,u=o.length;l<u;l++){const f=c[l];f!==0&&(Ko.fromBufferAttribute(o[l],e),a?Ur.addScaledVector(Ko,f):Ur.addScaledVector(Ko.sub(n),f))}n.add(Ur)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Rr.copy(n.boundingSphere),Rr.applyMatrix4(r),Di.copy(t.ray).recast(t.near),!(Rr.containsPoint(Di.origin)===!1&&(Di.intersectSphere(Rr,cc)===null||Di.origin.distanceToSquared(cc)>(t.far-t.near)**2))&&(lc.copy(r).invert(),Di.copy(t.ray).applyMatrix4(lc),!(n.boundingBox!==null&&Di.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Di)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,p=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,M=p.length;x<M;x++){const m=p[x],h=o[m.materialIndex],_=Math.max(m.start,d.start),y=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let v=_,b=y;v<b;v+=3){const S=a.getX(v),g=a.getX(v+1),E=a.getX(v+2);s=Or(this,h,t,n,l,u,f,S,g,E),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const x=Math.max(0,d.start),M=Math.min(a.count,d.start+d.count);for(let m=x,h=M;m<h;m+=3){const _=a.getX(m),y=a.getX(m+1),v=a.getX(m+2);s=Or(this,o,t,n,l,u,f,_,y,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,M=p.length;x<M;x++){const m=p[x],h=o[m.materialIndex],_=Math.max(m.start,d.start),y=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let v=_,b=y;v<b;v+=3){const S=v,g=v+1,E=v+2;s=Or(this,h,t,n,l,u,f,S,g,E),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const x=Math.max(0,d.start),M=Math.min(c.count,d.start+d.count);for(let m=x,h=M;m<h;m+=3){const _=m,y=m+1,v=m+2;s=Or(this,o,t,n,l,u,f,_,y,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function sd(i,t,e,n,s,r,o,a){let c;if(t.side===xn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Bi,a),c===null)return null;Fr.copy(a),Fr.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Fr);return l<e.near||l>e.far?null:{distance:l,point:Fr.clone(),object:i}}function Or(i,t,e,n,s,r,o,a,c,l){i.getVertexAttribute("position",a,Cr),i.getVertexAttribute("position",c,Pr),i.getVertexAttribute("position",l,Lr);const u=sd(i,t,e,n,Cr,Pr,Lr,dc);if(u){const f=new K;ai.getBarycoord(dc,Cr,Pr,Lr,f),s&&(i.getVertexAttribute("uv",a,Dr),i.getVertexAttribute("uv",c,Ir),i.getVertexAttribute("uv",l,Nr),u.uv=new Ht().addScaledVector(Dr,f.x).addScaledVector(Ir,f.y).addScaledVector(Nr,f.z)),r&&(i.getVertexAttribute("uv1",a,Dr),i.getVertexAttribute("uv1",c,Ir),i.getVertexAttribute("uv1",l,Nr),u.uv1=new Ht().addScaledVector(Dr,f.x).addScaledVector(Ir,f.y).addScaledVector(Nr,f.z)),o&&(i.getVertexAttribute("normal",a,uc),i.getVertexAttribute("normal",c,fc),i.getVertexAttribute("normal",l,hc),u.normal=new K().addScaledVector(uc,f.x).addScaledVector(fc,f.y).addScaledVector(hc,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const p={a,b:c,c:l,normal:new K,materialIndex:0};ai.getNormal(Cr,Pr,Lr,p.normal),u.face=p,u.barycoord=f}return u}class Bu extends tn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=ke,u=ke,f,p){super(null,o,a,c,l,u,s,r,f,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class pc extends Gn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ss=new Ee,mc=new Ee,Br=[],gc=new Hi,rd=new Ee,Os=new fe,Bs=new As;class vs extends fe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new pc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,rd)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Hi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ss),gc.copy(t.boundingBox).applyMatrix4(ss),this.boundingBox.union(gc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new As),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ss),Bs.copy(t.boundingSphere).applyMatrix4(ss),this.boundingSphere.union(Bs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Os.geometry=this.geometry,Os.material=this.material,Os.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bs.copy(this.boundingSphere),Bs.applyMatrix4(n),t.ray.intersectsSphere(Bs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ss),mc.multiplyMatrices(n,ss),Os.matrixWorld=mc,Os.raycast(t,Br);for(let o=0,a=Br.length;o<a;o++){const c=Br[o];c.instanceId=r,c.object=this,e.push(c)}Br.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new pc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Bu(new Float32Array(s*this.count),s,this.count,cl,Tn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const Ii=new As,od=new Ht(.5,.5),zr=new K;class ar{constructor(t=new Fn,e=new Fn,n=new Fn,s=new Fn,r=new Fn,o=new Fn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Bn,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],f=r[5],p=r[6],d=r[7],x=r[8],M=r[9],m=r[10],h=r[11],_=r[12],y=r[13],v=r[14],b=r[15];if(s[0].setComponents(l-o,d-u,h-x,b-_).normalize(),s[1].setComponents(l+o,d+u,h+x,b+_).normalize(),s[2].setComponents(l+a,d+f,h+M,b+y).normalize(),s[3].setComponents(l-a,d-f,h-M,b-y).normalize(),n)s[4].setComponents(c,p,m,v).normalize(),s[5].setComponents(l-c,d-p,h-m,b-v).normalize();else if(s[4].setComponents(l-c,d-p,h-m,b-v).normalize(),e===Bn)s[5].setComponents(l+c,d+p,h+m,b+v).normalize();else if(e===sr)s[5].setComponents(c,p,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ii.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ii.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ii)}intersectsSprite(t){Ii.center.set(0,0,0);const e=od.distanceTo(t.center);return Ii.radius=.7071067811865476+e,Ii.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ii)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(zr.x=s.normal.x>0?t.max.x:t.min.x,zr.y=s.normal.y>0?t.max.y:t.min.y,zr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(zr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const xc=new Ee;class vl{constructor(){this.coordinateSystem=Bn,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){const r=e[s];xc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ar),n[s].setFromProjectionMatrix(xc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ar),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new vl().copy(this)}}class Ml extends Ei{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const _c=new Ee,$a=new _l,kr=new As,Gr=new K;class zu extends en{constructor(t=new Ge,e=new Ml){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),kr.copy(n.boundingSphere),kr.applyMatrix4(s),kr.radius+=r,t.ray.intersectsSphere(kr)===!1)return;_c.copy(s).invert(),$a.copy(t.ray).applyMatrix4(_c);const a=r/s.getMaxScaleOnAxis(),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){const p=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let x=p,M=d;x<M;x++){const m=l.getX(x);Gr.fromBufferAttribute(f,m),vc(Gr,m,c,s,t,e,this)}}else{const p=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let x=p,M=d;x<M;x++)Gr.fromBufferAttribute(f,x),vc(Gr,x,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function vc(i,t,e,n,s,r,o){const a=$a.distanceSqToPoint(i);if(a<e){const c=new K;$a.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class ku extends tn{constructor(t=[],e=yi,n,s,r,o,a,c,l,u){super(t,e,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class ad extends tn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ms extends tn{constructor(t,e,n=Qn,s,r,o,a=ke,c=ke,l,u=hi,f=1){if(u!==hi&&u!==oi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const p={width:t,height:e,depth:f};super(p,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new gl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Gu extends Ms{constructor(t,e=Qn,n=yi,s,r,o=ke,a=ke,c,l=hi){const u={width:t,height:t,depth:1},f=[u,u,u,u,u,u];super(t,t,e,n,s,r,o,a,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Hu extends tn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class an extends Ge{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],u=[],f=[];let p=0,d=0;x("z","y","x",-1,-1,n,e,t,o,r,0),x("z","y","x",1,-1,n,e,-t,o,r,1),x("x","z","y",1,1,t,n,e,s,o,2),x("x","z","y",1,-1,t,n,-e,s,o,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ge(l,3)),this.setAttribute("normal",new ge(u,3)),this.setAttribute("uv",new ge(f,2));function x(M,m,h,_,y,v,b,S,g,E,I){const w=v/g,D=b/E,F=v/2,C=b/2,G=S/2,z=g+1,B=E+1;let k=0,X=0;const P=new K;for(let Z=0;Z<B;Z++){const dt=Z*D-C;for(let _t=0;_t<z;_t++){const bt=_t*w-F;P[M]=bt*_,P[m]=dt*y,P[h]=G,l.push(P.x,P.y,P.z),P[M]=0,P[m]=0,P[h]=S>0?1:-1,u.push(P.x,P.y,P.z),f.push(_t/g),f.push(1-Z/E),k+=1}}for(let Z=0;Z<E;Z++)for(let dt=0;dt<g;dt++){const _t=p+dt+z*Z,bt=p+dt+z*(Z+1),nt=p+(dt+1)+z*(Z+1),lt=p+(dt+1)+z*Z;c.push(_t,bt,lt),c.push(bt,nt,lt),X+=6}a.addGroup(d,X,I),d+=X,p+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new an(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Sl extends Ge{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const o=[],a=[],c=[],l=[],u=e/2,f=Math.PI/2*t,p=e,d=2*f+p,x=n*2+r,M=s+1,m=new K,h=new K;for(let _=0;_<=x;_++){let y=0,v=0,b=0,S=0;if(_<=n){const I=_/n,w=I*Math.PI/2;v=-u-t*Math.cos(w),b=t*Math.sin(w),S=-t*Math.cos(w),y=I*f}else if(_<=n+r){const I=(_-n)/r;v=-u+I*e,b=t,S=0,y=f+I*p}else{const I=(_-n-r)/n,w=I*Math.PI/2;v=u+t*Math.sin(w),b=t*Math.cos(w),S=t*Math.sin(w),y=f+p+I*f}const g=Math.max(0,Math.min(1,y/d));let E=0;_===0?E=-.5/s:_===x&&(E=.5/s);for(let I=0;I<=s;I++){const w=I/s,D=w*Math.PI*2,F=Math.sin(D),C=Math.cos(D);h.x=-b*C,h.y=v,h.z=b*F,a.push(h.x,h.y,h.z),m.set(-b*C,S,b*F),m.normalize(),c.push(m.x,m.y,m.z),l.push(w+E,g)}if(_>0){const I=(_-1)*M;for(let w=0;w<s;w++){const D=I+w,F=I+w+1,C=_*M+w,G=_*M+w+1;o.push(D,F,C),o.push(F,G,C)}}}this.setIndex(o),this.setAttribute("position",new ge(a,3)),this.setAttribute("normal",new ge(c,3)),this.setAttribute("uv",new ge(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Sl(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Ss extends Ge{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new K,u=new Ht;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,p=3;f<=e;f++,p+=3){const d=n+f/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[p]/t+1)/2,u.y=(o[p+1]/t+1)/2,c.push(u.x,u.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ge(o,3)),this.setAttribute("normal",new ge(a,3)),this.setAttribute("uv",new ge(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ss(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Oe extends Ge{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const u=[],f=[],p=[],d=[];let x=0;const M=[],m=n/2;let h=0;_(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new ge(f,3)),this.setAttribute("normal",new ge(p,3)),this.setAttribute("uv",new ge(d,2));function _(){const v=new K,b=new K;let S=0;const g=(e-t)/n;for(let E=0;E<=r;E++){const I=[],w=E/r,D=w*(e-t)+t;for(let F=0;F<=s;F++){const C=F/s,G=C*c+a,z=Math.sin(G),B=Math.cos(G);b.x=D*z,b.y=-w*n+m,b.z=D*B,f.push(b.x,b.y,b.z),v.set(z,g,B).normalize(),p.push(v.x,v.y,v.z),d.push(C,1-w),I.push(x++)}M.push(I)}for(let E=0;E<s;E++)for(let I=0;I<r;I++){const w=M[I][E],D=M[I+1][E],F=M[I+1][E+1],C=M[I][E+1];(t>0||I!==0)&&(u.push(w,D,C),S+=3),(e>0||I!==r-1)&&(u.push(D,F,C),S+=3)}l.addGroup(h,S,0),h+=S}function y(v){const b=x,S=new Ht,g=new K;let E=0;const I=v===!0?t:e,w=v===!0?1:-1;for(let F=1;F<=s;F++)f.push(0,m*w,0),p.push(0,w,0),d.push(.5,.5),x++;const D=x;for(let F=0;F<=s;F++){const G=F/s*c+a,z=Math.cos(G),B=Math.sin(G);g.x=I*B,g.y=m*w,g.z=I*z,f.push(g.x,g.y,g.z),p.push(0,w,0),S.x=z*.5+.5,S.y=B*.5*w+.5,d.push(S.x,S.y),x++}for(let F=0;F<s;F++){const C=b+F,G=D+F;v===!0?u.push(G,G+1,C):u.push(G+1,G,C),E+=3}l.addGroup(h,E,v===!0?1:2),h+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Oe(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Pn extends Oe{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Pn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class hr extends Ge{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new ge(r,3)),this.setAttribute("normal",new ge(r.slice(),3)),this.setAttribute("uv",new ge(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){const y=new K,v=new K,b=new K;for(let S=0;S<e.length;S+=3)d(e[S+0],y),d(e[S+1],v),d(e[S+2],b),c(y,v,b,_)}function c(_,y,v,b){const S=b+1,g=[];for(let E=0;E<=S;E++){g[E]=[];const I=_.clone().lerp(v,E/S),w=y.clone().lerp(v,E/S),D=S-E;for(let F=0;F<=D;F++)F===0&&E===S?g[E][F]=I:g[E][F]=I.clone().lerp(w,F/D)}for(let E=0;E<S;E++)for(let I=0;I<2*(S-E)-1;I++){const w=Math.floor(I/2);I%2===0?(p(g[E][w+1]),p(g[E+1][w]),p(g[E][w])):(p(g[E][w+1]),p(g[E+1][w+1]),p(g[E+1][w]))}}function l(_){const y=new K;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(_),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function u(){const _=new K;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];const v=m(_)/2/Math.PI+.5,b=h(_)/Math.PI+.5;o.push(v,1-b)}x(),f()}function f(){for(let _=0;_<o.length;_+=6){const y=o[_+0],v=o[_+2],b=o[_+4],S=Math.max(y,v,b),g=Math.min(y,v,b);S>.9&&g<.1&&(y<.2&&(o[_+0]+=1),v<.2&&(o[_+2]+=1),b<.2&&(o[_+4]+=1))}}function p(_){r.push(_.x,_.y,_.z)}function d(_,y){const v=_*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function x(){const _=new K,y=new K,v=new K,b=new K,S=new Ht,g=new Ht,E=new Ht;for(let I=0,w=0;I<r.length;I+=9,w+=6){_.set(r[I+0],r[I+1],r[I+2]),y.set(r[I+3],r[I+4],r[I+5]),v.set(r[I+6],r[I+7],r[I+8]),S.set(o[w+0],o[w+1]),g.set(o[w+2],o[w+3]),E.set(o[w+4],o[w+5]),b.copy(_).add(y).add(v).divideScalar(3);const D=m(b);M(S,w+0,_,D),M(g,w+2,y,D),M(E,w+4,v,D)}}function M(_,y,v,b){b<0&&_.x===1&&(o[y]=_.x-1),v.x===0&&v.z===0&&(o[y]=b/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function h(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hr(t.vertices,t.indices,t.radius,t.detail)}}class lr extends hr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new lr(t.radius,t.detail)}}class pi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){le("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const u=n[s],p=n[s+1]-u,d=(o-u)/p;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Ht:new K);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new K,s=[],r=[],o=[],a=new K,c=new Ee;for(let d=0;d<=t;d++){const x=d/t;s[d]=this.getTangentAt(x,new K)}r[0]=new K,o[0]=new K;let l=Number.MAX_VALUE;const u=Math.abs(s[0].x),f=Math.abs(s[0].y),p=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),p<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const x=Math.acos(de(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,x))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(de(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let x=1;x<=t;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],d*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class Vu extends pi{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Ht){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=c-this.aX,d=l-this.aY;c=p*u-d*f+this.aX,l=p*f+d*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class ld extends Vu{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function yl(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,f){let p=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+f)+(c-a)/f;p*=u,d*=u,s(o,a,p,d)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const Mc=new K,Sc=new K,Zo=new yl,Jo=new yl,$o=new yl;class Wu extends pi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new K){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Sc.subVectors(s[0],s[1]).add(s[0]),l=Sc);const f=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Mc.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Mc),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let x=Math.pow(l.distanceToSquared(f),d),M=Math.pow(f.distanceToSquared(p),d),m=Math.pow(p.distanceToSquared(u),d);M<1e-4&&(M=1),x<1e-4&&(x=M),m<1e-4&&(m=M),Zo.initNonuniformCatmullRom(l.x,f.x,p.x,u.x,x,M,m),Jo.initNonuniformCatmullRom(l.y,f.y,p.y,u.y,x,M,m),$o.initNonuniformCatmullRom(l.z,f.z,p.z,u.z,x,M,m)}else this.curveType==="catmullrom"&&(Zo.initCatmullRom(l.x,f.x,p.x,u.x,this.tension),Jo.initCatmullRom(l.y,f.y,p.y,u.y,this.tension),$o.initCatmullRom(l.z,f.z,p.z,u.z,this.tension));return n.set(Zo.calc(c),Jo.calc(c),$o.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new K().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function yc(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function cd(i,t){const e=1-i;return e*e*t}function ud(i,t){return 2*(1-i)*i*t}function fd(i,t){return i*i*t}function $s(i,t,e,n){return cd(i,t)+ud(i,e)+fd(i,n)}function hd(i,t){const e=1-i;return e*e*e*t}function dd(i,t){const e=1-i;return 3*e*e*i*t}function pd(i,t){return 3*(1-i)*i*i*t}function md(i,t){return i*i*i*t}function Qs(i,t,e,n,s){return hd(i,t)+dd(i,e)+pd(i,n)+md(i,s)}class gd extends pi{constructor(t=new Ht,e=new Ht,n=new Ht,s=new Ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ht){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Qs(t,s.x,r.x,o.x,a.x),Qs(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class xd extends pi{constructor(t=new K,e=new K,n=new K,s=new K){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new K){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Qs(t,s.x,r.x,o.x,a.x),Qs(t,s.y,r.y,o.y,a.y),Qs(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class _d extends pi{constructor(t=new Ht,e=new Ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ht){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class vd extends pi{constructor(t=new K,e=new K){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new K){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new K){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Md extends pi{constructor(t=new Ht,e=new Ht,n=new Ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ht){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set($s(t,s.x,r.x,o.x),$s(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Xu extends pi{constructor(t=new K,e=new K,n=new K){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new K){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set($s(t,s.x,r.x,o.x),$s(t,s.y,r.y,o.y),$s(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class bl extends pi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ht){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(yc(a,c.x,l.x,u.x,f.x),yc(a,c.y,l.y,u.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new Ht().fromArray(s))}return this}}var Sd=Object.freeze({__proto__:null,ArcCurve:ld,CatmullRomCurve3:Wu,CubicBezierCurve:gd,CubicBezierCurve3:xd,EllipseCurve:Vu,LineCurve:_d,LineCurve3:vd,QuadraticBezierCurve:Md,QuadraticBezierCurve3:Xu,SplineCurve:bl});class mi extends hr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new mi(t.radius,t.detail)}}class wl extends Ge{constructor(t=[new Ht(0,-.5),new Ht(.5,0),new Ht(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=de(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],u=1/e,f=new K,p=new Ht,d=new K,x=new K,M=new K;let m=0,h=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,h=t[_+1].y-t[_].y,d.x=h*1,d.y=-m,d.z=h*0,M.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:M.normalize(),c.push(M.x,M.y,M.z);break;default:m=t[_+1].x-t[_].x,h=t[_+1].y-t[_].y,d.x=h*1,d.y=-m,d.z=h*0,x.copy(d),d.x+=M.x,d.y+=M.y,d.z+=M.z,d.normalize(),c.push(d.x,d.y,d.z),M.copy(x)}for(let _=0;_<=e;_++){const y=n+_*u*s,v=Math.sin(y),b=Math.cos(y);for(let S=0;S<=t.length-1;S++){f.x=t[S].x*v,f.y=t[S].y,f.z=t[S].x*b,o.push(f.x,f.y,f.z),p.x=_/e,p.y=S/(t.length-1),a.push(p.x,p.y);const g=c[3*S+0]*v,E=c[3*S+1],I=c[3*S+0]*b;l.push(g,E,I)}}for(let _=0;_<e;_++)for(let y=0;y<t.length-1;y++){const v=y+_*t.length,b=v,S=v+t.length,g=v+t.length+1,E=v+1;r.push(b,S,E),r.push(g,E,S)}this.setIndex(r),this.setAttribute("position",new ge(o,3)),this.setAttribute("uv",new ge(a,2)),this.setAttribute("normal",new ge(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wl(t.points,t.segments,t.phiStart,t.phiLength)}}class ve extends hr{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ve(t.radius,t.detail)}}class bi extends Ge{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,f=t/a,p=e/c,d=[],x=[],M=[],m=[];for(let h=0;h<u;h++){const _=h*p-o;for(let y=0;y<l;y++){const v=y*f-r;x.push(v,-_,0),M.push(0,0,1),m.push(y/a),m.push(1-h/c)}}for(let h=0;h<c;h++)for(let _=0;_<a;_++){const y=_+l*h,v=_+l*(h+1),b=_+1+l*(h+1),S=_+1+l*h;d.push(y,v,S),d.push(v,b,S)}this.setIndex(d),this.setAttribute("position",new ge(x,3)),this.setAttribute("normal",new ge(M,3)),this.setAttribute("uv",new ge(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bi(t.width,t.height,t.widthSegments,t.heightSegments)}}class El extends Ge{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],u=[];let f=t;const p=(e-t)/s,d=new K,x=new Ht;for(let M=0;M<=s;M++){for(let m=0;m<=n;m++){const h=r+m/n*o;d.x=f*Math.cos(h),d.y=f*Math.sin(h),c.push(d.x,d.y,d.z),l.push(0,0,1),x.x=(d.x/e+1)/2,x.y=(d.y/e+1)/2,u.push(x.x,x.y)}f+=p}for(let M=0;M<s;M++){const m=M*(n+1);for(let h=0;h<n;h++){const _=h+m,y=_,v=_+n+1,b=_+n+2,S=_+1;a.push(y,v,S),a.push(v,b,S)}}this.setIndex(a),this.setAttribute("position",new ge(c,3)),this.setAttribute("normal",new ge(l,3)),this.setAttribute("uv",new ge(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new El(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ke extends Ge{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const u=[],f=new K,p=new K,d=[],x=[],M=[],m=[];for(let h=0;h<=n;h++){const _=[],y=h/n,v=o+y*a,b=t*Math.cos(v),S=Math.sqrt(t*t-b*b);let g=0;h===0&&o===0?g=.5/e:h===n&&c===Math.PI&&(g=-.5/e);for(let E=0;E<=e;E++){const I=E/e,w=s+I*r;f.x=-S*Math.cos(w),f.y=b,f.z=S*Math.sin(w),x.push(f.x,f.y,f.z),p.copy(f).normalize(),M.push(p.x,p.y,p.z),m.push(I+g,1-y),_.push(l++)}u.push(_)}for(let h=0;h<n;h++)for(let _=0;_<e;_++){const y=u[h][_+1],v=u[h][_],b=u[h+1][_],S=u[h+1][_+1];(h!==0||o>0)&&d.push(y,v,S),(h!==n-1||c<Math.PI)&&d.push(v,b,S)}this.setIndex(d),this.setAttribute("position",new ge(x,3)),this.setAttribute("normal",new ge(M,3)),this.setAttribute("uv",new ge(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ke(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class De extends Ge{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);const c=[],l=[],u=[],f=[],p=new K,d=new K,x=new K;for(let M=0;M<=n;M++){const m=o+M/n*a;for(let h=0;h<=s;h++){const _=h/s*r;d.x=(t+e*Math.cos(m))*Math.cos(_),d.y=(t+e*Math.cos(m))*Math.sin(_),d.z=e*Math.sin(m),l.push(d.x,d.y,d.z),p.x=t*Math.cos(_),p.y=t*Math.sin(_),x.subVectors(d,p).normalize(),u.push(x.x,x.y,x.z),f.push(h/s),f.push(M/n)}}for(let M=1;M<=n;M++)for(let m=1;m<=s;m++){const h=(s+1)*M+m-1,_=(s+1)*(M-1)+m-1,y=(s+1)*(M-1)+m,v=(s+1)*M+m;c.push(h,_,v),c.push(_,y,v)}this.setIndex(c),this.setAttribute("position",new ge(l,3)),this.setAttribute("normal",new ge(u,3)),this.setAttribute("uv",new ge(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new De(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class Tl extends Ge{constructor(t=new Xu(new K(-1,-1,0),new K(-1,1,0),new K(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new K,c=new K,l=new Ht;let u=new K;const f=[],p=[],d=[],x=[];M(),this.setIndex(x),this.setAttribute("position",new ge(f,3)),this.setAttribute("normal",new ge(p,3)),this.setAttribute("uv",new ge(d,2));function M(){for(let y=0;y<e;y++)m(y);m(r===!1?e:0),_(),h()}function m(y){u=t.getPointAt(y/e,u);const v=o.normals[y],b=o.binormals[y];for(let S=0;S<=s;S++){const g=S/s*Math.PI*2,E=Math.sin(g),I=-Math.cos(g);c.x=I*v.x+E*b.x,c.y=I*v.y+E*b.y,c.z=I*v.z+E*b.z,c.normalize(),p.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,f.push(a.x,a.y,a.z)}}function h(){for(let y=1;y<=e;y++)for(let v=1;v<=s;v++){const b=(s+1)*(y-1)+(v-1),S=(s+1)*y+(v-1),g=(s+1)*y+v,E=(s+1)*(y-1)+v;x.push(b,S,E),x.push(S,g,E)}}function _(){for(let y=0;y<=e;y++)for(let v=0;v<=s;v++)l.x=y/e,l.y=v/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Tl(new Sd[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function ys(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];if(bc(s))s.isRenderTargetTexture?(le("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(bc(s[0])){const r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function dn(i){const t={};for(let e=0;e<i.length;e++){const n=ys(i[e]);for(const s in n)t[s]=n[s]}return t}function bc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function yd(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function qu(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:_e.workingColorSpace}const bd={clone:ys,merge:dn};var wd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ed=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Hn extends Ei{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wd,this.fragmentShader=Ed,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ys(t.uniforms),this.uniformsGroups=yd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new te().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ht().fromArray(s.value);break;case"v3":this.uniforms[n].value=new K().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ue().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ue().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ee().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class Td extends Hn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class _n extends Ei{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ao,this.normalScale=new Ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ad extends _n{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ht(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new te(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new te(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new te(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return de(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return zn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){zn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Rd extends Ei{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new te(16777215),this.specular=new te(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ao,this.normalScale=new Ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.combine=rl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Cd extends Ei{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ch,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Pd extends Ei{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Qo={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(wc(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!wc(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function wc(i){try{const t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}class Ld{constructor(t,e,n){const s=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){const f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,p=l.length;f<p;f+=2){const d=l[f],x=l[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Dd=new Ld;class Al{constructor(t){this.manager=t!==void 0?t:Dd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}Al.DEFAULT_MATERIAL_NAME="__DEFAULT";const rs=new WeakMap;class Id extends Al{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=Qo.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let f=rs.get(o);f===void 0&&(f=[],rs.set(o,f)),f.push({onLoad:e,onError:s})}return o}const a=rr("img");function c(){u(),e&&e(this);const f=rs.get(this)||[];for(let p=0;p<f.length;p++){const d=f[p];d.onLoad&&d.onLoad(this)}rs.delete(this),r.manager.itemEnd(t)}function l(f){u(),s&&s(f),Qo.remove(`image:${t}`);const p=rs.get(this)||[];for(let d=0;d<p.length;d++){const x=p[d];x.onError&&x.onError(f)}rs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Qo.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}}class Nd extends Al{constructor(t){super(t)}load(t,e,n,s){const r=new tn,o=new Id(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class Rl extends en{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new te(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class dr extends Rl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.groundColor=new te(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const jo=new Ee,Ec=new K,Tc=new K;class Yu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ht(512,512),this.mapType=En,this.map=null,this.mapPass=null,this.matrix=new Ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ar,this._frameExtents=new Ht(1,1),this._viewportCount=1,this._viewports=[new Ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;Ec.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ec),Tc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Tc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){jo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(jo,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===sr||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(jo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Hr=new K,Vr=new Es,qn=new K;class Ku extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ee,this.projectionMatrix=new Ee,this.projectionMatrixInverse=new Ee,this.coordinateSystem=Bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Hr,Vr,qn),qn.x===1&&qn.y===1&&qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hr,Vr,qn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){const s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Hr,Vr,qn),qn.x===1&&qn.y===1&&qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hr,Vr,qn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const Mi=new K,Ac=new Ht,Rc=new Ht;class pn extends Ku{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=or*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Zs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return or*2*Math.atan(Math.tan(Zs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Mi.x,Mi.y).multiplyScalar(-t/Mi.z),Mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Mi.x,Mi.y).multiplyScalar(-t/Mi.z)}getViewSize(t,e){return this.getViewBounds(t,Ac,Rc),e.subVectors(Rc,Ac)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Zs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Ud extends Yu{constructor(){super(new pn(90,1,.5,500)),this.isPointLightShadow=!0}}class Zu extends Rl{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ud}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class Cl extends Ku{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Fd extends Yu{constructor(){super(new Cl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class bs extends Rl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new Fd}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const os=-90,as=1;class Pl extends en{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new pn(os,as,t,e);s.layers=this.layers,this.add(s);const r=new pn(os,as,t,e);r.layers=this.layers,this.add(r);const o=new pn(os,as,t,e);o.layers=this.layers,this.add(o);const a=new pn(os,as,t,e);a.layers=this.layers,this.add(a);const c=new pn(os,as,t,e);c.layers=this.layers,this.add(c);const l=new pn(os,as,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===Bn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===sr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,u]=this.children,f=t.getRenderTarget(),p=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;const M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=M,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(f,p,d),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}}class Od extends pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}const Cc=new Ee;class Ll{constructor(t,e,n=0,s=1/0){this.ray=new _l(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new xl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Se("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Cc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Cc),this}intersectObject(t,e=!0,n=[]){return Qa(t,this,n,e),n.sort(Pc),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Qa(t[s],this,n,e);return n.sort(Pc),n}}function Pc(i,t){return i.distance-t.distance}function Qa(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)Qa(r[o],t,e,!0)}}function Lc(i,t,e,n){const s=Bd(n);switch(e){case Eu:return i*t;case cl:return i*t/s.components*s.byteLength;case ul:return i*t/s.components*s.byteLength;case ki:return i*t*2/s.components*s.byteLength;case fl:return i*t*2/s.components*s.byteLength;case Tu:return i*t*3/s.components*s.byteLength;case $n:return i*t*4/s.components*s.byteLength;case hl:return i*t*4/s.components*s.byteLength;case Qr:case jr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case to:case eo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ya:case wa:return Math.max(i,16)*Math.max(t,8)/4;case Sa:case ba:return Math.max(i,8)*Math.max(t,8)/2;case Ea:case Ta:case Ra:case Ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Aa:case ro:case Pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case La:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Da:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ia:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Na:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ua:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Fa:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Oa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ba:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case za:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ka:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ga:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ha:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Va:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Wa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Xa:case qa:case Ya:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ka:case Za:return Math.ceil(i/4)*Math.ceil(t/4)*8;case oo:case Ja:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Bd(i){switch(i){case En:case Su:return{byteLength:1,components:1};case ir:case yu:case jn:return{byteLength:2,components:1};case al:case ll:return{byteLength:2,components:4};case Qn:case ol:case Tn:return{byteLength:4,components:1};case bu:case wu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:sl}}));typeof window<"u"&&(window.__THREE__?le("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=sl);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ju(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function zd(i){const t=new WeakMap;function e(c,l){const u=c.array,f=c.usage,p=u.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,u,f),c.onUploadCallback();let x;if(u instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)x=i.HALF_FLOAT;else if(u instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=i.SHORT;else if(u instanceof Uint32Array)x=i.UNSIGNED_INT;else if(u instanceof Int32Array)x=i.INT;else if(u instanceof Int8Array)x=i.BYTE;else if(u instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:p}}function n(c,l,u){const f=l.array,p=l.updateRanges;if(i.bindBuffer(u,c),p.length===0)i.bufferSubData(u,0,f);else{p.sort(s);let d=0;for(let x=1;x<p.length;x++){const M=p[d],m=p[x];m.start<=M.start+M.count+1?M.count=Math.max(M.count,m.start+m.count-M.start):(++d,p[d]=m)}p.length=d+1;for(let x=0,M=p.length;x<M;x++){const m=p[x];i.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);const l=t.get(c);l&&(i.deleteBuffer(l.buffer),t.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){const f=t.get(c);(!f||f.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}const u=t.get(c);if(u===void 0)t.set(c,e(c,l));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,c,l),u.version=c.version}}return{get:r,remove:o,update:a}}var kd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gd=`#ifdef USE_ALPHAHASH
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
#endif`,Hd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qd=`#ifdef USE_AOMAP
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
#endif`,Yd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Kd=`#ifdef USE_BATCHING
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
#endif`,Zd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$d=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jd=`#ifdef USE_IRIDESCENCE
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
#endif`,tp=`#ifdef USE_BUMPMAP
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
#endif`,ep=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,np=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ip=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,op=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ap=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,lp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,cp=`#define PI 3.141592653589793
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
} // validated`,up=`vec3 transformedNormal = objectNormal;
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
#endif`,fp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mp="gl_FragColor = linearToOutputTexel( gl_FragColor );",gp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xp=`#ifdef USE_ENVMAP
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
#endif`,_p=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,vp=`#ifdef USE_ENVMAP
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
#endif`,Mp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sp=`#ifdef USE_ENVMAP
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
#endif`,yp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ep=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Tp=`#ifdef USE_GRADIENTMAP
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
}`,Ap=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Pp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Lp=`#ifdef USE_ANISOTROPY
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
#endif`,Dp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Np=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Up=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fp=`PhysicalMaterial material;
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
#endif`,Op=`uniform sampler2D dfgLUT;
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
}`,Bp=`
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
#endif`,zp=`#if defined( RE_IndirectDiffuse )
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
#endif`,kp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Hp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Kp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zp=`#if defined( USE_POINTS_UV )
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
#endif`,Jp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$p=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jp=`#if defined( USE_MORPHCOLORS )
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
#endif`,t0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,e0=`#ifdef USE_MORPHTARGETS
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
#endif`,n0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,i0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,s0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,r0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,l0=`#ifdef USE_NORMALMAP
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
#endif`,c0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,u0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,f0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,h0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,d0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,p0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,m0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,g0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,x0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,v0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,M0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,S0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,y0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,b0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,w0=`float getShadowMask() {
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
}`,E0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,T0=`#ifdef USE_SKINNING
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
#endif`,A0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,R0=`#ifdef USE_SKINNING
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
#endif`,C0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,P0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,L0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,D0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,I0=`#ifdef USE_TRANSMISSION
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
#endif`,N0=`#ifdef USE_TRANSMISSION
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
#endif`,U0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const z0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,k0=`uniform sampler2D t2D;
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
}`,G0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H0=`uniform float backgroundBlurriness;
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
}`,V0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,W0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X0=`#include <common>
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
}`,q0=`#if DEPTH_PACKING == 3200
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
}`,Y0=`#define DISTANCE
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
}`,K0=`#define DISTANCE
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
}`,Z0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,J0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$0=`uniform float scale;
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
}`,Q0=`uniform vec3 diffuse;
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
}`,j0=`#include <common>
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
}`,tm=`uniform vec3 diffuse;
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
}`,em=`#define LAMBERT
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
}`,nm=`#define LAMBERT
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
}`,im=`#define MATCAP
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
}`,sm=`#define MATCAP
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
}`,rm=`#define NORMAL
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
}`,om=`#define NORMAL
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
}`,am=`#define PHONG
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
}`,lm=`#define PHONG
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
}`,cm=`#define STANDARD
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
}`,um=`#define STANDARD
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
}`,fm=`#define TOON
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
}`,hm=`#define TOON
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
}`,dm=`uniform float size;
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
}`,pm=`uniform vec3 diffuse;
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
}`,mm=`#include <common>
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
}`,gm=`uniform vec3 color;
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
}`,xm=`uniform float rotation;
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
}`,_m=`uniform vec3 diffuse;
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
}`,pe={alphahash_fragment:kd,alphahash_pars_fragment:Gd,alphamap_fragment:Hd,alphamap_pars_fragment:Vd,alphatest_fragment:Wd,alphatest_pars_fragment:Xd,aomap_fragment:qd,aomap_pars_fragment:Yd,batching_pars_vertex:Kd,batching_vertex:Zd,begin_vertex:Jd,beginnormal_vertex:$d,bsdfs:Qd,iridescence_fragment:jd,bumpmap_pars_fragment:tp,clipping_planes_fragment:ep,clipping_planes_pars_fragment:np,clipping_planes_pars_vertex:ip,clipping_planes_vertex:sp,color_fragment:rp,color_pars_fragment:op,color_pars_vertex:ap,color_vertex:lp,common:cp,defaultnormal_vertex:up,displacementmap_pars_vertex:fp,displacementmap_vertex:hp,emissivemap_fragment:dp,emissivemap_pars_fragment:pp,colorspace_fragment:mp,colorspace_pars_fragment:gp,envmap_fragment:xp,envmap_common_pars_fragment:_p,envmap_pars_fragment:vp,envmap_pars_vertex:Mp,envmap_physical_pars_fragment:Lp,envmap_vertex:Sp,fog_vertex:yp,fog_pars_vertex:bp,fog_fragment:wp,fog_pars_fragment:Ep,gradientmap_pars_fragment:Tp,lightmap_pars_fragment:Ap,lights_lambert_fragment:Rp,lights_lambert_pars_fragment:Cp,lights_pars_begin:Pp,lights_toon_fragment:Dp,lights_toon_pars_fragment:Ip,lights_phong_fragment:Np,lights_phong_pars_fragment:Up,lights_physical_fragment:Fp,lights_physical_pars_fragment:Op,lights_fragment_begin:Bp,lights_fragment_maps:zp,lights_fragment_end:kp,lightprobes_pars_fragment:Gp,logdepthbuf_fragment:Hp,logdepthbuf_pars_fragment:Vp,logdepthbuf_pars_vertex:Wp,logdepthbuf_vertex:Xp,map_fragment:qp,map_pars_fragment:Yp,map_particle_fragment:Kp,map_particle_pars_fragment:Zp,metalnessmap_fragment:Jp,metalnessmap_pars_fragment:$p,morphinstance_vertex:Qp,morphcolor_vertex:jp,morphnormal_vertex:t0,morphtarget_pars_vertex:e0,morphtarget_vertex:n0,normal_fragment_begin:i0,normal_fragment_maps:s0,normal_pars_fragment:r0,normal_pars_vertex:o0,normal_vertex:a0,normalmap_pars_fragment:l0,clearcoat_normal_fragment_begin:c0,clearcoat_normal_fragment_maps:u0,clearcoat_pars_fragment:f0,iridescence_pars_fragment:h0,opaque_fragment:d0,packing:p0,premultiplied_alpha_fragment:m0,project_vertex:g0,dithering_fragment:x0,dithering_pars_fragment:_0,roughnessmap_fragment:v0,roughnessmap_pars_fragment:M0,shadowmap_pars_fragment:S0,shadowmap_pars_vertex:y0,shadowmap_vertex:b0,shadowmask_pars_fragment:w0,skinbase_vertex:E0,skinning_pars_vertex:T0,skinning_vertex:A0,skinnormal_vertex:R0,specularmap_fragment:C0,specularmap_pars_fragment:P0,tonemapping_fragment:L0,tonemapping_pars_fragment:D0,transmission_fragment:I0,transmission_pars_fragment:N0,uv_pars_fragment:U0,uv_pars_vertex:F0,uv_vertex:O0,worldpos_vertex:B0,background_vert:z0,background_frag:k0,backgroundCube_vert:G0,backgroundCube_frag:H0,cube_vert:V0,cube_frag:W0,depth_vert:X0,depth_frag:q0,distance_vert:Y0,distance_frag:K0,equirect_vert:Z0,equirect_frag:J0,linedashed_vert:$0,linedashed_frag:Q0,meshbasic_vert:j0,meshbasic_frag:tm,meshlambert_vert:em,meshlambert_frag:nm,meshmatcap_vert:im,meshmatcap_frag:sm,meshnormal_vert:rm,meshnormal_frag:om,meshphong_vert:am,meshphong_frag:lm,meshphysical_vert:cm,meshphysical_frag:um,meshtoon_vert:fm,meshtoon_frag:hm,points_vert:dm,points_frag:pm,shadow_vert:mm,shadow_frag:gm,sprite_vert:xm,sprite_frag:_m};class Dl extends kn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ku(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new an(5,5,5),r=new Hn({name:"CubemapFromEquirect",uniforms:ys(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:xn,blending:hs});r.uniforms.tEquirect.value=e;const o=new fe(s,r),a=e.minFilter;return e.minFilter===gs&&(e.minFilter=Sn),new Pl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class $u{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Pl(1,10,null),this._boxMesh=new fe(new an(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===yi||t.mapping===zi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ic(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Dc(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;const o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ic(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dc(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function po(i,t,e){return new Dl(i,{minFilter:gs,generateMipmaps:t,type:jn,colorSpace:lo,depthBuffer:e})}function Rs(i,t,e){return new Hn({name:i,uniforms:t,vertexShader:pe.cube_vert,fragmentShader:e,side:xn,blending:hs,depthTest:!1,depthWrite:!1})}function Dc(i){return Rs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ic(i){return Rs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const vm=256,Nc=256,Mm=512;class Sm{constructor(t){this._cubeMapGenerator=new $u(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){const s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(fo(6/r),16),vm),a=Math.min(2*o,Nc),c=2/a,l=2/o,u=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=po(o,!1,!1),n.texture.minFilter=Sn);const f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=ym());const p=this._blurMaterial.uniforms;return p.envMap.value=f.texture,p.falloff.value=-.5/(u*u),p.level.value=Math.log2(f.width/a),p.sourceSize.value=a,p.radius.value=o>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){const e=t.image,s=t.mapping===yi||t.mapping===zi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(fo(s),Nc),Mm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=po(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function ym(){return Rs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const Xt={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ue}},envmap:{envMap:{value:null},envMapRotation:{value:new ue},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ue},normalScale:{value:new Ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0},uvTransform:{value:new ue}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new Ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}}},Zn={basic:{uniforms:dn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:dn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new te(0)},envMapIntensity:{value:1}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:dn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:dn([Xt.common,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.roughnessmap,Xt.metalnessmap,Xt.fog,Xt.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:dn([Xt.common,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.gradientmap,Xt.fog,Xt.lights,{emissive:{value:new te(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:dn([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:dn([Xt.points,Xt.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:dn([Xt.common,Xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:dn([Xt.common,Xt.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:dn([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:dn([Xt.sprite,Xt.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ue}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distance:{uniforms:dn([Xt.common,Xt.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distance_vert,fragmentShader:pe.distance_frag},shadow:{uniforms:dn([Xt.lights,Xt.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};Zn.physical={uniforms:dn([Zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ue},clearcoatNormalScale:{value:new Ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ue},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ue},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ue},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ue},transmissionSamplerSize:{value:new Ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ue},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ue},anisotropyVector:{value:new Ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ue}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};const Wr={r:0,b:0,g:0},bm=new Ee,Qu=new ue;Qu.set(-1,0,0,0,1,0,0,0,1);function wm(i,t,e,n,s,r){const o=new te(0);let a=s===!0?0:1,c,l,u=null,f=0,p=null,d=new WeakMap,x=null;function M(b){let S=b.isScene===!0?b.background:null;if(S&&S.isTexture){const g=S.mapping;(g===yi||g===zi||g===Jr||g===$r)&&b.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(b):S=t.get(S)}return S}function m(b){const S=b.background;let g=d.get(b);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},d.set(b,g));const E=b.backgroundBlurriness;if(g.texture!==S||g.version!==S.pmremVersion||g.blurriness!==E){const I=S.image;if(!(I&&(S.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;x===null&&(x=new Sm(i)),g.renderTarget=x.fromTexture(S,E,g.renderTarget),g.texture!==S&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),S.addEventListener("dispose",g.onTextureDispose),g.texture=S),g.version=S.pmremVersion,g.blurriness=E}return g.renderTarget.texture}function h(b){let S=!1;const g=M(b);g===null?y(o,a):g&&g.isColor&&(y(g,1),S=!0);const E=i.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(b,S){const g=M(S);g&&g.isCubeTexture?(l===void 0&&(l=new fe(new an(1,1,1),new Hn({name:"BackgroundCubeMaterial",uniforms:ys(Zn.backgroundCube.uniforms),vertexShader:Zn.backgroundCube.vertexShader,fragmentShader:Zn.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,I,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=g,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(bm.makeRotationFromEuler(S.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Qu),l.material.toneMapped=_e.getTransfer(g.colorSpace)!==Re,(u!==g||f!==g.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=g,f=g.version,p=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null)):g&&g.isTexture&&(c===void 0&&(c=new fe(new bi(2,2),new Hn({name:"BackgroundMaterial",uniforms:ys(Zn.background.uniforms),vertexShader:Zn.background.vertexShader,fragmentShader:Zn.background.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=g,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=_e.getTransfer(g.colorSpace)!==Re,g.matrixAutoUpdate===!0&&g.updateMatrix(),c.material.uniforms.uvTransform.value.copy(g.matrix),(u!==g||f!==g.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=g,f=g.version,p=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function y(b,S){b.getRGB(Wr,qu(i)),e.buffers.color.setClear(Wr.r,Wr.g,Wr.b,S,r)}function v(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return o},setClearColor:function(b,S=1){o.set(b),a=S,y(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,y(o,a)},render:h,addToRenderList:_,dispose:v}}function Em(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null);let r=s,o=!1;function a(D,F,C,G,z){let B=!1;const k=f(D,G,C,F);r!==k&&(r=k,l(r.object)),B=d(D,G,C,z),B&&x(D,G,C,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,v(D,F,C,G),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function c(){return i.createVertexArray()}function l(D){return i.bindVertexArray(D)}function u(D){return i.deleteVertexArray(D)}function f(D,F,C,G){const z=G.wireframe===!0;let B=n[F.id];B===void 0&&(B={},n[F.id]=B);const k=D.isInstancedMesh===!0?D.id:0;let X=B[k];X===void 0&&(X={},B[k]=X);let P=X[C.id];P===void 0&&(P={},X[C.id]=P);let Z=P[z];return Z===void 0&&(Z=p(c()),P[z]=Z),Z}function p(D){const F=[],C=[],G=[];for(let z=0;z<e;z++)F[z]=0,C[z]=0,G[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:C,attributeDivisors:G,object:D,attributes:{},index:null}}function d(D,F,C,G){const z=r.attributes,B=F.attributes;let k=0;const X=C.getAttributes();for(const P in X)if(X[P].location>=0){const dt=z[P];let _t=B[P];if(_t===void 0&&(P==="instanceMatrix"&&D.instanceMatrix&&(_t=D.instanceMatrix),P==="instanceColor"&&D.instanceColor&&(_t=D.instanceColor)),dt===void 0||dt.attribute!==_t||_t&&dt.data!==_t.data)return!0;k++}return r.attributesNum!==k||r.index!==G}function x(D,F,C,G){const z={},B=F.attributes;let k=0;const X=C.getAttributes();for(const P in X)if(X[P].location>=0){let dt=B[P];dt===void 0&&(P==="instanceMatrix"&&D.instanceMatrix&&(dt=D.instanceMatrix),P==="instanceColor"&&D.instanceColor&&(dt=D.instanceColor));const _t={};_t.attribute=dt,dt&&dt.data&&(_t.data=dt.data),z[P]=_t,k++}r.attributes=z,r.attributesNum=k,r.index=G}function M(){const D=r.newAttributes;for(let F=0,C=D.length;F<C;F++)D[F]=0}function m(D){h(D,0)}function h(D,F){const C=r.newAttributes,G=r.enabledAttributes,z=r.attributeDivisors;C[D]=1,G[D]===0&&(i.enableVertexAttribArray(D),G[D]=1),z[D]!==F&&(i.vertexAttribDivisor(D,F),z[D]=F)}function _(){const D=r.newAttributes,F=r.enabledAttributes;for(let C=0,G=F.length;C<G;C++)F[C]!==D[C]&&(i.disableVertexAttribArray(C),F[C]=0)}function y(D,F,C,G,z,B,k){k===!0?i.vertexAttribIPointer(D,F,C,z,B):i.vertexAttribPointer(D,F,C,G,z,B)}function v(D,F,C,G){M();const z=G.attributes,B=C.getAttributes(),k=F.defaultAttributeValues;for(const X in B){const P=B[X];if(P.location>=0){let Z=z[X];if(Z===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(Z=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(Z=D.instanceColor)),Z!==void 0){const dt=Z.normalized,_t=Z.itemSize,bt=t.get(Z);if(bt===void 0)continue;const nt=bt.buffer,lt=bt.type,Tt=bt.bytesPerElement,$=lt===i.INT||lt===i.UNSIGNED_INT||Z.gpuType===ol;if(Z.isInterleavedBufferAttribute){const it=Z.data,V=it.isInterleavedBuffer===!0?it.stride:it.itemSize,pt=Z.offset;if(it.isInstancedInterleavedBuffer||it.isInstancedBufferAttribute){for(let Y=0;Y<P.locationSize;Y++)h(P.location+Y,it.meshPerAttribute);D.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let Y=0;Y<P.locationSize;Y++)m(P.location+Y);i.bindBuffer(i.ARRAY_BUFFER,nt);for(let Y=0;Y<P.locationSize;Y++)y(P.location+Y,_t/P.locationSize,lt,dt,V*Tt,(pt+_t/P.locationSize*Y)*Tt,$)}else{if(Z.isInstancedBufferAttribute){for(let it=0;it<P.locationSize;it++)h(P.location+it,Z.meshPerAttribute);D.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let it=0;it<P.locationSize;it++)m(P.location+it);i.bindBuffer(i.ARRAY_BUFFER,nt);for(let it=0;it<P.locationSize;it++)y(P.location+it,_t/P.locationSize,lt,dt,_t*Tt,_t/P.locationSize*it*Tt,$)}}else if(k!==void 0){const dt=k[X];if(dt!==void 0)switch(dt.length){case 2:i.vertexAttrib2fv(P.location,dt);break;case 3:i.vertexAttrib3fv(P.location,dt);break;case 4:i.vertexAttrib4fv(P.location,dt);break;default:i.vertexAttrib1fv(P.location,dt)}}}}_()}function b(){I();for(const D in n){const F=n[D];for(const C in F){const G=F[C];for(const z in G){const B=G[z];for(const k in B)u(B[k].object),delete B[k];delete G[z]}}delete n[D]}}function S(D){if(n[D.id]===void 0)return;const F=n[D.id];for(const C in F){const G=F[C];for(const z in G){const B=G[z];for(const k in B)u(B[k].object),delete B[k];delete G[z]}}delete n[D.id]}function g(D){for(const F in n){const C=n[F];for(const G in C){const z=C[G];if(z[D.id]===void 0)continue;const B=z[D.id];for(const k in B)u(B[k].object),delete B[k];delete z[D.id]}}}function E(D){for(const F in n){const C=n[F],G=D.isInstancedMesh===!0?D.id:0,z=C[G];if(z!==void 0){for(const B in z){const k=z[B];for(const X in k)u(k[X].object),delete k[X];delete z[B]}delete C[G],Object.keys(C).length===0&&delete n[F]}}}function I(){w(),o=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:w,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfObject:E,releaseStatesOfProgram:g,initAttributes:M,enableAttribute:m,disableUnusedAttributes:_}}function Tm(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),e.update(l,n,u))}function a(c,l,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let p=0;for(let d=0;d<u;d++)p+=l[d];e.update(p,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Am(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==$n&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){const E=g===jn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==En&&g!==Tn&&!E&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const u=c(l);u!==l&&(le("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&le("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&le("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:p,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:x,maxTextureSize:M,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:v,maxSamples:b,samples:S}}function Rm(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new Fn,a=new ue,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){const d=f.length!==0||p||n!==0||s;return s=p,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){e=u(f,p,0)},this.setState=function(f,p,d){const x=f.clippingPlanes,M=f.clipIntersection,m=f.clipShadows,h=i.get(f);if(!s||x===null||x.length===0||r&&!m)r?u(null):l();else{const _=r?0:n,y=_*4;let v=h.clippingState||null;c.value=v,v=u(x,p,y,d);for(let b=0;b!==y;++b)v[b]=e[b];h.clippingState=v,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,p,d,x){const M=f!==null?f.length:0;let m=null;if(M!==0){if(m=c.value,x!==!0||m===null){const h=d+M*4,_=p.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<h)&&(m=new Float32Array(h));for(let y=0,v=d;y!==M;++y,v+=4)o.copy(f[y]).applyMatrix4(_,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,m}}const Uc=256,Cm=3,Pm=20,ju=256,tf=16,Lm=3,Dm=new K,Im=new te;class mo{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new $u(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=Dm}=r,c=this._renderer;this._setSize(o);const l=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);const f=c.autoClear,p=c.autoClearColor,d=c.autoClearDepth,x=c.autoClearStencil,M=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,M===null&&(t.background=c.getClearColor(Im));const m=new Pl(n,s,u);return m.position.copy(a),m.update(c,t),c.autoClear=f,c.autoClearColor=p,c.autoClearDepth=d,c.autoClearStencil=x,t.background=M,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Uc,fo(t))}_fromTexture(t,e){t.mapping===yi||t.mapping===zi?this._setSize(t.image.length===0?Uc:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=po(t,!1,!1),n=Math.log2(t)-Cm;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=po(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Nm(),this._integrationMaterial=Um());const e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/tf);for(let o=0;o<=n;o++){const a=mo.lodToRoughness(o,n);if(o>n-Lm)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{const c=a>0?Math.log2(e)+.5*Math.log2(6/(ju*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Fm());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}}function Nm(){return Rs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ju}u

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
	`)}function Um(){return Rs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:tf}},`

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
	`)}function Fm(){return Rs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Pm}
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
	`)}function Om(i){let t=new WeakMap,e=new WeakMap,n=null;function s(p,d=!1){return p==null?null:d?o(p):r(p)}function r(p){if(p&&p.isTexture){const d=p.mapping;if(d===Jr||d===$r)if(t.has(p)){const x=t.get(p).texture;return a(x,p.mapping)}else{const x=p.image;if(x&&x.height>0){const M=new Dl(x.height);return M.fromEquirectangularTexture(i,p),t.set(p,M),p.addEventListener("dispose",l),a(M.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){const d=p.mapping,x=d===Jr||d===$r,M=d===yi||d===zi;if(x||M){let m=e.get(p);const h=m!==void 0?m.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==h)return n===null&&(n=new mo(i)),m=x?n.fromEquirectangular(p,m):n.fromCubemap(p,m),m.texture.pmremVersion=p.pmremVersion,e.set(p,m),m.texture;if(m!==void 0)return m.texture;{const _=p.image;return x&&_&&_.height>0||M&&_&&c(_)?(n===null&&(n=new mo(i)),m=x?n.fromEquirectangular(p):n.fromCubemap(p),m.texture.pmremVersion=p.pmremVersion,e.set(p,m),p.addEventListener("dispose",u),m.texture):null}}}return p}function a(p,d){return d===Jr?p.mapping=yi:d===$r&&(p.mapping=zi),p}function c(p){let d=0;const x=6;for(let M=0;M<x;M++)p[M]!==void 0&&d++;return d===x}function l(p){const d=p.target;d.removeEventListener("dispose",l);const x=t.get(d);x!==void 0&&(t.delete(d),x.dispose())}function u(p){const d=p.target;d.removeEventListener("dispose",u);const x=e.get(d);x!==void 0&&(e.delete(d),x.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Bm(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&zn("WebGLRenderer: "+n+" extension not supported."),s}}}function zm(i,t,e,n){const s={},r=new WeakMap,o=new FinalizationRegistry(x=>delete s[x]);function a(x){c(x.target)}function c(x){x.index!==null&&t.remove(x.index);for(const m in x.attributes)t.remove(x.attributes[m]);x.removeEventListener("dispose",a),delete s[x.id],o.unregister(x);const M=r.get(x);M&&(t.remove(M),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function l(x,M){return s[M.id]!==void 0||(M.addEventListener("dispose",a),s[M.id]=new WeakRef(M),o.register(M,M.id,M),e.memory.geometries++),M}function u(x){const M=x.attributes;for(const m in M)t.update(M[m],i.ARRAY_BUFFER)}function f(x){const M=x.index,m=x.attributes.position;let h=0;if(m===void 0)return;const _=M!==null?M.count:m.count-1,y=m.count>=65535?Uu:Nu,v=new y(Math.ceil(_/3)*6,1),b=v.array;if(M!==null){const g=M.array;h=M.version;for(let E=0,I=0;E<_;E+=3){const w=g[E+0],D=g[E+1],F=g[E+2];b[I++]=w,b[I++]=D,b[I++]=D,b[I++]=F,b[I++]=F,b[I++]=w}}else{h=m.version;for(let g=0,E=0;g<_;g+=3){const I=g+0,w=g+1,D=g+2;b[E++]=I,b[E++]=w,b[E++]=w,b[E++]=D,b[E++]=D,b[E++]=I}}v.version=h;const S=r.get(x);S&&t.remove(S),r.set(x,v)}function p(x){const M=r.get(x);if(M){const m=x.index;m!==null&&M.version<m.version&&f(x)}else f(x);return r.get(x)}function d(){for(const x in s){const M=s[x].deref();M!==void 0&&c(M)}}return{get:l,update:u,getWireframeAttribute:p,dispose:d}}function km(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,p){i.drawElements(n,p,r,f*o),e.update(p,n,1)}function l(f,p,d){d!==0&&(i.drawElementsInstanced(n,p,r,f*o,d),e.update(p,n,d))}function u(f,p,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,d);let M=0;for(let m=0;m<d;m++)M+=p[m];e.update(M,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Gm(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Se("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Hm(i,t,e){const n=new WeakMap,s=new Ue;function r(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0;let p=n.get(a);if(p===void 0||p.count!==f){let I=function(){g.dispose(),n.delete(a),a.removeEventListener("dispose",I)};p!==void 0&&p.texture.dispose();const d=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,M=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],h=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let y=0;d===!0&&(y=1),x===!0&&(y=2),M===!0&&(y=3);let v=a.attributes.position.count*y,b=1;v>t.maxTextureSize&&(b=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);const S=new Float32Array(v*b*4*f),g=new Du(S,v,b,f);g.type=Tn,g.needsUpdate=!0;const E=y*4;for(let w=0;w<f;w++){const D=m[w],F=h[w],C=_[w],G=v*b*4*w;for(let z=0;z<D.count;z++){const B=z*E;d===!0&&(s.fromBufferAttribute(D,z),S[G+B+0]=s.x,S[G+B+1]=s.y,S[G+B+2]=s.z,S[G+B+3]=0),x===!0&&(s.fromBufferAttribute(F,z),S[G+B+4]=s.x,S[G+B+5]=s.y,S[G+B+6]=s.z,S[G+B+7]=0),M===!0&&(s.fromBufferAttribute(C,z),S[G+B+8]=s.x,S[G+B+9]=s.y,S[G+B+10]=s.z,S[G+B+11]=C.itemSize===4?s.w:1)}}p={count:f,texture:g,size:new Ht(v,b)},n.set(a,p),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let M=0;M<l.length;M++)d+=l[M];const x=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function Vm(i,t,e,n,s){let r=new WeakMap;function o(l){const u=s.render.frame,f=l.geometry,p=t.get(l,f);if(r.get(p)!==u&&(t.update(p),r.set(p,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){const d=l.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return p}function a(){r=new WeakMap}function c(l){const u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}const Wm={[du]:"LINEAR_TONE_MAPPING",[pu]:"REINHARD_TONE_MAPPING",[mu]:"CINEON_TONE_MAPPING",[gu]:"ACES_FILMIC_TONE_MAPPING",[_u]:"AGX_TONE_MAPPING",[vu]:"NEUTRAL_TONE_MAPPING",[xu]:"CUSTOM_TONE_MAPPING"};function Xm(i,t,e,n,s,r){const o=new kn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,c=null,l=null;const u=new Ge;u.setAttribute("position",new ge([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ge([0,2,0,0,2,0],2));const f=new Td({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new fe(u,f),d=new Cl(-1,1,1,-1,0,1);let x=null,M=null,m=!1,h,_=null,y=[],v=!1,b=performance.now();this.setSize=function(S,g){o.setSize(S,g),a!==null&&a.setSize(S,g),c!==null&&c.setSize(S,g);for(let E=0;E<y.length;E++){const I=y[E];I.setSize&&I.setSize(S,g)}},this.setEffects=function(S){y=S,v=y.length>0&&y[0].isRenderPass===!0;const g=o.width,E=o.height;y.length>0&&a===null&&(a=new kn(g,E,{type:jn,depthBuffer:!1,stencilBuffer:!1}),c=new kn(g,E,{type:jn,depthBuffer:!1,stencilBuffer:!1}));const I=s===!0&&y.some(w=>w.needsDepthTexture===!0);I!==(o.depthTexture!==null)&&(I===!0&&l===null&&(l=new Ms(g,E),r===!0&&(l.format=oi,l.type=xs)),o.dispose(),o.depthTexture=I?l:null,o.resolveDepthBuffer=I,o.storeMultisampledDepthBuffer=I);for(let w=0;w<y.length;w++){const D=y[w];D.setSize&&D.setSize(g,E),I&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(l)}},this.begin=function(S,g){if(m||S.toneMapping===ui&&y.length===0)return!1;if(_=g,g!==null){const E=g.width,I=g.height;(o.width!==E||o.height!==I)&&this.setSize(E,I)}return v===!1&&S.setRenderTarget(o),h=S.toneMapping,S.toneMapping=ui,!0},this.hasRenderPass=function(){return v},this.end=function(S){S.toneMapping=h,m=!0;const g=performance.now(),E=(g-b)/1e3;b=g;let I=o,w=a;for(let D=0;D<y.length;D++){const F=y[D];F.enabled!==!1&&(F.render(S,w,I,E),F.needsSwap!==!1&&(I=w,w=w===a?c:a))}if(x!==S.outputColorSpace||M!==S.toneMapping){x=S.outputColorSpace,M=S.toneMapping,f.defines={},_e.getTransfer(x)===Re&&(f.defines.SRGB_TRANSFER="");const D=Wm[M];D&&(f.defines[D]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=I.texture,S.setRenderTarget(_),S.render(p,d),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),f.dispose()}}const ef=new tn,nf=new Ms(1,1),sf=new Gu(1),rf=new Du,of=new Gh,af=new ku,Fc=[],Oc=[],Bc=new Float32Array(16),zc=new Float32Array(9),kc=new Float32Array(4);function Cs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Fc[s];if(r===void 0&&(r=new Float32Array(s),Fc[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ze(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Je(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Mo(i,t){let e=Oc[t];e===void 0&&(e=new Int32Array(t),Oc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function qm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Ym(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2fv(this.addr,t),Je(e,t)}}function Km(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ze(e,t))return;i.uniform3fv(this.addr,t),Je(e,t)}}function Zm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4fv(this.addr,t),Je(e,t)}}function Jm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,n))return;kc.set(n),i.uniformMatrix2fv(this.addr,!1,kc),Je(e,n)}}function $m(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,n))return;zc.set(n),i.uniformMatrix3fv(this.addr,!1,zc),Je(e,n)}}function Qm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,n))return;Bc.set(n),i.uniformMatrix4fv(this.addr,!1,Bc),Je(e,n)}}function jm(i,t){const e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function tg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2iv(this.addr,t),Je(e,t)}}function eg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;i.uniform3iv(this.addr,t),Je(e,t)}}function ng(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4iv(this.addr,t),Je(e,t)}}function ig(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function sg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2uiv(this.addr,t),Je(e,t)}}function rg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;i.uniform3uiv(this.addr,t),Je(e,t)}}function og(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4uiv(this.addr,t),Je(e,t)}}function So(i){return i.version===0&&(i.compareFunction=Cu,i.needsUpdate=!0),i}function ag(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=So(nf):r=ef,e.setTexture2D(t||r,s)}function lg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||of,s)}function cg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=So(sf):r=af,e.setTextureCube(t||r,s)}function ug(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||rf,s)}function fg(i){switch(i){case 5126:return qm;case 35664:return Ym;case 35665:return Km;case 35666:return Zm;case 35674:return Jm;case 35675:return $m;case 35676:return Qm;case 5124:case 35670:return jm;case 35667:case 35671:return tg;case 35668:case 35672:return eg;case 35669:case 35673:return ng;case 5125:return ig;case 36294:return sg;case 36295:return rg;case 36296:return og;case 35678:case 36198:case 36298:case 36306:case 35682:return ag;case 35679:case 36299:case 36307:return lg;case 35680:case 36300:case 36308:case 36293:return cg;case 36289:case 36303:case 36311:case 36292:return ug}}function hg(i,t){i.uniform1fv(this.addr,t)}function dg(i,t){const e=Cs(t,this.size,2);i.uniform2fv(this.addr,e)}function pg(i,t){const e=Cs(t,this.size,3);i.uniform3fv(this.addr,e)}function mg(i,t){const e=Cs(t,this.size,4);i.uniform4fv(this.addr,e)}function gg(i,t){const e=Cs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function xg(i,t){const e=Cs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function _g(i,t){const e=Cs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function vg(i,t){i.uniform1iv(this.addr,t)}function Mg(i,t){i.uniform2iv(this.addr,t)}function Sg(i,t){i.uniform3iv(this.addr,t)}function yg(i,t){i.uniform4iv(this.addr,t)}function bg(i,t){i.uniform1uiv(this.addr,t)}function wg(i,t){i.uniform2uiv(this.addr,t)}function Eg(i,t){i.uniform3uiv(this.addr,t)}function Tg(i,t){i.uniform4uiv(this.addr,t)}function Ag(i,t,e){const n=this.cache,s=t.length,r=Mo(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=So(nf):o=ef;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Rg(i,t,e){const n=this.cache,s=t.length,r=Mo(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||of,r[o])}function Cg(i,t,e){const n=this.cache,s=t.length,r=Mo(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=So(sf):o=af;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Pg(i,t,e){const n=this.cache,s=t.length,r=Mo(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||rf,r[o])}function Lg(i){switch(i){case 5126:return hg;case 35664:return dg;case 35665:return pg;case 35666:return mg;case 35674:return gg;case 35675:return xg;case 35676:return _g;case 5124:case 35670:return vg;case 35667:case 35671:return Mg;case 35668:case 35672:return Sg;case 35669:case 35673:return yg;case 5125:return bg;case 36294:return wg;case 36295:return Eg;case 36296:return Tg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ag;case 35679:case 36299:case 36307:return Rg;case 35680:case 36300:case 36308:case 36293:return Cg;case 36289:case 36303:case 36311:case 36292:return Pg}}class Dg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=fg(e.type)}}class Ig{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Lg(e.type)}}class Ng{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const ta=/(\w+)(\])?(\[|\.)?/g;function Gc(i,t){i.seq.push(t),i.map[t.id]=t}function Ug(i,t,e){const n=i.name,s=n.length;for(ta.lastIndex=0;;){const r=ta.exec(n),o=ta.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Gc(e,l===void 0?new Dg(a,i,t):new Ig(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Ng(a),Gc(e,f)),e=f}}}class no{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);Ug(a,c,this)}const s=[],r=[];for(const o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function Hc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Fg=37297;let Og=0;function Bg(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Vc=new ue;function zg(i){_e._getMatrix(Vc,_e.workingColorSpace,i);const t=`mat3( ${Vc.elements.map(e=>e.toFixed(4))} )`;switch(_e.getTransfer(i)){case co:return[t,"LinearTransferOETF"];case Re:return[t,"sRGBTransferOETF"];default:return le("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Wc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Bg(i.getShaderSource(t),a)}else return r}function kg(i,t){const e=zg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Gg={[du]:"Linear",[pu]:"Reinhard",[mu]:"Cineon",[gu]:"ACESFilmic",[_u]:"AgX",[vu]:"Neutral",[xu]:"Custom"};function Hg(i,t){const e=Gg[t];return e===void 0?(le("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Xr=new K;function Vg(){_e.getLuminanceCoefficients(Xr);const i=Xr.x.toFixed(4),t=Xr.y.toFixed(4),e=Xr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Wg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ws).join(`
`)}function Xg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function qg(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ws(i){return i!==""}function Xc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function qc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Yg=/^[ \t]*#include +<([\w\d./]+)>/gm;function ja(i){return i.replace(Yg,Kg)}function Kg(i,t){const e=pe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ja(e)}const Zg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yc(i){return i.replace(Zg,Jg)}function Jg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Kc(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}const $g={[Ys]:"SHADOWMAP_TYPE_PCF",[Vs]:"SHADOWMAP_TYPE_VSM"};function Qg(i){return $g[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const jg={[zi]:"ENVMAP_MODE_REFRACTION"};function tx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":jg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const ex={[rl]:"ENVMAP_BLENDING_MULTIPLY",[oh]:"ENVMAP_BLENDING_MIX",[ah]:"ENVMAP_BLENDING_ADD"};function nx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":ex[i.combine]||"ENVMAP_BLENDING_NONE"}function ix(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=Qg(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=tx(e),f=nx(e),p=Wg(e),d=Xg(r),x=s.createProgram();let M,m,h=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ws).join(`
`),M.length>0&&(M+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ws).join(`
`),m.length>0&&(m+=`
`)):(M=[Kc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ws).join(`
`),m=[Kc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ui?"#define TONE_MAPPING":"",e.toneMapping!==ui?pe.tonemapping_pars_fragment:"",e.toneMapping!==ui?Hg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,kg("linearToOutputTexel",e.outputColorSpace),Vg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ws).join(`
`)),o=ja(o),o=Xc(o,e),o=qc(o,e),a=ja(a),a=Xc(a,e),a=qc(a,e),o=Yc(o),a=Yc(a),e.isRawShaderMaterial!==!0&&(h=`#version 300 es
`,M=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,m=["#define varying in",e.glslVersion===Xl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Xl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const _=h+M+o,y=h+m+a,v=Hc(s,s.VERTEX_SHADER,_),b=Hc(s,s.FRAGMENT_SHADER,y);s.attachShader(x,v),s.attachShader(x,b),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function S(w){if(i.debug.checkShaderErrors){const D=s.getProgramInfoLog(x)||"",F=s.getShaderInfoLog(v)||"",C=s.getShaderInfoLog(b)||"",G=D.trim(),z=F.trim(),B=C.trim();let k=!0,X=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,v,b);else{const P=Wc(s,v,"vertex"),Z=Wc(s,b,"fragment");Se("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+G+`
`+P+`
`+Z)}else G!==""?le("WebGLProgram: Program Info Log:",G):(z===""||B==="")&&(X=!1);X&&(w.diagnostics={runnable:k,programLog:G,vertexShader:{log:z,prefix:M},fragmentShader:{log:B,prefix:m}})}s.deleteShader(v),s.deleteShader(b),g=new no(s,x),E=qg(s,x)}let g;this.getUniforms=function(){return g===void 0&&S(this),g};let E;this.getAttributes=function(){return E===void 0&&S(this),E};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(x,Fg)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Og++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=v,this.fragmentShader=b,this}let sx=0;class rx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new ox(t),e.set(t,n)),n}}class ox{constructor(t){this.id=sx++,this.code=t,this.usedTimes=0}}function ax(i){return i===ki||i===ro||i===oo}function lx(i,t,e,n,s,r){const o=new xl,a=new rx,c=new Set,l=[],u=new Map,f=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(g){return c.add(g),g===0?"uv":`uv${g}`}function x(g,E,I,w,D,F){const C=w.fog,G=D.geometry,z=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?w.environment:null,B=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,k=t.get(g.envMap||z,B),X=p[g.type];let P=n.precision;g.precision!==null&&(P=n.getMaxPrecision(g.precision),P!==g.precision&&le("WebGLProgram.getParameters:",g.precision,"not supported, using",P,"instead."));const Z=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,dt=Z!==void 0?Z.length:0;let _t=0;G.morphAttributes.position!==void 0&&(_t=1),G.morphAttributes.normal!==void 0&&(_t=2),G.morphAttributes.color!==void 0&&(_t=3);let bt,nt,lt,Tt;if(X){const It=Zn[X];bt=It.vertexShader,nt=It.fragmentShader}else{bt=g.vertexShader,nt=g.fragmentShader;const It=a.getVertexShaderStage(g),Zt=a.getFragmentShaderStage(g);a.update(g,It,Zt),lt=It.id,Tt=Zt.id}const $=i.getRenderTarget(),it=i.state.buffers.depth.getReversed(),V=D.isInstancedMesh===!0,pt=D.isBatchedMesh===!0,Y=!!g.map,Q=!!g.matcap,gt=!!k,xt=gt&&k.isPMREMTexture===!0,At=!!g.aoMap,ct=!!g.lightMap,Lt=!!g.bumpMap&&g.wireframe===!1,Et=!!g.normalMap,Dt=!!g.displacementMap,Pt=!!g.emissiveMap,yt=!!g.metalnessMap,st=!!g.roughnessMap,ft=g.anisotropy>0,U=g.clearcoat>0,Wt=g.diffuseRoughness>0,Vt=g.dispersion>0,zt=g.retroreflectivity>0,Ct=g.iridescence>0,ee=g.sheen>0,Kt=g.transmission>0,qt=ft&&!!g.anisotropyMap,N=U&&!!g.clearcoatMap,T=U&&!!g.clearcoatNormalMap,ut=U&&!!g.clearcoatRoughnessMap,Rt=Wt&&!!g.diffuseRoughnessMap,et=Ct&&!!g.iridescenceMap,at=Ct&&!!g.iridescenceThicknessMap,H=ee&&!!g.sheenColorMap,W=ee&&!!g.sheenRoughnessMap,q=!!g.specularMap,ot=!!g.specularColorMap,vt=!!g.specularIntensityMap,L=Kt&&!!g.transmissionMap,j=Kt&&!!g.thicknessMap,O=!!g.gradientMap,J=!!g.alphaMap,ht=g.alphaTest>0,wt=!!g.alphaHash,Ot=!!g.extensions;let rt=ui;g.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(rt=i.toneMapping);const Ut=xt?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Ft={shaderID:X,shaderType:g.type,shaderName:g.name,vertexShader:bt,fragmentShader:nt,defines:g.defines,customVertexShaderID:lt,customFragmentShaderID:Tt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:P,batching:pt,batchingColor:pt&&D._colorsTexture!==null,instancing:V,instancingColor:V&&D.instanceColor!==null,instancingMorph:V&&D.morphTexture!==null,outputColorSpace:$===null?i.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:_e.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Y,matcap:Q,envMap:gt,envMapMode:gt&&k.mapping,envMapPMREM:xt,envMapMaxLod:xt?Ut.length-1:null,envMapSize:xt?Ut[0].width:null,aoMap:At,lightMap:ct,bumpMap:Lt,normalMap:Et,displacementMap:Dt,emissiveMap:Pt,normalMapObjectSpace:Et&&g.normalMapType===uh,normalMapTangentSpace:Et&&g.normalMapType===ao,packedNormalMap:Et&&g.normalMapType===ao&&ax(g.normalMap.format),metalnessMap:yt,roughnessMap:st,anisotropy:ft,anisotropyMap:qt,clearcoat:U,clearcoatMap:N,clearcoatNormalMap:T,clearcoatRoughnessMap:ut,diffuseRoughness:Wt,diffuseRoughnessMap:Rt,dispersion:Vt,retroreflection:zt,iridescence:Ct,iridescenceMap:et,iridescenceThicknessMap:at,sheen:ee,sheenColorMap:H,sheenRoughnessMap:W,specularMap:q,specularColorMap:ot,specularIntensityMap:vt,transmission:Kt,transmissionMap:L,thicknessMap:j,gradientMap:O,opaque:g.transparent===!1&&g.blending===Ks&&g.alphaToCoverage===!1,alphaMap:J,alphaTest:ht,alphaHash:wt,combine:g.combine,mapUv:Y&&d(g.map.channel),aoMapUv:At&&d(g.aoMap.channel),lightMapUv:ct&&d(g.lightMap.channel),bumpMapUv:Lt&&d(g.bumpMap.channel),normalMapUv:Et&&d(g.normalMap.channel),displacementMapUv:Dt&&d(g.displacementMap.channel),emissiveMapUv:Pt&&d(g.emissiveMap.channel),metalnessMapUv:yt&&d(g.metalnessMap.channel),roughnessMapUv:st&&d(g.roughnessMap.channel),anisotropyMapUv:qt&&d(g.anisotropyMap.channel),clearcoatMapUv:N&&d(g.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ut&&d(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Rt&&d(g.diffuseRoughnessMap.channel),iridescenceMapUv:et&&d(g.iridescenceMap.channel),iridescenceThicknessMapUv:at&&d(g.iridescenceThicknessMap.channel),sheenColorMapUv:H&&d(g.sheenColorMap.channel),sheenRoughnessMapUv:W&&d(g.sheenRoughnessMap.channel),specularMapUv:q&&d(g.specularMap.channel),specularColorMapUv:ot&&d(g.specularColorMap.channel),specularIntensityMapUv:vt&&d(g.specularIntensityMap.channel),transmissionMapUv:L&&d(g.transmissionMap.channel),thicknessMapUv:j&&d(g.thicknessMap.channel),alphaMapUv:J&&d(g.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Et||ft),vertexNormals:!!G.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!G.attributes.uv&&(Y||J),fog:!!C,useFog:g.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||G.attributes.normal===void 0&&Et===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:it,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:_t,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(It=>It.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:rt,decodeVideoTexture:Y&&g.map.isVideoTexture===!0&&_e.getTransfer(g.map.colorSpace)===Re,decodeVideoTextureEmissive:Pt&&g.emissiveMap.isVideoTexture===!0&&_e.getTransfer(g.emissiveMap.colorSpace)===Re,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===On,flipSided:g.side===xn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Ot&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&g.extensions.multiDraw===!0||pt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ft.vertexUv1s=c.has(1),Ft.vertexUv2s=c.has(2),Ft.vertexUv3s=c.has(3),c.clear(),Ft}function M(g){const E=[];if(g.shaderID?E.push(g.shaderID):(E.push(g.customVertexShaderID),E.push(g.customFragmentShaderID)),g.defines!==void 0)for(const I in g.defines)E.push(I),E.push(g.defines[I]);return g.isRawShaderMaterial===!1&&(m(E,g),h(E,g)),E.push(g.customProgramCacheKey),E.join()}function m(g,E){g.push(E.precision),g.push(E.outputColorSpace),g.push(E.envMapMode),g.push(E.envMapPMREM),g.push(E.envMapMaxLod),g.push(E.envMapSize),g.push(E.mapUv),g.push(E.alphaMapUv),g.push(E.lightMapUv),g.push(E.aoMapUv),g.push(E.bumpMapUv),g.push(E.normalMapUv),g.push(E.displacementMapUv),g.push(E.emissiveMapUv),g.push(E.metalnessMapUv),g.push(E.roughnessMapUv),g.push(E.anisotropyMapUv),g.push(E.clearcoatMapUv),g.push(E.clearcoatNormalMapUv),g.push(E.clearcoatRoughnessMapUv),g.push(E.diffuseRoughnessMapUv),g.push(E.iridescenceMapUv),g.push(E.iridescenceThicknessMapUv),g.push(E.sheenColorMapUv),g.push(E.sheenRoughnessMapUv),g.push(E.specularMapUv),g.push(E.specularColorMapUv),g.push(E.specularIntensityMapUv),g.push(E.transmissionMapUv),g.push(E.thicknessMapUv),g.push(E.combine),g.push(E.fogExp2),g.push(E.sizeAttenuation),g.push(E.morphTargetsCount),g.push(E.numSunLights),g.push(E.numDirLights),g.push(E.numPointLights),g.push(E.numSpotLights),g.push(E.numSpotLightMaps),g.push(E.numHemiLights),g.push(E.numRectAreaLights),g.push(E.numSunLightShadows),g.push(E.numDirLightShadows),g.push(E.numPointLightShadows),g.push(E.numSpotLightShadows),g.push(E.numSpotLightShadowsWithMaps),g.push(E.numLightProbeGrids),g.push(E.shadowMapType),g.push(E.toneMapping),g.push(E.numClippingPlanes),g.push(E.numClipIntersection),g.push(E.depthPacking)}function h(g,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function _(g){const E=p[g.type];let I;if(E){const w=Zn[E];I=bd.clone(w.uniforms)}else I=g.uniforms;return I}function y(g,E){let I=u.get(E);return I!==void 0?++I.usedTimes:(I=new ix(i,E,g,s),l.push(I),u.set(E,I)),I}function v(g){if(--g.usedTimes===0){const E=l.indexOf(g);l[E]=l[l.length-1],l.pop(),u.delete(g.cacheKey),g.destroy()}}function b(g){a.remove(g)}function S(){a.dispose()}return{getParameters:x,getProgramCacheKey:M,getUniforms:_,acquireProgram:y,releaseProgram:v,releaseShaderCache:b,programs:l,dispose:S}}function cx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function ux(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Zc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Jc(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(p){let d=0;return p.isInstancedMesh&&(d+=2),p.isSkinnedMesh&&(d+=1),d}function a(p,d,x,M,m,h){let _=i[t];return _===void 0?(_={id:p.id,object:p,geometry:d,material:x,materialVariant:o(p),groupOrder:M,renderOrder:p.renderOrder,z:m,group:h},i[t]=_):(_.id=p.id,_.object=p,_.geometry=d,_.material=x,_.materialVariant=o(p),_.groupOrder=M,_.renderOrder=p.renderOrder,_.z=m,_.group=h),t++,_}function c(p,d,x,M,m,h,_){_.reversedDepth===!0&&(m=-m);const y=a(p,d,x,M,m,h);x.transmission>0?n.push(y):x.transparent===!0?s.push(y):e.push(y)}function l(p,d,x,M,m,h){const _=a(p,d,x,M,m,h);x.transmission>0?n.unshift(_):x.transparent===!0?s.unshift(_):e.unshift(_)}function u(p,d){e.length>1&&e.sort(p||ux),n.length>1&&n.sort(d||Zc),s.length>1&&s.sort(d||Zc)}function f(){for(let p=t,d=i.length;p<d;p++){const x=i[p];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:f,sort:u}}function fx(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new Jc,i.set(n,[o])):s>=r.length?(o=new Jc,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function hx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new K,color:new te};break;case"SpotLight":e={position:new K,direction:new K,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new K,color:new te,distance:0,decay:0};break;case"HemisphereLight":e={direction:new K,skyColor:new te,groundColor:new te};break;case"RectAreaLight":e={color:new te,position:new K,halfWidth:new K,halfHeight:new K};break}return i[t.id]=e,e}}}function dx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let px=0;function mx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function gx(i){const t=new hx,e=dx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new K,r=new Ee,o=new Ee;function a(l){let u=0,f=0,p=0,d=0,x=0,M=0,m=0,h=0,_=0,y=0,v=0,b=0,S=0,g=0,E=0,I=0;l.sort(mx);for(let D=0,F=l.length;D<F;D++){const C=l[D],G=C.color,z=C.intensity,B=C.distance;let k=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===ki?k=C.shadow.map.texture:k=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=G.r*z,f+=G.g*z,p+=G.b*z;else if(C.isSunLight){const X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const P=C.shadow,Z=e.get(C);Z.shadowIntensity=P.intensity,Z.shadowBias=P.bias,Z.shadowNormalBias=P.normalBias,Z.shadowRadius=P.radius,Z.shadowMapSize.copy(P.mapSize).multiply(P.getFrameExtents()),n.sunShadow[x]=Z,n.sunShadowMap[x]=k;const dt=P.getViewportCount();for(let _t=0;_t<dt;_t++)n.sunShadowMatrix[M+_t]=P.getMatrix(_t),n.sunShadowCascade[M+_t]=P._cascadeData[_t];M+=dt,x++}n.sun[d]=X,d++}else if(C.isDirectionalLight){const X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const P=C.shadow,Z=e.get(C);Z.shadowIntensity=P.intensity,Z.shadowBias=P.bias,Z.shadowNormalBias=P.normalBias,Z.shadowRadius=P.radius,Z.shadowMapSize=P.mapSize,n.directionalShadow[m]=Z,n.directionalShadowMap[m]=k,n.directionalShadowMatrix[m]=C.shadow.matrix,b++}n.directional[m]=X,m++}else if(C.isSpotLight){const X=t.get(C);X.position.setFromMatrixPosition(C.matrixWorld),X.color.copy(G).multiplyScalar(z),X.distance=B,X.coneCos=Math.cos(C.angle),X.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),X.decay=C.decay,n.spot[_]=X;const P=C.shadow;if(C.map&&(n.spotLightMap[E]=C.map,E++,P.updateMatrices(C),C.castShadow&&I++),n.spotLightMatrix[_]=P.matrix,C.castShadow){const Z=e.get(C);Z.shadowIntensity=P.intensity,Z.shadowBias=P.bias,Z.shadowNormalBias=P.normalBias,Z.shadowRadius=P.radius,Z.shadowMapSize=P.mapSize,n.spotShadow[_]=Z,n.spotShadowMap[_]=k,g++}_++}else if(C.isRectAreaLight){const X=t.get(C);X.color.copy(G).multiplyScalar(z),X.halfWidth.set(C.width*.5,0,0),X.halfHeight.set(0,C.height*.5,0),n.rectArea[y]=X,y++}else if(C.isPointLight){const X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),X.distance=C.distance,X.decay=C.decay,C.castShadow){const P=C.shadow,Z=e.get(C);Z.shadowIntensity=P.intensity,Z.shadowBias=P.bias,Z.shadowNormalBias=P.normalBias,Z.shadowRadius=P.radius,Z.shadowMapSize=P.mapSize,Z.shadowCameraNear=P.camera.near,Z.shadowCameraFar=P.camera.far,n.pointShadow[h]=Z,n.pointShadowMap[h]=k,n.pointShadowMatrix[h]=C.shadow.matrix,S++}n.point[h]=X,h++}else if(C.isHemisphereLight){const X=t.get(C);X.skyColor.copy(C.color).multiplyScalar(z),X.groundColor.copy(C.groundColor).multiplyScalar(z),n.hemi[v]=X,v++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Xt.LTC_FLOAT_1,n.rectAreaLTC2=Xt.LTC_FLOAT_2):(n.rectAreaLTC1=Xt.LTC_HALF_1,n.rectAreaLTC2=Xt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=p;const w=n.hash;(w.sunLength!==d||w.directionalLength!==m||w.pointLength!==h||w.spotLength!==_||w.rectAreaLength!==y||w.hemiLength!==v||w.numSunShadows!==x||w.numDirectionalShadows!==b||w.numPointShadows!==S||w.numSpotShadows!==g||w.numSpotMaps!==E)&&(n.sun.length=d,n.directional.length=m,n.spot.length=_,n.rectArea.length=y,n.point.length=h,n.hemi.length=v,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+E-I,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=I,w.sunLength=d,w.directionalLength=m,w.pointLength=h,w.spotLength=_,w.rectAreaLength=y,w.hemiLength=v,w.numSunShadows=x,w.numDirectionalShadows=b,w.numPointShadows=S,w.numSpotShadows=g,w.numSpotMaps=E,n.version=px++)}function c(l,u){let f=0,p=0,d=0,x=0,M=0,m=0;const h=u.matrixWorldInverse;for(let _=0,y=l.length;_<y;_++){const v=l[_];if(v.isSunLight){const b=n.sun[f];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(h),f++}else if(v.isDirectionalLight){const b=n.directional[p];b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(h),p++}else if(v.isSpotLight){const b=n.spot[x];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(h),b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(h),x++}else if(v.isRectAreaLight){const b=n.rectArea[M];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(h),o.identity(),r.copy(v.matrixWorld),r.premultiply(h),o.extractRotation(r),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),M++}else if(v.isPointLight){const b=n.point[d];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(h),d++}else if(v.isHemisphereLight){const b=n.hemi[m];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(h),m++}}}return{setup:a,setupView:c,state:n}}function $c(i){const t=new gx(i),e=[],n=[],s=[];function r(f){u.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function c(){t.setup(e),s.sort((f,p)=>f.priority-p.priority||f.id-p.id)}function l(f){t.setupView(e,f)}const u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function xx(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new $c(i),t.set(s,[a])):r>=o.length?(a=new $c(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const _x=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vx=`uniform sampler2D shadow_pass;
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
}`,Mx=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],Sx=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],Qc=new Ee,zs=new K,ea=new K;function yx(i,t,e){let n=new ar;const s=new Ht,r=new Ht,o=new Ue,a=new Cd,c=new Pd,l={},u=e.maxTextureSize,f={[Bi]:xn,[xn]:Bi,[On]:On},p=new Hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ht},radius:{value:4}},vertexShader:_x,fragmentShader:vx}),d=p.clone();d.defines.HORIZONTAL_PASS=1;const x=new Ge;x.setAttribute("position",new Gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new fe(x,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ys;let h=this.type;this.render=function(S,g,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===Gf&&(le("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ys);const I=i.getRenderTarget(),w=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),F=i.state;F.setBlending(hs),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const C=h!==this.type;C&&g.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(z=>z.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,z=S.length;G<z;G++){const B=S[G],k=B.shadow;if(k===void 0){le("WebGLShadowMap:",B,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);const X=k.getFrameExtents();s.multiply(X),r.copy(k.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/X.x),s.x=r.x*X.x,k.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/X.y),s.y=r.y*X.y,k.mapSize.y=r.y));const P=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=P,k.map===null||C===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Vs){if(B.isPointLight){le("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new kn(s.x,s.y,{format:ki,type:jn,minFilter:Sn,magFilter:Sn,generateMipmaps:!1}),k.map.texture.name=B.name+".shadowMap",k.map.depthTexture=new Ms(s.x,s.y,Tn),k.map.depthTexture.name=B.name+".shadowMapDepth",k.map.depthTexture.format=hi,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=ke,k.map.depthTexture.magFilter=ke}else B.isPointLight?(k.map=new Dl(s.x),k.map.depthTexture=new Gu(s.x,Qn)):(k.map=new kn(s.x,s.y),k.map.depthTexture=new Ms(s.x,s.y,Qn)),k.map.depthTexture.name=B.name+".shadowMap",k.map.depthTexture.format=hi,this.type===Ys?(k.map.depthTexture.compareFunction=P?Ru:Au,k.map.depthTexture.minFilter=Sn,k.map.depthTexture.magFilter=Sn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=ke,k.map.depthTexture.magFilter=ke);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);const Z=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();B.isPointLight!==!0&&k.updateMatrices(B,E);const dt=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:E.layers;for(let _t=0;_t<Z;_t++){const bt=k.getCamera(_t);if(B.isPointLight){const nt=k.camera,lt=k.matrix,Tt=B.distance||nt.far;Tt!==nt.far&&(nt.far=Tt,nt.updateProjectionMatrix()),zs.setFromMatrixPosition(B.matrixWorld),nt.position.copy(zs),ea.copy(nt.position),ea.add(Mx[_t]),nt.up.copy(Sx[_t]),nt.lookAt(ea),nt.updateMatrixWorld(),lt.makeTranslation(-zs.x,-zs.y,-zs.z),Qc.multiplyMatrices(nt.projectionMatrix,nt.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Qc,nt.coordinateSystem,nt.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,_t),i.clear();else{_t===0&&(i.setRenderTarget(k.map),i.clear());const nt=k.getViewport(_t);o.set(r.x*nt.x,r.y*nt.y,r.x*nt.z,r.y*nt.w),F.viewport(o)}n=k.getFrustum(_t),v(g,E,bt,B,dt,this.type)}k.isPointLightShadow!==!0&&this.type===Vs&&_(k,E),k.needsUpdate=!1}h=this.type,m.needsUpdate=!1,i.setRenderTarget(I,w,D)};function _(S,g){const E=t.update(M);p.defines.VSM_SAMPLES!==S.blurSamples&&(p.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new kn(s.x,s.y,{format:ki,type:jn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),p.uniforms.shadow_pass.value=S.map.depthTexture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(g,null,E,p,M,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(g,null,E,d,M,null)}function y(S,g,E,I){let w=null;const D=E.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)w=D;else if(w=E.isPointLight===!0?c:a,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){const F=w.uuid,C=g.uuid;let G=l[F];G===void 0&&(G={},l[F]=G);let z=G[C];z===void 0&&(z=w.clone(),G[C]=z,g.addEventListener("dispose",b)),w=z}if(w.visible=g.visible,w.wireframe=g.wireframe,I===Vs?w.side=g.shadowSide!==null?g.shadowSide:g.side:w.side=g.shadowSide!==null?g.shadowSide:f[g.side],w.alphaMap=g.alphaMap,w.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,w.map=g.map,w.clipShadows=g.clipShadows,w.clippingPlanes=g.clippingPlanes,w.clipIntersection=g.clipIntersection,w.displacementMap=g.displacementMap,w.displacementScale=g.displacementScale,w.displacementBias=g.displacementBias,w.wireframeLinewidth=g.wireframeLinewidth,w.linewidth=g.linewidth,E.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const F=i.properties.get(w);F.light=E}return w}function v(S,g,E,I,w,D){if(S.visible===!1)return;if(S.layers.test(w)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&D===Vs)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,S.matrixWorld);const G=t.update(S),z=S.material;if(Array.isArray(z)){const B=G.groups;for(let k=0,X=B.length;k<X;k++){const P=B[k],Z=z[P.materialIndex];if(Z&&Z.visible){const dt=y(S,Z,I,D);S.onBeforeShadow(i,S,g,E,G,dt,P),i.renderBufferDirect(E,null,G,dt,S,P),S.onAfterShadow(i,S,g,E,G,dt,P)}}}else if(z.visible){const B=y(S,z,I,D);S.onBeforeShadow(i,S,g,E,G,B,null),i.renderBufferDirect(E,null,G,B,S,null),S.onAfterShadow(i,S,g,E,G,B,null)}}const C=S.children;for(let G=0,z=C.length;G<z;G++)v(C[G],g,E,I,w,D)}function b(S){S.target.removeEventListener("dispose",b);for(const E in l){const I=l[E],w=S.target.uuid;w in I&&(I[w].dispose(),delete I[w])}}}function bx(i,t){function e(){let L=!1;const j=new Ue;let O=null;const J=new Ue(0,0,0,0);return{setMask:function(ht){O!==ht&&!L&&(i.colorMask(ht,ht,ht,ht),O=ht)},setLocked:function(ht){L=ht},setClear:function(ht,wt,Ot,rt,Ut){Ut===!0&&(ht*=rt,wt*=rt,Ot*=rt),j.set(ht,wt,Ot,rt),J.equals(j)===!1&&(i.clearColor(ht,wt,Ot,rt),J.copy(j))},reset:function(){L=!1,O=null,J.set(-1,0,0,0)}}}function n(){let L=!1,j=!1,O=null,J=null,ht=null;return{setReversed:function(wt){if(j!==wt){const Ot=t.get("EXT_clip_control");wt?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT),j=wt;const rt=ht;ht=null,this.setClear(rt)}},getReversed:function(){return j},setTest:function(wt){wt?it(i.DEPTH_TEST):V(i.DEPTH_TEST)},setMask:function(wt){O!==wt&&!L&&(i.depthMask(wt),O=wt)},setFunc:function(wt){if(j&&(wt=Mh[wt]),J!==wt){switch(wt){case ha:i.depthFunc(i.NEVER);break;case da:i.depthFunc(i.ALWAYS);break;case pa:i.depthFunc(i.LESS);break;case nr:i.depthFunc(i.LEQUAL);break;case ma:i.depthFunc(i.EQUAL);break;case ga:i.depthFunc(i.GEQUAL);break;case xa:i.depthFunc(i.GREATER);break;case _a:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}J=wt}},setLocked:function(wt){L=wt},setClear:function(wt){ht!==wt&&(ht=wt,j&&(wt=1-wt),i.clearDepth(wt))},reset:function(){L=!1,O=null,J=null,ht=null,j=!1}}}function s(){let L=!1,j=null,O=null,J=null,ht=null,wt=null,Ot=null,rt=null,Ut=null;return{setTest:function(Ft){L||(Ft?it(i.STENCIL_TEST):V(i.STENCIL_TEST))},setMask:function(Ft){j!==Ft&&!L&&(i.stencilMask(Ft),j=Ft)},setFunc:function(Ft,It,Zt){(O!==Ft||J!==It||ht!==Zt)&&(i.stencilFunc(Ft,It,Zt),O=Ft,J=It,ht=Zt)},setOp:function(Ft,It,Zt){(wt!==Ft||Ot!==It||rt!==Zt)&&(i.stencilOp(Ft,It,Zt),wt=Ft,Ot=It,rt=Zt)},setLocked:function(Ft){L=Ft},setClear:function(Ft){Ut!==Ft&&(i.clearStencil(Ft),Ut=Ft)},reset:function(){L=!1,j=null,O=null,J=null,ht=null,wt=null,Ot=null,rt=null,Ut=null}}}const r=new e,o=new n,a=new s;let c={};const l=new WeakMap;let u={},f={},p={},d=new WeakMap,x=[],M=null,m=!1,h=null,_=null,y=null,v=null,b=null,S=null,g=null,E=new te(0,0,0),I=0,w=!1,D=null,F=null,C=null,G=null,z=null;const B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,X=0;const P=i.getParameter(i.VERSION);P.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(P)[1]),k=X>=1):P.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),k=X>=2);let Z=null,dt={};const _t=i.getParameter(i.SCISSOR_BOX),bt=i.getParameter(i.VIEWPORT),nt=new Ue().fromArray(_t),lt=new Ue().fromArray(bt);function Tt(L,j,O,J){const ht=new Uint8Array(4),wt=i.createTexture();i.bindTexture(L,wt),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ot=0;Ot<O;Ot++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(j,0,i.RGBA,1,1,J,0,i.RGBA,i.UNSIGNED_BYTE,ht):i.texImage2D(j+Ot,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ht);return wt}const $={};$[i.TEXTURE_2D]=Tt(i.TEXTURE_2D,i.TEXTURE_2D,1),$[i.TEXTURE_CUBE_MAP]=Tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[i.TEXTURE_2D_ARRAY]=Tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$[i.TEXTURE_3D]=Tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),it(i.DEPTH_TEST),o.setFunc(nr),Et(!1),Dt(Gl),it(i.CULL_FACE),ct(hs);function it(L){u[L]!==!0&&(i.enable(L),u[L]=!0)}function V(L){u[L]!==!1&&(i.disable(L),u[L]=!1)}function pt(L,j){return L===i.FRAMEBUFFER?p[i.DRAW_FRAMEBUFFER]===j&&p[i.READ_FRAMEBUFFER]===j?!1:(i.bindFramebuffer(i.FRAMEBUFFER,j),p[i.DRAW_FRAMEBUFFER]=j,p[i.READ_FRAMEBUFFER]=j,!0):p[L]===j?!1:(i.bindFramebuffer(L,j),p[L]=j,!0)}function Y(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),p[L]||null}function Q(L,j){let O=x,J=!1;if(L){O=d.get(j),O===void 0&&(O=[],d.set(j,O));const ht=L.textures;if(O.length!==ht.length||O[0]!==i.COLOR_ATTACHMENT0){for(let wt=0,Ot=ht.length;wt<Ot;wt++)O[wt]=i.COLOR_ATTACHMENT0+wt;O.length=ht.length,J=!0}}else O[0]!==i.BACK&&(O[0]=i.BACK,J=!0);J&&i.drawBuffers(O)}function gt(L){return M!==L?(i.useProgram(L),M=L,!0):!1}const xt={[cs]:i.FUNC_ADD,[Vf]:i.FUNC_SUBTRACT,[Wf]:i.FUNC_REVERSE_SUBTRACT};xt[Xf]=i.MIN,xt[qf]=i.MAX;const At={[Yf]:i.ZERO,[Kf]:i.ONE,[Zf]:i.SRC_COLOR,[fu]:i.SRC_ALPHA,[eh]:i.SRC_ALPHA_SATURATE,[jf]:i.DST_COLOR,[$f]:i.DST_ALPHA,[Jf]:i.ONE_MINUS_SRC_COLOR,[hu]:i.ONE_MINUS_SRC_ALPHA,[th]:i.ONE_MINUS_DST_COLOR,[Qf]:i.ONE_MINUS_DST_ALPHA,[nh]:i.CONSTANT_COLOR,[ih]:i.ONE_MINUS_CONSTANT_COLOR,[sh]:i.CONSTANT_ALPHA,[rh]:i.ONE_MINUS_CONSTANT_ALPHA};function ct(L,j,O,J,ht,wt,Ot,rt,Ut,Ft){if(L===hs){m===!0&&(V(i.BLEND),m=!1);return}if(m===!1&&(it(i.BLEND),m=!0),L!==Hf){if(L!==h||Ft!==w){if((_!==cs||b!==cs)&&(i.blendEquation(i.FUNC_ADD),_=cs,b=cs),Ft)switch(L){case Ks:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case er:i.blendFunc(i.ONE,i.ONE);break;case Hl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Se("WebGLState: Invalid blending: ",L);break}else switch(L){case Ks:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case er:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Hl:Se("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vl:Se("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Se("WebGLState: Invalid blending: ",L);break}y=null,v=null,S=null,g=null,E.set(0,0,0),I=0,h=L,w=Ft}return}ht=ht||j,wt=wt||O,Ot=Ot||J,(j!==_||ht!==b)&&(i.blendEquationSeparate(xt[j],xt[ht]),_=j,b=ht),(O!==y||J!==v||wt!==S||Ot!==g)&&(i.blendFuncSeparate(At[O],At[J],At[wt],At[Ot]),y=O,v=J,S=wt,g=Ot),(rt.equals(E)===!1||Ut!==I)&&(i.blendColor(rt.r,rt.g,rt.b,Ut),E.copy(rt),I=Ut),h=L,w=!1}function Lt(L,j){L.side===On?V(i.CULL_FACE):it(i.CULL_FACE);let O=L.side===xn;j&&(O=!O),Et(O),L.blending===Ks&&L.transparent===!1?ct(hs):ct(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);const J=L.stencilWrite;a.setTest(J),J&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),yt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?it(i.SAMPLE_ALPHA_TO_COVERAGE):V(i.SAMPLE_ALPHA_TO_COVERAGE)}function Et(L){D!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),D=L)}function Dt(L){L!==zf?(it(i.CULL_FACE),L!==F&&(L===Gl?i.cullFace(i.BACK):L===kf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):V(i.CULL_FACE),F=L}function Pt(L){L!==C&&(k&&i.lineWidth(L),C=L)}function yt(L,j,O){L?(it(i.POLYGON_OFFSET_FILL),(G!==j||z!==O)&&(G=j,z=O,o.getReversed()&&(j=-j,O=-O),i.polygonOffset(j,O))):V(i.POLYGON_OFFSET_FILL)}function st(L){L?it(i.SCISSOR_TEST):V(i.SCISSOR_TEST)}function ft(L){L===void 0&&(L=i.TEXTURE0+B-1),Z!==L&&(i.activeTexture(L),Z=L)}function U(L,j,O){O===void 0&&(Z===null?O=i.TEXTURE0+B-1:O=Z);let J=dt[O];J===void 0&&(J={type:void 0,texture:void 0},dt[O]=J),(J.type!==L||J.texture!==j)&&(Z!==O&&(i.activeTexture(O),Z=O),i.bindTexture(L,j||$[L]),J.type=L,J.texture=j)}function Wt(){const L=dt[Z];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Vt(){try{i.compressedTexImage2D(...arguments)}catch(L){Se("WebGLState:",L)}}function zt(){try{i.compressedTexImage3D(...arguments)}catch(L){Se("WebGLState:",L)}}function Ct(){try{i.texSubImage2D(...arguments)}catch(L){Se("WebGLState:",L)}}function ee(){try{i.texSubImage3D(...arguments)}catch(L){Se("WebGLState:",L)}}function Kt(){try{i.compressedTexSubImage2D(...arguments)}catch(L){Se("WebGLState:",L)}}function qt(){try{i.compressedTexSubImage3D(...arguments)}catch(L){Se("WebGLState:",L)}}function N(){try{i.texStorage2D(...arguments)}catch(L){Se("WebGLState:",L)}}function T(){try{i.texStorage3D(...arguments)}catch(L){Se("WebGLState:",L)}}function ut(){try{i.texImage2D(...arguments)}catch(L){Se("WebGLState:",L)}}function Rt(){try{i.texImage3D(...arguments)}catch(L){Se("WebGLState:",L)}}function et(L){return f[L]!==void 0?f[L]:i.getParameter(L)}function at(L,j){f[L]!==j&&(i.pixelStorei(L,j),f[L]=j)}function H(L){nt.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),nt.copy(L))}function W(L){lt.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),lt.copy(L))}function q(L,j){let O=l.get(j);O===void 0&&(O=new WeakMap,l.set(j,O));let J=O.get(L);J===void 0&&(J=i.getUniformBlockIndex(j,L.name),i.uniformBlockBinding(j,J,J),O.set(L,J))}function ot(L,j,O){const ht=l.get(j).get(L);c[ht]!==O&&(i.bindBufferBase(i.UNIFORM_BUFFER,ht,O),c[ht]=O)}function vt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},Z=null,dt={},p={},c={},d=new WeakMap,x=[],M=null,m=!1,h=null,_=null,y=null,v=null,b=null,S=null,g=null,E=new te(0,0,0),I=0,w=!1,D=null,F=null,C=null,G=null,z=null,nt.set(0,0,i.canvas.width,i.canvas.height),lt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:it,disable:V,bindFramebuffer:pt,getBoundFramebuffer:Y,drawBuffers:Q,useProgram:gt,setBlending:ct,setMaterial:Lt,setFlipSided:Et,setCullFace:Dt,setLineWidth:Pt,setPolygonOffset:yt,setScissorTest:st,activeTexture:ft,bindTexture:U,unbindTexture:Wt,compressedTexImage2D:Vt,compressedTexImage3D:zt,texImage2D:ut,texImage3D:Rt,pixelStorei:at,getParameter:et,updateUBOMapping:q,uniformBlockBinding:ot,texStorage2D:N,texStorage3D:T,texSubImage2D:Ct,texSubImage3D:ee,compressedTexSubImage2D:Kt,compressedTexSubImage3D:qt,scissor:H,viewport:W,reset:vt}}function wx(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ht,u=new WeakMap,f=new Set;let p;const d=new WeakMap,x=new Set,M=new FinalizationRegistry(N=>x.delete(N));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(N,T){return m?new OffscreenCanvas(N,T):rr("canvas")}function _(N,T,ut){let Rt=1;const et=qt(N);if((et.width>ut||et.height>ut)&&(Rt=ut/Math.max(et.width,et.height)),Rt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const at=Math.floor(Rt*et.width),H=Math.floor(Rt*et.height);p===void 0&&(p=h(at,H));const W=T?h(at,H):p;return W.width=at,W.height=H,W.getContext("2d").drawImage(N,0,0,at,H),le("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+at+"x"+H+")."),W}else return"data"in N&&le("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),N;return N}function y(N){return N.type===Tn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function v(N){i.generateMipmap(N)}function b(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(N,T,ut,Rt,et,at=!1){if(N!==null){if(i[N]!==void 0)return i[N];le("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let H;Rt&&(H=t.get("EXT_texture_norm16"),H||le("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let W=T;if(T===i.RED&&(ut===i.FLOAT&&(W=i.R32F),ut===i.HALF_FLOAT&&(W=i.R16F),ut===i.UNSIGNED_BYTE&&(W=i.R8),ut===i.UNSIGNED_SHORT&&H&&(W=H.R16_EXT),ut===i.SHORT&&H&&(W=H.R16_SNORM_EXT)),T===i.RED_INTEGER&&(ut===i.UNSIGNED_BYTE&&(W=i.R8UI),ut===i.UNSIGNED_SHORT&&(W=i.R16UI),ut===i.UNSIGNED_INT&&(W=i.R32UI),ut===i.BYTE&&(W=i.R8I),ut===i.SHORT&&(W=i.R16I),ut===i.INT&&(W=i.R32I)),T===i.RG&&(ut===i.FLOAT&&(W=i.RG32F),ut===i.HALF_FLOAT&&(W=i.RG16F),ut===i.UNSIGNED_BYTE&&(W=i.RG8),ut===i.UNSIGNED_SHORT&&H&&(W=H.RG16_EXT),ut===i.SHORT&&H&&(W=H.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(ut===i.UNSIGNED_BYTE&&(W=i.RG8UI),ut===i.UNSIGNED_SHORT&&(W=i.RG16UI),ut===i.UNSIGNED_INT&&(W=i.RG32UI),ut===i.BYTE&&(W=i.RG8I),ut===i.SHORT&&(W=i.RG16I),ut===i.INT&&(W=i.RG32I)),T===i.RGB_INTEGER&&(ut===i.UNSIGNED_BYTE&&(W=i.RGB8UI),ut===i.UNSIGNED_SHORT&&(W=i.RGB16UI),ut===i.UNSIGNED_INT&&(W=i.RGB32UI),ut===i.BYTE&&(W=i.RGB8I),ut===i.SHORT&&(W=i.RGB16I),ut===i.INT&&(W=i.RGB32I)),T===i.RGBA_INTEGER&&(ut===i.UNSIGNED_BYTE&&(W=i.RGBA8UI),ut===i.UNSIGNED_SHORT&&(W=i.RGBA16UI),ut===i.UNSIGNED_INT&&(W=i.RGBA32UI),ut===i.BYTE&&(W=i.RGBA8I),ut===i.SHORT&&(W=i.RGBA16I),ut===i.INT&&(W=i.RGBA32I)),T===i.RGB&&(ut===i.UNSIGNED_SHORT&&H&&(W=H.RGB16_EXT),ut===i.SHORT&&H&&(W=H.RGB16_SNORM_EXT),ut===i.UNSIGNED_INT_5_9_9_9_REV&&(W=i.RGB9_E5),ut===i.UNSIGNED_INT_10F_11F_11F_REV&&(W=i.R11F_G11F_B10F)),T===i.RGBA){const q=at?co:_e.getTransfer(et);ut===i.FLOAT&&(W=i.RGBA32F),ut===i.HALF_FLOAT&&(W=i.RGBA16F),ut===i.UNSIGNED_BYTE&&(W=q===Re?i.SRGB8_ALPHA8:i.RGBA8),ut===i.UNSIGNED_SHORT&&H&&(W=H.RGBA16_EXT),ut===i.SHORT&&H&&(W=H.RGBA16_SNORM_EXT),ut===i.UNSIGNED_SHORT_4_4_4_4&&(W=i.RGBA4),ut===i.UNSIGNED_SHORT_5_5_5_1&&(W=i.RGB5_A1)}return(W===i.R16F||W===i.R32F||W===i.RG16F||W===i.RG32F||W===i.RGBA16F||W===i.RGBA32F)&&t.get("EXT_color_buffer_float"),W}function g(N,T){let ut;return N?T===null||T===Qn||T===xs?ut=i.DEPTH24_STENCIL8:T===Tn?ut=i.DEPTH32F_STENCIL8:T===ir&&(ut=i.DEPTH24_STENCIL8,le("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Qn||T===xs?ut=i.DEPTH_COMPONENT24:T===Tn?ut=i.DEPTH_COMPONENT32F:T===ir&&(ut=i.DEPTH_COMPONENT16),ut}function E(N,T){return y(N)===!0||N.isFramebufferTexture&&N.minFilter!==ke&&N.minFilter!==Sn?Math.log2(Math.max(T.width,T.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?T.mipmaps.length:1}function I(N){const T=new WeakRef(N);n.get(N).__ref=T,x.add(T),M.register(N,T,T)}function w(N){const T=n.get(N).__ref;T!==void 0&&(x.delete(T),M.unregister(T))}function D(N){C(N.target)}function F(N){G(N.target)}function C(N){N.removeEventListener("dispose",D),w(N),B(N),N.isVideoTexture&&u.delete(N),N.isHTMLTexture&&f.delete(N)}function G(N){N.removeEventListener("dispose",F),w(N),X(N)}function z(){for(const N of x){const T=N.deref();T!==void 0&&(T.isRenderTarget===!0?G(T):C(T))}x.clear(),f.clear()}function B(N){const T=n.get(N);if(T.__webglInit===void 0)return;const ut=N.source,Rt=d.get(ut);if(Rt){const et=Rt[T.__cacheKey];et.usedTimes--,et.usedTimes===0&&k(N),Object.keys(Rt).length===0&&d.delete(ut)}n.remove(N)}function k(N){const T=n.get(N);i.deleteTexture(T.__webglTexture);const ut=N.source,Rt=d.get(ut);delete Rt[T.__cacheKey],o.memory.textures--}function X(N){const T=n.get(N);T.__depthDisposeCallback&&T.__depthDisposeCallback();const ut=N.depthTexture;if(ut&&ut.renderTarget===N&&C(ut),N.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(T.__webglFramebuffer[et]))for(let at=0;at<T.__webglFramebuffer[et].length;at++)i.deleteFramebuffer(T.__webglFramebuffer[et][at]);else i.deleteFramebuffer(T.__webglFramebuffer[et]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[et])}else{if(Array.isArray(T.__webglFramebuffer))for(let et=0;et<T.__webglFramebuffer.length;et++)i.deleteFramebuffer(T.__webglFramebuffer[et]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let et=0;et<T.__webglColorRenderbuffer.length;et++)T.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[et]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const Rt=N.textures;for(let et=0,at=Rt.length;et<at;et++){const H=n.get(Rt[et]);H.__webglTexture&&(i.deleteTexture(H.__webglTexture),o.memory.textures--),n.remove(Rt[et])}n.remove(N)}let P=0;function Z(){P=0}function dt(){return P}function _t(N){P=N}function bt(){const N=P;return N>=s.maxTextures&&le("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),P+=1,N}function nt(N){const T=[];return T.push(N.wrapS),T.push(N.wrapT),T.push(N.wrapR||0),T.push(N.magFilter),T.push(N.minFilter),T.push(N.anisotropy),T.push(N.internalFormat),T.push(N.format),T.push(N.type),T.push(N.generateMipmaps),T.push(N.mipmapsAutoUpdate),T.push(N.premultiplyAlpha),T.push(N.flipY),T.push(N.unpackAlignment),T.push(N.colorSpace),T.join()}function lt(N,T){const ut=n.get(N);if(N.isVideoTexture&&ee(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&ut.__version!==N.version){const Rt=N.image;if(Rt===null)le("WebGLRenderer: Texture marked for update but no image data found.");else if(Rt.complete===!1)le("WebGLRenderer: Texture marked for update but image is incomplete");else{ct(ut,N,T);return}}else N.isExternalTexture&&(ut.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,ut.__webglTexture,i.TEXTURE0+T)}function Tt(N,T){const ut=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&ut.__version!==N.version){ct(ut,N,T);return}else N.isExternalTexture&&(ut.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,ut.__webglTexture,i.TEXTURE0+T)}function $(N,T){const ut=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&ut.__version!==N.version){ct(ut,N,T);return}e.bindTexture(i.TEXTURE_3D,ut.__webglTexture,i.TEXTURE0+T)}function it(N,T){const ut=n.get(N);if(N.version>0&&ut.__version!==N.version){Lt(ut,N,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,ut.__webglTexture,i.TEXTURE0+T)}const V={[va]:i.REPEAT,[ci]:i.CLAMP_TO_EDGE,[Ma]:i.MIRRORED_REPEAT},pt={[ke]:i.NEAREST,[wo]:i.NEAREST_MIPMAP_NEAREST,[Wl]:i.NEAREST_MIPMAP_LINEAR,[Sn]:i.LINEAR,[lh]:i.LINEAR_MIPMAP_NEAREST,[gs]:i.LINEAR_MIPMAP_LINEAR},Y={[hh]:i.NEVER,[Cu]:i.ALWAYS,[dh]:i.LESS,[Au]:i.LEQUAL,[ph]:i.EQUAL,[Ru]:i.GEQUAL,[mh]:i.GREATER,[gh]:i.NOTEQUAL};function Q(N,T){let ut=T.magFilter,Rt=T.minFilter;if(T.type===Tn&&T.format!==hi&&T.format!==oi&&t.has("OES_texture_float_linear")===!1&&((ut!==ke||Rt!==ke&&Rt!==wo)&&zn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ut=ke,Rt=Rt!==ke&&Rt!==Sn&&T.mipmaps.length>0?wo:ke),i.texParameteri(N,i.TEXTURE_WRAP_S,V[T.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,V[T.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,V[T.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,pt[ut]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,pt[Rt]),T.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,Y[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===ke||T.minFilter!==Wl&&T.minFilter!==gs||T.type===Tn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const et=t.get("EXT_texture_filter_anisotropic");i.texParameterf(N,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function gt(N,T){let ut=!1;N.__webglInit===void 0&&(N.__webglInit=!0,T.addEventListener("dispose",D),I(T));const Rt=T.source;let et=d.get(Rt);et===void 0&&(et={},d.set(Rt,et));const at=nt(T);if(at!==N.__cacheKey){et[at]===void 0&&(et[at]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ut=!0),et[at].usedTimes++;const H=et[N.__cacheKey];H!==void 0&&(et[N.__cacheKey].usedTimes--,H.usedTimes===0&&k(T)),N.__cacheKey=at,N.__webglTexture=et[at].texture}return ut}function xt(N,T,ut){return Math.floor(Math.floor(N/ut)/T)}function At(N,T,ut,Rt){const at=N.updateRanges;if(at.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,ut,Rt,T.data);else{at.sort((vt,L)=>vt.start-L.start);let H=0;for(let vt=1;vt<at.length;vt++){const L=at[H],j=at[vt],O=L.start+L.count,J=xt(j.start,T.width,4),ht=xt(L.start,T.width,4);j.start<=O+1&&J===ht&&xt(j.start+j.count-1,T.width,4)===J?L.count=Math.max(L.count,j.start+j.count-L.start):(++H,at[H]=j)}at.length=H+1;const W=e.getParameter(i.UNPACK_ROW_LENGTH),q=e.getParameter(i.UNPACK_SKIP_PIXELS),ot=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let vt=0,L=at.length;vt<L;vt++){const j=at[vt],O=Math.floor(j.start/4),J=Math.ceil(j.count/4),ht=O%T.width,wt=Math.floor(O/T.width),Ot=J,rt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ht),e.pixelStorei(i.UNPACK_SKIP_ROWS,wt),e.texSubImage2D(i.TEXTURE_2D,0,ht,wt,Ot,rt,ut,Rt,T.data)}N.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,W),e.pixelStorei(i.UNPACK_SKIP_PIXELS,q),e.pixelStorei(i.UNPACK_SKIP_ROWS,ot)}}function ct(N,T,ut){let Rt=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Rt=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Rt=i.TEXTURE_3D);const et=gt(N,T),at=T.source;e.bindTexture(Rt,N.__webglTexture,i.TEXTURE0+ut);const H=n.get(at);if(at.version!==H.__version||et===!0){if(e.activeTexture(i.TEXTURE0+ut),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const rt=_e.getPrimaries(_e.workingColorSpace),Ut=T.colorSpace===Si?null:_e.getPrimaries(T.colorSpace),Ft=T.colorSpace===Si||rt===Ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let q=_(T.image,!1,s.maxTextureSize);q=Kt(T,q);const ot=r.convert(T.format,T.colorSpace),vt=r.convert(T.type);let L=S(T.internalFormat,ot,vt,T.normalized,T.colorSpace,T.isVideoTexture);Q(Rt,T);let j;const O=T.mipmaps,J=T.isVideoTexture!==!0,ht=H.__version===void 0||et===!0,wt=at.dataReady,Ot=E(T,q);if(T.isDepthTexture)L=g(T.format===oi,T.type),ht&&(J?e.texStorage2D(i.TEXTURE_2D,1,L,q.width,q.height):e.texImage2D(i.TEXTURE_2D,0,L,q.width,q.height,0,ot,vt,null));else if(T.isDataTexture)if(O.length>0){J&&ht&&e.texStorage2D(i.TEXTURE_2D,Ot,L,O[0].width,O[0].height);for(let rt=0,Ut=O.length;rt<Ut;rt++)j=O[rt],J?wt&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,j.width,j.height,ot,vt,j.data):e.texImage2D(i.TEXTURE_2D,rt,L,j.width,j.height,0,ot,vt,j.data);T.generateMipmaps=!1}else J?(ht&&e.texStorage2D(i.TEXTURE_2D,Ot,L,q.width,q.height),wt&&At(T,q,ot,vt)):e.texImage2D(i.TEXTURE_2D,0,L,q.width,q.height,0,ot,vt,q.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){J&&ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ot,L,O[0].width,O[0].height,q.depth);for(let rt=0,Ut=O.length;rt<Ut;rt++)if(j=O[rt],T.format!==$n)if(ot!==null)if(J){if(wt)if(T.layerUpdates.size>0){const Ft=Lc(j.width,j.height,T.format,T.type);for(const It of T.layerUpdates){const Zt=j.data.subarray(It*Ft/j.data.BYTES_PER_ELEMENT,(It+1)*Ft/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,It,j.width,j.height,1,ot,Zt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,j.width,j.height,q.depth,ot,j.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,rt,L,j.width,j.height,q.depth,0,j.data,0,0);else le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else J?wt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,j.width,j.height,q.depth,ot,vt,j.data):e.texImage3D(i.TEXTURE_2D_ARRAY,rt,L,j.width,j.height,q.depth,0,ot,vt,j.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{J&&ht&&e.texStorage2D(i.TEXTURE_2D,Ot,L,O[0].width,O[0].height);for(let rt=0,Ut=O.length;rt<Ut;rt++)j=O[rt],T.format!==$n?ot!==null?J?wt&&e.compressedTexSubImage2D(i.TEXTURE_2D,rt,0,0,j.width,j.height,ot,j.data):e.compressedTexImage2D(i.TEXTURE_2D,rt,L,j.width,j.height,0,j.data):le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):J?wt&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,j.width,j.height,ot,vt,j.data):e.texImage2D(i.TEXTURE_2D,rt,L,j.width,j.height,0,ot,vt,j.data)}else if(T.isDataArrayTexture)if(J){if(ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ot,L,q.width,q.height,q.depth),wt)if(T.layerUpdates.size>0){const rt=Lc(q.width,q.height,T.format,T.type);for(const Ut of T.layerUpdates){const Ft=q.data.subarray(Ut*rt/q.data.BYTES_PER_ELEMENT,(Ut+1)*rt/q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ut,q.width,q.height,1,ot,vt,Ft)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,q.width,q.height,q.depth,ot,vt,q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,L,q.width,q.height,q.depth,0,ot,vt,q.data);else if(T.isData3DTexture)J?(ht&&e.texStorage3D(i.TEXTURE_3D,Ot,L,q.width,q.height,q.depth),wt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,q.width,q.height,q.depth,ot,vt,q.data)):e.texImage3D(i.TEXTURE_3D,0,L,q.width,q.height,q.depth,0,ot,vt,q.data);else if(T.isFramebufferTexture){if(ht)if(J)e.texStorage2D(i.TEXTURE_2D,Ot,L,q.width,q.height);else{let rt=q.width,Ut=q.height;for(let Ft=0;Ft<Ot;Ft++)e.texImage2D(i.TEXTURE_2D,Ft,L,rt,Ut,0,ot,vt,null),rt>>=1,Ut>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){const rt=i.canvas;if(rt.getAttribute("content")!=="drawable"&&rt.setAttribute("content","drawable"),q.hasAttribute("drawable")||q.setAttribute("drawable",""),q.parentNode!==rt){rt.appendChild(q),f.add(T),rt.onpaint=Zt=>{const se=Zt.changedElements;for(const Ce of f)se.includes(Ce.image)&&(Ce.needsUpdate=!0)},rt.requestPaint();return}let Ut;try{Ut=rt.getElementImageDefaultSize(q)}catch(Zt){if(Zt.name!=="InvalidStateError")throw Zt;rt.requestPaint();return}const Ft=Math.ceil(Ut.width),It=Math.ceil(Ut.height);if(Ft===0||It===0)return;(ht||N.__width!==Ft||N.__height!==It)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ft,It,0,i.RGBA,i.UNSIGNED_BYTE,null),N.__width=Ft,N.__height=It),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,q,{width:Ft,height:It}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(O.length>0){if(J&&ht){const rt=qt(O[0]);e.texStorage2D(i.TEXTURE_2D,Ot,L,rt.width,rt.height)}for(let rt=0,Ut=O.length;rt<Ut;rt++)j=O[rt],J?wt&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,ot,vt,j):e.texImage2D(i.TEXTURE_2D,rt,L,ot,vt,j);T.generateMipmaps=!1}else if(J){if(ht){const rt=qt(q);e.texStorage2D(i.TEXTURE_2D,Ot,L,rt.width,rt.height)}wt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ot,vt,q)}else e.texImage2D(i.TEXTURE_2D,0,L,ot,vt,q);y(T)&&T.mipmapsAutoUpdate===!0&&v(Rt),H.__version=at.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function Lt(N,T,ut){if(T.image.length!==6)return;const Rt=gt(N,T),et=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+ut);const at=n.get(et);if(et.version!==at.__version||Rt===!0){e.activeTexture(i.TEXTURE0+ut);const H=_e.getPrimaries(_e.workingColorSpace),W=T.colorSpace===Si?null:_e.getPrimaries(T.colorSpace),q=T.colorSpace===Si||H===W?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,q);const ot=T.isCompressedTexture||T.image[0].isCompressedTexture,vt=T.image[0]&&T.image[0].isDataTexture,L=[];for(let It=0;It<6;It++)!ot&&!vt?L[It]=_(T.image[It],!0,s.maxCubemapSize):L[It]=vt?T.image[It].image:T.image[It],L[It]=Kt(T,L[It]);const j=L[0],O=r.convert(T.format,T.colorSpace),J=r.convert(T.type);let ht=S(T.internalFormat,O,J,T.normalized,T.colorSpace);const wt=T.isVideoTexture!==!0,Ot=at.__version===void 0||Rt===!0,rt=et.dataReady;let Ut=E(T,j);Q(i.TEXTURE_CUBE_MAP,T);let Ft;if(T.isDepthTexture){if(ht=g(T.format===oi,T.type),Ot)if(wt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ht,j.width,j.height);else for(let It=0;It<6;It++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,ht,j.width,j.height,0,O,J,null)}else if(ot){wt&&Ot&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ut,ht,j.width,j.height);for(let It=0;It<6;It++){Ft=L[It].mipmaps;for(let Zt=0;Zt<Ft.length;Zt++){const se=Ft[Zt];T.format!==$n?O!==null?wt?rt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Zt,0,0,se.width,se.height,O,se.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Zt,ht,se.width,se.height,0,se.data):le("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):wt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Zt,0,0,se.width,se.height,O,J,se.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Zt,ht,se.width,se.height,0,O,J,se.data)}}}else{if(Ft=T.mipmaps,wt&&Ot){Ft.length>0&&Ut++;const It=qt(L[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ut,ht,It.width,It.height)}for(let It=0;It<6;It++)if(vt){wt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,L[It].width,L[It].height,O,J,L[It].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,ht,L[It].width,L[It].height,0,O,J,L[It].data);for(let Zt=0;Zt<Ft.length;Zt++){const Ce=Ft[Zt].image[It].image;wt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Zt+1,0,0,Ce.width,Ce.height,O,J,Ce.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Zt+1,ht,Ce.width,Ce.height,0,O,J,Ce.data)}}else{wt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,O,J,L[It]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,ht,O,J,L[It]);for(let Zt=0;Zt<Ft.length;Zt++){const se=Ft[Zt];wt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Zt+1,0,0,O,J,se.image[It]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Zt+1,ht,O,J,se.image[It])}}}y(T)&&T.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),at.__version=et.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function Et(N,T,ut,Rt,et,at){const H=r.convert(ut.format,ut.colorSpace),W=r.convert(ut.type),q=S(ut.internalFormat,H,W,ut.normalized,ut.colorSpace),ot=n.get(T),vt=n.get(ut);if(vt.__renderTarget=T,!ot.__hasExternalTextures){const L=Math.max(1,T.width>>at),j=Math.max(1,T.height>>at);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,at,q,L,j,T.depth,0,H,W,null):e.texImage2D(et,at,q,L,j,0,H,W,null)}e.bindFramebuffer(i.FRAMEBUFFER,N),Ct(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Rt,et,vt.__webglTexture,0,zt(T)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Rt,et,vt.__webglTexture,at),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Dt(N,T,ut){if(i.bindRenderbuffer(i.RENDERBUFFER,N),T.depthBuffer){const Rt=T.depthTexture,et=Rt&&Rt.isDepthTexture?Rt.type:null,at=g(T.stencilBuffer,et),H=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ct(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,zt(T),at,T.width,T.height):ut?i.renderbufferStorageMultisample(i.RENDERBUFFER,zt(T),at,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,at,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,H,i.RENDERBUFFER,N)}else{const Rt=T.textures;for(let et=0;et<Rt.length;et++){const at=Rt[et],H=r.convert(at.format,at.colorSpace),W=r.convert(at.type),q=S(at.internalFormat,H,W,at.normalized,at.colorSpace);Ct(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,zt(T),q,T.width,T.height):ut?i.renderbufferStorageMultisample(i.RENDERBUFFER,zt(T),q,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,q,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pt(N,T,ut){const Rt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,N),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const et=n.get(T.depthTexture);et.__renderTarget=T;const at=Rt?T.depthTexture.image[0]:T.depthTexture.image;(!et.__webglTexture||at.width!==T.width||at.height!==T.height)&&(at.width=T.width,at.height=T.height,T.depthTexture.needsUpdate=!0),Rt?it(T.depthTexture,0):lt(T.depthTexture,0);const H=et.__webglTexture,W=zt(T),q=Rt?i.TEXTURE_CUBE_MAP_POSITIVE_X+ut:i.TEXTURE_2D,ot=T.depthTexture.format===oi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===hi)Ct(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,q,H,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,ot,q,H,0);else if(T.depthTexture.format===oi)Ct(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,q,H,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,ot,q,H,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function yt(N){const T=n.get(N),ut=N.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==N.depthTexture){const Rt=N.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Rt){const et=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Rt.removeEventListener("dispose",et)};Rt.addEventListener("dispose",et),T.__depthDisposeCallback=et}T.__boundDepthTexture=Rt}if(N.depthTexture&&!T.__autoAllocateDepthBuffer)if(ut)for(let Rt=0;Rt<6;Rt++)Pt(T.__webglFramebuffer[Rt],N,Rt);else N.texture.mipmaps.length>0?Pt(T.__webglFramebuffer[0],N,0):Pt(T.__webglFramebuffer,N,0);else if(ut){T.__webglDepthbuffer=[];for(let Rt=0;Rt<6;Rt++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[Rt]),T.__webglDepthbuffer[Rt]===void 0)T.__webglDepthbuffer[Rt]=i.createRenderbuffer(),Dt(T.__webglDepthbuffer[Rt],N,!1);else{const et=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=T.__webglDepthbuffer[Rt];i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,at)}}else if(N.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Dt(T.__webglDepthbuffer,N,!1);else{const et=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,at)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function st(N,T,ut){const Rt=n.get(N);T!==void 0&&Et(Rt.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ut!==void 0&&yt(N)}function ft(N){const T=N.texture,ut=n.get(N),Rt=n.get(T);N.addEventListener("dispose",F),I(N);const et=N.textures,at=N.isWebGLCubeRenderTarget===!0,H=et.length>1;if(H||(Rt.__webglTexture===void 0&&(Rt.__webglTexture=i.createTexture()),Rt.__version=T.version,o.memory.textures++),at){ut.__webglFramebuffer=[];for(let W=0;W<6;W++)if(T.mipmaps.length>0){ut.__webglFramebuffer[W]=[];for(let q=0;q<T.mipmaps.length;q++)ut.__webglFramebuffer[W][q]=i.createFramebuffer()}else ut.__webglFramebuffer[W]=i.createFramebuffer()}else{if(T.mipmaps.length>0){ut.__webglFramebuffer=[];for(let W=0;W<T.mipmaps.length;W++)ut.__webglFramebuffer[W]=i.createFramebuffer()}else ut.__webglFramebuffer=i.createFramebuffer();if(H)for(let W=0,q=et.length;W<q;W++){const ot=n.get(et[W]);ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture(),o.memory.textures++)}if(N.samples>0&&Ct(N)===!1){ut.__webglMultisampledFramebuffer=i.createFramebuffer(),ut.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer);for(let W=0;W<et.length;W++){const q=et[W];ut.__webglColorRenderbuffer[W]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ut.__webglColorRenderbuffer[W]);const ot=r.convert(q.format,q.colorSpace),vt=r.convert(q.type),L=S(q.internalFormat,ot,vt,q.normalized,q.colorSpace,N.isXRRenderTarget===!0),j=zt(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,L,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+W,i.RENDERBUFFER,ut.__webglColorRenderbuffer[W])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(ut.__webglDepthRenderbuffer=i.createRenderbuffer(),Dt(ut.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(at){e.bindTexture(i.TEXTURE_CUBE_MAP,Rt.__webglTexture),Q(i.TEXTURE_CUBE_MAP,T);for(let W=0;W<6;W++)if(T.mipmaps.length>0)for(let q=0;q<T.mipmaps.length;q++)Et(ut.__webglFramebuffer[W][q],N,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+W,q);else Et(ut.__webglFramebuffer[W],N,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0);y(T)?v(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(H){for(let W=0,q=et.length;W<q;W++){const ot=et[W],vt=n.get(ot);let L=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(L=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(L,vt.__webglTexture),Q(L,ot),Et(ut.__webglFramebuffer,N,ot,i.COLOR_ATTACHMENT0+W,L,0),y(ot)&&v(L)}e.unbindTexture()}else{let W=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(W=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(W,Rt.__webglTexture),Q(W,T),T.mipmaps.length>0)for(let q=0;q<T.mipmaps.length;q++)Et(ut.__webglFramebuffer[q],N,T,i.COLOR_ATTACHMENT0,W,q);else Et(ut.__webglFramebuffer,N,T,i.COLOR_ATTACHMENT0,W,0);y(T)?v(W):T.mipmaps.length>0&&i.texParameteri(W,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}N.depthBuffer&&yt(N)}function U(N){const T=N.textures;for(let ut=0,Rt=T.length;ut<Rt;ut++){const et=T[ut];if(y(et)&&et.mipmapsAutoUpdate===!0){const at=b(N),H=n.get(et).__webglTexture;e.bindTexture(at,H),v(at),e.unbindTexture()}}}const Wt=[];function Vt(N){if(N.samples>0){if(Ct(N)===!1){const T=N.textures,ut=N.width,Rt=N.height;let et=i.COLOR_BUFFER_BIT;const at=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,H=n.get(N),W=T.length>1;if(W)for(let ot=0;ot<T.length;ot++)e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,H.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,H.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,H.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,H.__webglFramebuffer);for(let ot=0;ot<T.length;ot++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),W){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,H.__webglColorRenderbuffer[ot]);const vt=n.get(T[ot]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,vt,0)}i.blitFramebuffer(0,0,ut,Rt,0,0,ut,Rt,et,i.NEAREST),c===!0&&(Wt.length=0,Wt.push(i.COLOR_ATTACHMENT0+ot),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&Wt.push(at),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Wt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),W)for(let ot=0;ot<T.length;ot++){e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,H.__webglColorRenderbuffer[ot]);const vt=n.get(T[ot]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,H.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,vt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,H.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&c){const T=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function zt(N){return Math.min(s.maxSamples,N.samples)}function Ct(N){const T=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ee(N){const T=o.render.frame;u.get(N)!==T&&(u.set(N,T),N.update())}function Kt(N,T){const ut=N.colorSpace,Rt=N.format,et=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||ut!==lo&&ut!==Si&&(_e.getTransfer(ut)===Re?(Rt!==$n||et!==En)&&le("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Se("WebGLTextures: Unsupported texture color space:",ut)),T}function qt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=bt,this.resetTextureUnits=Z,this.getTextureUnits=dt,this.setTextureUnits=_t,this.setTexture2D=lt,this.setTexture2DArray=Tt,this.setTexture3D=$,this.setTextureCube=it,this.rebindTextures=st,this.setupRenderTarget=ft,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Vt,this.setupDepthRenderbuffer=yt,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=Ct,this.dispose=z}function Ex(i,t){function e(n,s=Si){let r;const o=_e.getTransfer(s);if(n===En)return i.UNSIGNED_BYTE;if(n===al)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ll)return i.UNSIGNED_SHORT_5_5_5_1;if(n===bu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===wu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Su)return i.BYTE;if(n===yu)return i.SHORT;if(n===ir)return i.UNSIGNED_SHORT;if(n===ol)return i.INT;if(n===Qn)return i.UNSIGNED_INT;if(n===Tn)return i.FLOAT;if(n===jn)return i.HALF_FLOAT;if(n===Eu)return i.ALPHA;if(n===Tu)return i.RGB;if(n===$n)return i.RGBA;if(n===hi)return i.DEPTH_COMPONENT;if(n===oi)return i.DEPTH_STENCIL;if(n===cl)return i.RED;if(n===ul)return i.RED_INTEGER;if(n===ki)return i.RG;if(n===fl)return i.RG_INTEGER;if(n===hl)return i.RGBA_INTEGER;if(n===Qr||n===jr||n===to||n===eo)if(o===Re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Qr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Qr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===jr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===to)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===eo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Sa||n===ya||n===ba||n===wa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Sa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ya)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ba)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ea||n===Ta||n===Aa||n===Ra||n===Ca||n===ro||n===Pa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ea||n===Ta)return o===Re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Aa)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ra)return r.COMPRESSED_R11_EAC;if(n===Ca)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ro)return r.COMPRESSED_RG11_EAC;if(n===Pa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===La||n===Da||n===Ia||n===Na||n===Ua||n===Fa||n===Oa||n===Ba||n===za||n===ka||n===Ga||n===Ha||n===Va||n===Wa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===La)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Da)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ia)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Na)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ua)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fa)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Oa)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ba)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===za)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ka)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ga)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ha)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Va)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Wa)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xa||n===qa||n===Ya)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Xa)return o===Re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===qa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ya)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ka||n===Za||n===oo||n===Ja)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ka)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Za)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===oo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ja)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Tx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ax=`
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

}`;class Rx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Hu(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Hn({vertexShader:Tx,fragmentShader:Ax,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new fe(new bi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Cx extends Gi{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,f=null,p=null,d=null,x=null;const M=typeof XRWebGLBinding<"u",m=new Rx,h={},_=e.getContextAttributes();let y=null,v=null;const b=[],S=[],g=new Ht;let E=null,I=null;const w=new pn;w.viewport=new Ue;const D=new pn;D.viewport=new Ue;const F=[w,D],C=new Od;let G=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let lt=b[nt];return lt===void 0&&(lt=new Io,b[nt]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(nt){let lt=b[nt];return lt===void 0&&(lt=new Io,b[nt]=lt),lt.getGripSpace()},this.getHand=function(nt){let lt=b[nt];return lt===void 0&&(lt=new Io,b[nt]=lt),lt.getHandSpace()};function B(nt){const lt=S.indexOf(nt.inputSource);if(lt===-1)return;const Tt=b[lt];Tt!==void 0&&(Tt.update(nt.inputSource,nt.frame,l||o),Tt.dispatchEvent({type:nt.type,data:nt.inputSource}))}function k(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",X);for(let nt=0;nt<b.length;nt++){const lt=S[nt];lt!==null&&(S[nt]=null,b[nt].disconnect(lt))}G=null,z=null,m.reset();for(const nt in h)delete h[nt];if(t.setRenderTarget(y),d=null,p=null,f=null,s=null,v=null,bt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(g.width,g.height,!1),I!==null){const nt=I.camera;nt.fov=I.fov,nt.zoom=I.zoom,nt.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){r=nt,n.isPresenting===!0&&le("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){a=nt,n.isPresenting===!0&&le("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(nt){l=nt},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return f===null&&M&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(nt){if(s=nt,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",k),s.addEventListener("inputsourceschange",X),_.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(g),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Tt=null,$=null,it=null;_.depth&&(it=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Tt=_.stencil?oi:hi,$=_.stencil?xs:Qn);const V={colorFormat:e.RGBA8,depthFormat:it,scaleFactor:r};f=this.getBinding(),p=f.createProjectionLayer(V),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),v=new kn(p.textureWidth,p.textureHeight,{format:$n,type:En,depthTexture:new Ms(p.textureWidth,p.textureHeight,$,void 0,void 0,void 0,void 0,void 0,void 0,Tt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{const Tt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Tt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new kn(d.framebufferWidth,d.framebufferHeight,{format:$n,type:En,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),bt.setContext(s),bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function X(nt){for(let lt=0;lt<nt.removed.length;lt++){const Tt=nt.removed[lt],$=S.indexOf(Tt);$>=0&&(S[$]=null,b[$].disconnect(Tt))}for(let lt=0;lt<nt.added.length;lt++){const Tt=nt.added[lt];let $=S.indexOf(Tt);if($===-1){for(let V=0;V<b.length;V++)if(V>=S.length){S.push(Tt),$=V;break}else if(S[V]===null){S[V]=Tt,$=V;break}if($===-1)break}const it=b[$];it&&it.connect(Tt)}}function P(nt,lt){lt===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(lt.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(s===null)return;let lt=nt.near,Tt=nt.far;m.texture!==null&&(m.depthNear>0&&(lt=m.depthNear),m.depthFar>0&&(Tt=m.depthFar)),C.near=D.near=w.near=lt,C.far=D.far=w.far=Tt,(G!==C.near||z!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),G=C.near,z=C.far),C.layers.mask=nt.layers.mask|6,w.layers.mask=C.layers.mask&-5,D.layers.mask=C.layers.mask&-3;const $=nt.parent,it=C.cameras;P(C,$);for(let V=0;V<it.length;V++)P(it[V],$);C.projectionMatrix.copy(w.projectionMatrix),C.projectionMatrixInverse.copy(w.projectionMatrixInverse),I===null&&nt.isPerspectiveCamera&&(I={camera:nt,fov:nt.fov,zoom:nt.zoom}),Z(nt,C,$)};function Z(nt,lt,Tt){Tt===null?nt.matrix.copy(lt.matrixWorld):(nt.matrix.copy(Tt.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(lt.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(lt.projectionMatrix),nt.projectionMatrixInverse.copy(lt.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=or*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(p===null&&d===null))return c},this.setFoveation=function(nt){c=nt,p!==null&&(p.fixedFoveation=nt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=nt)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)},this.getCameraTexture=function(nt){return h[nt]};let dt=null;function _t(nt,lt){if(u=lt.getViewerPose(l||o),x=lt,u!==null){const Tt=u.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let $=!1;Tt.length!==C.cameras.length&&(C.cameras.length=0,$=!0);for(let Y=0;Y<Tt.length;Y++){const Q=Tt[Y];let gt=null;if(d!==null)gt=d.getViewport(Q);else{const At=f.getViewSubImage(p,Q);gt=At.viewport,Y===0&&(t.setRenderTargetTextures(v,At.colorTexture,At.depthStencilTexture),t.setRenderTarget(v))}let xt=F[Y];xt===void 0&&(xt=new pn,xt.layers.enable(Y),xt.viewport=new Ue,F[Y]=xt),xt.matrix.fromArray(Q.transform.matrix),xt.matrix.decompose(xt.position,xt.quaternion,xt.scale),xt.projectionMatrix.fromArray(Q.projectionMatrix),xt.projectionMatrixInverse.copy(xt.projectionMatrix).invert(),xt.viewport.set(gt.x,gt.y,gt.width,gt.height),Y===0&&(C.matrix.copy(xt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),$===!0&&C.cameras.push(xt)}const it=s.enabledFeatures;if(it&&it.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){f=n.getBinding();const Y=f.getDepthInformation(Tt[0]);Y&&Y.isValid&&Y.texture&&m.init(Y,s.renderState)}if(it&&it.includes("camera-access")&&M){t.state.unbindTexture(),f=n.getBinding();for(let Y=0;Y<Tt.length;Y++){const Q=Tt[Y].camera;if(Q){let gt=h[Q];gt||(gt=new Hu,h[Q]=gt);const xt=f.getCameraImage(Q);gt.sourceTexture=xt}}}}for(let Tt=0;Tt<b.length;Tt++){const $=S[Tt],it=b[Tt];$!==null&&it!==void 0&&it.update($,lt,l||o)}dt&&dt(nt,lt),lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lt}),x=null}const bt=new Ju;bt.setAnimationLoop(_t),this.setAnimationLoop=function(nt){dt=nt},this.dispose=function(){}}}const Px=new Ee,lf=new ue;lf.set(-1,0,0,0,1,0,0,0,1);function Lx(i,t){function e(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function n(m,h){h.color.getRGB(m.fogColor.value,qu(i)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function s(m,h,_,y,v){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?r(m,h):h.isMeshLambertMaterial?(r(m,h),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(r(m,h),f(m,h)):h.isMeshPhongMaterial?(r(m,h),u(m,h),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(r(m,h),p(m,h),h.isMeshPhysicalMaterial&&d(m,h,v)):h.isMeshMatcapMaterial?(r(m,h),x(m,h)):h.isMeshDepthMaterial?r(m,h):h.isMeshDistanceMaterial?(r(m,h),M(m,h)):h.isMeshNormalMaterial?r(m,h):h.isLineBasicMaterial?(o(m,h),h.isLineDashedMaterial&&a(m,h)):h.isPointsMaterial?c(m,h,_,y):h.isSpriteMaterial?l(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,e(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,e(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,e(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===xn&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,e(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===xn&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,e(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,e(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,e(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);const _=t.get(h),y=_.envMap,v=_.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(Px.makeRotationFromEuler(v)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(lf),m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,e(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,e(h.aoMap,m.aoMapTransform))}function o(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,e(h.map,m.mapTransform))}function a(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function c(m,h,_,y){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*_,m.scale.value=y*.5,h.map&&(m.map.value=h.map,e(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,e(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function l(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,e(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,e(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function u(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function f(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function p(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function d(m,h,_){m.ior.value=h.ior,h.diffuseRoughness>0&&(m.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=h.diffuseRoughnessMap,e(h.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===xn&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.retroreflectivity>0&&(m.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,h){h.matcap&&(m.matcap.value=h.matcap)}function M(m,h){const _=t.get(h).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Dx(i,t,e,n){let s={},r={};function o(_,y){const v=y.program;n.uniformBlockBinding(_,v,s[_.id])}function a(_,y){let v=s[_.id];v===void 0&&(x(_),v=c(_),s[_.id]=v,_.addEventListener("dispose",m));const b=y.program;n.updateUBOMapping(_,b);const S=t.render.frame;r[_.id]!==S&&(l(_),r[_.id]=S)}function c(_){const y=i.createBuffer(),v=_.__size,b=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,v,b),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function l(_){const y=s[_.id],v=_.uniforms,b=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let S=0,g=v.length;S<g;S++){const E=v[S];if(Array.isArray(E))for(let I=0,w=E.length;I<w;I++)u(E[I],S,I,b);else u(E,S,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(_,y,v,b){if(p(_,y,v,b)===!0){const S=_.__offset,g=_.value;if(Array.isArray(g)){let E=0;for(let I=0;I<g.length;I++){const w=g[I],D=M(w,!0);f(w,_.__data,E),E+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else f(g,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,_.__data)}}function f(_,y,v){typeof _=="number"||typeof _=="boolean"?y[v]=_:_.isMatrix3?(y[v]=_.elements[0],y[v+1]=_.elements[1],y[v+2]=_.elements[2],y[v+3]=0,y[v+4]=_.elements[3],y[v+5]=_.elements[4],y[v+6]=_.elements[5],y[v+7]=0,y[v+8]=_.elements[6],y[v+9]=_.elements[7],y[v+10]=_.elements[8],y[v+11]=0):ArrayBuffer.isView(_)?y.set(_.subarray(0,y.length-v),v):_.toArray(y,v)}function p(_,y,v,b){const S=_.value,g=y+"_"+v;if(Array.isArray(S)){b[g]===void 0&&(b[g]=[]);const E=b[g];let I=!1;for(let w=0;w<S.length;w++)d(S[w],E,w)===!0&&(I=!0);return I}return d(S,b,g)}function d(_,y,v){if(y[v]===void 0)return typeof _=="number"||typeof _=="boolean"?y[v]=_:ArrayBuffer.isView(_)?y[v]=_.slice():y[v]=_.clone(),!0;{const b=y[v];if(typeof _=="number"||typeof _=="boolean"){if(b!==_)return y[v]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(b.equals(_)===!1)return b.copy(_),!0}}return!1}function x(_){const y=_.uniforms;let v=0;const b=16;for(let g=0,E=y.length;g<E;g++){const I=Array.isArray(y[g])?y[g]:[y[g]];for(let w=0,D=I.length;w<D;w++){const F=I[w],C=Array.isArray(F.value)?F.value:[F.value],G=Array.isArray(y[g])||Array.isArray(F.value);let z=v;for(let k=0,X=C.length;k<X;k++){const P=C[k],Z=M(P,G),dt=v%b,_t=dt%Z.boundary,bt=dt+_t;v+=_t,bt!==0&&b-bt<Z.storage&&(v+=b-bt),k===0&&(z=v),v+=Z.storage}const B=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new B((v-z)/Float32Array.BYTES_PER_ELEMENT),F.__offset=z}}const S=v%b;return S>0&&(v+=b-S),_.__size=v,_.__cache={},this}function M(_,y){const v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=16,v.storage=48):_.isMatrix4?(v.boundary=16,v.storage=64):_.isTexture?le("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(v.boundary=16,v.storage=_.byteLength):le("WebGLRenderer: Unsupported uniform value type.",_),y===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(_){const y=_.target;y.removeEventListener("dispose",m),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function h(){for(const _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:h}}const Ix=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Yn=null;function Nx(){return Yn===null&&(Yn=new Bu(Ix,16,16,ki,jn),Yn.name="DFG_LUT",Yn.minFilter=Sn,Yn.magFilter=Sn,Yn.wrapS=ci,Yn.wrapT=ci,Yn.generateMipmaps=!1,Yn.needsUpdate=!0),Yn}class Ux{constructor(t={}){const{canvas:e=_h(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1,outputBufferType:d=En}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=o;const M=d,m=new Set([hl,fl,ul]),h=new Set([En,Qn,ir,xs,al,ll]),_=new Uint32Array(4),y=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]};let b=null,S=null;const g=[],E=[];let I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const w=this;let D=!1,F=null,C=null,G=null,z=null;this._outputColorSpace=wn;let B=0,k=0,X=null,P=-1,Z=null;const dt=new Ue,_t=new Ue;let bt=null;const nt=new te(0);let lt=0,Tt=e.width,$=e.height,it=1,V=null,pt=null;const Y=new Ue(0,0,Tt,$),Q=new Ue(0,0,Tt,$);let gt=!1;const xt=new ar,At=new vl;let ct=!1,Lt=!1;const Et=new Ee,Dt=new K,Pt=new Ue,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let st=!1;function ft(){return X===null?it:1}let U=n;function Wt(A,tt){return e.getContext(A,tt)}let Vt,zt,Ct,ee,Kt,qt,N,T,ut,Rt,et,at,H,W,q,ot,vt,L,j,O,J,ht,wt;try{const A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${sl}`),e.addEventListener("webglcontextlost",Ut,!1),e.addEventListener("webglcontextrestored",Ft,!1),e.addEventListener("webglcontextcreationerror",It,!1),U===null){const tt="webgl2";if(U=Wt(tt,A),U===null)throw Wt(tt)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ot()}catch(A){throw e.removeEventListener("webglcontextlost",Ut,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",It,!1),Se("WebGLRenderer: "+A.message),A}function Ot(){Vt=new Bm(U),Vt.init(),J=new Ex(U,Vt),zt=new Am(U,Vt,t,J),Ct=new bx(U,Vt),zt.reversedDepthBuffer&&p&&Ct.buffers.depth.setReversed(!0),C=U.createFramebuffer(),G=U.createFramebuffer(),z=U.createFramebuffer(),ee=new Gm(U),Kt=new cx,qt=new wx(U,Vt,Ct,Kt,zt,J,ee),N=new Om(w),T=new zd(U),ht=new Em(U,T),ut=new zm(U,T,ee,ht),Rt=new Vm(U,ut,T,ht,ee),L=new Hm(U,zt,qt),q=new Rm(Kt),et=new lx(w,N,Vt,zt,ht,q),at=new Lx(w,Kt),H=new fx,W=new xx(Vt),vt=new wm(w,N,Ct,Rt,x,c),ot=new yx(w,Rt,zt),wt=new Dx(U,ee,zt,Ct),j=new Tm(U,Vt,ee),O=new km(U,Vt,ee),ee.programs=et.programs,w.capabilities=zt,w.extensions=Vt,w.properties=Kt,w.renderLists=H,w.shadowMap=ot,w.state=Ct,w.info=ee}M!==En&&(I=new Xm(M,e.width,e.height,a,s,r));const rt=new Cx(w,U);this.xr=rt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const A=Vt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Vt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return it},this.setPixelRatio=function(A){A===void 0||A===it||(it=A,this.setSize(Tt,$,!1))},this.getSize=function(A){return A.set(Tt,$)},this.setSize=function(A,tt,St=!0){if(rt.isPresenting){le("WebGLRenderer: Can't change size while VR device is presenting.");return}Tt=A,$=tt,e.width=Math.floor(A*it),e.height=Math.floor(tt*it),St===!0&&(e.style.width=A+"px",e.style.height=tt+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,A,tt)},this.getDrawingBufferSize=function(A){return A.set(Tt*it,$*it).floor()},this.setDrawingBufferSize=function(A,tt,St){Tt=A,$=tt,it=St,e.width=Math.floor(A*St),e.height=Math.floor(tt*St),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,A,tt)},this.setEffects=function(A){if(M===En){Se("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let tt=0;tt<A.length;tt++)if(A[tt].isOutputPass===!0){le("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(dt)},this.getViewport=function(A){return A.copy(Y)},this.setViewport=function(A,tt,St,mt){A.isVector4?Y.set(A.x,A.y,A.z,A.w):Y.set(A,tt,St,mt),Ct.viewport(dt.copy(Y).multiplyScalar(ft()).round())},this.getScissor=function(A){return A.copy(Q)},this.setScissor=function(A,tt,St,mt){A.isVector4?Q.set(A.x,A.y,A.z,A.w):Q.set(A,tt,St,mt),Ct.scissor(_t.copy(Q).multiplyScalar(ft()).round())},this.getScissorTest=function(){return gt},this.setScissorTest=function(A){Ct.setScissorTest(gt=A)},this.setOpaqueSort=function(A){V=A},this.setTransparentSort=function(A){pt=A},this.getClearColor=function(A){return A.copy(vt.getClearColor())},this.setClearColor=function(){vt.setClearColor(...arguments)},this.getClearAlpha=function(){return vt.getClearAlpha()},this.setClearAlpha=function(){vt.setClearAlpha(...arguments)},this.clear=function(A=!0,tt=!0,St=!0){let mt=0;if(A){let Mt=!1;if(X!==null){const kt=X.texture.format;Mt=m.has(kt)}if(Mt){const kt=X.texture.type,Jt=h.has(kt),Gt=vt.getClearColor(),Yt=vt.getClearAlpha(),ne=Gt.r,oe=Gt.g,xe=Gt.b;Jt?(_[0]=ne,_[1]=oe,_[2]=xe,_[3]=Yt,U.clearBufferuiv(U.COLOR,0,_)):(y[0]=ne,y[1]=oe,y[2]=xe,y[3]=Yt,U.clearBufferiv(U.COLOR,0,y))}else mt|=U.COLOR_BUFFER_BIT}tt&&(mt|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),St&&(mt|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),mt!==0&&U.clear(mt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),F=A},this.dispose=function(){e.removeEventListener("webglcontextlost",Ut,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",It,!1),I!==null&&I.dispose(),vt.dispose(),H.dispose(),W.dispose(),qt.dispose(),Kt.dispose(),N.dispose(),Rt.dispose(),ut.dispose(),ht.dispose(),wt.dispose(),et.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",cn),rt.removeEventListener("sessionend",ae),qe.stop()};function Ut(A){A.preventDefault(),uo("WebGLRenderer: Context Lost."),D=!0}function Ft(){uo("WebGLRenderer: Context Restored."),D=!1;const A=ee.autoReset,tt=ot.enabled,St=ot.autoUpdate,mt=ot.needsUpdate,Mt=ot.type;Ot(),ee.autoReset=A,ot.enabled=tt,ot.autoUpdate=St,ot.needsUpdate=mt,ot.type=Mt}function It(A){Se("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Zt(A){const tt=A.target;tt.removeEventListener("dispose",Zt),se(tt)}function se(A){Ce(A),Kt.remove(A)}function Ce(A){const tt=Kt.get(A).programs;tt!==void 0&&(tt.forEach(function(St){et.releaseProgram(St)}),(A.isShaderMaterial||A.isNodeMaterial)&&et.releaseShaderCache(A))}this.renderBufferDirect=function(A,tt,St,mt,Mt,kt){tt===null&&(tt=yt);const Jt=Mt.isMesh&&Mt.matrixWorld.determinantAffine()<0,Gt=un(A,tt,St,mt,Mt);Ct.setMaterial(mt,Jt);let Yt=St.index,ne=1;if(mt.wireframe===!0){if(Yt=ut.getWireframeAttribute(St),Yt===void 0)return;ne=2}const oe=St.drawRange,xe=St.attributes.position;let Qt=oe.start*ne,me=(oe.start+oe.count)*ne;kt!==null&&(Qt=Math.max(Qt,kt.start*ne),me=Math.min(me,(kt.start+kt.count)*ne)),Yt!==null?(Qt=Math.max(Qt,0),me=Math.min(me,Yt.count)):xe!=null&&(Qt=Math.max(Qt,0),me=Math.min(me,xe.count));const Be=me-Qt;if(Be<0||Be===1/0)return;ht.setup(Mt,mt,Gt,St,Yt);let Ie,Pe=j;if(Yt!==null&&(Ie=T.get(Yt),Pe=O,Pe.setIndex(Ie)),Mt.isMesh)mt.wireframe===!0?(Ct.setLineWidth(mt.wireframeLinewidth*ft()),Pe.setMode(U.LINES)):Pe.setMode(U.TRIANGLES);else if(Mt.isLine){let nn=mt.linewidth;nn===void 0&&(nn=1),Ct.setLineWidth(nn*ft()),Mt.isLineSegments?Pe.setMode(U.LINES):Mt.isLineLoop?Pe.setMode(U.LINE_LOOP):Pe.setMode(U.LINE_STRIP)}else Mt.isPoints?Pe.setMode(U.POINTS):Mt.isSprite&&Pe.setMode(U.TRIANGLES);if(Mt.isBatchedMesh)if(Vt.get("WEBGL_multi_draw"))Pe.renderMultiDraw(Mt._multiDrawStarts,Mt._multiDrawCounts,Mt._multiDrawCount);else{const nn=Mt._multiDrawStarts,$t=Mt._multiDrawCounts,fn=Mt._multiDrawCount,Te=Yt?T.get(Yt).bytesPerElement:1,Ti=Kt.get(mt).currentProgram.getUniforms();for(let sn=0;sn<fn;sn++)Ti.setValue(U,"_gl_DrawID",sn),Pe.render(nn[sn]/Te,$t[sn])}else if(Mt.isInstancedMesh)Pe.renderInstances(Qt,Be,Mt.count);else if(St.isInstancedBufferGeometry){const nn=St._maxInstanceCount!==void 0?St._maxInstanceCount:1/0,$t=Math.min(St.instanceCount,nn);Pe.renderInstances(Qt,Be,$t)}else Pe.render(Qt,Be)};function he(A,tt,St,mt){F!==null&&A.isNodeMaterial&&F.setObject(mt,A),ct===!0&&q.setState(A,St,!1),A.transparent===!0&&A.side===On&&A.forceSinglePass===!1?(A.side=xn,A.needsUpdate=!0,ce(A,tt,mt),A.side=Bi,A.needsUpdate=!0,ce(A,tt,mt),A.side=On):ce(A,tt,mt)}this.compile=function(A,tt,St=null){St===null&&(St=A),F!==null&&F.renderStart(A,tt,St),S=W.get(St),S.init(tt),E.push(S),St.traverseVisible(function(Mt){Mt.isLight&&Mt.layers.test(tt.layers)&&(S.pushLight(Mt),Mt.castShadow&&S.pushShadow(Mt))}),A!==St&&A.traverseVisible(function(Mt){Mt.isLight&&Mt.layers.test(tt.layers)&&(S.pushLight(Mt),Mt.castShadow&&S.pushShadow(Mt))}),S.setupLights(),F!==null&&F.updateLights(S.state.lightsArray),Lt=this.localClippingEnabled,ct=q.init(this.clippingPlanes,Lt),ct===!0&&q.setGlobalState(this.clippingPlanes,tt),F!==null&&ot.render(S.state.shadowsArray,St,tt);const mt=new Set;return A.traverse(function(Mt){if(!(Mt.isMesh||Mt.isPoints||Mt.isLine||Mt.isSprite))return;const kt=Mt.material;if(kt)if(Array.isArray(kt))for(let Jt=0;Jt<kt.length;Jt++){const Gt=kt[Jt];he(Gt,St,tt,Mt),mt.add(Gt)}else he(kt,St,tt,Mt),mt.add(kt)}),S=E.pop(),F!==null&&F.renderEnd(),mt},this.compileAsync=function(A,tt,St=null){const mt=this.compile(A,tt,St);return new Promise(Mt=>{function kt(){if(mt.forEach(function(Jt){const Yt=Kt.get(Jt).currentProgram;(Yt===void 0||Yt.isReady())&&mt.delete(Jt)}),mt.size===0){Mt(A);return}setTimeout(kt,10)}Vt.get("KHR_parallel_shader_compile")!==null?kt():setTimeout(kt,10)})};let He=null;function ln(A){He&&He(A)}function cn(){qe.stop()}function ae(){qe.start()}const qe=new Ju;qe.setAnimationLoop(ln),typeof self<"u"&&qe.setContext(self),this.setAnimationLoop=function(A){He=A,rt.setAnimationLoop(A),A===null?qe.stop():qe.start()},rt.addEventListener("sessionstart",cn),rt.addEventListener("sessionend",ae),this.render=function(A,tt){if(tt!==void 0&&tt.isCamera!==!0){Se("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;F!==null&&F.renderStart(A,tt);const St=rt.enabled===!0&&rt.isPresenting===!0,mt=I!==null&&(X===null||St)&&I.begin(w,X);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),tt.parent===null&&tt.matrixWorldAutoUpdate===!0&&tt.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(tt),tt=rt.getCamera()),A.isScene===!0&&A.onBeforeRender(w,A,tt,X),S=W.get(A,E.length),S.init(tt),S.state.textureUnits=qt.getTextureUnits(),E.push(S),Et.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),tt.isArrayCamera?At.setFromArrayCamera(tt):xt.setFromProjectionMatrix(Et,Bn,tt.reversedDepth),Lt=this.localClippingEnabled,ct=q.init(this.clippingPlanes,Lt),b=H.get(A,g.length),b.init(),g.push(b),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){const Jt=w.xr.getDepthSensingMesh();Jt!==null&&We(Jt,tt,-1/0,w.sortObjects)}We(A,tt,0,w.sortObjects),b.finish(),F!==null&&F.updateLights(S.state.lightsArray),w.sortObjects===!0&&b.sort(V,pt),st=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,st&&vt.addToRenderList(b,A),this.info.autoReset===!0&&this.info.reset(),ct===!0&&q.beginShadows();const Mt=S.state.shadowsArray;if(ot.render(Mt,A,tt),ct===!0&&q.endShadows(),(mt&&I.hasRenderPass())===!1){const Jt=b.opaque,Gt=b.transmissive;if(S.setupLights(),tt.isArrayCamera){const Yt=tt.cameras;if(Gt.length>0)for(let ne=0,oe=Yt.length;ne<oe;ne++){const xe=Yt[ne];Vn(Jt,Gt,A,xe)}st&&vt.render(A);for(let ne=0,oe=Yt.length;ne<oe;ne++){const xe=Yt[ne];vn(b,A,xe,xe.viewport)}}else Gt.length>0&&Vn(Jt,Gt,A,tt),st&&vt.render(A),vn(b,A,tt)}X!==null&&k===0&&(qt.updateMultisampleRenderTarget(X),qt.updateRenderTargetMipmap(X)),mt&&I.end(w),A.isScene===!0&&A.onAfterRender(w,A,tt),ht.resetDefaultState(),P=-1,Z=null,E.pop(),E.length>0?(S=E[E.length-1],qt.setTextureUnits(S.state.textureUnits),ct===!0&&q.setGlobalState(w.clippingPlanes,S.state.camera)):S=null,g.pop(),g.length>0?b=g[g.length-1]:b=null,F!==null&&F.renderEnd()};function We(A,tt,St,mt){if(A.visible===!1)return;if(A.layers.test(tt.layers)){if(A.isGroup)St=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(tt);else if(A.isLight)S.pushLight(A),A.castShadow&&S.pushShadow(A);else if(A.isSprite){const Jt=tt.isArrayCamera?At:xt;if(!A.frustumCulled||A.intersectsFrustum(Jt)){mt&&Pt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Et);const Gt=Rt.update(A),Yt=A.material;Yt.visible&&b.push(A,Gt,Yt,St,Pt.z,null,tt)}}else if(A.isMesh||A.isLine||A.isPoints){const Jt=tt.isArrayCamera?At:xt;if(!A.frustumCulled||A.intersectsFrustum(Jt)){const Gt=Rt.update(A),Yt=A.material;if(mt&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Pt.copy(A.boundingSphere.center)):(Gt.boundingSphere===null&&Gt.computeBoundingSphere(),Pt.copy(Gt.boundingSphere.center)),Pt.applyMatrix4(A.matrixWorld).applyMatrix4(Et)),Array.isArray(Yt)){const ne=Gt.groups;for(let oe=0,xe=ne.length;oe<xe;oe++){const Qt=ne[oe],me=Yt[Qt.materialIndex];me&&me.visible&&b.push(A,Gt,me,St,Pt.z,Qt,tt)}}else Yt.visible&&b.push(A,Gt,Yt,St,Pt.z,null,tt)}}}const kt=A.children;for(let Jt=0,Gt=kt.length;Jt<Gt;Jt++)We(kt[Jt],tt,St,mt)}function vn(A,tt,St,mt){const{opaque:Mt,transmissive:kt,transparent:Jt}=A;S.setupLightsView(St),ct===!0&&q.setGlobalState(w.clippingPlanes,St),mt&&Ct.viewport(dt.copy(mt)),Mt.length>0&&Nt(Mt,tt,St),kt.length>0&&Nt(kt,tt,St),Jt.length>0&&Nt(Jt,tt,St),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function Vn(A,tt,St,mt){if((St.isScene===!0?St.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[mt.id]===void 0){const Qt=Vt.has("EXT_color_buffer_half_float")||Vt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[mt.id]=new kn(1,1,{generateMipmaps:!0,type:Qt?jn:En,minFilter:gs,samples:Math.max(4,zt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_e.workingColorSpace})}const kt=S.state.transmissionRenderTarget[mt.id],Jt=mt.viewport||dt;kt.setSize(Jt.z*w.transmissionResolutionScale,Jt.w*w.transmissionResolutionScale);const Gt=w.getRenderTarget(),Yt=w.getActiveCubeFace(),ne=w.getActiveMipmapLevel();w.setRenderTarget(kt),w.getClearColor(nt),lt=w.getClearAlpha(),lt<1&&w.setClearColor(16777215,.5),w.clear(),st&&vt.render(St);const oe=w.toneMapping;w.toneMapping=ui;const xe=mt.viewport;if(mt.viewport!==void 0&&(mt.viewport=void 0),S.setupLightsView(mt),ct===!0&&q.setGlobalState(w.clippingPlanes,mt),Nt(A,St,mt),qt.updateMultisampleRenderTarget(kt),qt.updateRenderTargetMipmap(kt),Vt.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let me=0,Be=tt.length;me<Be;me++){const Ie=tt[me],{object:Pe,geometry:nn,material:$t,group:fn}=Ie;if($t.side===On&&Pe.layers.test(mt.layers)){const Te=$t.side;$t.side=xn,$t.needsUpdate=!0,Bt(Pe,St,mt,nn,$t,fn),$t.side=Te,$t.needsUpdate=!0,Qt=!0}}Qt===!0&&(qt.updateMultisampleRenderTarget(kt),qt.updateRenderTargetMipmap(kt))}w.setRenderTarget(Gt,Yt,ne),w.setClearColor(nt,lt),xe!==void 0&&(mt.viewport=xe),w.toneMapping=oe}function Nt(A,tt,St){const mt=tt.isScene===!0?tt.overrideMaterial:null;for(let Mt=0,kt=A.length;Mt<kt;Mt++){const Jt=A[Mt],{object:Gt,geometry:Yt,group:ne}=Jt;let oe=Jt.material;oe.allowOverride===!0&&mt!==null&&(oe=mt),Gt.layers.test(St.layers)&&Bt(Gt,tt,St,Yt,oe,ne)}}function Bt(A,tt,St,mt,Mt,kt){F!==null&&Mt.isNodeMaterial&&F.setObject(A,Mt),A.onBeforeRender(w,tt,St,mt,Mt,kt),A.modelViewMatrix.multiplyMatrices(St.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Mt.onBeforeRender(w,tt,St,mt,A,kt),Mt.transparent===!0&&Mt.side===On&&Mt.forceSinglePass===!1?(Mt.side=xn,Mt.needsUpdate=!0,w.renderBufferDirect(St,tt,mt,Mt,A,kt),Mt.side=Bi,Mt.needsUpdate=!0,w.renderBufferDirect(St,tt,mt,Mt,A,kt),Mt.side=On):w.renderBufferDirect(St,tt,mt,Mt,A,kt),A.onAfterRender(w,tt,St,mt,Mt,kt)}function jt(A){let tt=0;for(const St of A)St.texture!==null&&tt++;return tt}function ce(A,tt,St){tt.isScene!==!0&&(tt=yt);const mt=Kt.get(A),Mt=S.state.lights,kt=S.state.shadowsArray,Jt=Mt.state.version,Gt=et.getParameters(A,Mt.state,kt,tt,St,S.state.lightProbeGridArray),Yt=et.getProgramCacheKey(Gt);let ne=mt.programs;mt.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?tt.environment:null,mt.fog=tt.fog;const oe=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;mt.envMap=N.get(A.envMap||mt.environment,oe),mt.envMapRotation=mt.environment!==null&&A.envMap===null?tt.environmentRotation:A.envMapRotation,ne===void 0&&(A.addEventListener("dispose",Zt),ne=new Map,mt.programs=ne,mt.programVariants=new Map);let xe=ne.get(Yt);if(xe!==void 0){if(mt.currentProgram===xe&&mt.lightsStateVersion===Jt)return Qe(A,Gt),xe}else Gt.uniforms=et.getUniforms(A),F!==null&&A.isNodeMaterial&&F.build(A,St,Gt),A.onBeforeCompile(Gt,w),xe=et.acquireProgram(Gt,Yt),ne.set(Yt,xe),mt.uniforms=Gt.uniforms;const Qt=mt.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Qt.clippingPlanes=q.uniform),Qe(A,Gt),mt.needsLights=be(A),mt.lightsStateVersion=Jt,mt.needsLights&&(Qt.ambientLightColor.value=Mt.state.ambient,Qt.sunLights.value=Mt.state.sun,Qt.sunLightShadows.value=Mt.state.sunShadow,Qt.directionalLights.value=Mt.state.directional,Qt.directionalLightShadows.value=Mt.state.directionalShadow,Qt.spotLights.value=Mt.state.spot,Qt.spotLightShadows.value=Mt.state.spotShadow,Qt.rectAreaLights.value=Mt.state.rectArea,Qt.ltc_1.value=Mt.state.rectAreaLTC1,Qt.ltc_2.value=Mt.state.rectAreaLTC2,Qt.pointLights.value=Mt.state.point,Qt.pointLightShadows.value=Mt.state.pointShadow,Qt.hemisphereLights.value=Mt.state.hemi,Qt.sunShadowMatrix.value=Mt.state.sunShadowMatrix,Qt.sunShadowCascade.value=Mt.state.sunShadowCascade,Qt.directionalShadowMatrix.value=Mt.state.directionalShadowMatrix,Qt.spotLightMatrix.value=Mt.state.spotLightMatrix,Qt.spotLightMap.value=Mt.state.spotLightMap,Qt.pointShadowMatrix.value=Mt.state.pointShadowMatrix),mt.numLightProbeGrids=jt(S.state.lightProbeGridArray),mt.currentProgram=xe,mt.uniformsList=null,xe}function ie(A,tt,St,mt,Mt){const kt=Kt.get(A),Jt=kt.currentProgram.id+","+mt+","+Mt;let Gt=kt.programVariants.get(Jt);return Gt===void 0?(Gt=ce(A,tt,St),kt.programVariants.set(Jt,Gt)):(kt.currentProgram=Gt,kt.uniformsList=null,kt.outputColorSpace=mt,kt.toneMapping=Mt),Gt}function Ae(A){if(A.uniformsList===null){const tt=A.currentProgram.getUniforms();A.uniformsList=no.seqWithValue(tt.seq,A.uniforms)}return A.uniformsList}function Qe(A,tt){const St=Kt.get(A);St.outputColorSpace=tt.outputColorSpace,St.batching=tt.batching,St.batchingColor=tt.batchingColor,St.instancing=tt.instancing,St.instancingColor=tt.instancingColor,St.instancingMorph=tt.instancingMorph,St.skinning=tt.skinning,St.morphTargets=tt.morphTargets,St.morphNormals=tt.morphNormals,St.morphColors=tt.morphColors,St.morphTargetsCount=tt.morphTargetsCount,St.numClippingPlanes=tt.numClippingPlanes,St.numIntersection=tt.numClipIntersection,St.vertexAlphas=tt.vertexAlphas,St.vertexTangents=tt.vertexTangents,St.toneMapping=tt.toneMapping}function un(A,tt,St,mt,Mt){tt.isScene!==!0&&(tt=yt),qt.resetTextureUnits();const kt=tt.fog,Jt=mt.isMeshStandardMaterial||mt.isMeshLambertMaterial||mt.isMeshPhongMaterial?tt.environment:null,Gt=X===null?w.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:_e.workingColorSpace,Yt=mt.isMeshStandardMaterial||mt.isMeshLambertMaterial&&!mt.envMap||mt.isMeshPhongMaterial&&!mt.envMap,ne=N.get(mt.envMap||Jt,Yt),oe=mt.vertexColors===!0&&!!St.attributes.color&&St.attributes.color.itemSize===4,xe=!!St.attributes.tangent&&(!!mt.normalMap||mt.anisotropy>0),Qt=!!St.morphAttributes.position,me=!!St.morphAttributes.normal,Be=!!St.morphAttributes.color;let Ie=ui;mt.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Ie=w.toneMapping);const Pe=St.morphAttributes.position||St.morphAttributes.normal||St.morphAttributes.color,nn=Pe!==void 0?Pe.length:0,$t=Kt.get(mt),fn=S.state.lights;if(ct===!0&&(Lt===!0||A!==Z)){const Ne=A===Z&&mt.id===P;q.setState(mt,A,Ne)}let Te=!1,Ti=!1;mt.version===$t.__version?$t.needsLights&&$t.lightsStateVersion!==fn.state.version||Mt.isBatchedMesh&&$t.batching===!1||!Mt.isBatchedMesh&&$t.batching===!0||Mt.isBatchedMesh&&$t.batchingColor===!0&&Mt._colorsTexture===null||Mt.isBatchedMesh&&$t.batchingColor===!1&&Mt._colorsTexture!==null||Mt.isInstancedMesh&&$t.instancing===!1||!Mt.isInstancedMesh&&$t.instancing===!0||Mt.isSkinnedMesh&&$t.skinning===!1||!Mt.isSkinnedMesh&&$t.skinning===!0||Mt.isInstancedMesh&&$t.instancingColor===!0&&Mt.instanceColor===null||Mt.isInstancedMesh&&$t.instancingColor===!1&&Mt.instanceColor!==null||Mt.isInstancedMesh&&$t.instancingMorph===!0&&Mt.morphTexture===null||Mt.isInstancedMesh&&$t.instancingMorph===!1&&Mt.morphTexture!==null||$t.envMap!==ne||mt.fog===!0&&$t.fog!==kt||$t.numClippingPlanes!==void 0&&($t.numClippingPlanes!==q.numPlanes||$t.numIntersection!==q.numIntersection)||$t.vertexAlphas!==oe||$t.vertexTangents!==xe||$t.morphTargets!==Qt||$t.morphNormals!==me||$t.morphColors!==Be||$t.morphTargetsCount!==nn||$t.numLightProbeGrids!==jt(S.state.lightProbeGridArray)?Te=!0:($t.outputColorSpace!==Gt||$t.toneMapping!==Ie)&&(Ti=!0):(Te=!0,$t.__version=mt.version);let sn=$t.currentProgram;(Te===!0||Ti===!0)&&(sn=Ti===!0?ie(mt,tt,Mt,Gt,Ie):ce(mt,tt,Mt),F&&mt.isNodeMaterial&&F.onUpdateProgram(mt,sn,$t));let pr=!1,gi=!1,Ai=!1;const Me=sn.getUniforms(),$e=$t.uniforms;if(Ct.useProgram(sn.program)&&(pr=!0,gi=!0,Ai=!0),mt.id!==P&&(P=mt.id,gi=!0),pr||Z!==A){Ct.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Me.setValue(U,"projectionMatrix",A.projectionMatrix),Me.setValue(U,"viewMatrix",A.matrixWorldInverse);const Ye=Me.map.cameraPosition;Ye!==void 0&&Ye.setValue(U,Dt.setFromMatrixPosition(A.matrixWorld)),zt.logarithmicDepthBuffer&&Me.setValue(U,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(mt.isMeshPhongMaterial||mt.isMeshToonMaterial||mt.isMeshLambertMaterial||mt.isMeshBasicMaterial||mt.isMeshStandardMaterial||mt.isShaderMaterial)&&Me.setValue(U,"isOrthographic",A.isOrthographicCamera===!0),Z!==A&&(Z=A,gi=!0,Ai=!0)}if($t.needsLights&&(fn.state.sunShadowMap.length>0&&Me.setValue(U,"sunShadowMap",fn.state.sunShadowMap,qt),fn.state.directionalShadowMap.length>0&&Me.setValue(U,"directionalShadowMap",fn.state.directionalShadowMap,qt),fn.state.spotShadowMap.length>0&&Me.setValue(U,"spotShadowMap",fn.state.spotShadowMap,qt),fn.state.pointShadowMap.length>0&&Me.setValue(U,"pointShadowMap",fn.state.pointShadowMap,qt)),Mt.isSkinnedMesh){Me.setOptional(U,Mt,"bindMatrix"),Me.setOptional(U,Mt,"bindMatrixInverse");const Ne=Mt.skeleton;Ne&&(Ne.boneTexture===null&&Ne.computeBoneTexture(),Me.setValue(U,"boneTexture",Ne.boneTexture,qt))}Mt.isBatchedMesh&&(Me.setOptional(U,Mt,"batchingTexture"),Me.setValue(U,"batchingTexture",Mt._matricesTexture,qt),Me.setOptional(U,Mt,"batchingIdTexture"),Me.setValue(U,"batchingIdTexture",Mt._indirectTexture,qt),Me.setOptional(U,Mt,"batchingColorTexture"),Mt._colorsTexture!==null&&Me.setValue(U,"batchingColorTexture",Mt._colorsTexture,qt));const Ln=St.morphAttributes;if((Ln.position!==void 0||Ln.normal!==void 0||Ln.color!==void 0)&&L.update(Mt,St,sn),(gi||$t.receiveShadow!==Mt.receiveShadow)&&($t.receiveShadow=Mt.receiveShadow,Me.setValue(U,"receiveShadow",Mt.receiveShadow)),(mt.isMeshStandardMaterial||mt.isMeshLambertMaterial||mt.isMeshPhongMaterial)&&mt.envMap===null&&tt.environment!==null&&($e.envMapIntensity.value=tt.environmentIntensity),$e.dfgLUT!==void 0&&($e.dfgLUT.value=Nx()),gi){if(Me.setValue(U,"toneMappingExposure",w.toneMappingExposure),$t.needsLights&&re($e,Ai),kt&&mt.fog===!0&&at.refreshFogUniforms($e,kt),at.refreshMaterialUniforms($e,mt,it,$,S.state.transmissionRenderTarget[A.id]),$t.needsLights&&$t.numLightProbeGrids>0){const Ne=v;let Ye=0;for(const Wn of S.state.lightProbeGridArray)Wn.texture!==null&&(Ne.textures[Ye]=Wn.texture,Ne.min[Ye]=Wn.boundingBox.min,Ne.max[Ye]=Wn.boundingBox.max,Ne.resolution[Ye]=Wn.resolution,Ne.intensity[Ye]=Wn.intensity,Ye++);for(const Wn in Ne)Ne[Wn].length=Ye;$e.probesSH.value=Ne.textures,$e.probesMin.value=Ne.min,$e.probesMax.value=Ne.max,$e.probesResolution.value=Ne.resolution,$e.probesIntensity.value=Ne.intensity}no.upload(U,Ae($t),$e,qt)}if(mt.isShaderMaterial&&mt.uniformsNeedUpdate===!0&&(no.upload(U,Ae($t),$e,qt),mt.uniformsNeedUpdate=!1),mt.isSpriteMaterial&&Me.setValue(U,"center",Mt.center),Me.setValue(U,"modelViewMatrix",Mt.modelViewMatrix),Me.setValue(U,"normalMatrix",Mt.normalMatrix),Me.setValue(U,"modelMatrix",Mt.matrixWorld),mt.uniformsGroups!==void 0){const Ne=mt.uniformsGroups;for(let Ye=0,Wn=Ne.length;Ye<Wn;Ye++){const Ol=Ne[Ye];wt.update(Ol,sn),wt.bind(Ol,sn)}}return sn}function re(A,tt){A.ambientLightColor.needsUpdate=tt,A.sunLights.needsUpdate=tt,A.sunLightShadows.needsUpdate=tt,A.directionalLights.needsUpdate=tt,A.directionalLightShadows.needsUpdate=tt,A.pointLights.needsUpdate=tt,A.pointLightShadows.needsUpdate=tt,A.spotLights.needsUpdate=tt,A.spotLightShadows.needsUpdate=tt,A.rectAreaLights.needsUpdate=tt,A.hemisphereLights.needsUpdate=tt}function be(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(A,tt,St){const mt=Kt.get(A);mt.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,mt.__autoAllocateDepthBuffer===!1&&(mt.__useRenderToTexture=!1),Kt.get(A.texture).__webglTexture=tt,Kt.get(A.depthTexture).__webglTexture=mt.__autoAllocateDepthBuffer?void 0:St,mt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,tt){const St=Kt.get(A);St.__webglFramebuffer=tt,St.__useDefaultFramebuffer=tt===void 0},this.setRenderTarget=function(A,tt=0,St=0){X=A,B=tt,k=St;let mt=null,Mt=!1,kt=!1;if(A){const Gt=Kt.get(A);if(Gt.__useDefaultFramebuffer!==void 0){Ct.bindFramebuffer(U.FRAMEBUFFER,Gt.__webglFramebuffer),dt.copy(A.viewport),_t.copy(A.scissor),bt=A.scissorTest,Ct.viewport(dt),Ct.scissor(_t),Ct.setScissorTest(bt),P=-1;return}else if(Gt.__webglFramebuffer===void 0)qt.setupRenderTarget(A);else if(Gt.__hasExternalTextures)qt.rebindTextures(A,Kt.get(A.texture).__webglTexture,Kt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const oe=A.depthTexture;if(Gt.__boundDepthTexture!==oe){if(oe!==null&&Kt.has(oe)&&(A.width!==oe.image.width||A.height!==oe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qt.setupDepthRenderbuffer(A)}}const Yt=A.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(kt=!0);const ne=Kt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(ne[tt])?mt=ne[tt][St]:mt=ne[tt],Mt=!0):A.samples>0&&qt.useMultisampledRTT(A)===!1?mt=Kt.get(A).__webglMultisampledFramebuffer:Array.isArray(ne)?mt=ne[St]:mt=ne,dt.copy(A.viewport),_t.copy(A.scissor),bt=A.scissorTest}else dt.copy(Y).multiplyScalar(it).round(),_t.copy(Q).multiplyScalar(it).round(),bt=gt;if(St!==0&&(mt=C),Ct.bindFramebuffer(U.FRAMEBUFFER,mt)&&Ct.drawBuffers(A,mt),Ct.viewport(dt),Ct.scissor(_t),Ct.setScissorTest(bt),Mt){const Gt=Kt.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Gt.__webglTexture,St)}else if(kt){const Gt=tt;for(let Yt=0;Yt<A.textures.length;Yt++){const ne=Kt.get(A.textures[Yt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Yt,ne.__webglTexture,St,Gt)}}else if(A!==null&&St!==0){const Gt=Kt.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Gt.__webglTexture,St)}P=-1};function we(A){const tt=Kt.get(A);return(tt.__readFormat!==A.format||tt.__readType!==A.type)&&(tt.__readFormat=A.format,tt.__readType=A.type,tt.__formatReadable=zt.textureFormatReadable(A.format),tt.__typeReadable=zt.textureTypeReadable(A.type)),tt}this.readRenderTargetPixels=function(A,tt,St,mt,Mt,kt,Jt,Gt=0){if(!(A&&A.isWebGLRenderTarget)){Se("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Yt=Kt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Jt!==void 0&&(Yt=Yt[Jt]),Array.isArray(Yt)&&(Yt=Yt[0]),Yt){const ne=Ct.getBoundFramebuffer(U.READ_FRAMEBUFFER);Ct.bindFramebuffer(U.READ_FRAMEBUFFER,Yt);try{const oe=A.textures[Gt],xe=oe.format,Qt=oe.type;A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Gt);const me=we(oe);if(me.__formatReadable===!1){Se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(me.__typeReadable===!1){Se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}tt>=0&&tt<=A.width-mt&&St>=0&&St<=A.height-Mt&&U.readPixels(tt,St,mt,Mt,J.convert(xe),J.convert(Qt),kt)}finally{Ct.bindFramebuffer(U.READ_FRAMEBUFFER,ne)}}},this.readRenderTargetPixelsAsync=async function(A,tt,St,mt,Mt,kt,Jt,Gt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Yt=Kt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Jt!==void 0&&(Yt=Yt[Jt]),Array.isArray(Yt)&&(Yt=Yt[0]),Yt)if(tt>=0&&tt<=A.width-mt&&St>=0&&St<=A.height-Mt){const ne=Ct.getBoundFramebuffer(U.READ_FRAMEBUFFER);Ct.bindFramebuffer(U.READ_FRAMEBUFFER,Yt);const oe=A.textures[Gt],xe=oe.format,Qt=oe.type;A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Gt);const me=we(oe);if(me.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(me.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Be=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Be),U.bufferData(U.PIXEL_PACK_BUFFER,kt.byteLength,U.STREAM_READ),U.readPixels(tt,St,mt,Mt,J.convert(xe),J.convert(Qt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),Ct.bindFramebuffer(U.READ_FRAMEBUFFER,ne);const Ie=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await vh(U,Ie,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Be),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,kt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Be),U.deleteSync(Ie),kt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,tt=null,St=0){const mt=Math.pow(2,-St),Mt=Math.floor(A.image.width*mt),kt=Math.floor(A.image.height*mt),Jt=tt!==null?tt.x:0,Gt=tt!==null?tt.y:0;qt.setTexture2D(A,0),Ct.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,St,0,0,Jt,Gt,Mt,kt),Ct.unbindTexture()},this.copyTextureToTexture=function(A,tt,St=null,mt=null,Mt=0,kt=0){let Jt,Gt,Yt,ne,oe,xe,Qt,me,Be;const Ie=A.isCompressedTexture?A.mipmaps[kt]:A.image;if(St!==null)Jt=St.max.x-St.min.x,Gt=St.max.y-St.min.y,Yt=St.isBox3?St.max.z-St.min.z:1,ne=St.min.x,oe=St.min.y,xe=St.isBox3?St.min.z:0;else{const Me=Math.pow(2,-Mt);Jt=Math.floor(A.width*Me),Gt=Math.floor(A.height*Me),A.isDataArrayTexture?Yt=Ie.depth:A.isData3DTexture?Yt=Math.floor(Ie.depth*Me):Yt=1,ne=0,oe=0,xe=0}mt!==null?(Qt=mt.x,me=mt.y,Be=mt.z):(Qt=0,me=0,Be=0);const Pe=J.convert(tt.format),nn=J.convert(tt.type);let $t;tt.isData3DTexture?(qt.setTexture3D(tt,0),$t=U.TEXTURE_3D):tt.isDataArrayTexture||tt.isCompressedArrayTexture?(qt.setTexture2DArray(tt,0),$t=U.TEXTURE_2D_ARRAY):(qt.setTexture2D(tt,0),$t=U.TEXTURE_2D),Ct.activeTexture(U.TEXTURE0),Ct.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,tt.flipY),Ct.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,tt.premultiplyAlpha),Ct.pixelStorei(U.UNPACK_ALIGNMENT,tt.unpackAlignment);const fn=Ct.getParameter(U.UNPACK_ROW_LENGTH),Te=Ct.getParameter(U.UNPACK_IMAGE_HEIGHT),Ti=Ct.getParameter(U.UNPACK_SKIP_PIXELS),sn=Ct.getParameter(U.UNPACK_SKIP_ROWS),pr=Ct.getParameter(U.UNPACK_SKIP_IMAGES);Ct.pixelStorei(U.UNPACK_ROW_LENGTH,Ie.width),Ct.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ie.height),Ct.pixelStorei(U.UNPACK_SKIP_PIXELS,ne),Ct.pixelStorei(U.UNPACK_SKIP_ROWS,oe),Ct.pixelStorei(U.UNPACK_SKIP_IMAGES,xe);const gi=A.isDataArrayTexture||A.isData3DTexture,Ai=tt.isDataArrayTexture||tt.isData3DTexture;if(A.isDepthTexture){const Me=Kt.get(A),$e=Kt.get(tt),Ln=Kt.get(Me.__renderTarget),Ne=Kt.get($e.__renderTarget);Ct.bindFramebuffer(U.READ_FRAMEBUFFER,Ln.__webglFramebuffer),Ct.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let Ye=0;Ye<Yt;Ye++)gi&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Kt.get(A).__webglTexture,Mt,xe+Ye),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Kt.get(tt).__webglTexture,kt,Be+Ye)),U.blitFramebuffer(ne,oe,ne+Jt,oe+Gt,Qt,me,Qt+Jt,me+Gt,U.DEPTH_BUFFER_BIT,U.NEAREST);Ct.bindFramebuffer(U.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(Mt!==0||A.isRenderTargetTexture||Kt.has(A)){const Me=Kt.get(A),$e=Kt.get(tt);Ct.bindFramebuffer(U.READ_FRAMEBUFFER,G),Ct.bindFramebuffer(U.DRAW_FRAMEBUFFER,z);for(let Ln=0;Ln<Yt;Ln++)gi?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Me.__webglTexture,Mt,xe+Ln):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Me.__webglTexture,Mt),Ai?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,$e.__webglTexture,kt,Be+Ln):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,$e.__webglTexture,kt),Mt!==0?U.blitFramebuffer(ne,oe,ne+Jt,oe+Gt,Qt,me,Qt+Jt,me+Gt,U.COLOR_BUFFER_BIT,U.NEAREST):Ai?U.copyTexSubImage3D($t,kt,Qt,me,Be+Ln,ne,oe,Jt,Gt):U.copyTexSubImage2D($t,kt,Qt,me,ne,oe,Jt,Gt);Ct.bindFramebuffer(U.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Ai?A.isDataTexture||A.isData3DTexture?U.texSubImage3D($t,kt,Qt,me,Be,Jt,Gt,Yt,Pe,nn,Ie.data):tt.isCompressedArrayTexture?U.compressedTexSubImage3D($t,kt,Qt,me,Be,Ie.width,Ie.height,Yt,Pe,Ie.data):U.texSubImage3D($t,kt,Qt,me,Be,Jt,Gt,Yt,Pe,nn,Ie):A.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,kt,Qt,me,Jt,Gt,Pe,nn,Ie.data):A.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,kt,Qt,me,Ie.width,Ie.height,Pe,Ie.data):U.texSubImage2D(U.TEXTURE_2D,kt,Qt,me,Jt,Gt,Pe,nn,Ie);Ct.pixelStorei(U.UNPACK_ROW_LENGTH,fn),Ct.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Te),Ct.pixelStorei(U.UNPACK_SKIP_PIXELS,Ti),Ct.pixelStorei(U.UNPACK_SKIP_ROWS,sn),Ct.pixelStorei(U.UNPACK_SKIP_IMAGES,pr),kt===0&&tt.generateMipmaps===!0&&tt.mipmapsAutoUpdate===!0&&U.generateMipmap($t),Ct.unbindTexture()},this.initRenderTarget=function(A){Kt.get(A).__webglFramebuffer===void 0&&qt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?qt.setTextureCube(A,0):A.isData3DTexture?qt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?qt.setTexture2DArray(A,0):qt.setTexture2D(A,0),Ct.unbindTexture()},this.resetState=function(){B=0,k=0,X=null,Ct.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=_e._getDrawingBufferColorSpace(t),e.unpackColorSpace=_e._getUnpackColorSpace()}}const cr=[{name:["天空之城","Sky City"],boss:["风翼狮鹫","Wind griffin"],story:["狮鹫把城里最后一阵风藏在钥匙中。钟声响起，沉睡百年的浮岛终于再次起航。","The griffin hid the last wind inside the key. As the bells ring, the city sails again after a century asleep."],colors:[9549805,8551332,14600089,16768393,15723519],signs:["☀","☾","✦"]},{name:["海底遗迹","Sunken Ruins"],boss:["潮汐水母","Tide medusa"],story:["钥匙是一枚鲸歌音叉。水母点亮珊瑚，失散的鲸群循着歌声找到了回家的路。","The key hums like a whale. The medusa lights the coral, and a lost pod follows the song home."],colors:[342360,1267047,3115401,7208946,16748214],signs:["≈","◇","☾"]},{name:["魔法森林","Enchanted Grove"],boss:["古树鹿灵","Elder stag"],story:["鹿灵用钥匙打开树洞，里面藏着每个离家孩子的笑声。风吹过时，整片森林都笑了。","The stag unlocks a hollow full of laughter left by children who grew up. A breeze sets the whole forest laughing."],colors:[1262142,2380359,5804118,14286733,16753883],signs:["♧","✿","☀"]},{name:["冰雪城堡","Ice Castle"],boss:["霜晶王后","Frost queen"],story:["王后把最后一场春雨冻成了钥匙。你们把它捧暖，城堡的每一扇窗都开出了花。","The queen froze the last spring rain into a key. Warmed in your hands, it makes flowers bloom in every castle window."],colors:[3491457,5732268,10081789,12255231,13347839],signs:["❄","♢","✦"]},{name:["永夜星环","Midnight Halo"],boss:["终焉守护者 · 织夜","Nightweaver"],story:["星匣里是织夜守护的第一场梦：四座小岛第一次点灯。","Inside lies the first dream Nightweaver kept. Four islands light their lamps for the first time."],colors:[2298947,4732014,16760689,7733215,15052287],signs:["☀","☾","✦"]}];function Fx(i,t){if(i===4){const n=Array.from({length:4},(o,a)=>(t+a*(t%2?1:3))%4),s=["羽","珠","种","钥"].map((o,a)=>R(o,["Wind","Tide","Seed","Key"][a]));let r=0;return{view:()=>[R("逆流星轨","Rewind")+" "+r+"/4",R("从右向左触碰信物 ","Tap right to left ")+n.map(o=>s[o]).join(" · "),s],press(o){return r=o===n[3-r]?r+1:0,r===4}}}if(i===1){let n=0,s=0;const r=t%2?4:2;return{view:()=>[R("潮汐池","Tide pools")+" "+n+"/3 · "+s+"/5",R("让右池恰好有 "+r+" 格水。倒水直到满或空。","Leave "+r+" units on the right. Pour until full or empty."),[R("满左","Fill L"),R("满右","Fill R"),"→","←",R("清左","Drain L"),R("清右","Drain R")]],press(o){if(o===0&&(n=3),o===1&&(s=5),o===2){const a=Math.min(n,5-s);n-=a,s+=a}if(o===3){const a=Math.min(s,3-n);s-=a,n+=a}return o===4&&(n=0),o===5&&(s=0),s===r}}}if(i===2){const n=[0,1,2,3],s=["✿","♧","❀","✾"];for(let o=3;o>0;o--){const a=t%(o+1);[n[a],n[o]]=[n[o],n[a]],t=Math.floor(t/2)}let r=0;return{view:()=>[R("花径 ","Bloom ")+r+"/4",R("按花瓣数从少到多授粉，点错重来。","Pollinate from fewest petals to most. Mistakes reset."),n.map((o,a)=>s[a]+" "+(o+3))],press(o){return r=n[o]===r?r+1:0,r===4}}}const e=[1+t%3,t%4,(t+1)%4];return{view:()=>[R("冰轮 ","Ice dials ")+e.map(n=>"↑→↓←"[n]).join("　"),R("全部转向上。转一格，右邻也会转。","Point all arrows up. Each dial turns its right neighbor too."),["1 ↻","2 ↻","3 ↻"]],press(n){for(let s=n;s<Math.min(3,n+2);s++)e[s]=(e[s]+1)%4;return e.every(s=>s===0)}}}function Ox(i,t,e){return(t+[2,0,1,e%2?2:0,[2,0,1][e%3]][i])%3}function Bx(i,t,e,n,s){const[r,o,a,c,l]=cr[i].colors,u=new mi(1,0),f=new Pn(1,1,8),p=new Oe(1,1,1,8),d=new De(1,.07,5,24),x=new Map;function M(h,_,y,v,b,S,g,E=s,I=!1,w=0){const D=e(t,h,_,y,v,b,S,g,E,I);D.rotation.z=w;const F=E.uuid+D.material.uuid;x.has(F)||x.set(F,[]),x.get(F).push(D)}function m(h,_,y,v){M(h,y/2,_,v,y,v,o,p);for(const b of[.5,y-.42,y])M(h,b,_,v*1.16,.18,v*1.16,a,p);M(h,y+v,_,v*1.15,v*2,v*1.15,i===3?c:l,f),M(h,y+v*2+.25,_,.14,.42,.14,c,n,!0);for(let b=0;b<6;b++)M(h+Math.sin(b*1.047)*v*.95,y*.65,_+Math.cos(b*1.047)*v*.95,.14,.75,.14,c,s,!0)}for(let h=0;h<32;h++){const _=h*Math.PI/16,y=19+3*(h%3),v=y*Math.sin(_),b=y*Math.cos(_),S=3+h%6;if(i===4)M(v,S,b,2,2,2,a,d,!0),M(v,S,b,.8,1.65,.8,h%2?c:l,n,!0),M(v,S-4,b,1.15,2,1.15,o,n);else if(i===0)m(v,b,S,1.35),M(v,-1,b,3.6,1.1,2.3,16512767,u),M(v-1.8,-.65,b,1.8,1.5,1.6,16512767,u);else if(i===1){M(v,S/2,b,.72,S,.72,a,p),M(v,S,b,2,.42,2,o);for(let g=-2;g<=2;g++)M(v+g*.46,1.1,b+1.4,.14,2.8-Math.abs(g)*.5,.14,l,p,!1,-g*.32);for(let g=0;g<3;g++)M(v+.44*g,S+g*.8,b,.17,.17,.17,c,u,!0)}else if(i===2){M(v,2,b,.74,5,.74,5452871,p);for(let g=-1;g<=1;g++)M(v+g*1.3,S*.7+1-Math.abs(g),b,2.6,2,2.6,g===0?a:o,u);M(v,2.3,b+1,.32,.52,.32,l,n,!0)}else m(v,b,S+2,1.9),M(v,0,b,3.7,2,3.7,15268607,u)}for(let h=0;h<36;h++){const _=h%6*4-12,y=Math.floor(h/6)*4-12;if(i===0)M(_,2.1,y,.48,.08,.48,c,p),h%3===0&&M(_,2.47,y,.56,.56,.56,c,d,!0);else if(i===1){for(let v=-1;v<=1;v++)M(_+v*.2,1.96,y,.065,.86-Math.abs(v)*.18,.065,l,p,!1,-v*.58);M(_,2.52,y,.085,.085,.085,c,u,!0)}else if(i===2){M(_,1.78,y,.68,.37,.68,a,u),M(_,2.08,y,.26,.26,.26,l,u,!0);for(let v=0;v<3;v++)M(_+.3+v*.34,.17,y+.46,.16,.22,.16,v%2?c:l,u)}else for(let v=-1;v<=1;v++)M(_+.24*v,1.94,y,.24,1.65-Math.abs(v)*.7,.24,v?l:c,f,!1,-v*.36)}for(let h=-10;h<=10;h+=4)for(let _=-10;_<=10;_+=4){const y=(_+h)%8===0?1:-1,v=_+y*1.4,b=h-1.38;if(i===0){for(let S=0;S<3;S++)M(v+S*.22,.3+S*.16,b,.34,.17,.32,16773091,u);M(v,.83,b,.29,.29,.29,c,d,!0)}else if(i===1){for(let S=0;S<4;S++)M(v+.18*Math.cos(S*3),.33+S*.34,b,.1,.1,.1,c,d,!0);for(let S=-1;S<=1;S++)M(v+S*.17,.25,b+.22,.08,.54,.08,l,p,!1,-S*.44)}else if(i===2){M(v,.38,b,.13,.83,.13,16766622,p),M(v,.79,b,.45,.28,.45,l,u);for(let S=-1;S<=1;S++)M(v+S*.19,.99-Math.abs(S)*.055,b,.056,.056,.056,c,u,!0)}else for(let S=-1;S<=1;S++)M(v+S*.2,.52,b,.16,.78-Math.abs(S)*.25,.16,S?l:c,n,!1,-S*.43)}for(const h of x.values()){const _=new vs(h[0].geometry,h[0].material,h.length);h.forEach((y,v)=>{y.updateMatrix(),_.setMatrixAt(v,y.matrix),t.remove(y)}),t.add(_)}}function zx(i,t,e,n){const[,s,r,o,a]=cr[i].colors,c=new mi(1,1),l=(u,f,p,d,x,M,m,h=c,_=0)=>{const y=e(t,u,f,p,d,x,M,m,h,m===o);y.rotation.z=_};l(0,1.62,0,.79,i===1?.55:.97,.74,i===1?a:s);for(const u of[-1,1])if(l(.32*u,1.72,.68,.105,.17,.085,o,n),i===4){l(u*.95,1.85,-.2,1,1.7,1,r,new De(1,.05,5,28),-u*.48);for(let f=0;f<4;f++)l(u*(1+f*.34),2.7-f*.44,-.2,.24,.55,.24,f%2?o:a,n,-u*.8)}else if(i===0){l(0,1.42,.85,.23,.26,.36,r,n);for(let f=0;f<5;f++)l(u*(.85+f*.21),1.7+f*.12,0,.24,.95-f*.08,.14,f%2?o:a,n,-u*.6)}else if(i===1)for(let f=0;f<4;f++)l(u*(.11+f*.18),.88,0,.055,.63+f*.025,.055,f%2?o:r,c,u*.16);else if(i===2){l(u*.65,2.65,0,.085,.84,.095,r,c,-u*.44);for(let f=0;f<3;f++)l(u*(.76+f*.23),2.54+f*.3,0,.065,.36,.065,o,n,-u*.72)}else{l(u*.6,1.12,0,.47,.98,.47,r,n,u*.55);for(let f=0;f<3;f++)l(u*f*.22,2.55,0,.16,.64-f*.1,.16,o,n,-u*f*.25)}}function ws(i,t,e,n,s){let r=7;for(const _ of i)r=r*31+_.charCodeAt(0)>>>0;const o=new Fe;t.add(o);const a=new te().setHSL(r%360/360,.83,.73),c=s.form;c&&a.lerp(new te(c.color),.72);const l=s.skin;l&&a.setHex({aegis:16760180,plume0:10481663,plume1:16755928,plume2:5832676,plume3:16759396,rose:16749254,aqua:6220543,star:11901439}[l]);const u=new _n({color:a,emissive:a,emissiveIntensity:.47,roughness:.18}),f=new Le({color:16770471}),p=new Le({color:1188675}),d=new Ke(1,14,10);function x(_,y,v,b,S,g,E,I=d){const w=new fe(I,_);return w.position.set(y,v,b),w.scale.set(S,g,E),o.add(w),w}if(i==="织夜"){const _=new De(.19,.009,5,24);for(const y of[-1,1])x(f,0,.06,-.085,1,1.45,1,_).rotation.z=.65*y;x(u,0,.31,0,.034,.062,.034,new ve)}x(u,0,0,0,.155,.142,.14);const M=[];for(const _ of[-1,1])x(p,_*.054,0,.13,.013,.023,.012),M.push(x(f,_*.182,.035,-.022,.111,.035,.046)),/狐|猫|兔|狗|鹿/.test(i)&&(x(u,_*.095,.128,0,.062,/兔/.test(i)?.225:.124,.055,new Pn(1,1,6)).rotation.z=-_*.24);x(f,0,.238,0,1,1,1,new De(.12,.009,6,26)).rotation.x=1.3;const m=new Fe;if(o.add(m),c){const _=new ve(1);for(let y=0;y<6;y++){const v=y*Math.PI/3;if(c.id==="wind"){const b=y%2?1:-1,S=Math.floor(y/2);x(u,b*(.26-S*.025),.1-S*.06,-.04,.165-S*.02,.028,.03,_).rotation.z=b*(.65-S*.32)}else{const b=c.id==="bloom",S=x(y%2?f:u,Math.cos(v)*.19,b?.22:Math.sin(v)*.24,b?Math.sin(v)*.19:-.08,.04,b?.074:.038,.035,_);m.add(S)}}c.id==="moon"&&m.add(x(f,0,0,-.08,1,1,1,new De(.24,.007,5,32))),s.master&&x(f,0,.36,0,.05,.085,.05,_)}if(l!=null&&l.startsWith("plume")||/霜铃兔|樱羽雀|潮汐鲸|枫灯狐/.test(i))for(const _ of[-1,1])for(let y=0;y<4;y++){const v=x(y===3?f:u,_*(.16+y*.034),.13-y*.042,-.09,.034,.15-y*.014,.035,new ve(1));v.rotation.z=-_*(.55+y*.24)}if(l==="aqua")for(const _ of[-1,1])for(let y=0;y<3;y++){const v=x(u,_*(.21+y*.017),.105-y*.065,-.06,.165,.036,.02);v.rotation.z=_*(.6-y*.33)}if(l==="rose")for(let _=0;_<8;_++){const y=_*Math.PI/4;x(_%2?f:u,Math.cos(y)*.15,.155,Math.sin(y)*.15,.048,.06,.038,new ve(1))}if(l==="star"){const _=x(u,0,-.09,0,1,1,1,new De(.235,.012,6,32));_.rotation.x=1.2;for(let y=-2;y<=2;y++)x(f,.075*y,-.18-.03*(2-Math.abs(y)),-.07,.025,.06,.025,new ve(1))}if(l==="aegis"){for(let _=-2;_<=2;_++)x(f,_*.067,.22+.024*(2-Math.abs(_)),.09,.044,.085,.035,new ve(1));x(u,0,.31,.11,.035,.07,.035,new ve(1))}if(n(o,a,1.24,0,.67),!e)return o;const h=e.register(o,i);return h.spirit=!0,(_,y,v,b,S,g=1)=>{const E=g*(innerWidth<620?.48:1.28);o.position.set(_.x+E*Math.cos(y)-2.15*Math.sin(y),_.y+.36+.09*Math.sin(v*2),_.z-E*Math.sin(y)-2.15*Math.cos(y)),b&&o.position.lerp(S,.22),u.emissiveIntensity=b?1.2+.4*Math.sin(v*7):.47,m.rotation[(c==null?void 0:c.id)==="moon"?"z":"y"]=v*.7,o.rotation.y=y-g*.22,M.forEach((I,w)=>I.rotation.z=(w?1:-1)*(.45+.53*Math.sin(v*6)))}}function kx({room:i,renderer:t,glow:e,sparks:n,keys:s,joy:r,reset:o,exit:a,chart:c,id:l,swap:u,hard:f,still:p,ping:d}){const x=ms(),M=cr[l],[m,h,_,y]=M.colors,v=f?Uf(Cn().saga.night.seed,l):ua(x.week+l*7919),b=ps();!f&&l===4&&v.strikes.push((v.strikes[1]+1)%3,(v.strikes[0]+2)%3);let S=Mn(Nt=>{const Bt=If(Nt);return lu(Nt)||Bt})||Cn(),g=tr(S),E=f?S.saga.night.rooms[l]:fa(S,x.week,l);const I=[...new Set([...f?["织夜"]:[],...ur(b),...Object.keys(b.friends).filter(Nt=>mn(Nt,b).unlocked)])],w=new fr,D=new pn(68,innerWidth/innerHeight,.04,125);w.background=new te(m),w.fog=new Ts(m,.035),w.add(new dr(16772351,9924257,1.8));const F=new bs(16770732,2.3);F.position.set(-8,14,6),w.add(F);const C=n(w,innerWidth<900?480:980,44,20,y,.18),G=Nt=>new K((Nt%je-2.5)*4,0,(Math.floor(Nt/je)-2.5)*4),z=Nt=>Math.floor((Nt.z+12)/4)*je+Math.floor((Nt.x+12)/4),B=new an(1,1,1),k=new ve(1),X=new Map;function P(Nt,Bt,jt,ce,ie,Ae,Qe,un,re=B,be=!1){const we=un+":"+be;X.has(we)||X.set(we,be?new Le({color:un}):new _n({color:un,flatShading:!0}));const A=new fe(re,X.get(we));return Nt.add(A),A.position.set(Bt,jt,ce),A.scale.set(ie,Ae,Qe),A}P(w,0,-1,0,19,1.9,19,3289173,new Oe(1,.77,1,18)),P(w,0,-.23,0,18,.3,18,h,new Oe(1,1,1,18)),P(w,0,-2.5,0,120,.1,120,1656427);const Z=P(w,-10,11,-27,3,3,3,16770988,new Ke(1,24,16),!0);e(Z,16767634,4,0,.6),Bx(l,w,P,k,B);const dt=P(w,0,-2.42,0,22,22,22,y,new De(1,.001,4,64),!0);dt.rotation.x=Math.PI/2;const _t=[],bt=[];function nt(Nt,Bt,jt){const ce=jt?4.22:.28,ie=jt?.28:4.22;_t.push([Nt,Bt,ce/2+.235,ie/2+.235]),bt.push(P(w,Nt,.61,Bt,ce,1.22,ie,h),P(w,Nt,1.25,Bt,ce+.04,.09,ie+.04,_),P(w,Nt,.96,Bt,ce+.02,.038,ie+.02,y,B,!0))}for(let Nt=0;Nt<je*je;Nt++){const{x:Bt,z:jt}=G(Nt);bt.push(P(w,Bt,-.09,jt,3.98,.18,3.98,Nt%2?h:m));for(const ce of v.links[Nt]){const ie=G(ce).sub(G(Nt)).normalize();for(let Ae=0;Ae<3;Ae++){const Qe=.7+Ae*.48;bt.push(P(w,Bt+ie.x*Qe,.012,jt+ie.z*Qe,.13,.018,.13,9156794))}}if(Nt%3===1){const ce=P(w,Bt-1.6,.45,jt-1.6,.08,.36,.08,16768902,k,!0);e(ce,16756050,7,0,.52)}v.links[Nt].includes(Nt+1)||nt(Bt+2,jt,!1),v.links[Nt].includes(Nt+je)||nt(Bt,jt+2,!0),Nt%je===0&&nt(Bt-2,jt,!1),Nt<je&&nt(Bt,jt-2,!0),bt.push(P(w,Bt-2,.8,jt-2,.48,1.65,.48,3748703),P(w,Bt-2,1.84,jt-2,.16,.29,.16,y,k,!0))}for(const Nt of X.values()){const Bt=bt.filter(ce=>ce.material===Nt);if(!Bt.length)continue;const jt=new vs(Bt[0].geometry,Nt,Bt.length);Bt.forEach((ce,ie)=>{ce.updateMatrix(),jt.setMatrixAt(ie,ce.matrix),w.remove(ce)}),w.add(jt)}const lt=Nt=>{const Bt=new Fe;return Bt.position.copy(G(Nt)),w.add(Bt),Bt},Tt=v.locks.map(Nt=>{const Bt=lt(Nt);P(Bt,0,.22,0,.72,.44,.72,4338519,new Oe(1,1,1,8));const jt=P(Bt,0,1.1,0,.44,.65,.44,16759410,k,!0);return e(Bt,16760420,3,1,.85),jt}),$=lt(v.secret);P($,0,.36,0,1.36,.72,.87,11687235);for(const Nt of[-.48,.48])P($,Nt,.4,0,.12,.86,.99,16762717);P($,0,.85,0,1.45,.18,.96,16702322),e($,16761960,3,1,.8);const it=lt(v.guardian);zx(l,it,P,k),e(it,y,5,1.5,.6);const V=G(fs),pt=new Fe;w.add(pt),P(pt,0,.45,0,.24,.39,.24,16772004,k,!0),e(pt,16762209,1.15,.47,.76);const Y=new Zu(16763522,5,6);Y.position.y=1.55,pt.add(Y);const Q=n(w,400,17,3,16768392,.14),gt=new Map;let xt,At,ct,Lt=0,Et=.4,Dt=performance.now(),Pt=[],yt=-1,st=-1,ft="",U=0,Wt=!1,Vt=!1,zt=!1,Ct=0;const ee=[...v.lamps],Kt=ee.map((Nt,Bt)=>Fx(l,Nt+Bt));let qt,N,T=0;const ut=[],Rt=n(w,100,1.6,2,y,.28);Rt.visible=!1;const et=document.createElement("div");et.id="ruins",i.append(et),i.classList.add("islandWalk","inRuins");const at=(Nt,Bt,jt,ce)=>{const ie=document.createElement(Bt);return ie.textContent=jt,ce&&(ie.onclick=ce),Nt.append(ie),ie},H=at(et,"div","");H.className="rBar",at(H,"button",R("回馆","Exit"),a),at(H,"button",R("海图","Chart"),c);const W=at(H,"button",R("换岛","Islands"),()=>u((l+1)%(f?Math.min(5,Ui(S)+1):g.every(Boolean)?5:4)));function q(){ft="saga",o(),Pt=[],ae()}const ot=at(H,"button","",q);ot.id="sagaOpen",W.id="swapIsland";const vt=at(H,"button","",()=>f?q():Ut((I.indexOf(xt)+1)%I.length)),L=at(et,"canvas","");L.width=L.height=264,L.id="rMap";const j=L.getContext("2d"),O=at(et,"div","");O.className="rPanel";const J=at(O,"strong",""),ht=at(O,"div",""),wt=at(O,"div","");ht.setAttribute("aria-live","polite");const Ot=at(et,"output","");Ot.hidden=!0;function rt(Nt,Bt,jt){const ce=at(wt,"button",Bt,jt);return ce.dataset.ruin=Nt,ce}function Ut(Nt){if(xt=I[Nt],N&&(N.visible=!1),qt=f?I[1]:I.length>1?I[(Nt+1)%I.length]:null,qt&&!gt.has(qt)){const Bt=ws(qt,w,null,e,mn(qt,b));Bt.scale.setScalar(2),gt.set(qt,Bt)}if(N=gt.get(qt),N&&(N.visible=!0),ct=zl(xt||""),At&&At!==N&&(At.visible=!1),!gt.has(xt)){const Bt=xt?ws(xt,w,null,e,mn(xt,b)):new Fe;xt||(w.add(Bt),e(Bt,y,1,0,1)),Bt.scale.setScalar(2),gt.set(xt,Bt)}At=gt.get(xt),At.visible=!0,vt.textContent=(xt?ye(xt):R("萤火","Firefly"))+" · "+{ward:R("守护","Shield"),track:R("寻宝","Scout"),insight:R("解锁","Insight"),swift:R("疾行","Dash")}[ct]+(I.length>1?" ↻":""),qt&&(vt.textContent=ye(xt)+" × "+ye(qt)+" ↻"),vt.disabled=!f&&I.length<2,f&&(vt.textContent=ye("织夜")+" ✦ "+Ui(S)+"/5"),(ct==="track"||ln())&&(Vt=!0),ft==="boss"&&ct!=="ward"&&(Wt=!1),Ft(),ae()}function Ft(){j.fillStyle="#071533e6",j.fillRect(0,0,264,264),j.strokeStyle="#a1bde2",j.lineWidth=4;for(const[Bt,jt,ce,ie]of _t)j.beginPath(),j.moveTo(132+10*(Bt-(ce>ie?2:0)),132+10*(jt-(ce<ie?2:0))),j.lineTo(132+10*(Bt+(ce>ie?2:0)),132+10*(jt+(ce<ie?2:0))),j.stroke();j.lineWidth=3,j.strokeStyle="#91ffe7",j.beginPath(),j.moveTo(132+V.x*10,132+V.z*10);for(const Bt of Pt)j.lineTo(132+Bt.x*10,132+Bt.z*10);j.stroke();function Nt(Bt,jt,ce){const ie=G(Bt);j.fillStyle=ce,j.font="bold 28px system-ui",j.textAlign="center",j.fillText(jt,132+ie.x*10,142+ie.z*10)}v.locks.forEach((Bt,jt)=>Nt(Bt,E.lit.includes(jt)?"✓":String(jt+1),"#ffdd87")),Nt(v.guardian,"♛","#ff97ca"),(Vt||E.chest)&&Nt(v.secret,"◆","#9bfdea"),j.save(),j.translate(132+V.x*10,132+V.z*10),j.rotate(-Lt),j.fillStyle="white",j.beginPath(),j.moveTo(0,-12),j.lineTo(-9,10),j.lineTo(9,10),j.fill(),j.restore()}const It=Nt=>{ft||zt||(Pt=[G(z(V)),...v.path(z(V),Nt).map(G)],ae(),Ft())};L.onclick=Nt=>{const Bt=L.getBoundingClientRect(),jt=ce=>Math.max(0,Math.min(5,Math.floor((ce*26.4-1.2)/4)));It(jt((Nt.clientX-Bt.left)/Bt.width)+6*jt((Nt.clientY-Bt.top)/Bt.height))};function Zt(Nt){const Bt=Mn(jt=>f?Ff(jt,l,Nt):Df(jt,x.week,Nt,Date.now(),l));return Bt?(S=Bt,g=tr(Bt),E=f?Bt.saga.night.rooms[l]:fa(Bt,x.week,l),d(880),Ft(),!0):(ae(R("请重新进岛，检查存档或活动时间。","Re-enter and check storage or the week.")),!1)}const se=M.signs;function Ce(Nt){return performance.now()<T&&ut.includes(Nt)}let he=0,He=!1;function ln(){return xt==="织夜"||qt==="织夜"}function cn(){ft="boss",U=0,he=Ui(S)>=4?2:1,Wt=f?+(Ui(S)>=2)+ +(E.choice==="guard"):ct==="ward"||performance.now()<T||ln()&&Ui(S)>=2,o(),Pt=[],ae()}function ae(Nt=""){var un;if(wt.replaceChildren(),O.scrollTop=0,$.visible=!E.chest&&(Vt||st===v.secret),it.visible=!E.won,Tt.forEach((re,be)=>{re.visible=!E.lit.includes(be)}),vt.disabled=!f&&I.length<2||ft==="boss",O.classList.toggle("expanded",!!ft),zt){J.textContent=R("新一周已开启","A new week begins"),ht.textContent=R("回馆后重新登岛。","Exit and re-enter.");return}const Bt=g.filter(Boolean).length;ot.disabled=ft==="boss",ot.textContent=R("主线 ","Saga ")+Bt+"/4";const jt=S.saga||{};function ce(){He=!1,ft="choice",ae()}const ie=Ui(S),Ae=f?Bf[E.event]:null;f&&(vt.textContent=ye("织夜")+" ✦ "+ie+"/5"),f&&(ot.textContent=R("夜巡 ","NG+ ")+ie+"/5");function Qe(){uu(jt)&&rt("dawn",R("✦ 真结局","✦ True ending"),()=>{if(!jt.dawn){const re=Mn(Of);if(!re)return ae(R("请重新进岛","Please re-enter"));S=re}ft="dawn",ae()}),jt.reward&&rt("night",R("二周目 · 织夜","NG+ · Nightweaver")+" "+ie+"/5",()=>{if(!jt.night){const re=Mn(Nf);if(!re)return ae(R("请重新进岛","Please re-enter"));S=re}u(Math.min(ie,4),!0)})}if(ft==="dawn")J.textContent=R("真结局 · 天亮以后","True ending · After sunrise"),ht.textContent=R("四条时间线在海边相遇。你认出一直替自己守夜的，是每一个不肯忘记伙伴的你。织夜吹熄星灯，第一次陪你看见了日出。获得传说家具「晨曦之心」。","Four timelines meet on the shore. The keeper in each was you, refusing to forget a friend. Nightweaver blows out the lamp. For the first time you share a sunrise. Legendary dawn heart unlocked.");else if(f&&ft==="saga")J.textContent=R("织夜 · 夜巡","Nightweaver · Night watch")+" "+ie+"/5",ht.textContent=R("依次攻克五岛，手动解开机关。织夜能追踪暗箱，每战可预知一次。胜两岛增加护盾，四岛可预知两次，五岛获得传说织星仪。","Clear five islands in order. Solve seals by hand. Nightweaver tracks caches and reveals one move per duel. Win twice for a shield, four times for two reveals and five for the legendary star loom."),rt("normal",R("返回一周目","Normal mode"),()=>u(0,!1)),rt("resume",R("继续夜巡","Continue NG+"),()=>u(Math.min(ie,4),!0));else if(ft==="event"){J.textContent=R(Ae[0],Ae[1]),ht.textContent=R(Ae[2],Ae[3]);for(const[re,be]of[["listen",R("倾听 · 秘闻","Listen · Lore")],["guard",R("封印 · 护盾","Seal · Shield")]])rt(re,be,()=>{Zt(re)&&(ft="echo",ae())})}else if(ft==="echo")J.textContent=R(Ae[0],Ae[1]),ht.textContent=E.choice==="listen"?R(Ae[4],Ae[5]):R("织夜将回声织成一层护盾。","Nightweaver turns the echo into a shield."),rt("fight",R("开始挑战","Begin duel"),cn);else if(ft==="saga")Qe(),J.textContent=R("消失的第五岛","The lost fifth island")+" · "+Bt+"/4",ht.textContent=Bt===4?R("四枚信物拼成星门。去永夜星环唤醒织夜。","Four seals form a gate. Wake Nightweaver in Midnight Halo."):R("四岛曾共守一场梦。战胜各岛守护者，找回四枚永久信物。","Four islands shared one dream. Defeat their guardians to recover four permanent seals."),ca.forEach(([re,be,we,A],tt)=>{rt("chapter"+tt,(g[tt]?"✦ ":"◇ ")+R(...cr[tt].name)+" · "+R(re,be),()=>{g[tt]?ht.textContent=R(we,A):l!==tt?u(tt):(ft="",ae())})}),Bt===4&&l!==4&&rt("portal",R("进入永夜星环","Enter Midnight Halo"),()=>u(4)),jt.victory&&rt("replay",R("重选结局","Revisit ending")+" "+(((un=jt.endings)==null?void 0:un.length)||0)+"/4",ce);else if(ft==="choice"){const re=He?0:[xt,qt].filter(Boolean).reduce((be,we)=>{var A,tt;return be+mn(we,b).score+(((tt=(A=S.life)==null?void 0:A.thanks)==null?void 0:tt[we])||0)},0);J.textContent=R("织夜 · 谁来守梦？","Nightweaver · Who will watch?"),ht.textContent=Nt||R("队伍羁绊 "+re+" · 一起经历梦境或完成心愿，满 5 点伙伴就会参与抉择。","Party bond "+re+" · Share dreams or grant wishes. At 5 points your friends join the decision."),!He&&re>=5&&rt("solo",R("独自决定","Decide alone"),()=>{He=!0,ae()}),[R("接过星灯","Take the lamp"),R("放归旧梦","Free the dreams")].forEach((be,we)=>rt("path"+we,be,()=>{const A=Mn(tt=>Cf(tt,we,re));if(!A)return ae(R("存档失败，请重试","Could not save. Retry."));S=A,ft="ending",d(1175),ae()}))}else if(ft==="ending"){const[re,be,we,A]=Rf[jt.last];J.textContent=R(re,be)+" · "+jt.endings.length+"/4",ht.textContent=R(we,A)+R(" 首通：传说伙伴织夜、300 月币。每个新结局赠 10 星砂。"," First clear: legendary Nightweaver and 300 coins. Each new ending grants 10 dust."),Qe(),rt("replay",R("重选结局","Revisit ending"),ce)}else if(ft==="lock"&&l){const re=Kt[yt],[be,we,A]=re.view();J.textContent=be,ht.textContent=we,A.forEach((tt,St)=>rt("lamp"+St,tt,()=>{d(380+St*50),re.press(St)&&Zt(yt)&&(ft=""),ae()})),!f&&(ct==="insight"||Ce("insight"))&&rt("solve",R("星灵解锁","Unlock"),()=>{Zt(yt)&&(ft="",ae())})}else if(ft==="lock")J.textContent=R("共鸣机关 · ","Resonance · ")+ee[yt].toString(2).padStart(4,"0").split("").reverse().map(re=>re==="1"?"●":"○").join(" "),ht.textContent=R("点击会翻转自身和相邻灯。让四盏灯全亮。","Flip a lamp and its neighbors. Light all four."),Lf.forEach((re,be)=>rt("lamp"+be,String(be+1),()=>{ee[yt]^=re,d(430+be*85),ee[yt]===15&&Zt(yt)?(ft="",ae(R("机关解开了！","Seal released!"))):ae()})),!f&&(ct==="insight"||Ce("insight"))&&rt("solve",R("星灵解锁","Unlock"),()=>{Zt(yt)&&(ft="",ae())});else if(ft==="boss"){J.textContent=R(...M.boss)+" · "+(U+1)+"/"+v.strikes.length+"　"+se[v.strikes[U]]+(Wt?" ♡":"");const re=[R("☀ 克 ☾，☾ 克 ✦，✦ 克 ☀","☀ beats ☾, ☾ beats ✦, ✦ beats ☀"),R("模仿水母的潮汐符号。","Match the medusa’s sign."),R("跟随下一季：♧ → ✿ → ☀ → ♧","Next season: ♧ → ✿ → ☀ → ♧"),U%2?R("退一格：❄ ← ♢ ← ✦ ← ❄","Step back in ❄ → ♢ → ✦ → ❄"):R("镜像：选择相同符号。","Mirror the same sign.")];ht.textContent=(Nt||"")+" "+(l===4?[re[0],R("选择相同符号","Match the sign"),R("下一符号：☀ → ☾ → ✦ → ☀","Next: ☀ → ☾ → ✦ → ☀")][U%3]:re[l]);const be=f?(v.strikes[U]+kl(E,U))%3:Ox(l,v.strikes[U],U);if(f){const we=[R("同符号","Match"),R("向右一格","Next"),R("向左一格","Previous")];ht.textContent=(Nt||"")+" "+we[kl(E,U)]+" · "+se.join(" → ")+" → "+se[0]}se.forEach((we,A)=>rt("counter"+A,we,()=>{if(A===be){if(U===v.strikes.length-1){Zt("won")&&(ft="story",ae());return}U++,d(650),ae()}else Wt?(Wt=Number(Wt)-1,ae(R("伙伴替你挡住了反击！","Your friend blocked the strike!"))):(U=0,ae(R("重新挑战。","Retry.")))})),ln()&&he&&rt("reveal",R("织夜预知","Foresight")+" ×"+he,()=>{he--,ae(R("选 ","Pick ")+se[be]+" · ")})}else if(ft==="story"&&f)J.textContent=R("夜巡胜利","Night watch")+" · "+ie+"/5",ht.textContent=R("获得 100 月币。","100 coins earned. ")+(E.choice==="listen"||E.chest?R(Ae[4],Ae[5]):R("开启暗箱可找回秘闻。","Open the cache for lost lore."))+(l===4?R(" 传说织星仪已送到家园。"," Legendary star loom delivered."):ie===2?R(" 织夜领悟星盾。"," Star shield unlocked."):ie===4?R(" 预知次数升至两次。"," Two reveals unlocked."):""),l<4?rt("advance",R("下一岛","Next island"),()=>u(l+1)):rt("normal",R("返回一周目","Normal mode"),()=>u(0,!1));else if(ft==="story")if(J.textContent=R("守护者的誓言","The keeper’s oath"),ht.textContent=(E.chest?R(...M.story)+" ✦ "+R(...Jn["totem"+l]):R("「我在等一把钥匙。」去迷宫尽头的岔路找隐藏宝箱。","“I await a key.” Search a dead end for a hidden chest."))+R(" 已获守望星冠和 60 月币。"," Keeper crown and 60 coins earned."),l===4)rt("decide",R("决定织夜的命运","Decide their fate"),ce);else{const[re,be,we,A]=ca[l];J.textContent="✦ "+R(re,be)+" · "+Bt+"/4",ht.textContent=R(we,A)+" "+ht.textContent,rt("next",Bt===4?R("进入永夜星环","Enter Midnight Halo"):R("下一枚信物","Next seal"),()=>u(Bt===4?4:g.indexOf(!1)))}else{const re=v.locks.indexOf(st),be=v.locks.find((we,A)=>!E.lit.includes(A))??v.guardian;J.textContent=R(...M.name)+" · "+R("机关 ","Seals ")+E.lit.length+"/2",ht.textContent=Nt||(Pt.length?R("正在寻路，移动可中断","Following trail. Move to stop."):R("拖动环顾，点地图行走。","Drag to look. Tap map to walk.")),st===v.secret&&!E.chest?rt("cache",R("开启暗箱","Open cache"),()=>{Zt("chest")&&(ft=E.won?"story":"",ae(f?R("星砂 ×15","15 dust"):R("古钥匙、星砂 ×5 和秘钥座！","Key, 5 dust and a key shrine!")))}):re>=0&&!E.lit.includes(re)?rt("lock",R("解机关","Puzzle"),()=>{yt=re,ft="lock",o(),Pt=[],ae()}):st===v.guardian&&E.lit.length===2&&!E.won?rt("duel",R("挑战守护者","Challenge"),()=>{f&&!E.choice?(ft="event",o(),Pt=[],ae()):cn()}):E.won?rt("story",R("重读誓言","Story"),()=>{ft="story",ae()}):rt("guide",be===v.guardian?R("去守护者","Guardian"):R("去机关","Find seal"),()=>It(be)),!E.chest&&st!==v.secret&&rt("seek",R("寻宝","Treasure"),()=>{if(ln()||ct==="track"||Ce("track"))It(v.secret);else{const we=G(v.secret),A=(we.z<0?R("北","north"):R("南","south"))+(we.x<0?R("西","west"):R("东","east"));ht.textContent=R("暗箱藏在"+(we.x<0?"西":"东")+(we.z<0?"北":"南")+"方的岔路尽头。","Search the "+A+" dead ends.")}})}if(!f&&qt&&!E.won&&!ft&&!zt){const re=[ct,zl(qt)],be=re.includes("track")?R("双星寻宝","Twin trail"):re.includes("insight")?R("共鸣解锁","Twin key"):R("星盾疾行","Star rush"),we=rt("combo",be,()=>{ut.splice(0,2,...re),T=performance.now()+15e3,re.includes("track")&&(Vt=!0),d(1046),Ft(),ae(R("合击 15 秒，疾行和护盾","15s dash + shield")+(re.includes("insight")?R("、解锁"," + unlock"):""))});we.disabled=performance.now()<T}ft&&rt("close","×",()=>{ft="",ae()})}st=fs,Ut(0);const qe=(Nt,Bt)=>!_t.some(([jt,ce,ie,Ae])=>Math.abs(Nt-jt)<ie&&Math.abs(Bt-ce)<Ae),We=new K;let vn=0,Vn=0;return{start(){},finish(){},tap(){},move(Nt,Bt,jt){ft||(Lt-=Bt*.006,Et=_s.clamp(Et+jt*.005,.25,1.18))},frame(Nt){const Bt=Math.max(0,Math.min(.075,(Nt-Dt)/1e3));if(Dt=Nt,Nt>Ct&&(Ct=Nt+1500,!f&&!zt&&ms().week!==x.week&&(zt=!0,ft="",Pt=[],ae())),ft&&innerWidth<900&&Nt-Vn<50)return;if(Vn=Nt,!ft&&!zt){const ie=r.x+Number(s.has("KeyD"))-Number(s.has("KeyA")),Ae=r.y+Number(s.has("KeyS"))-Number(s.has("KeyW"));Lt+=Bt*2*(Number(s.has("ArrowLeft"))-Number(s.has("ArrowRight")));const Qe=Nt<T?10:ct==="swift"?7:4.6;if(ie||Ae)Pt=[],We.set(ie*Math.cos(Lt)+Ae*Math.sin(Lt),0,Ae*Math.cos(Lt)-ie*Math.sin(Lt)).clampLength(0,1).multiplyScalar(Bt*Qe),qe(V.x+We.x,V.z)&&(V.x+=We.x),qe(V.x,V.z+We.z)&&(V.z+=We.z);else if(Pt.length){const un=Pt[0],re=V.distanceTo(un);V.lerp(un,p||re<.04?1:Math.min(1,Bt*Qe/re)),V.distanceTo(un)<.03&&(Pt.shift(),Pt.length||ae())}z(V)!==st&&(st=z(V),ae())}if(pt.position.copy(V),At.position.set(V.x+.52*Math.cos(Lt),.94+(p?0:.13*Math.sin(Nt*.003)),V.z-.52*Math.sin(Lt)),At.rotation.y=Lt,N&&(N.position.set(V.x-.56*Math.cos(Lt),.88+(p?0:.1*Math.cos(Nt*.004)),V.z+.56*Math.sin(Lt)),N.rotation.y=Lt),Rt.visible=Nt<T,p||(Rt.rotation.y=Nt*.004),Ot.hidden=!Rt.visible,Rt.visible){const ie="✦ "+Math.ceil((T-Nt)/1e3)+"s";Ot.textContent!==ie&&(Ot.textContent=ie)}Rt.position.copy(V),T&&Nt>=T&&(T=0,ae()),it.rotation.y=Math.atan2(V.x-it.position.x,V.z-it.position.z);const jt=innerHeight>innerWidth?8.2:7.5,ce=Math.cos(Et)*jt;if(D.aspect!==innerWidth/innerHeight&&(D.aspect=innerWidth/innerHeight,D.updateProjectionMatrix()),D.position.set(V.x+ce*Math.sin(Lt),1.15+Math.sin(Et)*jt,V.z+ce*Math.cos(Lt)),["boss","event","echo"].includes(ft)){const{x:ie,z:Ae}=it.position,Qe=Math.atan2(-ie,-Ae);it.rotation.y=Qe;const un=D.aspect<1?6.8:4.6;D.position.set(ie+Math.sin(Qe)*un,4.5,Ae+Math.cos(Qe)*un),D.lookAt(ie,D.aspect<1?1.35:.55,Ae)}else D.lookAt(V.x,.62,V.z);p||(Q.rotation.y=Nt*7e-5),p||(C.rotation.y=Nt*25e-6,it.position.y=.2*Math.sin(Nt*.002),Tt.forEach(ie=>ie.rotation.y=Nt*.001)),!ft&&Nt-vn>(innerWidth<900?110:75)&&(Ft(),vn=Nt),t.render(w,D)},dispose(){i.classList.remove("islandWalk","inRuins"),et.remove(),w.traverse(Nt=>{var Bt,jt;Nt.isInstancedMesh&&Nt.dispose(),(Bt=Nt.geometry)==null||Bt.dispose(),(jt=Nt.material)==null||jt.dispose()})}}}function Gx({room:i,chart:t,renderer:e,glow:n,sparks:s,keys:r,exit:o,still:a,ping:c}){const l=ms(),u=il[l.season],f=u[6],p=["☾","✦","◇","☀"];let d=_o(Cn(),l.week);const x=ps(),M=ur(x)[0]||Object.keys(x.friends).find(yt=>mn(yt,x).unlocked),m=M?ye(M):R("引路萤火","Firefly"),h=new fr,_=new Cl(-7,7,7,-7,.1,80);_.position.set(0,15,13),_.lookAt(0,0,0);const y=new Fe;h.add(y,new dr(16772863,5461126,2.1));const v=new bs(16772305,2.2);v.position.set(-6,10,4),h.add(v);const b=s(h,360,10,6,f,.18),S=[R("从左往右 ","Left to right "),R("从右往左 ","Right to left "),R("先两端后中间 ","Outer pair first "),R("先中间后两端 ","Inner pair first ")],g=[[0,1,2,3],[3,2,1,0],[0,3,1,2],[1,2,0,3]][l.pattern],E=[];g.forEach((yt,st)=>E[yt]=l.order[st]);function I(yt,st,ft,U,Wt,Vt=!1){const zt=new fe(yt,Vt?new Le({color:st}):new _n({color:st,flatShading:!0}));return y.add(zt),zt.position.set(ft,U,Wt),zt}const w=(yt,st,ft,U,Wt,Vt)=>I(new Oe(yt,yt*.91,st,12),Vt,ft,U,Wt);w(5.35,1.4,0,-.96,0,3421273);const D=w(5.2,.36,0,-.33,0,u[7]);w(5.12,.04,0,-.54,0,f);for(let yt=0;yt<3;yt++){const st=I(new De(5.6+yt*.55,.016,4,72),yt===0?f:5462158,0,-1.15,0,!0);st.rotation.x=Math.PI/2}for(let yt=0;yt<26;yt++){const st=yt*2.4+l.angle,ft=4.7+yt%4*.12,U=ft*Math.sin(st),Wt=ft*Math.cos(st);yt%4===0?(w(.08,.7,U,.18,Wt,5519705),I(l.season===0?new Pn(.5,1.35,6):new mi(.49,0),f,U,.83,Wt)):I(new ve(.16+yt%3*.06),yt%3?u[7]:f,U,.04,Wt).scale.y=1+yt%4*.5}const F=M?ws(M,h,null,n,mn(M,x)):new Fe;M||(h.add(F),n(F,16768902,1,0,1)),F.scale.setScalar(2.3),F.position.set(0,.8,1.35);const C=new Fe;h.add(C);const G=new fe(new Ke(.19,14,10),new Le({color:16772546}));C.add(G),n(C,16760156,1.4,0,.94),C.position.set(0,.34,1.5);const z=document.createElement("div");z.id="voyage",i.append(z);const B=(yt,st,ft,U)=>{const Wt=document.createElement(st);return Wt.textContent=ft,U&&(Wt.onclick=U),yt.append(Wt),Wt},k=B(z,"div","");k.className="vTop",B(k,"strong",R(u[0],u[1])+" · "+R("至 ","Until ")+l.end),B(k,"button",R("迷宫","Maze"),t),B(k,"button",R("回馆","Exit"),o);const X=B(z,"div","");X.className="vInfo";const P=B(X,"strong",""),Z=B(X,"div","");Z.setAttribute("aria-live","polite");const dt=B(X,"div",""),_t=B(dt,"button",m+" · "+R("引路","Guide"),At),bt=B(dt,"button","",()=>{const yt=[4,5,6].find(st=>!d.petals.includes(st));yt&&xt(yt)}),nt=new Map;I(new an(1.25,.67,.85),12086321,0,.2,0);const lt=I(new an(1.32,.18,.93),16767618,0,.61,0,!0);for(const yt of[-.46,.46])I(new an(.11,.86,.98),16761187,yt,.28,0);I(new an(.28,.31,.15),16765569,0,.35,.44,!0),I(new ve(.113),f,0,.35,.55,!0);for(let yt=0;yt<2;yt++){const st=I(new De(1.16+yt*.22,.022,4,48),f,0,-.11,0,!0);st.rotation.x=Math.PI/2}const Tt=[];let $=null,it=null,V=0,pt=performance.now(),Y=0,Q=!1;function gt(yt,st,ft,U){const Wt=new K(st,.34,ft),Vt=B(z,"button",U,()=>xt(yt));Vt.className="vMark",Vt.dataset.rune=yt;const zt=I(new ve(yt<4?.43:.24),yt<4?16768420:f,st,.52,ft,!0);n(zt,f,1.5,0,.65),nt.set(yt,{pos:Wt,b:Vt,stone:zt})}for(let yt=0;yt<4;yt++){const st=yt*Math.PI/2+l.angle,ft=3.4*Math.cos(st),U=3.4*Math.sin(st);w(.76,.4,ft,.02,U,4340325),w(.64,.07,ft,.25,U,f),gt(l.layout[yt],ft,U,p[l.layout[yt]]);const Wt=I(new an(1.65,.04,.085),f,ft*.58,-.085,U*.58,!0);Wt.rotation.y=-st,Tt[l.layout[yt]]=Wt;for(const Vt of[-.32,.32]){const zt=I(new an(.32,.055,.28),9999799,ft*.58+Vt*Math.cos(st),-.09,U*.58+Vt*Math.sin(st));zt.rotation.y=-st}}for(let yt=0;yt<3;yt++){const st=(yt+l.week%4+.5)*Math.PI/2+l.angle;gt(yt+4,3.35*Math.cos(st),3.35*Math.sin(st),u[8])}gt("chest",0,0,"✧");function xt(yt){Q||(d.chest&&yt<4&&V&&(V=0,ct()),it=yt,$=nt.get(yt).pos.clone())}function At(){if(!Q){if(d.chest&&d.echo<5){V=performance.now()+4e3,ct();return}d.chest||xt(d.lit===4?"chest":l.order[d.lit])}}function ct(yt=""){const st=d.chest&&d.echo<5;D.material.color.setHex(st?5320819:u[7]),b.material.color.setHex(st?16761087:f),h.background=new te(st?2298946:664647);for(const[U,{b:Wt,stone:Vt}]of nt){Wt.hidden=U==="chest"?d.lit!==4||d.chest:U>=4?d.petals.includes(U):d.echo===5,Vt.visible=!Wt.hidden&&U!=="chest";const zt=typeof U=="number"&&U<4&&!d.chest&&l.order.slice(0,d.lit).includes(U);U<4&&Tt[U].material.color.setHex((st?l.echo.slice(0,d.echo).includes(U):zt||d.chest)?16771729:3222614),Wt.classList.toggle("lit",zt),Wt.disabled=zt||Q}lt.rotation.x=d.chest?-1:0,lt.position.y=d.chest?.93:.61,_t.hidden=d.echo===5,_t.textContent=st?R("重看星序","Reveal code"):m+" · "+R("引路","Guide"),bt.textContent=u[8]+" "+d.petals.length+"/3 · "+ye(u[2]),bt.disabled=d.petals.length===3;const ft=st?l.echo:E;P.textContent=d.echo===5?R("秘境通过 · ","Vault cleared · ")+R(u[4],u[5]):st?R("回声秘境 ","Echo vault ")+d.echo+"/5　"+ft.map((U,Wt)=>V>performance.now()||Wt<d.echo?p[U]:"·").join(" "):d.lit===4?R("✧ 打开中央宝箱","✧ Open the chest"):S[l.pattern]+ft.map(U=>p[U]).join(" "),Z.textContent=yt||(st?R("记住星序后依次点亮，解锁限定外观。","Repeat the code to unlock a look."):d.echo===5?R("在伙伴收藏册换装。","Equip in Collections → Friends."):R("按线索点石碑，收集三枚季节印记。","Tap runes in order. Gather 3 seasonal seals."))}function Lt(yt){const st=Mn(U=>Pf(U,l.week,yt));if(!st){ct(R("进度已变化，请返回重进或检查存储。","Reopen the island or check storage."));return}d=st.voyage;let ft="";yt==="chest"?(V=performance.now()+4800,ft="✦ "+R(...Jn["beacon"+l.season])+R(" +20 月币 · 记住星序！"," +20 coins · Memorize!")):yt>=4?ft=d.petals.length===3?ye(u[2])+R(" 已入住！ +3 星砂"," joined! +3 dust"):R("季节印记 +1","Seasonal seal +1"):d.echo===5?ft=R("外观已解锁 · 35 月币","Look unlocked · 35 coins"):(d.chest?d.echo:d.lit)===0&&(ft=R("顺序不对，重新开始。","Wrong rune. Start again.")),c(ft?520:760),ct(ft)}function Et(){const yt=innerWidth>innerHeight*1.4,st=Math.min(innerWidth*(yt?.6:.96),innerHeight-(yt?40:212)),ft=Math.max(7,st/10.7),U=yt?innerWidth*.32:innerWidth*.5,Wt=yt?innerHeight*.52:(innerHeight-60)*.5;_.left=-U/ft,_.right=(innerWidth-U)/ft,_.top=Wt/ft,_.bottom=-(innerHeight-Wt)/ft,_.updateProjectionMatrix(),_.updateMatrixWorld();for(const{pos:Vt,b:zt}of nt.values()){const Ct=Vt.clone().project(_);zt.style.left=(Ct.x+1)*50+"%",zt.style.top=(1-Ct.y)*50+"%"}}Et(),d.chest&&d.echo<5&&(V=performance.now()+4e3),ct(),window.addEventListener("resize",Et);const Dt=new Ll,Pt=new Fn(new K(0,1,0),-.34);return{start(){},move(){},finish(){},tap(yt){Dt.setFromCamera(new Ht(yt.clientX/innerWidth*2-1,1-yt.clientY/innerHeight*2),_);const st=Dt.ray.intersectPlane(Pt,new K);st&&Math.hypot(st.x,st.z)<5&&(it=null,$=st)},frame(yt){const st=Math.max(0,Math.min(.08,(yt-pt)/1e3));pt=yt,yt>Y&&(Y=yt+1500,!Q&&ms().week!==l.week&&(Q=!0,V=0,$=null,ct(R("新岛已开放，请回馆重新出发。","A new island awaits. Exit and re-enter.")),_t.disabled=bt.disabled=!0)),V&&yt>=V&&(V=0,d.echo<5&&ct());const ft=Number(r.has("KeyD"))-Number(r.has("KeyA")),U=Number(r.has("KeyS"))-Number(r.has("KeyW"));if((ft||U)&&($=null,C.position.x+=ft*st*4,C.position.z+=U*st*4,C.position.clampLength(0,5),C.position.y=.34),$){const Wt=C.position.distanceTo($);C.position.lerp($,a||Wt<.04?1:Math.min(1,st*7/Wt)),C.position.distanceTo($)<.04&&($=null,it!==null&&Lt(it),it=null)}if(F.position.lerp(C.position.clone().add(new K(.58,.53+Math.sin(a?0:yt*.003)*.11,.3)),a?1:.13),!a){b.rotation.y+=st*.03;for(const{stone:Wt}of nt.values())Wt.rotation.y+=st}e.render(h,_)},dispose(){window.removeEventListener("resize",Et),z.remove(),h.traverse(yt=>{var st,ft;(st=yt.geometry)==null||st.dispose(),(ft=yt.material)==null||ft.dispose()})}}}const cf=[["#48dbff","潮汐来信","海浪","Waves"],["#63f6bc","林间秘语","森林","Forest"],["#c4a1ff","失重漫游","飞翔","Flight"],["#909cff","午夜迷宫","迷路","Getting lost"],["#ff9dbb","旧日放映厅","家人","Family"],["#ffcc72","奇遇手记","沙漠","Desert"],["#ffa7d0","樱雨回廊","樱花","Cherry blossoms"],["#a3eaff","雪灯夜话","雪村","Snow village"],["#64dcff","守灯人的海","灯塔","Lighthouse"],["#ff995f","风的信笺","风车","Windmill"]],go=["tank","clock","spring","summer","fall","winter"],ks={aegis:["守望星冠","Keeper crown"],plume0:["霜羽","Frost plume"],plume1:["花羽","Bloom plume"],plume2:["海羽","Tide plume"],plume3:["枫羽","Maple plume"],aqua:["潮光羽","Tide wings"],rose:["绯樱冠","Petal crown"],star:["星环斗篷","Orbit mantle"]};function Hx(i){!i.id||i.id==="SKY"||Mn(t=>{const e=t.album??(t.album={}),n=e.seen??(e.seen=[]);return n.includes(i.id)?!1:(n.push(i.id),!0)})}function tl(i,t,e){var d,x;const n=i.album||{},s=Object.keys(e.friends).map(M=>mn(M,e)),r=new Set([...n.seen||[],...Object.keys(i.claims||{}).map(M=>M.split(".")[0]),...s.flatMap(M=>M.memories.map(m=>m.id)),...t.filter(M=>M.adventure).map(M=>M.id)]),o=i.plots[0].flatMap(M=>(M==null?void 0:M.room)||[]).filter(Boolean),a=go.filter(M=>{var m,h,_,y,v;return((m=i.life)==null?void 0:m.stock[M])>0||o.some(b=>b.id===M)||((h=i.keepsakes)==null?void 0:h.includes(M))||((y=(_=i.life)==null?void 0:_.festivals)==null?void 0:y.some(b=>b.startsWith(M)))||M==="clock"&&((v=i.week)==null?void 0:v.paid.includes(6))}),c=t.filter(M=>r.has(M.id)),l=new Set(c.map(M=>M.hue)),u=cf.filter(([M])=>l.has(M)).length,f=s.reduce((M,m)=>M+m.score,0),p=[["first","点灯人","Lamplighter","探索梦境","Explore dreams",c.length,1],["sea","逐浪者","Wave rider","探索不同主题","Explore themes",u,3,"aqua"],["week","月湾居民","Bay resident","领取七日成长奖励","Claim journey rewards",((d=i.week)==null?void 0:d.paid.length)||0,7,"orrery"],["friends","知心旅伴","Kindred soul","累计伙伴好感","Earn hearts",f,15,"rose"],["tales","藏星人","Star keeper","解锁小岛奇遇","Discover island tales",i.events.length,3,"tree"],["rare","寻宝家","Treasure hunter","集齐不同珍藏","Collect rare items",a.length,3,"star"],["worlds","梦境绘图师","Dream cartographer","探索不同主题","Explore themes",u,10],["evolve","星契导师","Spirit mentor","进化伙伴","Evolve spirits",s.filter(M=>M.form).length,3],["library","百梦馆长","Grand archivist","探索不同梦瓶","Explore bottles",c.length,100],["master","星灵守护者","Spirit guardian","培养大师伙伴","Master spirits",s.filter(M=>M.master).length,3],["seasons","四季拾光者","Season collector","集齐四季灯","Collect seasonal lamps",a.filter(M=>go.indexOf(M)>1).length,4],["month","守夜人","Night watch","累计签到","Check in",((x=i.week)==null?void 0:x.count)||0,30]];return{a:n,friends:s,visited:r,found:a,tasks:p,n:u}}function Vx(i,t,e,n){const s=tl(i,t,e).tasks.find(a=>a[0]===n);if(!s||s[5]<s[6])return!1;const r=i.album??(i.album={}),o=r.paid??(r.paid=[]);return o.includes(n)?!1:(o.push(n),r.title=n,Jn[s[7]]&&(gn(i,Date.now()),Ve(i,s[7],1)),!0)}function Wx(i,t,e){const n=(a,c,l,u)=>{const f=document.createElement(c);return f.textContent=l,u&&(f.onclick=u),a.append(f),f},s=n(i,"button","",o);s.id="albumOpen";function r(){try{const{a,tasks:c}=tl(Cn(),t,ps()),l=c.find(f=>f[0]===a.title),u=c.filter(f=>{var p;return f[5]>=f[6]&&!((p=a.paid)!=null&&p.includes(f[0]))}).length;s.textContent=(l?"✧ "+R(l[1],l[2])+" · ":"")+R("成就与图鉴","Collections")+(u?"  ✦ "+u:"")}catch{s.hidden=!0}}r();function o(){const a=n(document.body,"dialog","");a.id="album",a.ariaLabel=R("成就与图鉴","Collections");const c=n(a,"div","");c.className="albumTop";const l=n(c,"strong","");n(c,"button","×",()=>a.close()).ariaLabel=R("关闭","Close");const u=n(a,"div","");u.className="albumTabs";const f=n(a,"small","");f.setAttribute("role","status");const p=n(a,"div","");p.className="albumGrid";let d=0;const x=[R("成就","Awards"),R("梦境","Dreams"),R("伙伴","Friends"),R("珍藏","Rare")].map((m,h)=>n(u,"button",m,()=>{d=h,M(),p.scrollTop=0}));function M(m=""){var C,G,z,B,k;const h=p.scrollTop,_=ps(),y=Cn(),{tasks:v,visited:b,found:S,friends:g,a:E,n:I}=tl(y,t,_),w=E.paid||[],D=(X,P)=>{const Z=n(p,"div","");return n(Z,"strong",X),n(Z,"small",P),Z};function F(X,P){const Z=Mn(X);r(),M(Z?P:R("未保存，请重试","Could not save. Try again."))}if(x.forEach((X,P)=>X.setAttribute("aria-pressed",String(d===P))),p.replaceChildren(),l.textContent=[R("终身成就","Lifetime awards")+" · "+w.length+"/"+v.length,R("梦境图鉴","Dream atlas")+" · "+I+"/10",R("伙伴收藏册","Companions")+" · "+g.length,R("珍藏","Rare finds")+" · "+(S.length+(((C=y.beacons)==null?void 0:C.length)||0)+(((G=E.plumes)==null?void 0:G.length)||0)+(((z=y.visitors)==null?void 0:z.filter(X=>X!=="织夜").length)||0))+"/18"][d],f.textContent=m||[R("领奖后自动佩戴称号，可随时更换。","Claim a title to wear it. Switch anytime."),R("进入梦瓶点亮主题，试飞不计入。","Visit a personal dream to light its theme."),R("在梦里交谈结识伙伴。外观会随伙伴登岛、入梦。","Meet friends in dreams. Looks travel with them."),R("已获得的物品放置或出售后仍会留在图鉴。","Placed or sold items stay in your collection.")][d],d===0){const X=P=>w.includes(P[0])?2:P[5]>=P[6]?0:1;for(const[P,Z,dt,_t,bt,nt,lt,Tt]of v.sort(($,it)=>X($)-X(it))){const $=ks[Tt]?R("外观 · ","Look · ")+R(...ks[Tt]):Tt?R("家具 · ","Decor · ")+R(...Jn[Tt]):"",it=D("✧ "+R(Z,dt),R(_t,bt)+"  "+Math.min(nt,lt)+"/"+lt),V=n(it,"progress","");V.max=lt,V.value=nt,$&&n(it,"small",$);const pt=w.includes(P);if(pt||nt>=lt){const Y=n(it,"button",E.title===P?R("佩戴中","Wearing"):pt?R("佩戴","Wear"):R("领取","Claim"),()=>F(Q=>{var gt;return pt?(gt=Q.album)!=null&&gt.paid.includes(P)?(Q.album.title=P,!0):!1:Vx(Q,t,_,P)},R("已佩戴 · ","Wearing · ")+R(Z,dt)+(Tt&&!pt?ks[Tt]?R(" · 在伙伴页换装"," · Dress up in Friends"):R(" · 进屋摆放家具"," · Place inside a house"):"")));Y.disabled=E.title===P,Y.dataset.award=P}}}else if(d===1){const X=new Map;t.forEach((P,Z)=>{X.has(P.hue)||X.set(P.hue,[]),X.get(P.hue).push(Z)});for(const[P,Z,dt,_t]of cf){const bt=X.get(P)||[],nt=bt.filter(Tt=>b.has(t[Tt].id)).length,lt=D((nt?"✦ ":"◇ ")+ye(Z),bt.length?R("已探索 ","Visited ")+nt+"/"+bt.length:R("线索 · ","Hint · ")+R(dt,_t));if(lt.style.borderLeftColor=P,bt.length){let Tt=bt.find(V=>!b.has(t[V].id))??bt[0];const $=()=>b.has(t[Tt].id)?R("重温","Replay"):R("探索","Explore");if(bt.length>1){const V=n(lt,"select","");V.ariaLabel=ye(Z);for(const pt of bt){const Y=t[pt];n(V,"option",(b.has(Y.id)?"✦ ":"◇ ")+Y.date+" · "+Y.symbols).value=pt}V.value=Tt,V.onchange=()=>{Tt=Number(V.value),it.textContent=$()}}else n(lt,"small",t[Tt].date+" · "+t[Tt].symbols);const it=n(lt,"button",$(),()=>{a.close(),e(Tt)})}}}else if(d===2){const X=v.filter(P=>w.includes(P[0])&&ks[P[7]]).map(P=>P[7]);E.aegis&&X.push("aegis"),X.push(...(E.plumes||[]).map(P=>"plume"+P));for(const P of g){const Z=D(ye(P.id)+(ur(_).includes(P.id)?R(" · 在队"," · Team"):""),"♥ "+P.score+" · "+P.memories.length+R(" 场梦"," dreams")+" · "+ye(P.nature));if(n(Z,"small",P.form?ye(P.form.name):P.unlocked?R("已结契","Bonded"):R("2 场梦和 5 ♥ 后可组队","Team up at 2 dreams and 5 ♥")),X.length)for(const dt of["",...X]){const _t=n(Z,"button",dt?R(...ks[dt]):R("原貌","Original"),()=>F(bt=>{var lt;const nt=(lt=bt.album).skins??(lt.skins={});return nt[P.id]=dt,!0},R("换装成功，下次见面生效","Equipped for your next meeting")));_t.disabled=(((B=E.skins)==null?void 0:B[P.id])||"")===dt,_t.dataset.skin=dt}}for(const P of["白狐狸","白鹿","猫头鹰","鲸鱼","兔子"])_.friends[P]||D("◇ "+ye(P),R("试着梦见它，再和它说说话。","Dream of this friend and say hello."))}else{cr.forEach((X,P)=>{var dt;const Z=(dt=E.chapters)==null?void 0:dt.includes(P);D((Z?"✦ ":"◇ ")+R(...X.name)+" · "+R(...Jn["totem"+P]),Z?R(...X.story):R("同一周打开暗箱并击败守护者。","Open the cache and defeat the keeper in one week."))}),E.lore&&!((k=E.chapters)!=null&&k.length)&&D(R("✦ 守护者的誓言","✦ The keeper’s oath"),R("第一只迷路的伙伴把钥匙藏在岔路尽头，自己留下来为后来者点灯。","The first lost companion hid the key in a dead end and stayed to light the way.")),il.forEach((X,P)=>{var bt,nt,lt;const Z=[(bt=y.visitors)==null?void 0:bt.includes(X[2]),(nt=y.beacons)==null?void 0:nt.includes(P),(lt=E.plumes)==null?void 0:lt.includes(P)],dt=[ye(X[2]),R(...Jn["beacon"+P]),R(X[4],X[5])],_t=D(X[8]+" "+R(X[0],X[1])+" · "+Z.filter(Boolean).length+"/3",R("每周探险 · 印记 / 宝箱 / 秘境","Weekly · Seals / Chest / Vault"));dt.forEach((Tt,$)=>n(_t,"small",(Z[$]?"✦ ":"◇ ")+Tt))});for(const X of go)D((S.includes(X)?"✦ ":"◇ ")+Rn(X),S.includes(X)?R("已收藏","Collected"):go.indexOf(X)<2?R("在小岛「生活」制作","Craft in Island Life"):R("在对应季节的活动中兑换","Redeem at the seasonal festival"))}p.scrollTop=h}M(),a.onclose=()=>a.remove(),a.showModal()}return r}const el=[{wood:2},{dew:2},{dust:2},{wood:3,dew:2},{fish:2},{ore:3},{coin:30}],uf=[{coin:8},{wood:3},{dust:3},{dew:4},{coin:15},{wood:4,dust:2},{clock:1,coin:50}],Kn=[["窗边的信","Window Letter","用建房礼包建一间小屋，再邀我入住吧。","Build a lodge with your kit and invite me in.","home"],["瓶中寻星","Starlight","点梦瓶进入自己的梦，跟着光收集一枚碎片。没有梦瓶就先记梦吧。","Enter your own bottle and follow the light to a fragment. Write a dream first if needed.","dream"],["月湾采集","Gather","在「生活」钓鱼或采矿，成功两次就好。","Catch fish or mine twice in Life.","gather"],["新岸线","New shores","攒齐 4 星木、2 月露、2 星砂，和我扩建小岛。","Gather 4 wood, 2 dew and 2 dust to grow our island.","expand"],["花间访客","Garden Visitor","种花浇水，花开后别急着收，留在岛上等我带来萤火虫。","Water a flower. Leave it in bloom and stay on the island until I visit.","plant"],["小小心愿","Make a wish","去「生活」看看伙伴的心愿，送出一份礼物。","Visit Wishes in Life and give a friend a gift.","wish"],["月湾合奏","Moon Bay Duet","在两场梦中与另一位伙伴攒够 5 ♥。放一件装饰，留在岛上等两位居民相聚。","Earn 5 ♥ with another friend across two dreams. Place decor and stay for two residents to meet.","decor"]];function js(i,t=Date.now()){var c;const e=i.week||{count:0,paid:[]},n=[0,1,2].map(l=>i.events.some(u=>u.which===l)),s=i.gathers||0,r=[n[0],Object.keys(i.claims||{}).some(l=>l.includes(".piece")),s>=2,!!i.level,n[1],Object.values(((c=i.life)==null?void 0:c.thanks)||{}).some(Boolean),n[2]],o=r.map((l,u)=>u<e.count&&l&&!e.paid.includes(u)),a=Oi(t).serial;return{w:e,today:a,can:e.last==null||a>e.last,done:r,ready:o,n:s}}function Xx(i,t,e=Date.now()){const{w:n,today:s,can:r,ready:o}=js(i,e);let a;if(t===-1){if(!r)return;a=el[n.count%7],n.count++,n.last=s}else{if(!Number.isInteger(t)||!o[t])return;n.paid.push(t),a=uf[t]}i.week=n,gn(i,e);for(const[c,l]of Object.entries(a))Ve(i,c,l);return a}const qr=i=>Object.entries(i).map(([t,e])=>Rn(t)+" ×"+e).join(" · ");function ff(i,t){return!i.starter&&[0,4,5,6].includes(t)?R("先领一位伙伴，带它登岛吧。","Adopt a companion and visit the island together."):R(Kn[t][2],Kn[t][3])}function qx(i){var a;if(!((a=i.starter)!=null&&a.paid))return"";const{w:t,ready:e,can:n,done:s}=js(i),r=Kn.findIndex((c,l)=>l<t.count&&!s[l]),o=e.some(Boolean)?R("礼物准备好啦，点领奖吧！","Your gift is ready. Tap Claim!"):r>=0?ff(i,r):n?R("今天的签到礼物还在等你！","Your check-in gift is waiting!"):"";return o?ye(i.starter.name)+" · "+o:""}function hf(i,t,e=()=>{}){const n=document.createElement("button");n.className="weekBtn",i.prepend(n);function s(r){var a;const o=js(r);if(n.textContent=o.can?R("✦ 签到","✦ Check in"):o.ready.some(Boolean)?R("✦ 领奖","✦ Claim"):R("七日成长","Journey"),i.tagName==="SECTION"&&((a=r.starter)!=null&&a.name)){const c=Kn.findIndex((l,u)=>u<o.w.count&&!o.done[u]);n.textContent=ye(r.starter.name)+" · "+(!o.can&&!o.ready.some(Boolean)&&c>=0?R(Kn[c][0],Kn[c][1])+" ›":n.textContent)}}try{s(Cn())}catch{n.hidden=!0}return n.onclick=()=>{const r=document.createElement("dialog");r.id="weekBook",r.setAttribute("aria-label",R("七日成长","Seven-day journey")),document.body.append(r);const o=setInterval(()=>{var l;r.open&&js(Cn()).can&&((l=r.querySelector("#dailyCheck"))!=null&&l.disabled)&&c()},3e4);r.onclose=()=>{clearInterval(o),r.remove()};const a=(l,u,f,p)=>{const d=document.createElement(u);return d.textContent=f,l.append(d),p&&(d.onclick=p),d};function c(l=""){var g,E;const u=Cn(),{w:f,can:p,done:d,ready:x,n:M}=js(u);s(u),r.replaceChildren(),r.scrollTop=0;const m=a(r,"header","");a(m,"strong",R("七日成长","Seven-day journey")+" · "+Math.min(7,f.count)+"/7"),a(m,"button","×",()=>r.close()).ariaLabel=R("关闭","Close"),a(r,"small",l||R("每天签到解锁一项，漏签不重置。每签到七次循环发奖。","Check in to unlock a step. Missed days won’t reset progress. Gifts repeat every 7 visits.")).setAttribute("role","status");function _(I){let w;const D=Mn(F=>!!(w=Xx(F,I)));D&&e(D),c(D?"✦ +"+qr(w):D===!1?R("存储空间不足","Check storage"):R("进度已更新","Progress updated"))}const y=a(r,"button",p?R("今日签到 · ","Check in · ")+qr(el[f.count%7]):R("✓ 已签到 · 明日 ","✓ Checked in · Next ")+qr(el[f.count%7]),()=>_(-1));y.disabled=!p,y.id="dailyCheck";const v=x.indexOf(!0)>=0?x.indexOf(!0):Kn.findIndex((I,w)=>!f.paid.includes(w)&&!d[w]&&w<f.count),b=((g=u.starter)==null?void 0:g.name)||Object.keys(((E=u.life)==null?void 0:E.jobs)||{})[0],S=a(r,"p",(b?ye(b):R("守梦人","Dream keeper"))+" · "+(v<0?f.paid.length===7?R("七段旅程都完成了！明天再一起看海吧。","All seven complete! Meet me by the sea tomorrow."):R("明天再来找我吧。","See you tomorrow."):x[v]?R("做到了！快收下礼物吧。","You did it! Claim your gift."):ff(u,v)));p&&v<0&&f.count<7&&(S.textContent=(b?ye(b):R("守梦人","Dream keeper"))+" · "+R("签到后和我一起出发吧！","Check in and join me!")),Kn.forEach(([I,w,,,D],F)=>{const C=a(r,"div",""),G=a(C,"div",F+1+" · "+R(I,w)+(F===2?" "+Math.min(M,2)+"/2":""));a(G,"small",qr(uf[F]));const z=f.paid.includes(F),B=F>=f.count,k=a(C,"button",z?"✓":B?R("未解锁","Locked"):x[F]?R("领取","Claim"):R("前往","Go"),()=>{if(x[F])return _(F);r.close(),t(D,R(Kn[F][2],Kn[F][3]))});k.disabled=z||B,k.dataset.day=F+1,F===v&&(C.className="current")})}c(),r.showModal()},s}const df=["白狐狸","白鹿","猫头鹰"];function jc(){var i;try{return(i=Cn().starter)==null?void 0:i.name}catch{return null}}function Yx(i,t){return i.starter||!df.includes(t)?!1:(i.starter={name:t},i.bag[1]+=2,!0)}function io(i){return!i.starter||i.starter.paid?-1:i.events.some(t=>t.which===0)?2:i.plots[0].some(Boolean)?1:0}function Kx(i,t){return io(i)!==t?!1:t===0?(i.starter.kitUsed||(Hs.cottage[3].forEach((e,n)=>i.bag[n]+=e),i.starter.kitUsed=!0),sa(i,0,0,"cottage")):t===1?ru(i,0,[i.starter.name]):t!==2?!1:(i.starter.paid=!0,gn(i,Date.now()).stock.coin+=20,i.bag[2]+=3,!0)}function Zx(i,t){var e;return[(e=t.starter)!=null&&e.kitUsed?R("重新放置松果屋","Restore lodge"):R("✦ 1/3  用礼包建松果屋","✦ 1/3  Build free lodge"),R("✦ 2/3  邀伙伴入住，找彩蛋","✦ 2/3  Welcome your friend"),R("✦ 3/3  拆信领 20 月币和 3 星砂","✦ 3/3  Read letter · +20 coins +3 dust")][i]}const tu="bublaxy:museum-tour:v1";function Jx(i,t,e){const n=document.createElement("div");n.id="tourBar";const s=document.createElement("button");s.id="tourOpen",s.textContent=R("✧ 导览","✧ Guide");const r=document.createElement("div");r.id="tourCard",r.hidden=!0,r.innerHTML='<strong></strong><p aria-live="polite"></p><div><button id="tourSkip"></button><button id="tourGo"></button><button id="tourNext"></button></div>',n.append(t,s,r),i.append(n);const o=[[R("瓶中的梦","Dreams in bottles"),e?R("拖动环顾，轻点发光的梦瓶走近它，再点一次重温梦境。","Drag to look around. Tap a glowing bottle to approach, then tap again to enter."):R("记下一场梦，它就会变成发光的梦瓶。点梦瓶可以回到梦里。","Write a dream to light your first bottle. Tap it to return to that world."),e?R("找梦瓶","Find bottle"):R("记梦","Write"),()=>i.querySelector("#focusDream").click()],[R("伙伴家园 · 梦境小岛","Companion island"),R("从「伙伴家园」登岛，在「生活」里钓鱼、做饭。在两场梦里结识同一位伙伴，攒够 5 ♥ 就能邀它入住。","Open Spirit haven to visit your island. Tap Life to fish or cook. Meet a friend in two dreams and earn 5 ♥ to have them move in."),R("去小岛","Visit"),()=>t.click()],[R("隐藏彩蛋 · 窗边的信","Secret · Window Letter"),R("在岛上建一间小屋，等伙伴回来休息。打开「奇遇」还能找到另外两条线索。","Build a cottage and wait for a resident to rest. Open Tales for two more clues."),R("看奇遇","Tales"),()=>{var v;t.click(),(v=i.querySelector('[data-action="tab3"]'))==null||v.click()}]],a=ps(),c=df.filter(v=>!mn(v,a).unlocked),l=document.createElement("div");l.id="starterChoices",r.querySelector("p").after(l);let u=c[0];function f(v){u=v,Array.from(l.children).forEach((b,S)=>b.setAttribute("aria-pressed",String(c[S]===v)))}for(const v of c){const b=document.createElement("button");b.textContent=ye(v),b.onclick=()=>f(v),l.append(b)}f(u);const p=()=>u&&!jc();function d(){s.textContent=p()&&r.hidden?R("✦ 领伙伴","✦ Adopt"):R("✧ 导览","✧ Guide")}d();let x=0;const M=r.querySelector("#tourSkip"),m=r.querySelector("#tourNext"),h=r.querySelector("#tourGo");function _(){if(!r.hidden){r.hidden=!0,d(),s.setAttribute("aria-expanded","false");try{localStorage.setItem(tu,"1")}catch{}}}function y(v){x=v;const[b,S,g]=o[v];r.hidden=!1,d(),s.setAttribute("aria-expanded","true"),r.querySelector("strong").textContent="✦ "+(v+1)+" / 3　"+b,r.querySelector("p").textContent=S,M.textContent=v?R("上一步","Back"):R("跳过","Skip"),h.textContent=g,m.textContent=v===2?R("完成","Done"):R("下一步","Next"),l.hidden=!!v||!p(),l.hidden||(r.querySelector("strong").textContent=R("✦ 选择你的第一位伙伴","✦ Choose a companion"),r.querySelector("p").textContent=R("限选一只，陪你登岛。赠松果屋礼包和 2 月露。","Pick one for your island. Includes a free lodge kit and 2 dew."),h.textContent=R("领取并登岛","Adopt & visit")),r.scrollTop=0}return s.onclick=()=>r.hidden?y(0):_(),M.onclick=()=>x?y(x-1):_(),m.onclick=()=>x===2?_():y(x+1),h.onclick=()=>{if(!l.hidden){if(!Mn(S=>Yx(S,u))&&!jc()){r.querySelector("p").textContent=R("无法保存，请检查浏览器存储空间。","Check storage and try again.");return}_(),t.click();return}const v=o[x][3];_(),v()},{close:_,invite(){return p()?(y(0),!0):!1},start(){try{if(localStorage.getItem(tu))return}catch{}y(0)}}}const Yr=i=>Object.entries(i).map(([t,e])=>Rn(t)+" ×"+e).join(" · "),eu=i=>i==="fish"?R("渔夫","Fisher"):i==="ore"?R("矿工","Miner"):R("伐木工","Woodcutter"),$x=[["采集","Gather"],["厨房","Cook"],["制作","Craft"],["商店","Shop"],["心愿","Wishes"],["日历","Events"]],Qx={fish:["钓到鱼","Catch a fish"],ore:["开采星矿","Mine ore"],cook:["烹饪一次","Cook a meal"],craft:["制作家具","Craft furniture"],sell:["卖出物品","Sell an item"]};function jx({ui:i,garden:t,world:e,names:n,ping:s,reset:r,still:o,note:a}){const c=document.createElement("dialog");c.id="islandLife",document.body.append(c);function l($,it,V,pt){const Y=document.createElement(it);return pt&&(Y.className=pt),Y.textContent=V,$.append(Y),Y}function u($,it,V,pt,Y=!1){const Q=l($,"button",V);return Q.dataset.life=it,Q.disabled=Y,Q.onclick=pt,Q}const f=u(i.querySelector("#islandTools"),"open",R("生活","Life"),()=>G(0)),p=l(c,"div","","lifeHead");l(p,"strong",R("月湾 · 岛上生活","Moon Bay · Island Life")),u(p,"close","×",()=>c.close()).ariaLabel=R("关闭","Close");const d=l(c,"div","","wallet"),x=l(c,"nav",""),M=$x.map(($,it)=>u(x,"tab"+it,R(...$),()=>G(it))),m=l(c,"div","","lifeContent"),h=l(c,"div","","lifeStatus");h.setAttribute("role","status");let _,y=0,v,b,S="",g=0,E,I=0;const w=performance.now(),D=R("保存失败，请检查浏览器存储空间","Check browser storage to save"),F=$=>Fi(_,$);function C($){let it=[];const V=Mn(pt=>(it=Tf(pt,n,$),!0));if(!V){f.disabled=!0,a.textContent=D;return}_=V,E=_.life.day,b=E.serial,g=Math.min(...n.map(pt=>_.life.jobs[pt].since+9e4)),it.length&&(S=it.map(pt=>ye(pt.who)+" +"+Yr({[pt.id]:pt.n})).join(" · "),c.open||(a.textContent=S))}C(Date.now());function G($){_&&(r(),clearTimeout(v),y=$,c.open||(C(Date.now()),c.showModal()),Z(),h.textContent=S||R("所有物品自动保存在此浏览器","Items are saved in this browser."),S="",m.scrollTop=0)}c.onclose=()=>{var $;clearTimeout(v),_&&(($=t.refresh)==null||$.call(t,Cn())),r()};function z($,it){clearTimeout(v);let V;const pt=Mn(Q=>(V=Af(Q,$,it,n),!!V));if(!pt){h.textContent=pt===!1?D:R("材料不足或奖励已领取","Missing supplies or already claimed");return}_=pt,E=_.life.day,b=E.serial,s(830);const Y=m.scrollTop;Z(),m.scrollTop=Y,h.textContent=$==="eat"?R("下一轮采集加成 ×","Extra yield for ")+_.life.boost+R(" 次"," gathers"):($==="wish"?ye(it)+R("很开心！ "," is delighted! "):"")+"✦ +"+Yr(V)}const B=$=>l(m,"p",$);function k($,it){const V=l(m,"div","","lifeRow"),pt=l(V,"div","");return l(pt,"strong",$),l(pt,"small",it),V}function X(){const $=l(m,"div","","activityScene");$.innerHTML='<svg viewBox="0 0 340 124" aria-hidden="true"><circle cx="84" cy="38" r="21" fill="#ffe6b5"/><path d="M0 75L54 42L104 72L193 19L248 59L309 25L340 57V124H0Z" fill="#475982"/><path d="M0 71Q93 59 195 71T340 74V124H0Z" fill="#206888"/><path d="M0 101L39 68L71 65L130 87L76 89L66 124H0Z" fill="#3e928e"/><path d="M204 124L260 46L280 72L310 48L340 91V124Z" fill="#332d5a"/><path d="M258 95L247 67L254 56L269 83L281 61L287 81L273 98Z" fill="#8fe7fa"/><path d="M88 83H159M114 84V100M146 84V98" stroke="#e5a76d" stroke-width="6"/><path d="M35 110H55M126 117H185M175 90H213M66 78H98" stroke="#9ee9eb" stroke-width="2"/><g class="bobber"><path d="M128 78L171 44L189 96" fill="none" stroke="#ffdaa1" stroke-width="2"/><circle cx="189" cy="96" r="5" fill="#ff9868"/></g></svg>';const it=l(m,"div","","lifeActions"),V=u(it,"fish",R("抛竿","Cast line"),()=>{pt.disabled=!0,V.disabled=!0,$.classList.add("cast"),h.textContent=R("等待浮漂下沉…","Wait for the float to dip…"),v=setTimeout(()=>{s(670),V.disabled=!1,$.classList.add("bite"),V.textContent=R("收竿！","Reel in!"),h.textContent=R("上钩了，快收竿！","A bite! Reel it in."),V.onclick=()=>z("catch","fish"),v=setTimeout(()=>{Z(),h.textContent=R("鱼游走了，再试一次吧","It got away. Try again.")},o?12e3:4600)},900+Math.random()*1500)}),pt=u(it,"mine",R("采矿","Mine"),()=>{it.replaceChildren(),$.remove();const Y=l(m,"div","","oreGrid");m.prepend(Y);let Q=0,gt=-1;function xt(){let At=(gt+1+Math.floor(Math.random()*8))%9;gt<0&&(At=Math.floor(Math.random()*9)),gt=At,Y.replaceChildren(),h.textContent=R("点击发光的晶簇","Tap the glowing crystal")+" · "+Q+"/3";for(let ct=0;ct<9;ct++){const Lt=u(Y,ct===At?"vein":"rock",ct===At?"✦":"◆",()=>{if(ct!==At){h.textContent=R("这是岩石，找亮起的星星","Look for the bright star.");return}s(430+Q*118),++Q===3?z("catch","ore"):xt()});Lt.ariaLabel=ct===At?R("晶簇","Crystal"):R("岩石","Rock")}}xt()});B(R("钓鱼等浮漂下沉再收竿。采矿连续点亮三颗星。","Reel in when the float dips. Strike three glowing crystals to mine.")),n.length&&B(n.map(Y=>ye(Y)+" · "+eu(qs(Y,b))).join(" / ")),_.life.boost&&B(R("料理加成剩余 ","Meal bonus left: ")+_.life.boost)}function P(){d.replaceChildren();for(const $ of["coin","fish","ore","wood","dew","dust"])l(d,"span",Rn($)+" "+F($))}function Z(){if(clearTimeout(v),m.replaceChildren(),P(),M.forEach(($,it)=>$.setAttribute("aria-pressed",String(it===y))),y===0)return X();if(y===1||y===2){B(y===1?R("吃下料理可让每次采集多得一份，效果不能叠加。","Eat for +1 per gather. Finish one meal bonus before the next."):R("进屋选择空位摆放。收起时家具会退回背包。","Choose an empty spot inside a home. Removed pieces return to your bag."));for(const[$,it]of Object.entries(aa)){if(y===1!==["stew","grill"].includes($))continue;const V=k(Rn($)+" ×"+F($),Yr(it));u(V,$,R("制作","Make"),()=>z("make",$),!la(_,it)),y===1&&u(V,"eat"+$,R("吃","Eat")+" ×"+($==="stew"?3:5),()=>z("eat",$),!F($)||!!_.life.boost)}if(y===1&&_.life.boost&&B(R("加成剩余 ","Boost left: ")+_.life.boost),y===2)for(const[$]of Object.entries(li))!li[$][2]&&!li[$][3]&&$!=="coin"&&F($)&&B(Rn($)+" ×"+F($))}else if(y===3){B(R("价格单位为月币，每次交易一件。","Prices in coins. Trade one item at a time."));for(const[$,[,,it,V]]of Object.entries(li)){if(!V)continue;const pt=k(Rn($)+" ×"+F($),"");it&&u(pt,"buy"+$,R("买 ","Buy ")+it,()=>z("buy",$),F("coin")<it),u(pt,"sell"+$,R("卖 ","Sell ")+V,()=>z("sell",$),!F($))}}else if(y===4){n.length?B(R("每 90 秒工作一次，离线最多积累 6 轮。渔夫和矿工帮你额外采集一份。每实现 3 个心愿，产量 +1，最高 3。","Residents work every 90 s, up to 6 rounds away. Fishers and miners add one to matching gathers. Each 3 wishes raise work yield by one, up to 3.")):B(R("与同一伙伴相遇两场梦并达到 5 ♥，即可入住。","Reach 5 ♥ with a friend in two dreams to welcome them home."));for(const $ of n){const it=au($,b),V=E.wishes.includes($),pt=k(ye($)+" · "+eu(qs($,b))+"　♡ "+(_.life.thanks[$]||0),V?R("谢谢你的礼物！","Thanks for the gift!"):R("今天我想要","Today I’d love ")+Rn(it)+" ×1");u(pt,"wish-"+$,V?"✓":R("赠送","Give"),()=>z("wish",$),V||!F(it))}}else{const{tasks:$,season:it,festival:V}=Oi(Date.now()),[pt,Y,Q,gt]=it,xt=_.life.festivals.includes(V),At=k("✧ "+R(Y,Q),Yr(gt)+" → "+Rn(pt)+" +15 "+Rn("coin"));u(At,"festival",xt?"✓":R("兑换","Redeem"),()=>z("season",V),xt||!la(_,gt)),B(R("每年 3、6、9、12 月换季，限定灯可在室内摆放。每日任务于本地午夜刷新。","Seasons change in March, June, September and December. Place the special lamp indoors. Daily tasks reset at local midnight."));for(const ct of $){const Lt=E.claimed.includes(ct),Et=k(R(...Qx[ct]),"+6 "+Rn("coin")+" · +1 "+Rn("wood"));u(Et,"claim"+ct,Lt?"✓":R("领取","Claim"),()=>z("daily",ct),Lt||!E.progress[ct])}}}const dt=new Fe;e.add(dt);const _t=new Fe,bt=new Fe;dt.add(_t,bt);function nt($,it,V,pt,Y,Q,gt=!1){const xt=new fe(it,gt?new Le({color:V}):new _n({color:V}));return xt.position.set(pt,Y,Q),$.add(xt),xt}for(let $=0;$<6;$++)nt(_t,new an(1,.12,.3),$%2?12028526:8477012,0,.04,$*.32-.4);for(const $ of[-.41,.41])nt(_t,new Oe(.06,.07,1.4,8),8409159,$,.06,.92),nt(_t,new Ke(.105,9,7),16768904,$,.78,.92,!0);for(let $=0;$<7;$++){const it=$*2.39,V=nt(bt,new ve(.22+$*.024),$%2?7859967:6576263,.41*Math.cos(it),.31,.4*Math.sin(it),$%2);V.scale.y=1.7,V.rotation.z=Math.cos(it)*.34}function lt(){var V,pt;const $=Date.now();if(_&&!f.disabled&&$>=I&&(I=$+1e3,$>=g||Oi($).serial!==b)&&!((V=t.drag)!=null&&V.active)){const Y=b;C($),c.open&&Y!==b?G(y):c.open?(P(),y!==0&&Z(),h.textContent=S):_&&((pt=t.refresh)==null||pt.call(t,_))}dt.visible=t.inside<0;const it=t.radius;_t.position.set(-it*.69,0,it*.67),_t.rotation.y=-.78,bt.position.set(it*.78,0,it*.56)}function Tt($,it){if(!_||t.inside>=0||Math.floor((it-w)/1e3)%18<13)return;const V=qs($,b),pt=V==="fish"?_t.position:bt.position;return V==="wood"?[0,1,-t.radius*.84]:[pt.x*.9,1.18,pt.z*.9]}return{tap($){if(!dt.visible||f.disabled)return!1;const it=$.intersectObjects(dt.children,!0)[0];return it?(G(0),c.querySelector(it.object.parent===_t?"[data-life=fish]":"[data-life=mine]").click(),!0):!1},get active(){return c.open},show:G,update:lt,target:Tt,dispose(){clearTimeout(v),c.onclose=null,c.remove()}}}function t_({world:i,cam:t,ui:e,room:n,keys:s,joy:r,reset:o,garden:a,sun:c,stars:l,still:u,terrain:f,rim:p,woods:d,moon:x,make:M,note:m}){const h=document.createElement("div");h.id="islandTools",e.querySelector("output").after(h);const _=["walk","sky","weather"].map(Q=>{const gt=document.createElement("button");return gt.dataset.action=Q,h.append(gt),gt}),[y,v,b]=_;v.title=R("切换时段，↻ 表示自动","Change time · ↻ means automatic"),b.title=R("切换天气，↻ 表示自动","Change weather · ↻ means automatic"),y.disabled=!a.walk;const S=new K(0,1.37,3.55),g=new K,E=new K(0,1,0);let I=0,w=-.15,D=performance.now(),F=-1,C=-1,G="",z=0,B=0;const k=()=>Math.floor(Date.now()/6e4)%4,X=[R("晨曦","Dawn"),R("白昼","Day"),R("黄昏","Dusk"),R("夜晚","Night")],P=[15645074,8441582,10971810,1381440].map(Q=>new te(Q)),Z=[R("晴","Clear"),R("雨","Rain"),R("雪","Snow")],dt=M(new Ss(36,64),2251143,0,-.56,0);dt.rotation.x=-Math.PI/2;const _t=[];for(let Q=0;Q<4;Q++){const gt=M(new El(1,1.008,96),8781814,0,-.535,0,!0);gt.rotation.x=-Math.PI/2,gt.material.transparent=!0,_t.push(gt)}const bt=new Float32Array(540);for(let Q=0;Q<bt.length;Q++)bt[Q]=Math.random()*18-9;const nt=new Ge;nt.setAttribute("position",new Gn(bt,3));const lt=new zu(nt,new Ml({color:15137279,size:.056,transparent:!0,opacity:.78}));i.add(lt);const Tt=new vs(new Ke(1,10,7),new Le({color:16772572,transparent:!0,opacity:.52,depthWrite:!1}),48),$=new Ee;for(let Q=0;Q<48;Q++){const gt=Math.floor(Q/4),xt=gt*2.4,At=15+gt%3*2,ct=Q%4;Tt.setMatrixAt(Q,$.makeScale(1.9,.36+ct%3*.32,1.1).setPosition(Math.sin(xt)*At+ct*.97,2+gt%5*.82,Math.cos(xt)*At))}const it=new vs(new bi(1,1),new Le({color:11335167,transparent:!0,opacity:.49}),380);for(let Q=0;Q<380;Q++){const gt=4.55+Q*17%83/5;it.setMatrixAt(Q,$.makeRotationX(-Math.PI/2).scale(new K(.08+Q%8*.08,.028,1)).setPosition(Math.sin(Q*2.4)*gt,-.51,Math.cos(Q*2.4)*gt))}i.add(Tt,it);const V=[dt,..._t,lt,Tt,it],pt=i.children.find(Q=>Q.isHemisphereLight);y.onclick=()=>{o(),a.walk(),a.walking&&(I=0,w=-.12,S.set(0,1.35,a.radius-.41),a.blocked(S.x,S.z)&&S.set(0,1.35,0)),m.textContent=a.walking?R("摇杆或 WASD 移动 · 拖动环顾 · 点房屋进入","Stick or WASD to move · Drag to look · Tap a home"):R("直接拖动物件 · 点选旋转","Drag items to move · Tap to rotate")},v.onclick=()=>{F=F===-1?(z+1)%4:F===k()?-1:(F+1)%4},b.onclick=()=>{C=C===-1?(B+1)%3:C===Math.floor(Date.now()/9e4)%3?-1:(C+1)%3};function Y(Q){const gt=Math.min(.08,(Q-D)/1e3);D=Q;const xt=a.inside>=0,At=a.walking;z=F<0?k():F,B=C<0?Math.floor(Date.now()/9e4)%3:C;const ct=[xt,At,z,B,F,C,a.radius].join("/");if(ct!==G){G=ct,n.classList.toggle("islandWalk",At),e.classList.toggle("roaming",At),y.textContent=At?R("俯视","Overview"):R("漫游","Walk"),v.textContent=(F<0?"↻ ":"")+X[z],b.textContent=(C<0?"↻ ":"")+Z[B],h.hidden=xt,e.querySelector("h2").textContent="✧ "+(xt?a.cabin.id==="cottage"?R("松果屋","Pine Lodge"):R("观星塔","Star Tower"):R("月湾小岛","Moon Bay Island"))+" ✧",dt.material.color.set([5020602,3515050,5925023,1520745][z]),Tt.material.color.set([16769206,16775152,16162230,5722765][z]);for(const Dt of[...f,...V])Dt.visible=!xt;lt.visible=!xt&&B>0,lt.material.size=B===1?.042:.091,l.visible=!xt&&z!==1;const Et=a.radius/4.3;p.forEach(Dt=>Dt.scale.set(Et,Dt.geometry.type==="TorusGeometry"?Et:1,Et)),d.forEach(Dt=>{var Pt;(Pt=Dt.userData).original??(Pt.original=Dt.position.clone()),Dt.position.x=Dt.userData.original.x*Et*1.09,Dt.position.z=Dt.userData.original.z*Et*1.09}),c.intensity=xt?2.6:[1.9,2.45,1.7,1.32][z],c.color.set(xt?16770748:[16766362,16775135,16755846,10466815][z]),pt.intensity=xt?2:B?1.48:1.9,x.material.color.set(z===1?16772511:16770762),i.fog.density=xt?.007:(B===1?.033:.016)*(At?1:1/Et);for(const Dt of f)(Dt===x||Dt.userData.celestial)&&(Dt.position.z=-a.radius-2.2)}i.background.lerp(xt?P[3]:P[z],u?1:1-Math.exp(-gt*2.5)),i.fog.color.copy(i.background);const Lt=u?0:Q/1e3;if(!At&&!xt&&!a.editing){const Et=u?0:Math.sin(Q/9500)*.085;x.rotation.y=Et}if(Tt.rotation.y=Lt*.009,it.rotation.y=Lt*.012,it.material.opacity=.33+.15*Math.sin(Lt*1.93),_t.forEach((Et,Dt)=>{const Pt=(Lt*.17+Dt*.25)%1;Et.scale.setScalar(a.radius+.2+Pt*3),Et.material.opacity=.5*(1-Pt)}),lt.visible&&!u){for(let Et=1;Et<bt.length;Et+=3)bt[Et]-=gt*(B===1?7:1.2),bt[Et]<-.5&&(bt[Et]+=9);nt.attributes.position.needsUpdate=!0,lt.rotation.y=Lt*(B===1?.04:.12)}if(t.aspect=innerWidth/innerHeight,t.clearViewOffset(),t.fov=At?71:42,At){const Et=Dt=>Number(s.has(Dt));I+=gt*1.85*(Et("ArrowLeft")-Et("ArrowRight")),g.set(r.x+Et("KeyD")-Et("KeyA"),0,r.y+Et("KeyS")-Et("KeyW")+Et("ArrowDown")-Et("ArrowUp")).clampLength(0,1).applyAxisAngle(E,I).multiplyScalar(gt*2.7);for(const Dt of["x","z"])S[Dt]+=g[Dt],(Math.hypot(S.x,S.z)>a.radius-.16||a.blocked(S.x,S.z))&&(S[Dt]-=g[Dt]);t.position.copy(S),t.rotation.set(w,I,0,"YXZ")}else{const Et=xt||a.editing,Dt=xt?3.6:a.radius+.23,Pt=Et?Math.max(2*Dt/(.66*t.aspect),Dt*5.5):Math.max(10,8.65/t.aspect)*a.radius/4.3,yt=Et?1.045:.39;t.position.set(0,(Et?.55:1)+Pt*Math.sin(yt),Pt*Math.cos(yt)),t.lookAt(0,Et?.55:1,0),innerHeight<=550&&t.aspect>1?t.setViewOffset(innerWidth,innerHeight,innerWidth*.21,0,innerWidth,innerHeight):Et&&t.setViewOffset(innerWidth,innerHeight,0,innerHeight*.055,innerWidth,innerHeight)}t.updateProjectionMatrix(),t.updateMatrixWorld()}return{frame:Y,look(Q,gt){I-=Q*.005,w=_s.clamp(w-gt*.005,-1.1,1.15)},activity(Q,gt){var xt;return a.inside>=0?((xt=a.cabin.room)==null?void 0:xt.find(ct=>(ct==null?void 0:ct.id)===(z===3?"bed":z===1?"desk":"seat")))?z===3?R("在云朵床上打盹","is napping on the cloud bed"):z===1?R("正在绘制星图","is charting the stars"):R("在贝壳椅上休息","is resting in the shell chair"):R("正在房间里探险","is exploring the room"):B===1?R("在听雨声","is listening to the rain"):B===2?R("在追逐小雪花","is chasing snowflakes"):z===3?R("在数星星","is counting stars"):Q%2?R("正在海边散步","is strolling by the sea"):R("在寻找今天的第一束花","is looking for flowers")},routine(Q,gt){var xt;if(a.inside>=0){const At=((xt=a.cabin.room)==null?void 0:xt.filter(Boolean))||[],ct=At.find(Lt=>Lt.id===(z===3?"bed":z===1?"desk":"seat"))||At[Q%At.length];return ct?[ct.pos[0]+(Q%2?.34:-.34)+Math.sin((ct.angle||0)*Math.PI/4)*.43,z===3?.82:1.14,ct.pos[1]+Math.cos((ct.angle||0)*Math.PI/4)*.43+Q%3*.39]:[Math.sin(Q*2.4)*1.67,.92,Math.cos(Q*2.4)*1.5]}if(B===2&&Math.floor(gt/6e3)%4===3){const At=Q*2.4+(u?0:gt/1800);return[Math.sin(At)*a.radius*.65,1.3+.24*Math.sin(At*3),Math.cos(At)*a.radius*.65]}if(a.plots&&(z===3||B===1)&&Math.floor((gt+Q*750)/6e3)%4!==1){const At=a.plots[0].flatMap((ct,Lt)=>ct?[Lt]:[]);if(At.length){const[ct,Lt]=Kr({plots:a.plots},0,At[Q%At.length]),Dt=(a.plots[0][At[Q%At.length]].angle||0)*Math.PI/4;return[ct+Math.sin(Dt)*.96+(Q%2?.42:-.42),.54,Lt+Math.cos(Dt)*.96]}}},dispose(){n.classList.remove("islandWalk"),o()}}}function nu(i,t){const e=(o,a,c,l,u,f,p,d=!1)=>{const x=new fe(new an(l,u,f),d?new Le({color:p}):new _n({color:p,roughness:.6}));return i.add(x),x.position.set(o,a,c),x};if(t==="room"||t==="tower"){for(let a=0;a<12;a++)e(0,-.09,a*.5-2.75,6,.18,.49,a%2?9791323:8937812);const o=t==="tower"?3557748:7030879;for(const a of[-2,2])e(a,1.42,-3,2,2.84,.12,o);for(const a of[.4,2.62])e(0,a,-3,2,a<1?.8:.42,.1,o);e(0,1.6,-3.08,2,1.64,.05,t==="tower"?7912959:16760455,!0);for(const a of[-1,1]){const c=t==="tower"?4343428:12341871;for(let l=0;l<3;l++)e(a*(1.01+l*.112),1.54,-2.85,.145,1.95-l*.08,.11,c).rotation.z=a*.065;e(a*1.13,1.22,-2.75,.41,.08,.09,16435324),e(a*2,1.72,-2.85,.24,.47,.19,16766064,!0);for(const l of[1.47,1.98])e(a*2,l,-2.85,.33,.08,.28,16435324);e(a*2,2.36,-2.84,.032,.72,.035,16435324);for(let l=0;l<5;l++)e(1.4*a,.038,-.45+l*.43,.18,.03,.055,15052704)}e(0,.81,-2.87,2.65,.11,.35,8867659);for(const a of[-1,0,1])e(a,1.62,-2.99,.07,1.7,.12,16435324);e(0,1.6,-3,2,.06,.13,16435324);for(const a of[-3,3])e(a,.32,0,.1,.64,6,o),e(a,.68,0,.16,.07,6,16435324),e(a,1.42,-3,.17,2.86,.19,8867659);e(0,2.87,-3,6.2,.13,.2,16435324),e(0,.012,.4,2.75,.022,2.3,4279684);for(const a of[-1,1])e(a*1.28,.03,.4,.035,.01,2.2,16435324)}else if(t.startsWith("totem")){const o=Number(t.at(-1)),a=[16764265,7929343,16745419,8764927,13800191,6946788,16750974][o];if(e(0,.15,0,.78,.3,.72,4337745),e(0,.33,0,.84,.08,.78,16435324),o>=5){for(const l of[-1,1]){const u=new fe(new De(.4,.025,6,28),new Le({color:16435324}));u.position.y=.92,u.rotation.y=l*.7,u.rotation.x=l*.55,i.add(u)}const c=new fe(o===5?new ve(.27):new mi(.25,1),new Le({color:a}));c.position.y=.92,i.add(c)}else if(o===3){e(0,.89,-.31,.78,1.1,.14,a);for(let c=-2;c<=2;c++)e(c*.16,1.4-Math.abs(c)*.08,-.31,.11,.6,.11,a,!0);for(const c of[-.34,.34])e(c,.55,0,.12,.36,.72,16435324)}else{const c=new fe(new Ke(.28,16,12),new Le({color:a}));c.position.y=1,i.add(c);for(let l=0;l<8;l++){const u=l*Math.PI/4;o===0?e(.32*Math.sin(u),.7,.32*Math.cos(u),.05,.5+l*.04,.05,16435324):e(.3*Math.sin(u),.66,.3*Math.cos(u),.15,.63,.15,o===4?16435324:o===1?8379370:9630871).rotation.z=-.65*Math.sin(u)}}}else if(t==="relic"){e(0,.12,0,.7,.24,.7,4337745),e(0,.29,0,.55,.1,.55,16435324),e(0,.84,0,.09,.95,.09,16435324,!0);for(const a of[.51,.7])e(.1,a,0,.25,.09,.09,16435324,!0);const o=new fe(new De(.24,.055,8,22),new Le({color:16768895}));o.position.y=1.49,i.add(o),e(0,1.49,0,.14,.14,.14,8387327,!0).rotation.z=.785}else if(t==="orrery"||t==="tree"){e(0,.08,0,.55,.16,.55,4337745),e(0,.19,0,.45,.08,.45,16435324),e(0,.57,0,.09,.76,.09,16435324);const o=(a,c,l,u,f)=>{const p=new fe(a,new Le({color:c}));return p.position.set(l,u,f),i.add(p),p};if(t==="orrery"){o(new Ke(.15,16,10),16771764,0,.95,0);for(let a=0;a<3;a++){const c=.26+a*.09,l=o(new De(c,.014,6,36),16435324,0,.95,0);l.rotation.set(.45+a*.52,a*.84,a*.3);const u=o(new Ke(.052,10,8),[16751055,8253183,10983935][a],0,0,0);l.add(u),u.position.set(c*Math.cos(a*2),c*Math.sin(a*2),0)}}else for(let a=0;a<14;a++){const c=a*2.4,l=.4-a*.023,u=.68+a*.061,f=e(0,u-.1,0,.034,.034,.034,16435324),p=new K(Math.cos(c)*l,u-.65,Math.sin(c)*l);f.position.copy(p).multiplyScalar(.5),f.position.y+=.65,f.scale.y=p.length()/.034,f.quaternion.setFromUnitVectors(new K(0,1,0),p.clone().normalize()),o(new ve(.12),[8388590,13020415,16763114][a%3],p.x,u,p.z).scale.y=1.65}}else if(t.startsWith("beacon")){const o=[10481663,16755928,5832676,16759396][Number(t.slice(-1))];for(let c=0;c<5;c++){const l=.66-c*.07;e(0,.13+.23*c,0,l,.23,l,c%2?4337745:15325103)}e(0,1.17,0,.68,.1,.68,16435324),e(0,1.42,0,.38,.4,.38,o,!0);for(const c of[-.23,.23])for(const l of[-.23,.23])e(c,1.42,l,.055,.4,.055,16435324);const a=new fe(new Pn(.49,.42,6),new _n({color:4337745}));a.position.y=1.82,i.add(a),e(0,2.08,0,.1,.15,.1,o,!0)}else if(t==="tank"){e(0,.27,0,1.12,.54,.59,4337745),e(0,.84,0,1.08,.61,.52,1674665,!0);for(const o of[.54,1.16])e(0,o,0,1.14,.06,.61,16435324);for(const o of[-.52,.52])e(o,.84,.27,.045,.61,.045,16435324);for(let o=0;o<3;o++){const a=o*.29-.26,c=.78+.13*Math.sin(o*3.8);e(a,c,.278,.18,.09,.025,16767879,!0),e(a-.11,c,.28,.062,.062,.026,16748169,!0).rotation.z=.78}}else if(t==="clock"){e(0,.7,0,.61,1.4,.47,8867659),e(0,.4,.24,.26,.52,.04,4337745),e(0,.46,.28,.022,.43,.02,16435324),e(0,.29,.28,.13,.13,.03,16435324).rotation.z=.78,e(0,1.43,0,.71,.11,.52,16435324);const o=new fe(new Ss(.246,24),new Le({color:16770493}));o.position.set(0,1.04,.25),i.add(o),e(0,1.11,.27,.033,.16,.02,4337745),e(.06,1.04,.27,.145,.033,.02,4337745)}else if(t==="bed")e(0,.22,0,1.04,.4,1.35,8867659),e(0,.49,0,1.08,.2,1.36,16773338),e(0,.64,.19,1.1,.15,.9,8094669),e(0,.65,-.46,.77,.18,.32,16767715),e(0,.52,-.68,1.12,.92,.09,16435324);else if(t==="desk"){e(0,.69,0,1.09,.12,.77,8867659);for(const o of[-.44,.44])for(const a of[-.3,.3])e(o,.35,a,.09,.7,.09,16435324);e(0,.76,0,.73,.025,.45,16768409),e(.17,.78,0,.27,.018,.28,5204372).rotation.y=.55}else if(t==="shelf"){e(0,.88,-.17,1.19,1.76,.13,4337745);for(const o of[-.61,.61])e(o,.88,0,.08,1.76,.41,8867659);for(let o=0;o<4;o++)if(e(0,.1+o*.53,0,1.32,.09,.42,16435324),o<3)for(let a=0;a<6;a++)e(-.47+.18*a,.34+o*.53,.05,.157,.33+a%3*.05,.28,[10016712,13260656,4351896][(o+a)%3])}else if(t==="seat"){e(0,.24,0,.69,.46,.62,4337745),e(0,.51,0,.7,.14,.62,16030632);for(let o=-2;o<=2;o++)e(.14*o,.77,-.29,.145,.66-.06*Math.abs(o),.16,16760753).rotation.z=-o*.095}else{e(0,.07,0,.42,.14,.42,8867659),e(0,.59,0,.08,1.16,.08,16435324);const o=new fe(new Ke(.29,18,12),new Le({color:16770469}));if(t!=="light"){const c={winter:10678271,spring:16752076,summer:4386748,fall:16745545}[t];o.material.color.setHex(c);for(let l=0;l<6;l++)e(.27*Math.cos(l*1.047),1.22+.27*Math.sin(l*1.047),0,.124,.124,.11,c,!0).rotation.z=.78}o.position.y=1.22,i.add(o);const a=new fe(new De(.36,.025,6,24),new Le({color:16435324}));a.position.y=1.22,a.rotation.x=1.1,i.add(a)}}function e_(i,t,e,n){let s;function r(c,l){const u=c.intersectObjects(i.children,!0).find(x=>{var M;return(M=x.object.parent)==null?void 0:M.userData.handle});if(!u)return;const f=u.object.parent,[p,d]=f.userData.handle;s={group:f,row:p,i:d,inside:l,plane:new Fn(new K(0,1,0),-u.point.y),offset:f.position.clone().sub(u.point),origin:f.position.clone()}}function o(c,l){if(!s)return;const u=c.ray.intersectPlane(s.plane,new K);if(!u)return;u.add(s.offset);const f=[u.x,u.z].map(p=>Math.round(p*100)/100);s.valid=so(l,s.row,s.i,f,s.inside),s.group.position.set(f[0],s.valid?0:.24,f[1]),s.to=f,t(s.valid?R("松开放置","Release to place"):R("此处放不下，松开撤回","No space here. Release to undo."))}function a(c){if(!s)return!1;const{row:l,i:u,group:f,inside:p,to:d,origin:x,valid:M}=s;return f.position.copy(x),s=null,!c&&M?(n(l,u),e(m=>{if(!so(m,l,u,d,p))return!1;const h=p<0?m.plots[l][u]:m.plots[0][p].room[u];return h?(h.pos=d,!0):!1},R("已移动","Moved"))):c||t(R("已放回原位","Returned to the original spot")),!0}return{start:r,move:o,finish:a,get active(){return!!s}}}function n_({ui:i,note:t,world:e,make:n,orb:s,glow:r,dispose:o,ping:a,pets:c,routeWeek:l}){const u=i.querySelector("section"),f=document.createElement("output");f.id="supplies",i.querySelector("div").after(f);const p=document.createElement("div"),d=document.createElement("div");p.id="projects",d.id="workbench",u.prepend(p,d);const x=[R("建屋","Build"),R("花圃","Plant"),R("装饰","Decor"),R("奇遇","Tales")];let M=-1,m=0,h,_=!1,y=-1,v=-1,b=-1,S=!1;const g=()=>M>=0&&M<3||b>=0,E=new Fe;e.add(E);const I=R("收集梦境碎片、穿越星门或完成剧情，带回更多材料。","Collect fragments, cross gates or finish a dream for supplies."),w=R("无法保存，请检查浏览器存储空间。","Check your browser storage to save."),D=Y=>t.textContent=Y;try{h=Cn()}catch{_=!0,D(w)}const F=(Y,Q,gt,xt)=>{const At=document.createElement("button");return At.textContent=Q,At.onclick=gt,xt&&(At.dataset.action=xt),Y.append(At),At},C=x.map((Y,Q)=>F(p,Y,()=>{M=M===Q?-1:Q,m=0,M>=0&&M<3&&(m=Math.max(0,h.plots[M].findIndex(gt=>!gt))),nt(),lt()},"tab"+Q));if(_)return p.hidden=!0,h={level:0},{update(){},target(){},tap(){},feast(){},inside:-1,radius:4.3};const G=document.createElement("button");G.id="starterTask",u.prepend(G);const z=hf(u,l,Y=>{h=Y,nt()}),B=u.querySelector(".weekBtn"),k=qx(h);k&&D(k),G.onclick=()=>{const Y=io(h);Y<0||(Y===2&&(M=3,m=0),bt(Q=>Kx(Q,Y),[R("松果屋建好了！","Your lodge is ready!"),R("窗台上多了一封信。","A letter appeared on the sill."),R("已领取 20 月币和 3 星砂！","Received 20 coins and 3 dust!")][Y]))};const X=e_(E,D,bt,(Y,Q)=>{M=Y,m=Q}),P=F(p,"",()=>{M=M===4?-1:4,nt(),lt()},"expand"),Z=Y=>{b=Y,M=0,m=0,S=!1,nt(),lt(),D(R("拖动家具摆放，点击选中","Drag furniture to place it. Tap to select."))};function dt(){b=-1,M=-1,S=!1,nt(),lt(),D(R("返回小岛","Back on the island"))}const _t=Y=>R(Hs[Y][1],Hs[Y][2]);function bt(Y,Q){const gt=Mn(Y);if(!gt){D(gt===!1?w:I);return}h=gt,a(784),D(Q),nt(),lt()}function nt(){var Pt,yt;X.finish(!0);const Y=io(h);if(B.hidden=Y>=0||b>=0||M>=0,B.hidden||z(h),G.hidden=b>=0||M>=0||Y<0,Y>=0&&(G.textContent=Zx(Y,h)),p.hidden=b>=0,i.classList.toggle("interior",b>=0),P.textContent=R("扩建","Grow"),f.textContent=pf.map((st,ft)=>["♧","◊","✧"][ft]+" "+R(...st)+" "+h.bag[ft]).join("　"),C.forEach((st,ft)=>st.setAttribute("aria-pressed",String(ft===M))),C[3].textContent=x[3]+" "+h.events.length+"/3",d.replaceChildren(),d.hidden=M<0,u.classList.toggle("working",M>=0),M<0)return;const Q=document.createElement("div");d.append(Q);function gt(st){m=(m+st+xt)%xt,nt(),lt()}const xt=b>=0?Bl.length:M===4?1:M===3?yo.length:h.plots[M].length;F(Q,"‹",()=>gt(-1),"prev").ariaLabel=R("上一个","Previous");const At=document.createElement("strong");Q.append(At),At.textContent=M===4?R("岛屿","Island")+" Lv."+(1+(h.level||0)):(b>=0?R("家具","Furniture"):x[M])+"　"+(m+1)+" / "+xt,F(Q,"›",()=>gt(1),"next").ariaLabel=R("下一个","Next"),F(Q,"×",()=>{if(b>=0)return dt();M=-1,nt(),lt()},"close").ariaLabel=R("关闭","Close");const ct=document.createElement("small");if(d.append(ct),M===4){Q.querySelectorAll("button").forEach((ft,U)=>ft.hidden=U<2);const st=mf[h.level||0];ct.textContent=st?R("增加一栋房屋、一块花圃和一件装饰的空间","Adds space for a home, a garden bed and a decoration."):R("已扩建到最大面积","Your island is fully expanded."),st&&(F(d,R("扩建 · ","Expand · ")+Vi(st),()=>bt(xf,R("新岸线升起了！","A new shoreline rises!")),"grow").disabled=st.some((ft,U)=>ft>h.bag[U]));return}const Lt=()=>F(d,R("↻ 旋转","↻ Rotate"),()=>bt(st=>{const ft=b>=0?st.plots[0][b].room[m]:st.plots[M][m];return ft?(ft.angle=((ft.angle||0)+1)%8,!0):!1},R("已旋转 45°","Rotated 45°")),"rotate");if(b>=0){const st=h.plots[0][b],ft=(Pt=st.room)==null?void 0:Pt[m];if(ct.textContent=_t(st.id)+" · "+(ft?R(...Jn[ft.id]):R("选择家具后拖动摆放","Choose a piece, then drag to place.")),ft)Lt(),F(d,R("收起","Remove"),()=>bt(U=>{const Wt=U.plots[0][b].room[m];return Wt?(Jn[Wt.id][3]&&Ve(U,Wt.id,1),U.plots[0][b].room[m]=null,!0):!1},R("已收起","Removed")),"remove");else for(const[U,Wt]of Object.entries(Jn))Wt[3]&&!Fi(h,U)||F(d,R(...Wt),()=>bt(Vt=>{var ee;const zt=(ee=Vt.plots[0][b]).room??(ee.room=Array(Bl.length).fill(null)),Ct=_f(Vt,0,m,b,U);if(zt[m]||!Ct)return!1;if(Wt[3]){if(!Fi(Vt,U))return!1;Ve(Vt,U,-1)}return zt[m]={id:U,pos:Ct},!0},R("已摆放","Placed")),U);F(d,R("出门","Outside"),dt,"outside");return}if(M===3){const st=h.events.find(Wt=>Wt.which===m),ft=yo[m],U=[R("建好房屋，等伙伴回家休息。","Build a home and wait for a resident to rest."),R("留一朵盛开的花，等伙伴来访。","Leave a flower in bloom for a visitor."),R("摆放装饰，等两位伙伴相聚。","Place a decoration and let two friends meet.")];ct.textContent=st?st.actors.map(ye).join(" × ")+" · "+R(ft[0],ft[1])+" — "+R(ft[2],ft[3])+" +"+Vi(ft[4]):"◇ "+U[m];return}const Et=h.plots[M][m];function Dt(st,ft,U){return F(d,ft,()=>bt(Wt=>sa(Wt,M,m,st),U),st)}if(Et)if(M===1){ct.id="growing";const st=Ri(Et);ct.textContent=_t(Et.id)+" · "+(st?R("盛开","In bloom"):Math.ceil((Et.due-Date.now())/1e3)+" s")+(Et.tended?R(" · 伙伴照料 −15 秒"," · Tended −15 s"):"");const ft="+"+Vi(Et.id==="lily"?[0,3,1]:[2,1,1]);st?Dt("harvest",R("收获 ","Harvest ")+ft,ft):Dt("water",Et.water?R("已浇水","Watered"):R("浇水 −30 秒","Water −30 s"),R("嫩芽舒展开了。","The leaves unfurl.")).disabled=!!Et.water}else{const st=Vi(Hs[Et.id][3]);if(ct.textContent=_t(Et.id)+" · "+R("拖动或点空地移动","Drag or tap empty ground"),Lt(),M===0&&F(d,R("进屋","Enter"),()=>Z(m),"enter"),(yt=Et.room)!=null&&yt.some(Boolean)){ct.textContent+=R(" · 拆除前请收起家具"," · Remove furniture before reclaiming");return}Dt("store",R("拆回材料 ","Reclaim ")+st,"+"+st)}else{ct.textContent=I;for(const[st,[ft,,,U]]of Object.entries(Hs)){if(ft!==M)continue;const Wt=Dt(st,_t(st)+" · "+Vi(U),_t(st)+" ✧ "+R("已放置","Placed"));Wt.disabled=U.some((Vt,zt)=>h.bag[zt]<Vt)}}}function lt(){var Lt;if(o(E),E.clear(),b>=0){const Et=h.plots[0][b],Dt=new Fe;E.add(Dt),nu(Dt,Et.id==="cottage"?"room":"tower");for(const Pt of[-2,2])r(Dt,16758384,1.7,1.68,.74).position.set(Pt,1.68,-2.72);(Lt=Et.room)==null||Lt.forEach((Pt,yt)=>{if(!Pt)return;const st=new Fe;if(E.add(st),st.position.set(Pt.pos[0],0,Pt.pos[1]),st.rotation.y=(Pt.angle||0)*Math.PI/4,st.userData.handle=[0,yt],nu(st,Pt.id),Pt.id==="light"&&r(st,16764800,1.6,1.2,.76),yt===m){const ft=new fe(new De(Jn[Pt.id][2],.025,6,32),new Le({color:7929855}));ft.rotation.x=Math.PI/2,ft.position.y=.065,st.add(ft)}});return}let Y,Q=null;const gt=Et=>(Et.userData.plot=Q,Y?(Et.position.sub(Y.position),Y.add(Et)):E.add(Et),Et),xt=(...Et)=>gt(s(...Et)),At=(Et,Dt,Pt,yt,st,ft)=>gt(n(new Oe(yt,yt*1.15,st,10),ft,Et,Dt,Pt)),ct=16763765;h.plots.forEach((Et,Dt)=>Et.forEach((Pt,yt)=>{const[st,ft]=Kr(h,Dt,yt);Y=new Fe,E.add(Y),Y.position.set(st,0,ft),Y.rotation.y=((Pt==null?void 0:Pt.angle)||0)*Math.PI/4,Pt&&(Y.userData.handle=[Dt,yt]),Q=[Dt,yt];const U=h.plots[Dt][yt],Wt=Dt===M&&yt===m;if((Wt||!U&&M===Dt)&&(gt(n(new De([.87,.53,.52][Dt],Wt?.045:.015,5,32),Wt?8454143:ct,st,.09,ft,!0)).rotation.x=Math.PI/2),!!U)if(Dt===0){const Vt=U.id==="observatory",zt=Vt?1.82:1.16;At(st,zt/2,ft,.64,zt,Vt?5334686:11693157);for(const ee of[.1,zt])At(st,ee,ft,.71,.085,ct);if(Vt)xt(.71,3575219,st,zt,ft).scale.y=1.03,gt(n(new De(.53,.035,6,28),ct,st,zt+.69,ft,!0)).rotation.z=.5;else for(let ee=0;ee<3;ee++)gt(n(new Pn(1-.2*ee,.86,10),[4732788,8474777,13137308][ee],st,zt+.39+ee*.33,ft));xt(.095,ct,st,zt+1.51,ft,!0);const Ct=xt(.3,ct,st,.38,ft+.62,!0);Ct.scale.set(.8,1.55,.4),r(Ct,ct,1.9,0,.8);for(const ee of[-.46,.46])xt(.11,ct,st+ee,zt-.29,ft+.46,!0)}else if(Dt===1){At(st,.08,ft,.44,.17,9918068);const Vt=Ri(U),zt=U.id==="lily",Ct=Vt?.77:U.water?.52:.33;At(st,Ct/2,ft,.04,Ct,6344864);for(const qt of[-1,1])xt(.19,5952660,st+qt*.15,.28,ft).scale.set(1,.4,.52);const ee=zt?16756191:8584683;if(Vt)for(let qt=0;qt<6;qt++){const N=qt*Math.PI/3,T=xt(.138,ee,st+Math.cos(N)*.21,Ct+Math.sin(N)*.19,ft,!0);T.scale.set(zt?1.45:1,zt?.72:1.55,.8),T.rotation.z=N}const Kt=xt(.14,Vt?ct:ee,st,Ct,ft+.06,!0);Vt&&r(Kt,ee,1.7,0,.8)}else{const Vt=U.id==="crystal";if(At(st,.54,ft,.045,1.08,ct),xt(.08,16764531,st,.64,ft+.16,!0).scale.set(.6,1.25,1.65),U.id==="chime"){At(st,1.16,ft,.39,.09,ct);for(let Ct=-1;Ct<=1;Ct++)At(st+Ct*.23,.85,ft,.034,.65-.17*Math.abs(Ct),8519679)}else{const Ct=Vt?7728895:ct,ee=gt(n(Vt?new ve(.37):new Ke(.253,12,8),Ct,st,1.13,ft,!0));ee.scale.y=1.37,r(ee,Ct,2.25,0,.94)}}})),Y=null,Q=null;for(const Et of h.events)if(Et.which===2&&(gt(n(new De(.72,.032,6,40),ct,0,1.19,0,!0)).rotation.x=1.2),Et.which===1)for(let Dt=0;Dt<9;Dt++)xt(.044,16449400,Math.sin(Dt*2.4)*1.94,.6+.54*Math.sin(Dt),1.6+.5*Math.cos(Dt),!0);v=h.plots[1].map(Et=>+Ri(Et)).join("")}nt(),lt();const Tt=performance.now();function $(Y){var At;const Q=Y.intersectObjects(E.children,!0).find(ct=>{var Lt;return((Lt=ct.object.parent)==null?void 0:Lt.userData.handle)||ct.object.userData.plot});if(!Q){if(!g()||!(b>=0?(At=h.plots[0][b].room)==null?void 0:At[m]:h.plots[M][m]))return;const Lt=Y.ray.intersectPlane(new Fn(new K(0,1,0),0),new K);if(!Lt)return;const Et=[Lt.x,Lt.z];if(!so(h,M,m,Et,b)){D(R("这里没有足够的空间","Not enough space here"));return}bt(Dt=>{var yt;const Pt=b>=0?(yt=Dt.plots[0][b].room)==null?void 0:yt[m]:Dt.plots[M][m];return!Pt||!so(Dt,M,m,Et,b)?!1:(Pt.pos=Et,!0)},R("已移动","Moved"));return}const[gt,xt]=Q.object.parent.userData.handle||Q.object.userData.plot;if(S&&gt===0)return Z(xt);S=!1,M=gt,m=xt,nt(),lt()}function it(){const Y=new Date().toDateString();if(!h.plots[0].some(Boolean)||h.daily===Y||!c().length)return;const Q=c()[0].name,gt=Mn(xt=>xt.daily===Y||!xt.plots[0].some(Boolean)?!1:(xt.daily=Y,xt.bag[1]++,xt.bag[2]++,!0));gt?(h=gt,nt(),D(ye(Q)+R("分享星果，送来今日礼物 · 月露 +1 · 星砂 +1"," shared star fruit. Daily gift · Dew +1 · Dust +1"))):gt===!1&&D(w)}function V(Y,Q){const gt=Math.floor(Math.max(0,Y-Tt)/6e3)%4;if(gt===3)return;const xt=h.plots[gt],At=xt.flatMap((Pt,yt)=>Pt?[yt]:[]);if(!At.length)return;const ct=At[(gt===2?Math.floor(Q/2):Q)%At.length],[Lt,Et]=Kr(h,gt,ct),Dt=(xt[ct].angle||0)*Math.PI/4;return gt===0?[Lt+Math.sin(Dt)*1.1+(Q%2?1:-1)*.42,.6,Et+Math.cos(Dt)*1.1]:[Lt+(Q%2?1:-1)*(.47+.2*Math.floor(Q/2)),gt===0?.62:1.3,Et+(gt===0?1.03:.35)]}function pt(Y,Q){if(X.active||b>=0)return;const gt=Math.floor(Y/1e3);if(gt===y)return;y=gt;const xt=Math.max(0,Y-Tt),At=c().map(Dt=>Dt.name),ct=Math.floor(xt/6e3)%4;if(!Q&&At.length&&xt%6e3>1900&&ct<3){const Dt=h.plots[1].findIndex(Pt=>Pt&&!Pt.tended&&!Ri(Pt));if(ct===1&&Dt>=0&&bt(Pt=>sa(Pt,1,Dt,"tend"),ye(At[0])+R("帮花圃浇了水。"," watered the garden.")),!(ct===0&&xt<24e3&&io(h)===1)&&!h.events.some(Pt=>Pt.which===ct)&&h.plots[ct].some(Pt=>Pt&&(ct!==1||Ri(Pt)))&&(ct!==2||At.length>=2)){const Pt=yo[ct];bt(yt=>ru(yt,ct,At),"✧ "+R(Pt[0],Pt[1])+" · "+R(Pt[2],Pt[3])+" +"+Vi(Pt[4]))}}v!==h.plots[1].map(Dt=>+Ri(Dt)).join("")&&(lt(),nt());const Lt=d.querySelector("#growing"),Et=h.plots[1][m];Lt&&Et&&!Ri(Et)&&(Lt.textContent=Lt.textContent.replace(/\d+ s/,Math.ceil((Et.due-Date.now())/1e3)+" s"))}return{target:V,update:pt,tap:$,feast:it,drag:X,move(Y){X.move(Y,h)},refresh(Y){h=Y,nt()},get editing(){return g()},get inside(){return b},get walking(){return S},get radius(){return gf(h)},get plots(){return h.plots},get cabin(){return h.plots[0][b]},walk(){S=!S,M=-1,nt(),lt()},blocked(Y,Q){return h.plots[0].some((gt,xt)=>{if(!gt)return!1;const[At,ct]=Kr(h,0,xt);return Math.hypot(Y-At,Q-ct)<.88})}}}function i_(i,t,e,n,s,r,o,a,c,l,u){const f=new fr,p=new pn(42,1,.1,80);f.background=new te(1381440),f.fog=new Ts(3154003,.036),f.add(new dr(16772863,8939770,2));const d=new bs(16772016,2.3);d.position.set(-4,7,4),f.add(d);const x=(V,pt,Y,Q,gt,xt=!1)=>{const At=new fe(V,xt?new Le({color:pt}):new _n({color:pt}));return At.position.set(Y,Q,gt),f.add(At),At},M=(V,pt,Y)=>x(new Oe(V,V*.92,.22,64),Y,0,pt,0),m=(V,pt,Y,Q,gt,xt)=>x(new Ke(V,20,12),pt,Y,Q,gt,xt),h=16766615;M(4.4,-.32,5720451),M(4.3,-.15,3372407);for(const V of[1.05,4.29])x(new De(V,.035,6,80),h,0,.01,0,!0).rotation.x=Math.PI/2;const _=[f.children[2],f.children[3],f.children[5]];M(1,.01,3775424);const y=m(1.12,16770748,0,3,-5,!0);e(y,h,7,0,.88);for(const V of[1.45,1.58])x(new De(V,.014,6,80),h,0,3,-5,!0);for(const V of f.children.slice(f.children.indexOf(y)))V.userData.celestial=!0;const v=n(f,950,9,8,16769195,.08);for(let V=0;V<13;V++){const pt=V*.31-.3,Y=Math.cos(pt)*3.82,Q=-Math.sin(pt)*3.82,gt=.6+V*7%5*.19;x(new Oe(.045,.11,gt),7753847,Y,gt/2,Q),m(.55,V%2?9788065:3438978,Y,gt,Q).scale.y=1.3,m(.34,14323112,Y-.28,gt+.32,Q+.15)}const b=f.children.slice(f.children.indexOf(v)+1),S=m(.15,16756067,0,.65,0,!0);e(S,h,1.7,0,.95);for(let V=0;V<8;V++){const pt=V*Math.PI/4,Y=m(.15,16754887,.38*Math.sin(pt),.29,.38*Math.cos(pt));Y.scale.set(.85,.45,1.85),Y.rotation.order="YXZ",Y.rotation.y=pt,Y.rotation.x=-.28}const g=new vs(new ve(.065),new Le,160);f.add(g);for(let V=0;V<g.count;V++){const pt=3.15+.88*Math.abs(Math.sin(V*7));g.setMatrixAt(V,new Ee().makeTranslation(pt*Math.cos(V*2.4),.1+.09*Math.sin(V),pt*Math.sin(V*2.4))),g.setColorAt(V,new te([16756703,16769689,9108462][V%3]))}const E=f.children.slice(2);_.push(g);const I=document.createElement("div");I.id="haven",I.innerHTML='<h2>✧　月湾家园　✧</h2><div></div><section style="position:static;transform:none"><p aria-live="polite"></p><button>召集</button><button>星契组队</button><button>下一组</button><button>回馆</button></section>',i.append(I);const[w,D,F,C]=I.querySelectorAll("button"),G=I.querySelector("p"),z=ps(),B=ur(z),k=[...new Set([...B,...Object.keys(z.friends).filter(V=>mn(V,z).unlocked)])];let X=0,P=[],Z=0;const dt=V=>V.traverse(pt=>{var Y,Q;pt.isInstancedMesh&&pt.dispose(),(Y=pt.geometry)==null||Y.dispose(),(Q=pt.material)==null||Q.dispose()});function _t(){for(const pt of P)f.remove(pt),dt(pt);P=k.slice(X,X+6).map(pt=>{const Y=ws(pt,f,null,e,mn(pt,z));return Y.name=pt,Y.scale.setScalar(2.3),Y});const V=ra(B,z);I.querySelector("div").textContent=k.length+" 位居民　"+(V?B.join(" × ")+" · "+V.rank:"轻触星灵，听听它的心事"),G.textContent=P.length?P.map(pt=>pt.name).join("　"):"在两场梦里结识同一位伙伴，积累 5 ♥ 后入住",F.hidden=k.length<=6,w.hidden=!P.length,Zr(I)}_t();const bt=n_({ui:I,note:G,world:f,make:x,orb:m,glow:e,dispose:dt,ping:r,pets:()=>P,routeWeek:u}),nt=t_({world:f,cam:p,ui:I,room:i,keys:a,joy:c,reset:l,garden:bt,sun:d,stars:v,still:s,terrain:E,rim:_,woods:b,moon:y,make:x,note:G}),lt=jx({ui:I,garden:bt,world:f,names:k,ping:r,reset:l,still:s,note:G});F.onclick=()=>{X=X+6>=k.length?0:X+6,_t()},w.onclick=()=>{Z=performance.now()+6500,r(784),G.textContent=P.map(V=>V.name).join("、")+"围在月泉边分享星果。",Zr(G),bt.feast()},D.onclick=()=>{o(),vf()},C.onclick=o;const Tt=new Ll,$=new K;function it(V){return Tt.setFromCamera(new Ht(V.clientX/innerWidth*2-1,1-V.clientY/innerHeight*2),p),Tt}return{start(V){var pt;bt.walking||(pt=bt.drag)==null||pt.start(it(V),bt.inside)},move(V,pt,Y,Q){var gt;bt.walking?nt.look(pt,Y):Q>=6&&((gt=bt.move)==null||gt.call(bt,it(V)))},finish(V){var pt;(pt=bt.drag)==null||pt.finish(V)},tap(V){if(Tt.setFromCamera(new Ht(V.clientX/innerWidth*2-1,1-V.clientY/innerHeight*2),p),bt.editing&&bt.inside<0)return bt.tap(Tt);const pt=Tt.intersectObjects(P,!0)[0];if(!pt)return lt.tap(Tt)||bt.tap(Tt);let Y=pt.object;for(;Y.parent!==f;)Y=Y.parent;Y.userData.happy=performance.now()+2e3,r(660);const Q=P.find(xt=>xt!==Y),gt=Q&&ra([Y.name,Q.name],z);G.textContent=gt!=null&&gt.count?Y.name+"「和"+Q.name+"一起走过 "+gt.count+" 场梦了。下次去"+gt.site+"吧！」":Y.name+"「"+mn(Y.name,z).voice+"」",Zr(G),(bt.inside>=0||bt.walking)&&(G.textContent=ye(Y.name)+" · "+nt.activity(P.indexOf(Y),performance.now())),Q&&(Q.userData.happy=performance.now()+1500)},frame(V){lt.update(),lt.active||bt.update(V,V<Z),nt.frame(V);const pt=s?0:V*.001;S.position.y=.64+.08*Math.sin(pt*2),S.scale.setScalar(V<Z?1.8:1),v.rotation.y=pt*.035,P.forEach((Y,Q)=>{const gt=V<Z&&bt.inside<0,xt=V<Y.userData.happy,At=Q*6.283/P.length+1.57+pt*.36,ct=(pt+Q*.28)%24,Lt=ct>18&&!gt,Et=ct>11&&!Lt&&!gt,Dt=Lt?(Q%2?2:-2)+(Math.floor(Q/2)-1)*.55:Et?Q%2?.57:-.57:Math.sin(At)*(gt?1.28:2.32),Pt=Lt?-.72+Math.floor(Q/2)*.44:Et?1.7-Math.floor(Q/2)*1.48:Math.cos(At)*(gt?1.28:2),yt=(Lt?.42:1.02)+(xt?.65:0)+Math.sin(pt*(Et?6:2)+Q)*.12,st=!gt&&(lt.target(Y.name,V)||nt.routine(Q,V)||bt.target(V,Q));Y.scale.setScalar(bt.inside>=0?1.57:2.3),st&&bt.inside>=0&&(st[0]=_s.clamp(st[0],-2.6,2.6),st[2]=_s.clamp(st[2],-2.6,2.6)),Y.position.lerp(st?$.set(st[0],st[1]+(xt?.65:0)+Math.sin(pt*2)*.08,st[2]):$.set(Dt,yt,Pt),s||!Y.userData.ready?1:.055),Y.userData.ready=!0,Y.rotation.y=Et||gt?-Math.sign(Dt)*1.12:Math.sin(At)*.36,st&&(Y.rotation.y=Q%2?-1:1),Y.rotation.z=(st?st[1]<1:Lt)?1.02:Math.sin(pt*3+Q)*.13}),t.render(f,p)},dispose(){lt.dispose(),nt.dispose(),dt(f),I.remove()}}}function s_(i,t,e,n){const s=document.createElement("div");s.id="quest",s.innerHTML='<div class="chapter"></div><button id="journey"></button><div id="choice" hidden><button>Keep</button><button>Release</button></div><div id="reply" role="status"></div>',i.append(s);const[r,o,a,c]=s.children,l=document.createElement("div");l.id="seal";const u=document.createElement("div");l.append(u);for(const m of t.symbols){const h=document.createElement("button");h.textContent=m,h.onclick=()=>{t.rune(m,e),M()},l.append(h)}const f=document.createElement("button");f.id="cast",f.onclick=()=>{n(),t.cast(e),M()},c.before(l,f);const p=(m,h)=>{h=ye(h),m.textContent!==h&&(m.textContent=h)},d=document.createElement("div");d.id="conversation",d.setAttribute("role","dialog"),i.append(d),d.hidden=!0;let x=null;const M=()=>{var y,v,b;const m=t.talk.current;if(m!==x&&(x=m,d.hidden=!m,i.classList.toggle("talking",!!m),d.replaceChildren(),m)){n(),t.stop();const S=document.createElement("strong"),g=document.createElement("p");S.textContent="✧　"+m.name+(m.rank?"　"+m.rank:""),g.textContent=m.line,d.append(S,g),m.options.forEach(([E],I)=>{const w=document.createElement("button");w.textContent=E,w.onclick=()=>{t.talk.current===m&&(e(620+I*100),t.talk.choose(I),M())},d.append(w)}),Zr(d),d.scrollTop=0,d.querySelector("button").focus({preventScroll:!0})}if(m)return;const h=t.step;p(r,"✧ "+t.title+"　"+Math.min(t.index+1,t.steps.length)+" / "+t.steps.length);const _=t.talk.partner;if(f.hidden=!_||!h||t.nearby&&!t.locked||!t.locked&&t.guide,f.hidden||p(f,t.talk.pair?"♢ "+t.talk.pair.names.join(" × ")+" · "+(t.talk.pair.count>=3?"三术合一":t.talk.pair.name):"✧ "+t.talk.visitor+" · "+(t.locked?((y=_.form)==null?void 0:y.id)==="moon"?"月读解印":"点亮一纹":((v=_.form)==null?void 0:v.id)==="wind"?"乘风追踪":((b=_.form)==null?void 0:b.id)==="bloom"?"花域寻踪":"星术引路")),l.hidden=!t.locked,t.locked&&p(u,"Tap in order　"+t.code.map((S,g)=>g<t.progress?"✓":S).join("  ")),o.hidden=!h||t.locked,a.hidden=!!h||!!t.answer,h){const S=h.prompt;p(o,t.nearby?"✦ "+S+" · Act":t.guide?"Stop · "+S:"Go to "+h.label+"　"+t.distance),o.classList.toggle("ready",t.nearby)}p(c,t.message||(!h&&!t.answer?"Where should the starlight go?":"")),s.hidden=!!t.answer&&!t.message};return o.onclick=()=>{n(),t.act(e),M()},a.children[0].onclick=()=>{t.finish("keep",e),M()},a.children[1].onclick=()=>{t.finish("release",e),M()},{update:M,activate:()=>{o.hidden||o.click()}}}const r_=/小魔女|魔法师|巫师|女巫|星术师|王子|公主|女王|国王|小精灵|精灵|旅人|探险家|水手|妈妈|爸爸|奶奶|爷爷|朋友|同学|姐姐|妹妹|哥哥|弟弟|陌生人|小女孩|小男孩|老师|外婆|外公|伙伴|小孩|孩子/g,o_=/[黑白橙橘金灰]?(?:色的?|小)?(?:狐狸|猫咪|猫(?!头鹰)|狗狗|狗|兔子|兔)/g,a_=/猫头鹰|夜枭|白鹿|小鹿|梅花鹿|鹿|鲸鱼|鲸|海豚/g,l_=/跳舞|起舞|旋转|挥手|招手|奔跑|跑步|追赶|追逐|逃跑|跳跃|蹦跳|跳起来|鞠躬|低头|哭泣|哭了|睡着|睡觉|打盹|躲藏|带路|跟随|点头|唱歌|飞翔|飞舞|飞行|飞起来/g,c_=/(?:没有|并没有|并未|并不|不会|没|别|不再|从未|不是|不想|不敢|无法|不能|不)(?:一只|一个|在|再|任何|看到|看见|正在|了|地)*$/,nl=i=>{var t;return((t=i.match(/猫头鹰|狐狸|猫|狗|兔|鹿|鲸|海豚/))==null?void 0:t[0])||i};function u_(i){var M,m;const t=i.replace(/(?:没有|没|并无|不存在|未曾)(?:看见|看到|遇到|遇见|出现)?(?:一只|一个|任何|了)?(?:猫头鹰|白鹿|小鹿|鹿|白狐狸|狐狸|小猫|猫|狗|兔子|鲸鱼|灯塔|城堡|木屋|神社|下雨|下雪|妈妈|爸爸|妹妹|哥哥)/g,""),e=[...new Set(t.match(r_)||[])].slice(0,4),n=[...new Set(t.match(o_)||[])].slice(0,3),s=[...e,...n,...t.match(a_)||[]].sort((h,_)=>_.length-h.length),r=new RegExp([...s,"我们","我","她","他","它"].join("|"),"g"),o=new Map;let a=[],c,l;for(const h of t.split(/[，。！？、；,!?\n]|然后|接着|后来|最后|随后/)){const _=[...h.matchAll(r),...h.matchAll(l_)].sort((v,b)=>v.index-b.index);let y=-1;for(const v of _){const b=v[0],S=h.slice(0,v.index);if(!c_.test(S))if(s.includes(b)||/^(我|我们|他|她|它)$/.test(b)){let g=b;if(b==="它"&&(g=l),(b==="他"||b==="她")&&(g=c),e.includes(g)?c=g:s.includes(g)&&(l=g),b==="我们"){a=e;continue}if(!g)continue;a=y>=0&&/^(和|与|跟|还有)$/.test(h.slice(y,v.index))?[...a,g]:[g],y=v.index+b.length}else for(const g of a){if(g==="我")continue;const E=nl(g);o.has(E)||o.set(E,[]),o.get(E).push(b)}}}const u=/丢失|遗失|弄丢|丢了|找不到|寻找|找回|搜寻|藏着|藏起/.test(t),f=/迷路|受伤|走散|被困|害怕|哭泣|救出|救了|救下/.test(t),p=(M=t.match(/钥匙|项链|花束|戒指|贝壳|羽毛|信封|[一封]信(?!号)|宝石|星星|月亮|灯笼|提灯|愿灯|水晶|铃铛|蝴蝶|花瓣/))==null?void 0:M[0],d=p!=null&&p.endsWith("信")?"信笺":p||(f?"暖光":"星砂"),x=(m=t.match(/(?:交给|还给|送给|递给|送到|给了)(?:了)?([^，。！？]{1,12})/))==null?void 0:m[1];return{text:t,people:e,animals:n,actions:o,action:h=>{var _;return((_=o.get(nl(h)))==null?void 0:_.join(" "))||""},lost:u,rescue:f,item:d,gift:p,recipient:x}}const na={星角鹿:/白鹿|小鹿|鹿/,月光猫头鹰:/猫头鹰|夜枭/,星鲸:/鲸鱼|鲸|海豚|鱼/,朱砂鸟居:/神社|鸟居|古寺|寺庙|樱花/,引航灯塔:/灯塔|海岸|海边|海岛|航海/,松林小屋:/木屋|雪夜|雪村|小屋|山村|风车/,星塔:/城堡|宫殿|塔楼|城市|小镇/,愿灯:/提灯|灯笼|愿灯|一盏/,星瓶:/星瓶|花瓶|魔法瓶/};function f_(i,t,e){var M,m;const{text:n,item:s,lost:r,rescue:o,recipient:a}=i,c=[],l=[],u=new Set;for(const h of t){const{name:_}=h;if(u.has(_))continue;u.add(_);const y=n.search(na[_]||_);if(y<0)continue;const v=/鸟居|灯塔|小屋|星塔|愿灯|星瓶/.test(_),b=_==="松林小屋"?((M=n.match(/小屋|木屋|风车/))==null?void 0:M[0])||"木屋":_==="引航灯塔"?"灯塔":_==="朱砂鸟居"?n.includes("神社")?"神社":"鸟居":na[_]?n.match(na[_])[0]:_,S=i.action(_),g=v?/灯|塔/.test(_)?"点亮":b==="风车"?"转动":/小屋/.test(_)?"敲门":"唤醒":o?"安抚":/睡/.test(S)?"轻唤":/跳舞|起舞/.test(S)?"共舞":/挥手|招手/.test(S)?"挥手":"结伴",E={at:y,target:h,label:b,verb:g,kind:v?"place":"meet"};(v?l:c).push(E)}c.sort((h,_)=>h.at-_.at),l.sort((h,_)=>h.at-_.at);const f=a&&c.find(h=>a.includes(h.label)||a.includes(nl(h.label))),p=c.filter(h=>h!==f).slice(0,2),d={kind:"collect",label:s,verb:r?"找回":"拾取",at:i.gift?n.indexOf(i.gift):1/0};if(p.push(d),l.length&&p.push(...l.slice(0,2)),p.sort((h,_)=>h.at-_.at),o&&l.length&&c.length&&!f){const h=l[l.length-1],_=p.indexOf(h);_>=0&&p.splice(_,1),p.push({...h,verb:"护送至"})}f?p.push({...f,kind:"give",verb:"交给"}):r&&c.length&&!o&&p.push({...c[0],kind:"give",verb:"归还"}),(p.length===1||s==="钥匙"||e||/穿过|追逐|带路|跟着|逃离/.test(n))&&p.splice(p.at(-1).kind==="give"?p.length-1:p.length,0,{kind:"cross",label:e?"云上星环":"回声之门",verb:s==="钥匙"?"解锁":"穿过"});const x=f?s+"的归途":o?"迷途相遇":r?"失落的"+s:e?"逐风之旅":l.length?l[0].label+"之约":c.length?c[0].label+"的邀请":"拾光之旅";for(const h of p){const{verb:_,label:y}=h;h.prompt={归还:"把"+s+"还给"+y,共舞:"与"+y+"共舞",结伴:"邀请"+y+"同行",挥手:"向"+y+"挥手",敲门:"敲响"+y+"的门",护送至:"护送"+((m=c[0])==null?void 0:m.label)+"到"+y}[_]||_+y}return{title:x,steps:p}}function h_(i,t,e){var k,X;const{text:n,item:s}=t,o=((k=e.find(P=>P.kind==="place"))==null?void 0:k.label)||(/海|鲸/.test(n)?"潮汐深处":/森林|树/.test(n)?"林间":"夜空"),[a,c,l]=/雪|冬/.test(n)?["雪中火种","积雪下面，有一团火一直没有熄灭。","❄"]:/海|船|鲸/.test(n)?["潮汐贝壳","退潮的时候，有只贝壳叫了你的名字。","≈"]:/花|神社|鹿/.test(n)?["月下花种","有一颗种子只在月光下发芽。","❀"]:["迷途星核","有颗星星一直找不到回家的路。","✦"],u=((X=e.find(P=>P.kind==="meet"||P.kind==="give"))==null?void 0:X.label)||"守梦人";function f(P){return/狐/.test(P)?"嘘，听听我尾巴上的铃声。":/鹿/.test(P)?"我角上的光，能照见藏起来的路。":/猫头鹰/.test(P)?"咕，我在树梢看见了另一条路。":/猫/.test(P)?"喵，月亮把秘密藏在了爪印里。":/狗/.test(P)?"汪！我闻到一条熟悉的小路。":/兔/.test(P)?"我的耳朵听见了地下的回声。":/鲸/.test(P)?"跟着我的歌声，别怕深水。":/奶奶|外婆|妈妈/.test(P)?"慢些走，我还记得你小时候的愿望。":/妹妹|弟弟/.test(P)?"你终于来了！我想给你看个秘密。":"我在"+o+"等你很久了。"}const p=t.rescue?"我一路走到这里，却找不到回去的路。":t.lost?"我知道"+s+"掉在哪里了。":/伤心|难过|孤独|哭/.test(n)?"你不用一个人走完这段路。":"你也听见那阵回声了吗？",d=e.find(P=>["meet","give"].includes(P.kind))||e[0],x=[],M=new Set,m=Mf(i),h=m?ra(ur()):null,_=e.filter(P=>P.kind==="meet"||P.kind==="give").map(P=>P.label).find(P=>{var Z;return(Z=bo(i,P))==null?void 0:Z.memories.some(dt=>dt.id!==i.id)}),y=m||_,v=y&&bo(i,y),b=v==null?void 0:v.memories.find(P=>P.id!==i.id),S=m?v??mn(m):null,g=S==null?void 0:S.form,E=m&&b;function I(P,Z){const dt=bo(i,P);return dt?dt.line+" "+Z:Z}let w="direct",D=null;function F(P,Z,dt){const _t=mn(P);D={name:P,line:Z,options:dt,rank:i.id==="SKY"||P==="守梦人"?"":_t.rank+" ♥ "+_t.score}}function C(P,Z){const dt=P.label;if(P===d)F(u,I(u,f(u)+p),[["一起继续走",Z],["问起另一条路",()=>{F(u,c+" 如果绕道去找它，你愿意吗？",[["去找"+a,()=>{w="detour",e.splice(e.indexOf(P)+1,0,{kind:"secret",label:a,verb:"探查",prompt:"探查"+a}),Z()}],["先完成约定",Z]])}]]),b&&D.options.push([E?"✦ 与"+y+"缔结星契":"✧ 追寻"+y+"的旧梦",()=>{F(y,v.line+" 那场梦留下了一盏灯。我们把它带来吧。",[["接起两场梦",()=>{w=E?"pact":"memory",e.splice(e.indexOf(P)+1,0,{kind:"beacon",label:"旧梦之灯",prompt:"唤回《"+b.title+"》",memory:!0}),Z()}],["留在此刻",Z]])}]),g&&D.options.push(["✦ "+y+" · "+g.site,()=>{e.splice(e.indexOf(P)+1,0,{kind:"beacon",trial:!0,label:g.site,prompt:"与"+y+"探查"+g.site}),Z()}]),h!=null&&h.count&&D.options.push(["♢ 双人秘境 · "+h.site,()=>{e.splice(e.indexOf(P)+1,0,{kind:"beacon",duo:!0,label:h.site,prompt:h.action}),Z()}]);else if(P.duo)F(m,h.line,[["听听"+h.names[1]+"的想法",()=>F(h.names[1],h.reply,[[h.action,()=>{w="duet",Z()}],["留待下次",Z]])]]);else if(P.trial){const _t=()=>F(y,S.voice+" 《"+b.title+"》的光落在这里。"+g.story,[[g.answers[0],()=>{w="trial",Z()}],[g.answers[1],()=>F(y,"光慢慢暗了下去。要不要再试一次？",[["再试一次",_t],["让它安睡",Z]])]]);_t()}else if(P.memory)F(y,(b.gift?"你送的"+b.gift:"那束星光")+"还在。要把它带到下一场梦吗？",[["一起守护它",Z],["把光送回过去",()=>{w=E?"homecoming":"echo",Z()}]]);else if(P.kind==="secret")F(u,"它在你手心里发亮。你想把这点光留给谁？",[["送给"+u,()=>{w="bond",Xs(i,u,"gift",a),Z()}],["让它照亮"+o,()=>{w="beacon",e.splice(e.indexOf(P)+1,0,{kind:"beacon",label:"许愿台",prompt:"在许愿台点灯"}),Z()}]]);else if(P.kind==="meet"||P.kind==="give"){const _t=P.kind==="give";F(dt,_t?"这是给我的"+s+"吗？我还以为再也见不到它了。":f(dt)+"要我陪你走一段吗？",[[_t?"把它交给你":"请跟我来",Z],["说起"+u,()=>F(dt,(w==="bond"?"我认得那束光。":"原来你们遇见了。")+"我会在这里留一盏灯。",[["点亮约定之灯",()=>{e.splice(e.indexOf(P)+1,0,{kind:"beacon",label:"约定之灯",prompt:"点亮约定之灯"}),Z()}]])]])}else Z()}function G(P,Z){D||F(P,I(P,f(P)),[["下一步去哪儿？",()=>F(P,Z?"去找"+Z.label+"吧。青色星芒会指路。":"你的故事已经走到尽头，下次也许会不同。",[["谢谢你",()=>{}]])],["晚点见",()=>{}]])}function z(P){const Z=D==null?void 0:D.options[P];if(!Z)return;const dt=yf(D.name);Xs(i,dt,"choice",Z[0]),D.main&&M.add(dt),D.main&&x.push(D.name+" · "+Z[0]),D=null,Z[1]()}function B(P){if(w==="duet")return{named:h.ends[P?0:1],ending:h.names.join("和")+"在"+h.site+"一同"+h.action+"。"+(P?"你把这段回忆带回了伙伴家园。":"它化作星光，为后来的人指路。"),choices:x.slice()};if(w==="trial")return{named:(S.master?"星耀 · ":"")+g.ending[P?0:1],ending:y+"与你唤醒了"+g.site+"。"+g.result[P?0:1]+(S.master?" 从此，两场梦之间多了一扇只有你们能打开的星门。":""),choices:x.slice()};if(b&&["memory","pact","homecoming","echo"].includes(w))return{named:{memory:["昨日来信","隔梦相望"],echo:["回声邮局","逆流的星"],pact:["双梦守望者","并翼星河"],homecoming:["归途灯塔","穿梦信使"]}[w][P?0:1],ending:y+(["homecoming","echo"].includes(w)?"把灯送回了《"+b.title+"》。":"把《"+b.title+"》的灯带到了这里。")+(P?"两场梦在瓶中相连。":"天上多了一道星桥。"),choices:x.slice(),source:b.id};const Z=w==="bond"?P?"掌心的约定":"两颗同行星":w==="beacon"?P?"不灭的灯":"星河归途":P?"瓶底留光":"夜空来信",dt=w==="bond"?u+"收下了"+a+"，"+(P?"把一半光藏进了你的口袋。":"你们的影子化作并肩的双星。"):w==="beacon"?o+(P?"从此有了一盏永不熄灭的灯。":"亮起了一条通向银河的小路。"):u+(P?"在瓶底留下一枚印记。":"抬头看着光点飞回星空。");return{named:Z,ending:dt,choices:x.slice()}}return{visitor:m,pair:h,partner:S,complete(P){var dt;const Z=[];if(m&&M.add(m),h){M.add(h.names[1]);const _t=Sf(h,i);Z.push(_t?"双人同行 "+_t+" 场 · "+h.site:"小队羁绊未保存")}for(const _t of M){if(_t==="守梦人"||i.id==="SKY")continue;if(!Xs(i,_t,"finish",P.named)){Z.push("羁绊未保存");continue}const bt=mn(_t);Z.push(_t+" ♥ "+bt.score+(bt.unlocked?_t===m||_t===(h==null?void 0:h.names[1])?" · "+bt.stage+(((dt=bt.form)==null?void 0:dt.name)||""):" · 可邀请同行":""))}return Z.join("　")},get current(){return D},get branch(){return w},sign:l,begin(P,Z){C(P,Z),D&&P!==d&&["give","meet"].includes(P.kind)&&(D.line=I(D.name,D.line)),D&&(D.main=!0)},chat:G,choose(P){const Z=D==null?void 0:D.main;z(P),Z&&D&&(D.main=!0)},ending:B}}const Gs=Math.PI*2;function d_({d:i,story:t,art:e,scene:n,group:s,put:r,shape:o,glow:a,sparks:c,heights:l,flying:u,gold:f,white:p,burst:d}){const{title:x,steps:M}=f_(t,e.targets,u),m=h_(i,t,M),h=m.visitor?ws(m.visitor,n,e,a,m.partner):null,_=m.pair,y=_==null?void 0:_.names[1],v=y&&mn(y),b=y&&ws(y,n,e,a,v),S=(et,at)=>{var H,W,q;return((W=(H=m.partner)==null?void 0:H.form)==null?void 0:W.id)===et||((q=v==null?void 0:v.form)==null?void 0:q.id)===et||(_==null?void 0:_.index)===at||(_==null?void 0:_.count)>=3},g=S("wind",0),E=S("moon",1),I=S("bloom",2);let w=null;function D(et){if(!(!h||!U()||m.current)){if(w=U(),Xs(i,m.visitor,"skill",!0),y&&Xs(i,y,"skill",!0),et(880),Ct){const at=E?Vt.length:1;for(let H=0;H<at&&Ct;H++)Kt(Vt[zt],et);return}yt=!At,Lt=_?_.names.join(" × ")+" · "+_.name+" · "+(_.count>=3?"三术合一":_.power):m.visitor+"「"+m.partner.voice+"」",Et=Dt+2300}}const F=new Le({color:8911615}),C=s(n),G=s(n),z=s(n),B=(et,at,H,W)=>r(et,new fe(new De(at,H,6,40),W)),k=new ve(1),X=new an,{item:P}=t;if(P==="钥匙"){B(C,.16,.037,f).position.y=.2,o(C,X,f,0,-.16,0,.052,.46,.052);for(const et of[-.34,-.21])o(C,X,f,.078,et,0,.15,.044,.052);C.rotation.z=-.54}else if(/信/.test(P)){o(C,X,p,0,0,0,.65,.4,.06);for(const et of[-1,1])o(C,X,f,et*.152,.082,.04,.364,.019,.014).rotation.z=et*.58;o(C,k,F,0,0,.06,.091)}else if(/星|光|砂/.test(P))for(let et=0;et<5;et++){const at=Gs*et/5;o(C,k,f,.149*Math.sin(at),.149*Math.cos(at),0,.14,.24,.116).rotation.z=-at}else if(/花|蝶|贝壳|羽毛/.test(P)){const et=new Le({color:16759271});for(let at=0;at<7;at++){const H=Gs*at/7;o(C,k,et,.15*Math.sin(H),.15*Math.cos(H),0,.109,.192,.074).rotation.z=-H}o(C,k,f,0,0,.07,.133)}else B(C,.31,.019,f),o(C,k,F,0,0,0,.18,.28,.18);a(C,5372666,1.83,0,.94),B(G,1.46,.037,F),B(G,1.56,.018,f);for(let et=0;et<10;et++){const at=Gs*et/10;o(G,k,p,Math.sin(at)*1.51,Math.cos(at)*1.51,0,.064,.143,.064).rotation.z=-at}const Z=o(z,k,F,0,.35,0,.12,.24,.12);a(z,6160375,1.4,.35,.91),B(z,.42,.017,F).rotation.x=Math.PI/2;let dt=123;for(const et of i.id+i.text)dt=Math.imul(dt,31)+et.codePointAt(0)>>>0;const _t=()=>(dt=Math.imul(dt,1664525)+1013904223>>>0)/4294967296,bt=c(n,165,2.25,4.5,10027007,.14,_t);bt.visible=!1;const nt=_t()>.5?1:-1;C.position.set(nt*(1.1+_t()*1.45),0,-3-_t()*5),G.position.set(-nt*(1.3+_t()*1.3),0,-8-_t()*4),G.rotation.y=nt*.22;const lt=(et,at)=>u?at:l(et.x,et.z)+1.42,Tt=lt(C.position,6+_t()*3);G.position.y=lt(G.position,8+_t()*4);const $=s(n),it=s($),V=new Le({color:16750543});for(let et=0;et<8;et++){const at=et*Gs/8;o(it,k,et%2?V:f,.27*Math.sin(at),.27*Math.cos(at),0,.125,.29,.093).rotation.z=-at}a(it,16751324,2.5,0,.89);const pt=s($);B(pt,.39,.024,f),o(pt,k,p,0,0,0,.22,.46,.22),a(pt,16764528,3,0,.93);const Y=new K,Q=new K,gt=new K;let xt=0,At=!1,ct="",Lt="",Et=0,Dt=0,Pt,yt=!1,st=0;const ft=new K,U=()=>M[xt],Wt=["☾","✦","❀"],Vt=Array.from({length:3},()=>Wt[Math.floor(_t()*3)]);let zt=0,Ct=!1;const ee=s(G);B(ee,.62,.043,f),o(ee,new Ke(.174,20,12),f,0,.12,0,1),o(ee,X,f,0,-.11,0,.16,.41,.13),ee.visible=P==="钥匙";function Kt(et,at){if(!(!Ct||!At)){if(et!==Vt[zt]){if(I&&w===U()){Lt="花冠护住了已点亮的星纹",Et=Dt+1800,at(440);return}zt=0,Lt="星纹熄灭了，按顺序再试一次",Et=Dt+1600,at(262);return}zt++,at(540+zt*112),Lt="",Et=0,zt===Vt.length&&(Ct=!1,ee.visible=!1,qt(at))}}function qt(et){const at=U();if(!(!at||m.current)){if(!At){yt=!yt;return}if(yt=!1,at.kind==="cross"&&P==="钥匙"&&zt<Vt.length){Ct=!0,Lt="",Et=0;return}m.begin(at,()=>N(at,et))}}function N(et,at){const H=et.target;H&&(H.reaction=Dt+2250),et.kind==="meet"?(Pt&&Pt!==H&&(Pt.arrived=ft.clone()),Pt=H,ft.copy(H.p.position),Lt=et.verb==="安抚"?et.label+"放松下来，跟上了你":et.label+"回应了你，与你同行"):et.kind==="secret"?(Lt=m.branch==="bond"?"伙伴接住了光，身边亮起一圈星尘。":"远处浮现了一座许愿台。",Pt&&m.branch==="bond"&&a(Pt.p,16751057,2.8,1,.85)):et.kind==="beacon"?(Lt="暖光穿过了整片夜空。",a(n,16758872,8,0,.9).position.copy(Y)):et.kind==="give"?(Lt=et.label+"接过了"+P+"，向你点头",Pt===H&&(Pt=null)):et.kind==="collect"?Lt="你拾起了"+P:et.kind==="cross"?Lt="门后传来你自己的回声":(Lt=et.verb==="护送至"?"暖光照亮了归途，伙伴平安到家了":et.label+"亮起了引路的光",et.verb==="护送至"&&Pt&&(Pt.arrived=Y.clone(),Pt.arrived.z+=1.45,Pt=null)),d(Y,Dt),at(550+xt*82),Et=Dt+2100,At=!1,xt++,$.visible=z.visible=C.visible=G.visible=!1}function T(et,at){if(ct||U())return;ct=et==="keep"?"收藏":"放飞";const H={title:x,answer:ct,...m.ending(et==="keep"),route:M.map(vt=>vt.prompt)},{ending:W}=H;function q(vt){const L=vt.endings||[vt.adventure].filter(Boolean);vt.endings=[H,...L.filter(j=>(j.named||j.answer)!==H.named)],vt.adventure=H}q(i);let ot=!1;try{const vt="dream.v1."+i.id,L=localStorage.getItem(vt);if(L){const j=JSON.parse(L);j.text===i.text&&(q(j),i.endings=j.endings,localStorage.setItem(vt,JSON.stringify(j)),ot=!0)}}catch{}Lt=[oa(i,"end"),W+(ot?" 已写入档案 ":"")+m.complete(H)].filter(Boolean).join("　"),Et=Dt+6500,st=Dt,at(1174),bt.position.copy(Q),bt.position.y-=1.3,bt.visible=!0}function ut(et,at,H,W){Dt=H,b==null||b(at,W,et,!!U()&&w===U(),Y,-1),h==null||h(at,W,et,!!U()&&w===U(),Y),Q.copy(at);const q=U();for(const J of e.targets)if(J.arrived){const{x:ht,z:wt}=J.arrived;J.p.position.set(ht,l(ht,wt),wt),J.p.rotation.y=.12*Math.sin(et)}if(Pt&&(q==null?void 0:q.kind)==="give"&&q.target===Pt&&(Pt.arrived=ft.clone(),Pt=null),Pt){const J=innerWidth<600,ht=J?.75:1.1,wt=J?3.6:2.4,Ot=gt.set(at.x-ht*Math.cos(W)-wt*Math.sin(W),0,at.z+ht*Math.sin(W)-wt*Math.cos(W)),rt=et>0,Ut=rt?Math.min(1,(H-(Pt.last||H))*.004):1;Pt.last=H,ft.lerp(Ot,Ut);const Ft=Pt.p,It=/鲸|猫头鹰/.test(Pt.name);Ft.position.set(ft.x,(u?at.y-(It?-.32:1.08):l(ft.x,ft.z)+(It?2.24:0))+(rt?.08*Math.abs(Math.sin(et*6)):0),ft.z),Ft.rotation.y=W+.34*Math.sin(et*2),It&&/鲸/.test(Pt.name)&&Ft.scale.setScalar(.37)}if(bt.visible){const J=(H-st)/4400;bt.rotation.y=et*.85,bt.material.opacity=Math.max(0,1-J),ct==="放飞"&&et?bt.position.y=Q.y-1.3+5*J:bt.scale.setScalar(1-.68*Math.min(J,1)),J>=1&&(bt.visible=!1)}if(z.visible=!!q,C.visible=(q==null?void 0:q.kind)==="collect",G.visible=(q==null?void 0:q.kind)==="cross",$.visible=(q==null?void 0:q.kind)==="secret"||(q==null?void 0:q.kind)==="beacon",!q)return;if($.visible){const J=q.kind==="secret";it.visible=J,pt.visible=!J,$.position.set(J?-nt*4:nt*5,0,J?6:-5),$.position.y=lt($.position,J?7:5)+.13*Math.sin(et*2),$.rotation.y=Math.atan2(at.x-$.position.x,at.z-$.position.z),it.rotation.z=et*.55,Y.copy($.position)}else if(C.visible)C.position.y=Tt+.15*Math.sin(et*1.8),C.rotation.y=.76*Math.sin(et),Y.copy(C.position);else if(G.visible)Y.copy(G.position);else{const J=q.target;Y.copy(J.p.position),q.kind==="place"?(Y.y=lt(Y,4.8),/星塔|灯塔|小屋/.test(J.name)&&(Y.z+=2.3)):/鲸|猫头鹰/.test(J.name)||(Y.y+=1.25)}z.position.copy(Y),z.position.y+=q.kind==="cross"?1.86:C.visible?.66:.95,Z.position.y=.35+.11*Math.sin(et*3),z.rotation.y=et;const ot=Y.x-at.x,vt=Y.z-at.z,L=Math.hypot(ot,vt,u?Y.y-at.y:0);At=L<Rt.stopDistance+.46,G.visible&&P==="钥匙"&&(G.rotation.y=Math.atan2(-ot,-vt)),At?yt=!1:Ct=!1;const j=Math.atan2(ot,-vt)+W,O="↑↗→↘↓↙←↖"[(Math.round(j*8/Gs)%8+8)%8];Rt.distance=O+" "+Math.ceil(L)+" m"}const Rt={talk:m,frameSpeaker(et){var vt,L;z.visible=!1;const at=(vt=m.current)==null?void 0:vt.name,H=e.targets.find(j=>j.name===at)||((L=M.find(j=>j.label===at))==null?void 0:L.target);if(!H)return;const W=H.p.position.clone();W.y+=H.spirit||/猫头鹰|鲸/.test(H.name)?0:/鹿/.test(H.name)?1.35:/猫|狗|兔|狐/.test(H.name)?1.05:1.35;const q=H.spirit?1.15:/鲸/.test(H.name)?6:et.aspect<.7?2.9:2.45,ot=/鲸/.test(H.name)?new K().subVectors(et.position,W):new K(0,0,1).applyQuaternion(H.p.quaternion);ot.y=0,ot.lengthSq()<.001&&(ot.z=1),ot.setLength(q),et.position.copy(W).add(ot),et.position.y+=.24,W.y-=q*.13,et.lookAt(W)},cast:D,get boost(){return yt&&w===U()?g?(_==null?void 0:_.index)===0||(_==null?void 0:_.count)>=3?3:2:1.35:1},get stopDistance(){var et,at;return I&&w===U()&&((et=U())==null?void 0:et.kind)!=="cross"?4:((at=U())==null?void 0:at.kind)==="cross"?P==="钥匙"?3.65:.65:2},title:x,steps:M,code:Vt,symbols:Wt,rune:Kt,get locked(){return Ct},get progress(){return zt},update:ut,act:qt,finish:T,get destination(){return yt?Y:null},get guide(){return yt},stop(){yt=!1},get nearby(){return At},get step(){return U()},get index(){return xt},get answer(){return ct},get message(){return Dt<Et?Lt:""}};return Rt}const ia=Math.PI*2;function p_({scene:i,group:t,shape:e,ball:n,box:s,cone:r,ink:o,gold:a,white:c,heights:l,material:u,lit:f,glow:p,moving:d,rng:x,text:M,art:m,compact:h,batch:_,flying:y}){const v=C=>C.test(M),b=u(8009282),S=u(12987942),g=u(16772561),E=u(2184310),I=(C,G)=>t(i,C,l(C,G),G),w=(C,G,z,B,k,X,P,Z)=>e(C,s,G,z,B,k,X,P,Z),D=(C,G,z,B,k)=>{const X=new K(...z),P=new K(...B),Z=P.clone().sub(X),dt=X.lerp(P,.5);e(C,new Oe(.64,1,1,7),G,dt.x,dt.y,dt.z,k,Z.length(),k).quaternion.setFromUnitVectors(new K(0,1,0),Z.normalize())},F=v(/狐狸|猫咪|小狗|兔子/)?1.65:0;if(v(/鹿/)){const C=I(F,-1.45),G=m.register(C,"星角鹿"),z=u(v(/白鹿|雪鹿/)?16773858:13138759);e(C,n,z,0,.88,0,.34,.38,.61),e(C,n,z,0,1.19,.33,.235,.47,.233).rotation.x=.27;const B=t(C,0,1.57,.46);e(B,n,z,0,0,0,.33,.32,.34),e(B,n,g,0,-.108,.235,.207,.154,.183),e(B,n,o,0,-.066,.402,.076,.048,.04);for(const k of[-1,1]){e(B,n,z,k*.353,.154,0,.091,.205,.081).rotation.z=-k*.86,e(B,n,o,k*.168,.024,.282,.047,.067,.035),e(B,n,c,k*.16,.045,.31,.014);for(const Z of[-.33,.31])D(C,z,[.16*k,.07,Z],[.196*k,.88,Z],.069),e(C,n,o,k*.16,.066,Z,.075,.071,.09);for(let Z=0;Z<5;Z++)e(C,n,c,k*(.25+.056*Math.sin(Z*.79)),1+Z%2*.081,Z*.122-.26,.03);const X=[[k*.13,.2,0],[k*.23,.51,-.06],[k*.45,.68,-.1],[k*.52,.88,-.08]];for(let Z=1;Z<X.length;Z++)D(B,a,X[Z-1],X[Z],.046-Z*.006);D(B,a,X[1],[k*.17,.76,-.1],.023),D(B,a,X[2],[k*.36,.93,-.08],.021);const P=e(B,new ve(.048),a,...X[3],1,1.53,1);p(P,16761975,.61,0,.83)}d.push(k=>{C.rotation.y=-.42+.18*Math.sin(k),B.rotation.x=Math.sin(k*.82)*.11+G.energy*.48,B.rotation.z=.09*Math.sin(k*1.44),y&&(C.position.y=4+.2*Math.sin(k))})}if(v(/猫头鹰|夜枭/)){const C=t(i),G=m.register(C,"月光猫头鹰");e(C,n,b,0,0,0,.34,.435,.28),e(C,n,g,0,-.12,.1,.26,.29,.22);for(const z of[-1,1]){e(C,r,b,z*.205,.374,0,.139,.228,.13).rotation.z=-z*.33;for(const[k,X,P]of[[g,.194,.184],[a,.312,.109],[o,.365,.084],[c,.44,.019]])e(C,n,k,z*.14,.119,X,P);const B=t(C,z*.263,.022,0);for(let k=0;k<4;k++)e(B,n,k%2?E:b,z*(.21+k*.037),.04-k*.064,0,.288,.076,.08);d.push(k=>B.rotation.z=z*Math.sin(k*5)*.54)}e(C,r,a,0,.005,.366,.057,.152,.058).rotation.x=-2.93,d.push(z=>C.position.set(1+.58*Math.sin(z*.73),(y?5.6:2.14)+.21*Math.cos(z*1.5)+G.energy,-1.36))}if(v(/神社|鸟居|古寺|寺庙|樱花/)){const C=I(0,-6.8),G=m.register(C,"朱砂鸟居");for(const B of[-1,1]){w(C,S,2*B,2,0,.34,4.9,.35),w(C,o,2*B,.3,0,.44,1,.46),w(C,a,2*B,.82,0,.45,.075,.47),w(C,o,2*B,4.06,0,.69,.18,.6);for(let k=0;k<3;k++){const X=B*(1.34-k*.388);w(C,b,X,3.23,0,.023,.55,.023);const P=e(C,n,S,X,2.92,0,.165,.203,.165);e(C,n,a,X,2.731,0,.096,.041,.096),p(P,16750135,5,0,.89)}}w(C,S,0,3.55,0,5.64,.24,.22),w(C,S,0,4.33,0,6.16,.27,.48),w(C,o,0,4.53,0,6.7,.22,.71),w(C,b,0,3.97,.16,.58,.84,.13),e(C,new ve(.16),a,0,3.96,.26,1,1.55,.5);for(const B of[-1,1])w(C,o,B*3.39,4.62,0,.86,.21,.71).rotation.z=B*.24;const z=p(C,16756313,4,3.25,.25);d.push(B=>z.material.opacity=.19+.07*Math.sin(B)+G.energy*.62)}if(v(/灯塔|海岸|海边|海岛|航海/)){const C=I(4,-9),G=m.register(C,"引航灯塔");e(C,new lr(1),o,0,-.25,0,3,1.12,2.7);for(let X=0;X<6;X++)e(C,new Oe(1-(X+1)*.065,1-X*.065,1,16),X%2?g:S,0,X+1,0,1);e(C,new Oe(1,1,.2,16),E,0,6.55,0,1),e(C,new Oe(.58,.58,1,12),a,0,7.1,0,1),e(C,r,S,0,8,0,1,.95,1);for(let X=0;X<6;X++)w(C,o,.58*Math.sin(X*ia/6),7.1,.58*Math.cos(X*ia/6),.08,1.16,.08);const z=p(C,16767626,6,7,.9),B=t(C,0,7,0),k=e(B,r,new Le({color:16772513,transparent:!0,opacity:.09,depthWrite:!1,blending:er}),0,0,6,1.5,12,1.5);k.rotation.x=-Math.PI/2,d.push(X=>{B.rotation.y=X*.59,z.material.opacity=.59+.32*Math.cos(X*.59)+G.energy})}if(v(/木屋|雪夜|雪村|小屋|山村|风车/)){const C=I(2.5,-6),G=m.register(C,"松林小屋");w(C,b,0,1,0,3.6,2.55,3);for(const B of[-1,1])w(C,v(/雪/)?g:E,B,2.75,0,2.7,.25,3.65).rotation.z=-B*.62,w(C,a,B*1.08,1.3,1.51,.72,.83,.06),w(C,b,B*1.08,1.3,1.56,.07,.85,.056),w(C,b,B*1.08,1.3,1.56,.74,.07,.056);e(C,new Pn(2.53,1.39,4),b,0,2.78,0,1,1,.83).rotation.y=Math.PI/4,w(C,o,0,.74,1.536,.83,1.73,.09),w(C,b,1,3.31,0,.52,1.7,.62);const z=p(C,16758097,3,1.27,.62);if(z.position.z=1.64,d.push(B=>z.material.opacity=.46+.06*Math.sin(B*3)+G.energy),v(/风车/)){const B=t(C,0,3.03,1.96);for(let k=0;k<4;k++){const X=t(B);X.rotation.z=k*ia/4,w(X,b,0,1.31,0,.105,2.62,.1),w(X,g,.25,1.71,0,.44,1.65,.07)}e(B,n,a,0,0,.1,.23),d.push(k=>B.rotation.z=k*.48)}}if(v(/樱花|桃花|枫叶|秋天|落叶/)){const C=v(/枫叶|秋天|落叶/),G=f(C?16750139:16759519),z=Array.from({length:h?120:260},()=>[x()*22-11,x()*9,x()*22-11]),B=_(new mi(.052),G,z.length,(X,P)=>{X.position.set(...z[P]),X.scale.set(.82,1.44,.32),X.rotation.set(0,P*.23,P)}),k=new en;d.push(X=>{for(let P=0;P<B.count;P++){const[Z,dt,_t]=z[P];k.position.set(Z+.58*Math.sin(X+P),(dt+9-X*.57%9)%9,_t+.39*Math.cos(P+X)),k.rotation.set(X+P,P,X*.83+P),k.scale.set(.82,1.44,.32),k.updateMatrix(),B.setMatrixAt(P,k.matrix)}B.instanceMatrix.needsUpdate=!0})}}const m_=[{kind:"人物",name:"紫色星月礼裙，宽裙摆收腰",radii:[9,7,5,3,5,4],color:"紫",detail:"星月",finish:"绒毛"},{kind:"人物",name:"青色羽翼斗篷",radii:[8,1,3,6,4,2],color:"青",detail:"羽翼",finish:"金属"},{kind:"人物",name:"粉色荷花裙",radii:[9,7,5,3,5,4],color:"粉",detail:"花瓣",finish:"水晶"},{kind:"人物",name:"银色收腰长袍",radii:[9,7,5,3,5,4],color:"银",detail:"花瓣",finish:"金属"},{kind:"动物",name:"橙色狐狸，圆肚细颈",radii:[9,7,5,3,5,4],color:"橙",detail:"花瓣",finish:"金属"},{kind:"动物",name:"白色猫咪",radii:[9,7,5,3,5,4],color:"白",detail:"花瓣",finish:"金属"},{kind:"动物",name:"金色小狗",radii:[9,7,5,3,5,4],color:"金",detail:"花瓣",finish:"金属"},{kind:"动物",name:"银灰兔子",radii:[9,7,5,3,5,4],color:"银",detail:"花瓣",finish:"绒毛"},{kind:"建筑",name:"蓝色流线尖塔",radii:[9,6,4,3,2,1],color:"蓝",detail:"流苏",finish:"金属"},{kind:"建筑",name:"紫色洋葱圆顶",radii:[9,6,4,3,2,1],color:"紫",detail:"花瓣",finish:"金属"},{kind:"建筑",name:"青色宝塔飞檐",radii:[9,6,4,3,2,1],color:"青",detail:"花瓣",finish:"金属"},{kind:"建筑",name:"红色锥形钟楼",radii:[9,6,4,3,2,1],color:"红",detail:"花瓣",finish:"金属"},{kind:"物件",name:"金色流苏提灯",radii:[9,6,4,3,2,1],color:"金",detail:"流苏",finish:"金属"},{kind:"物件",name:"蓝水晶花瓶",radii:[9,7,5,3,5,4],color:"蓝",detail:"花瓣",finish:"水晶"},{kind:"物件",name:"粉色莲花灯",radii:[4,7,8,7,5,3],color:"粉",detail:"花瓣",finish:"金属"},{kind:"物件",name:"银色魔法瓶",radii:[9,7,5,3,5,4],color:"银",detail:"花瓣",finish:"金属"}];function g_(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Ge;c.morphTargetsRelative=a;let l=0;for(let u=0;u<i.length;++u){const f=i[u];let p=0,d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const x in f.attributes){if(!n.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+x+'" attribute exists among all geometries, or in none of them.'),null;r[x]===void 0&&(r[x]=[]),r[x].push(f.attributes[x]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const x in f.morphAttributes){if(!s.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[x].length!==i[0].morphAttributes[x].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+x+'" morph attribute.'),null;o[x]===void 0&&(o[x]=[]),o[x].push(f.morphAttributes[x]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let x;if(e)x=f.index.count;else if(f.attributes.position!==void 0)x=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,x,u),l+=x}}if(e){let u=0;const f=[];for(let p=0;p<i.length;++p){const d=i[p].index;for(let x=0;x<d.count;++x)f.push(d.getX(x)+u);u+=i[p].attributes.position.count}c.setIndex(f)}for(const u in r){const f=iu(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,f)}for(const u in o){const f=o[u][0].length;if(f!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let p=0;p<f;++p){const d=[];for(let M=0;M<o[u].length;++M)d.push(o[u][M][p]);const x=iu(d);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(x)}}}return c}function iu(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){const u=i[l];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;const f=u.isInterleavedBufferAttribute?Tn:u.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}const o=new t(r),a=new Gn(o,e,n);let c=0;for(let l=0;l<i.length;++l){const u=i[l];if(u.isInterleavedBufferAttribute){const f=c/e;for(let p=0,d=u.count;p<d;p++)for(let x=0;x<e;x++){const M=u.getComponent(p,x);a.setComponent(p+f,x,M)}}else o.set(u.array,c);c+=u.count*e}return s!==void 0&&(a.gpuType=s),a}const x_=new Float64Array(1);new Int32Array(x_.buffer);const us=Math.PI*2,__={金:16759368,银:11782911,白:16774370,蓝:3565252,青:1617071,绿:5815156,紫:10247900,粉:15892648,红:12598352,橙:15429937,黑:2498617,棕:8737331};function ls(i,t,e,n,s,r=0,o=!1){const a=new bl(i.map((d,x)=>new Ht(d,t*x/(i.length-1)))),c=[],l=[],u=o?32:64,f=o?14:32;a.getPoints(f).forEach(({x:d,y:x},M)=>{for(let m=0;m<u;m++){const h=us*m/u,_=e*d*(1+s*Math.cos(n*h+r*M/f));c.push(Math.cos(h)*_,x,Math.sin(h)*_);const y=M*u+m,v=M*u+(m+1)%u;M&&l.push(y-u,y,v,v,v-u,y-u)}});const p=new Ge;return p.setAttribute("position",new ge(c,3)),p.setIndex(l),p.computeVertexNormals(),p}function v_({scene:i,group:t,shape:e,put:n,ball:s,ink:r,white:o,gold:a,glow:c,moving:l,rng:u,text:f,heights:p,flying:d,compact:x}){const M=[],m=new _n({color:16762999,metalness:.52,roughness:.23,emissive:5580808}),h=(w,D=.44)=>new _n({color:w,roughness:D,side:On});function _(w,D=null){const F=m_.filter(z=>z.kind===w),C=F[D??Math.floor(u()*F.length)],G=new te(__[C.color]).offsetHSL((u()-.5)*.045,0,0);return{...C,color:G,fold:6+Math.floor(u()*8),curve:C.radii.map(z=>z/9*(.91+u()*.18))}}const y=(w,D,F,C=m,G=.012)=>{const z=n(w,new fe(new De(D,G,8,44),C),0,F);return z.rotation.x=Math.PI/2,z};function v(w,D,F,C){const G=new Wu(D.map(z=>new K(...z)));return n(w,new fe(new Tl(G,18,F,7),C))}function b(w,D){const F={p:w,name:D,energy:0};return M.push(F),F}function S(w,D){const F=/紫色|紫裙/.test(f)?0:/粉色/.test(f)?2:null,C=_("人物",F),{color:G,curve:z,fold:B}=C,k=/魔女|魔法师|巫师|女巫|星术师/.test(D),X=/公主|王子|国王|女王/.test(D),P=/探险家|旅人|水手/.test(D),Z=/精灵/.test(D);k&&G.set(5719725),X&&G.set(12337516),P&&G.set(3437690),Z&&G.set(4832412);const dt=h(G,C.finish==="金属"?.3:.56),_t=h(/奶奶|爷爷|老人/.test(D)?13222869:3482423),bt=h(16762777),nt=h(16157831),lt=t(w,0,1.5,0),Tt=b(w,D);if(k){e(lt,s,dt,0,.263,-.04,.52,.052,.46),n(lt,new fe(ls([1,.85,.57,.43,.2,.012],.67,.316,8,.04),dt),0,.245,-.04).rotation.z=.19,y(lt,.29,.348,m,.027),e(lt,new ve(.071),a,-.13,.916,-.04,1,1.62,1);const Y=t(w,.58,.15,.18);e(Y,new Oe(.025,.034,1.59,7),m,0,.72,0,1);const Q=e(Y,new ve(.13),a,0,1.64,0,1,1.55,1);c(Q,9559807,1.13,0,.82),l.push(gt=>{Q.rotation.y=gt,Y.position.y=.19+.06*Math.sin(gt*2)})}else if(X){y(lt,.235,.286,m,.039);for(let Y=0;Y<9;Y++){const Q=Y*us/9;e(lt,new Pn(.076,.202,5),m,Math.sin(Q)*.23,.38,Math.cos(Q)*.23,1,Y%3?1:1.47,1)}e(lt,new ve(.063),a,0,.352,.281,1,1.44,1)}else if(P)e(lt,s,dt,0,.222,0,.42,.044,.39),e(lt,s,dt,0,.281,0,.291,.164,.284),y(lt,.288,.301,m,.021),e(w,s,_t,0,.881,-.235,.308,.331,.183);else if(Z){for(const Y of[-1,1])e(lt,s,bt,.294*Y,.01,0,.064,.174,.064).rotation.z=-Y*.95,e(lt,s,m,.357*Y,.1,0,.022);y(lt,.24,.433,a,.012)}const $=[.44,.37,.275,.172,.196,.15].map((Y,Q)=>Y*(.75+.32*z[Q])),it=.34+u()*.13;n(w,new fe(ls($,1.22-it,1,B,.076,1.8),dt),0,it),y(w,$[0],it+.01,m,.019),y(w,$[3]+.012,it+(1.22-it)*.6,m,.029),e(w,s,bt,0,1.236,0,.093,.13,.092),e(lt,s,bt,0,0,0,.26,.274,.246),e(lt,s,_t,0,.066,-.068,.302,.285,.265);for(let Y=-4;Y<=4;Y++){const Q=Y*.285;e(lt,s,_t,.232*Math.sin(Q),.184+.027*Math.sin(Y),.218*Math.cos(Q),.077,.108+.03*Math.cos(Y),.06).rotation.z=.39}const V=[],pt=[];for(const Y of[-1,1]){const Q=Y;e(lt,s,_t,Q*.245,.01,.04,.062,.193,.11),e(lt,s,_t,Q*.237,.221,-.086,.118,.118,.118),e(lt,s,m,Q*.25,-.14,.106,.025,.047,.025),pt.push(e(lt,s,r,Q*.103,.001,.226,.035,.05,.023)),e(lt,s,o,Q*.095,.019,.246,.011),e(lt,s,nt,Q*.147,-.062,.196,.042,.019,.013),v(lt,[[.065*Q,.079,.233],[.108*Q,.091,.218],[.144*Q,.078,.199]],.009,_t);const gt=t(w,Q*.173,1.158,0);e(gt,s,dt,0,-.061,0,.107,.125,.107),e(gt,s,bt,0,-.279,0,.055,.185,.056),y(gt,.058,-.39,m,.011),e(gt,s,bt,0,-.47,0,.06,.083,.053),e(gt,s,bt,.044,-.455,.029,.03,.048,.026);const xt=t(w,Q*.102,.57,0);e(xt,s,o,0,-.26,0,.075,.275,.077),e(xt,s,dt,0,-.504,.034,.094,.072,.139),e(xt,s,m,0,-.48,.144,.043,.027,.025),V.push({arm:gt,leg:xt,sign:Y});for(let At=0;At<5;At++){const ct=At*us/5;e(lt,s,At%2?a:dt,Q*.217+Math.cos(ct)*.042,.178+.043*Math.sin(ct),.186,.034,.032,.027)}}v(lt,[[-.039,-.084,.231],[0,-.097,.232],[.039,-.084,.231]],.007,h(11289675)),y(w,.171,1.202),e(w,new ve(.054),a,0,1.12,.202,1,1.4,1);for(let Y=0;Y<B;Y++){const Q=us*Y/B;e(w,new ve(.028),a,Math.sin(Q)*$[0],it-.024,Math.cos(Q)*$[0],1,1.55,1)}if(Z||d||C.detail==="羽翼")for(const Y of[-1,1])for(let Q=0;Q<6;Q++){const gt=e(w,s,h(Q%2?16768957:16774655),Y*(.38+Q*.029),.83+Q*.07,-.21,.085,.34+Q*.036,.046);gt.rotation.z=Y*(-1.99+Q*.23)}return l.push(Y=>{lt.rotation.z=.05*Math.sin(Y*1.5)+Tt.energy*.26,lt.rotation.y=.12*Math.sin(Y*.9),pt.forEach(Q=>Q.scale.y=.05*(Math.cos(Y*2+1.3)>.996?.14:1))}),{limbs:V,state:Tt}}function g(w,D,F){const C=/狐/.test(w),G=/兔/.test(w),z=/狗|犬/.test(w),B=_("动物",C?0:z?2:G?3:1),k=h(/白/.test(w)?16774107:/黑/.test(w)?3156288:/橘|橙/.test(w)?14846526:B.color,.86),X=h(16773849),P=h(16160662),Z=[0,1.62,-.75][D],dt=[-1,-2.35,-3.76][D],_t=/睡|打盹/.test(F),bt=/跳|蹦/.test(F),nt=/跑|追/.test(F),lt=t(i,Z,0,dt),Tt=t(lt,0,1.07,.05),$=b(lt,w);n(lt,new fe(ls(B.curve.map((V,pt)=>[.24,.35,.37,.315,.24,.175][pt]*(.74+.42*V)),.87,1,B.fold,.018),k),0,.06),e(lt,s,X,0,.49,.256,.196,.314,.117),e(Tt,s,k,0,0,0,.468,.389,.394);for(const V of[-1,1]){const pt=t(Tt,.305*V,.235,0);pt.rotation.z=V*(z?-2.78:-.26);const Y=G?.75:z?.43:C?.405:.295;for(const Q of[!1,!0]){const gt=ls(z?[.65,1,.89,.03]:G?[.55,1,.79,.01]:[1,.81,.48,.01],Y*(Q?.7:1),Q?.091:.15,6,.016),xt=n(pt,new fe(gt,Q?P:k),0,.012,Q?.082:0);xt.scale.z=.63}if(e(Tt,s,X,V*.092,-.092,.344,.147,.104,.091),e(Tt,s,r,V*.17,.019,.366,.068,.089,.04),e(Tt,s,o,V*.154,.05,.402,.019),e(Tt,s,P,V*.277,-.075,.313,.058,.026,.022),e(lt,s,X,V*.19,.12,.29,.145,.105,.164),!z&&!G)for(let Q=0;Q<3;Q++)v(Tt,[[V*.148,-.1,.424],[V*.33,-.098+Q*.026,.419],[V*.54,-.141+Q*.06,.394]],.004,o)}e(Tt,s,r,0,-.058,.446,.05,.035,.034);const it=t(lt,.227,.16,-.16);v(it,[[0,0,0],[.31,.14,.01],[.49,.53,.01],[.37,.78,0]],C?.173:.083,k),e(it,s,X,.37,.78,0,C?.169:.086),y(lt,.265,.743,m,.03),e(lt,s,a,0,.67,.298,.064),l.push(V=>{lt.position.x=Z+(nt?Math.sin(V*1.8)*1.2:0),lt.position.z=dt+(nt?Math.cos(V*1.8)*.66:0),lt.position.y=(bt||nt?Math.abs(Math.sin(V*4))*(bt?.54:.14):0)+(d?4.24+.14*Math.sin(V):p(lt.position.x,lt.position.z))+$.energy*.4,Tt.rotation.z=.091*Math.sin(V*1.44)+$.energy*.36;const pt=_t?1-$.energy:0;Tt.rotation.x=pt*.56+$.energy*.21,lt.scale.y=1-pt*.41+Math.sin(V*2)*.015,it.rotation.z=Math.sin(V*(z?6:2)+$.energy*3)*(.24+.52*$.energy),lt.rotation.y=.19*Math.sin(V)})}function E(w,D,F,C){const G=t(i,w,p(w,D)-.24,D),z=_("建筑",C%4),B=.78+u()*.61,k=C%2?8:12,X=h(new te(6574474).lerp(z.color,.2)),P=h(z.color.clone().multiplyScalar(.6)),Z=new Oe(B,B*1.1,F,k);n(G,new fe(Z,X),0,F/2);const dt=z.curve.map(($,it)=>$*[1,.95,.72,.6,.44,.2][it]+(C%4===1?Math.sin(it*.63)*.35:0)),_t=F+B*2.14;n(G,new fe(ls(dt,B*2.14,B*1.26,k,.056,0,x),P),0,F),e(G,new ve(.12),a,0,_t,0,1,2.8,1);const bt=[],nt=[];for(let $=0;$<Math.floor(F);$++)for(let it=0;it<8;it++){const V=us*(it+.5)/8,pt=new Sl(.105,.32,x?1:3,x?4:6);pt.translate(Math.sin(V)*B*(1.075-$*.1/F),$+.6,Math.cos(V)*B*(1.075-$*.1/F)),nt.push(pt)}for(const $ of[.36,F-.25,F,F+.12])bt.push(new De(B*($<1?1.1:1.055),.041,x?4:6,x?18:32).rotateX(Math.PI/2).translate(0,$,0));for(const[$,it]of[[bt,m],[nt,a]])n(G,new fe(g_($),it)),$.forEach(V=>V.dispose());const lt=b(G,"星塔"),Tt=c(G,16759648,2.9,_t,.46);l.push($=>Tt.material.opacity=.38+.14*Math.sin($+C)+lt.energy)}function I(){const w=_("物件",/灯/.test(f)?0:/花瓶/.test(f)?1:3),D=t(i,1.66,d?5.12:1.43,-.32),F=b(D,/灯/.test(f)?"愿灯":"星瓶"),C=new Ad({color:w.color,emissive:w.color,emissiveIntensity:.42,roughness:.15,clearcoat:1,transparent:!0,opacity:.65,side:On});n(D,new fe(ls(w.curve,.62,.31,w.fold,.145,2),C),0,-.31);for(const z of[-1,1])y(D,.31*w.curve[z<0?0:5],.31*z,m,.022);e(D,new ve(.119),a,0,0,0,1,1.65,1);const G=c(D,w.color,1.96,0,.65);v(D,[[-.14,.29,0],[-.17,.47,0],[0,.59,0],[.17,.47,0],[.14,.29,0]],.015,m);for(let z=0;z<6;z++){const B=us*z/6,k=.3*w.curve[0];e(D,new ve(.04),m,k*Math.sin(B),-.38,k*Math.cos(B),1,2.5,1)}l.push(z=>{D.rotation.y=z*.63+F.energy*3,D.position.y=(d?5.1:1.42)+.095*Math.sin(z),G.material.opacity=.58+.21*Math.sin(z*2)+F.energy})}return{person:S,animal:g,tower:E,relic:I,register:b,targets:M}}const Ni=Math.PI*2;function M_(i,t,e,n,s=!1){const r=new fr,o=u_(i.text+bf(i.text)),a=o.text,c=i.plan,l=wf(a,c),u=c?[...c.places,...c.objects,...c.events,c.mood,c.action,a].join(" "):a,f=H=>H.test(u),p=f(/樱花|桃花|秋天|枫叶|落叶/),d=f(/灯塔|海|鲸|船|潜水|游泳|沙滩|湖|水面|河流|水下|大水/),x=p||f(/鹿|神社|木屋|树|森|林|花|草|山|公园|猫|狗|兔|狐狸/),M=f(/雪|冰川|冬天/),m=f(/城|宫殿|塔楼|学校|街|楼|家|房|村|车站|小镇|教室/),h=l||f(/飞|云端|天空|宇宙|星空|太空/),_=f(/雨|风暴/),y=f(/落日|夕阳|晚霞|黄昏|日出|火焰/),v=f(/黑暗|害怕|逃|追赶|恐怖|噩梦|焦虑|紧张|恐惧|不安/),b=new te(p?"#ff97c9":y?"#ff9969":M?"#a6e9ff":v?"#da5985":i.hue),S=new te(p?"#ffaccb":y?"#ff9261":v?"#8e477e":x?"#81d8cb":d?"#68bfff":"#c28aff").lerp(b,.22),g=t()*30;r.fog=new Ts(S,.032);const E=H=>new _n({color:H,roughness:.62}),I=H=>new Le({color:H});function w(H,W,q=0,ot=0,vt=0){return W.position.set(q,ot,vt),H.add(W),W}const D=(...H)=>w(H[0],new Fe,...H.slice(1)),F=new an,C=new Ke(1,s?14:24,s?10:16),G=new lr(1),z=new Pn(1,1,9);function B(H,W,q,ot,vt,L,j,O=j,J=j){const ht=w(H,new fe(W,q),ot,vt,L);return ht.scale.set(j,O,J),ht}const k=I(16770976),X=I(16775137),P=E(1381938),Z=E(4405873),dt=E(M?13171455:2583668);r.add(new dr(16772863,10060478,1.22));const _t=w(r,new bs(16768693,2.35),-8,14,6);_t.castShadow=!0,Object.assign(_t.shadow.camera,{left:-16,right:16,bottom:-16,top:16,near:.3,far:45}),_t.shadow.camera.updateProjectionMatrix(),_t.shadow.mapSize.set(1024,1024),_t.shadow.normalBias=.026,_t.shadow.bias=-35e-5,w(r,new bs(b,2.25),4,4,-7);const bt=w(r,new Zu(16759399,0,5),0,0,0),nt={value:0},lt=new Hn({side:xn,depthWrite:!1,uniforms:{clock:nt,base:{value:S},light:{value:b},seed:{value:g}},vertexShader:`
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
 }`}),Tt=B(r,new Ke(1,64,32),lt,0,0,0,54),$=n(r,4800,42,32,16775935,.14,t),it=B(r,C,X,-5,8,-25,3.15);e(it,b,4.8,0,.85);const V=(H,W)=>d?0:Math.sin(H*.33+g)*Math.cos(W*.41)*.53+.25*Math.sin(W*.68+H*.15),pt=new bi(86,86,s?80:148,s?80:148);pt.rotateX(-Math.PI/2);const Y=pt.attributes.position;for(let H=0;H<Y.count;H++)Y.setY(H,V(Y.getX(H),Y.getZ(H)));pt.computeVertexNormals();const Q=E(M?11131642:x?1393746:4206693),gt=new Hn({uniforms:{clock:nt,base:{value:S}},vertexShader:`
 varying vec3 v;uniform float clock;void main(){v=position;v.y=.06*sin(v.x*1.7+clock)+.07*cos(v.z*2.-clock);gl_Position=projectionMatrix*modelViewMatrix*vec4(v,1.);}`,fragmentShader:`
 varying vec3 v;uniform float clock;uniform vec3 base;
 void main(){vec3 n=normalize(cameraPosition-v);float d=length(cameraPosition-v);
 float wave=sin(16.*v.z+clock+2.*sin(v.x*2.+clock+v.z)+sin(8.*v.x+v.z*9.)+sin(v.x*14.-v.z*17.+clock));
 float b=pow(max(dot(normalize(-n.xz),normalize(vec2(-5.,-25.)+vec2(wave*3.,0.))),0.),75.);
 vec3 col=mix(vec3(.006,.028,.115),base,.08+.042*wave+.56*exp(-.26*d)+smoothstep(4.,45.,d)*.9);
 col+=vec3(1.,.78,.55)*b*smoothstep(.25,1.,wave)*smoothstep(2.,12.,d);
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 }`});w(r,new fe(pt,d?gt:Q)).receiveShadow=!0;const xt=new en;function At(H,W,q,ot){const vt=w(r,new vs(H,W,s?Math.ceil(q*(q>800?.38:q>=120?.73:1)):q));for(let L=0;L<q;L++)ot(xt,L),xt.updateMatrix(),L<vt.count&&vt.setMatrixAt(L,xt.matrix);return vt}At(z,Z,64,(H,W)=>{const q=W*Ni/64,ot=26+t()*10,vt=4+t()*12;H.position.set(Math.cos(q)*ot,-1,Math.sin(q)*ot),H.scale.set(4+t()*5,vt*2,6)});const ct=[];if(x||M||!d&&!m&&!h){for(let H=0;H<245;H++){const W=t()*46-23,q=t()*46-23;if(Math.abs(W)<3||Math.hypot(W,q-4)<5)continue;const ot=1+t()*4;p&&Math.abs(W)<3.2+.65*ot&&q>-12&&q<7||f(/木屋|风车|雪夜/)&&Math.hypot(W-2.5,q+6)<5||ct.push([W,V(W,q)-.2,q,ot])}At(F,P,ct.length,(H,W)=>{const[q,ot,vt,L]=ct[W];H.position.set(q,ot+L*.26,vt),H.scale.set(.16,L*.9,.16)}),At(p?new lr(1):z,p?E(f(/枫叶|秋天|落叶/)?15297323:16753103):M?E(13493758):dt,ct.length*3,(H,W)=>{const[q,ot,vt,L]=ct[Math.floor(W/3)],j=W%3;H.position.set(q,ot+L*(.46+.22*j),vt),H.scale.setScalar(L*(.28-j*.045)),H.scale.y=L*.56,p&&(H.position.x+=Math.sin(W*3.7)*.38*L,H.position.y=ot+L*(.67+j*.13),H.scale.set(.37*L,.26*L,.34*L))})}const Lt=[],Et=[];let Dt=0;const Pt=f(/快乐|开心|温馨|温暖|喜悦|幸福|兴奋|愉悦/),yt=f(/平静|宁静|安详|思念|想念|怀念/);Pt&&S.lerp(new te("#ffc584"),.42),yt&&b.lerp(new te("#9fdfff"),.36);const st=[...o.people,...(c==null?void 0:c.people)||[]],ft=v_({scene:r,group:D,shape:B,put:w,ball:C,ink:P,white:X,gold:k,glow:e,moving:Lt,rng:t,text:a,heights:V,flying:l,compact:s});f(/灯笼|提灯|灯盏|魔法瓶|花瓶|水晶瓶|愿灯|一盏|神灯/)&&ft.relic(),p_({scene:r,group:D,shape:B,ball:C,box:F,cone:z,ink:P,gold:k,white:X,heights:V,material:E,lit:I,glow:e,moving:Lt,rng:t,text:a,art:ft,compact:s,batch:At,flying:l});for(const[H,W]of[...new Set(st)].filter(q=>q&&!/^(无|自己|我|没有|未知)$/.test(q)).slice(0,4).entries()){const q=o.action(W),ot=/追逐|奔跑|跑步|追赶|逃跑/.test(q),vt=/跳舞|起舞|旋转/.test(q),L=/跳跃|蹦跳|跳起来/.test(q),j=/低头|鞠躬|哭|点头/.test(q),O=D(r),{limbs:J,state:ht}=ft.person(O,W);/小孩|孩子|小朋友/.test(W)&&O.scale.setScalar(.73);const wt=(H%2?1:-1)*((s?1.14:1.65)+Math.floor(H/2)*1.4),Ot=-1-H*.8;Lt.push(rt=>{const Ut=Math.sin(rt*(ot?7:2)+H),Ft=wt+(ot?1.5*Math.sin(rt):0);O.position.set(Ft,l?4.15+.32*Math.sin(rt+H):V(Ft,Ot),Ot),(L||vt)&&(O.position.y+=Math.abs(Math.sin(rt*3.1))*(L?.46:.15)),O.rotation.x=j?.27+.22*Math.sin(rt*2.5):0,O.rotation.z=vt?.12*Math.sin(rt*3):0,O.rotation.y=vt?rt*1.5:-wt*.23;for(const{arm:It,leg:Zt,sign:se}of J)It.rotation.z=se===1&&(/挥手|招手/.test(q)||ht.energy>.08)?2.54+.42*Math.sin(rt*5):se*(l?1.42:vt?1.8+Ut*.55:.27),It.rotation.x=se*Ut*(ot?.78:.1),Zt.rotation.x=-se*Ut*(ot?.76:.09)}),e(O,16768407,1.3,1.25,.22)}if(l){for(let ot=0;ot<7;ot++){const vt=ot*Ni/7,L=D(r,Math.sin(vt)*12,5+Math.sin(vt*.5)*6,-Math.cos(vt)*12);L.rotation.y=-vt,Et.push(L);for(const j of[1.86,2.01])w(L,new fe(new De(j,.022,8,80),j<2?k:X));for(let j=0;j<12;j++){const O=Ni*j/12,J=B(L,new ve(.08),X,Math.sin(O)*1.935,Math.cos(O)*1.935,0,1,j%3?1:2.8,1);J.rotation.z=-O,(!s||j%3===0)&&e(J,b,.93,0,.63)}Lt.push(j=>L.rotation.z=j*.16+ot)}const H=I(16772863);H.transparent=!0,H.opacity=.062,H.depthWrite=!1;const W=Array.from({length:24},()=>[t()*44-22,1+t()*10,t()*44-22]);At(new Ke(1,9,6),H,120,(ot,vt)=>{const[L,j,O]=W[Math.floor(vt/5)];ot.position.set(L+vt%5-2,j+t()*.6,O+t()),ot.scale.set(1.3+t(),.5+t()*.48,1.2)});const q=D(r);for(let ot=0;ot<9;ot++){const vt=D(q,t()*11-5,6+t()*2,-7-t()*6);for(const L of[-1,1]){const j=D(vt);B(j,C,X,L*.21,0,0,.245,.025,.091),Lt.push(O=>j.rotation.z=L*(.26+.7*Math.sin(O*4+ot)))}}Lt.push(ot=>{q.rotation.y=ot*.12,q.position.y=Math.sin(ot*.6)*1.4})}if(f(/灯|思念|心愿|愿望|怀念|庙|古镇|节日|烟火|烟花/))for(let H=0;H<24;H++){const W=D(r,t()*26-13,0,t()*26-13),q=t()*7+2;B(W,new Oe(.17,.11,.39,8),k,0,0,0,1),B(W,F,P,0,-.2,0,.21,.022,.21),e(W,16750402,2.4,0,.7),Lt.push(ot=>W.position.y=q+Math.sin(ot*.54+H)*.64)}if(f(/火车|列车|地铁|车厢|铁轨/)){const H=D(r);for(let W=0;W<5;W++){const q=D(H,(W-2)*3,0,0);B(q,F,E(8926030),0,.91,0,2.92,1.35,1.4),B(q,F,P,0,1.6,0,3.01,.14,1.53);for(const ot of[-.95,0,.95])B(q,F,k,ot,1.12,0,.57,.48,1.42);for(const ot of[-.91,.91])B(q,C,P,ot,.27,0,.29,.29,.77)}Lt.push(W=>H.position.set((W*2+25)%50-25,l?5:.4,-6))}function U(H,W,q,ot){if(l&&Math.hypot(H,q-4)<6)return;const vt=D(r,H,W,q);B(vt,z,Z,0,-ot*.54,0,ot,ot*1.3,ot).rotation.z=Math.PI,B(vt,G,dt,0,0,0,ot*1.06,ot*.23,ot*1.06),Lt.push(L=>vt.position.y=W+.25*Math.sin(L*.5+H))}if(h||!x&&!m&&!d)for(let H=0;H<14;H++)U((t()-.5)*38,4+t()*8,(t()-.5)*36,.65+t()*1.8);if(m)for(let H=0;H<15;H++)ft.tower((H%2?1:-1)*(4+t()*5),12-H*1.9,2+t()*6,H);if(f(/城堡|宫殿|古堡/)){ft.tower(0,-15,9,0);for(const H of[-1,1])ft.tower(H*2.1,-14,6,1)}if(f(/鲸|鱼|海豚/)){const H=D(r),W=ft.register(H,"星鲸"),q=new _n({color:8709887,emissive:3579903,emissiveIntensity:.8});for(let O=0;O<54;O++){const J=t()*3.45-1.75,ht=t()*2.4+.23,wt=Math.sqrt(1-(J/2.35)**2);B(H,C,q,J,.89*wt*Math.sin(ht),.939*wt*Math.cos(ht),.012+t()*.021)}const ot=n(H,200,1.62,.84,10087167,.091,t);ot.position.y=.26;const vt=E(3701428),L=E(12774906);B(H,C,vt,0,0,0,2.35,.88,.93),B(H,C,L,-.25,-.31,0,1.94,.61,.84),B(H,C,vt,1.95,.14,0,1.54,.42,.44).rotation.z=.23;const j=D(H,3.25,.49,0);for(const O of[-1,1])B(j,C,vt,.15,0,O*.66,.55,.12,1).rotation.y=O*.5,B(H,C,vt,.1,-.37,O*.99,.53,.14,.94).rotation.z=-.37,B(H,C,P,-1.34,-.08,O*.764,.089),B(H,C,X,-1.37,-.06,O*.84,.024);for(let O=0;O<16;O++)B(H,C,X,t()*2-1,.87,t()*.13-.065,.023);Lt.push(O=>{H.position.set(Math.sin(O*.23)*5,(l?5.4:2.48)+W.energy+Math.sin(O*.65)*.68,-4+Math.cos(O*.23)),H.rotation.set(.27,O*.23+.35,.1*Math.cos(O)),j.rotation.z=.36*Math.sin(2*O)})}if(o.animals.forEach((H,W)=>ft.animal(H,W,o.action(H))),f(/船|帆/)){const H=D(r,-3.5,0,-4);B(H,G,Z,0,.1,0,1.4,.42,.64),B(H,F,P,0,1.24,0,.07,2.5,.07),B(H,z,X,.35,1.48,0,.74,1.88,.1),Lt.push(W=>H.rotation.z=.09*Math.sin(W))}if(!d&&!M&&(x||f(/花|草|花园/))){let W=function(){return new _n({color:16757983,emissive:7481687})};const H=Array.from({length:840},()=>{const q=t()*32-16,ot=t()*32-16;return[q,V(q,ot),ot,.14+t()*.29]});At(new Pn(.014,1,4),dt,H.length,(q,ot)=>{const[vt,L,j,O]=H[ot];q.position.set(vt,L+O*.48,j),q.scale.set(1,O,1)}),At(new mi(1),W(),H.length*5,(q,ot)=>{const[vt,L,j,O]=H[Math.floor(ot/5)],J=ot*Ni/5;q.position.set(vt+Math.sin(J)*.048,L+O,j+Math.cos(J)*.048),q.scale.set(.036,.038,.064),q.rotation.set(-.38,J,0,"YXZ")}),At(G,k,H.length,(q,ot)=>{const[vt,L,j,O]=H[ot];q.position.set(vt,L+O+.026,j),q.rotation.set(0,0,0),q.scale.setScalar(.032)}),At(new Pn(1,1,3),dt,6200,q=>{const ot=t()*32-16,vt=t()*32-16,L=.06+t()*.23;q.position.set(ot,V(ot,vt)+L*.4,vt),q.rotation.set(0,t()*Ni,.3),q.scale.set(.025,L,.024)})}const Wt=n(r,1700,26,13,_?11787519:16770202,M?.17:.092,t);(_||M)&&Lt.push(H=>{const W=Wt.geometry.attributes.position;for(let q=0;q<W.count;q++)W.setY(q,(q*1.618+13-H*(_?4:.67)%13)%13);W.needsUpdate=!0});const Vt=i.text.split(/[，。！？、；,!?\n]+/).map(H=>H.trim()).filter(Boolean).flatMap(H=>H.match(/.{1,26}/gu)||[]).slice(0,8);Vt.length||Vt.push(i.title);function zt(H){const W=w(H,new fe(new De(.25,.009,8,36),k));W.rotation.x=.56}let Ct=null;const ee=Vt.map((H,W)=>{const q=W*Ni/Vt.length+.2,ot=6+W%3*2,vt=Math.sin(q)*ot,L=4-Math.cos(q)*ot,j=l?5+W%4*2.3:V(vt,L)+1.35,O=B(r,new ve(.14),k,vt,j,L);return O.scale.set(1,1.75,1),e(O,16760160,1.25,0,1),zt(O),Lt.push(J=>{O.rotation.y=J,O.position.y=j+.15*Math.sin(J+W)}),O});if(r.traverse(H=>{!s&&H.isMesh&&H.material.isMeshStandardMaterial&&(H.castShadow=!0,H.receiveShadow=!0)}),s&&!d&&!l){const H=new Hn({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 p;void main(){p=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 p;void main(){gl_FragColor=vec4(.015,.009,.065,.49*(1.-smoothstep(.0,.49,length(p))));}"}),W=new bi(1.5,1.2);for(const q of ft.targets){if(/星鲸|夜枭|猫头鹰|星塔|灯塔|小屋|鸟居|星瓶|愿灯/.test(q.name))continue;const ot=w(r,new fe(W,H));ot.rotation.x=-Math.PI/2,Lt.push(()=>{const{x:vt,z:L}=q.p.position;ot.position.set(vt,V(vt,L)+.045,L),ot.rotation.order="YXZ",ot.rotation.x=-Math.PI/2-Math.atan(V(vt,L+.5)-V(vt,L-.5)),ot.rotation.y=Math.atan(V(vt+.5,L)-V(vt-.5,L))})}}const Kt=n(r,172,1,1,16768135,.16,t);Kt.visible=!1;let qt=-1/0,N=null;function T(H,W){qt=W,Kt.position.copy(H),bt.position.copy(H),bt.position.y+=.44}const ut=d_({d:i,story:o,art:ft,scene:r,group:D,put:w,shape:B,glow:e,sparks:n,heights:V,flying:l,gold:k,white:X,burst:T}),Rt=new Set;let et="",at=0;return{scene:r,flying:l,quest:ut,touch(H,W,q){var L;const ot=H.intersectObjects(ft.targets.map(j=>j.p),!0).find(j=>j.object.isMesh);if(!ot)return;let vt=ot.object;for(;vt&&vt.parent!==r;)vt=vt.parent;if(N=ft.targets.find(j=>j.p===vt),!!N){if(ut.nearby&&((L=ut.step)==null?void 0:L.target)===N){ut.act(q);return}!/塔|小屋|鸟居|灯|星瓶/.test(N.name)&&!ut.locked&&ut.talk.chat(N.name,ut.step),et="✧ "+ye(N.name)+" · Spark activated",at=W+1900,T(ot.point,W),q(920)}},get passed(){return Dt},get nearest(){return Ct},update(H,W,q,ot,vt=0){nt.value=H,Tt.position.copy(W),$.rotation.y=H*.009;const L=Math.max(0,(q-qt)/1350),j=Math.max(0,1-L);for(const rt of ft.targets)rt.energy=Math.max(rt===N?j:0,Math.min(1,Math.max(0,((rt.reaction||0)-q)/1800)));Kt.visible=L<1,Kt.visible&&(Kt.scale.setScalar(.12+L*1.7),Kt.material.opacity=j,Kt.rotation.y=L*2),bt.intensity=j*3,!_&&!M&&(Wt.rotation.y=H*.026,Wt.position.y=.31*Math.sin(H*.64)),Lt.forEach(rt=>rt(H));const O=W.y;W.y=0,W.clampLength(0,20);const J=V(W.x,W.z)+1.6;W.y=l?_s.clamp(O,J,16):J,ut.update(H,W,q,vt);for(const rt of Et){if(!rt.visible)continue;const Ut=rt.worldToLocal(W.clone());if(Math.abs(Ut.z)<.46&&Math.hypot(Ut.x,Ut.y)<1.86){rt.visible=!1,T(rt.position,q),Dt++,ot(550+60*Dt),et=Dt===7?"All seven gates lit":"Star gates · "+Dt+" / 7";const Ft=oa(i,"gate"+Et.indexOf(rt));Ft&&(et+=" · "+Ft),at=q+1800}}let ht=1/0;Ct=null,ee.forEach((rt,Ut)=>{if(Rt.has(Ut))return;const Ft=W.distanceTo(rt.position);Ft<1.85?(T(rt.position,q),Rt.add(Ut),rt.visible=!1,et=[Vt[Ut],oa(i,"piece"+Ut)].filter(Boolean).join(" · "),at=q+5500,ot(680+Ut*50)):Ft<ht&&(ht=Ft,Ct=rt.position)});const wt=Ct?Math.atan2(Ct.x-W.x,W.z-Ct.z)+vt:0,Ot="↑↗→↘↓↙←↖"[(Math.round(wt*8/Ni)%8+8)%8];return[q<at?"「"+et+"」":Rt.size===Vt.length?"All fragments found":Ot+"  Find a spark · "+Math.ceil(ht)+" m",Rt.size+" / "+Vt.length]},dispose(){r.traverse(H=>{var W,q;(W=H.geometry)==null||W.dispose(),(q=H.material)==null||q.dispose(),H.isInstancedMesh&&H.dispose()}),_t.shadow.dispose(),Q.dispose(),gt.dispose()}}}const S_=""+new URL("atlas-small-1HOPauSb.webp",import.meta.url).href,y_=""+new URL("atlas-CKfR4c88.webp",import.meta.url).href,ri=Math.PI*2,ze=i=>document.querySelector(i);function su(i){let t=17;for(const e of i)t=Math.imul(t,31)+e.charCodeAt(0)>>>0;return()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296}function w_(i,t,e,n,s,r,o){const a=new Ux({canvas:i,antialias:!0}),c=new fr,l=new pn(68,1,.04,65);c.background=new te(1381440),c.fog=new Ts(2170960,.055);const u=l.position;u.set(0,1.56,t.length?-1:2);let f=(e==null?void 0:e.yaw)||0,p=(e==null?void 0:e.pitch)??(t.length?0:.28),d=(e==null?void 0:e.idx)||0,x=null;e&&u.copy(e.pos);const M=new AbortController,m=(O,J,ht)=>O.addEventListener(J,ht,{signal:M.signal}),h=matchMedia("(pointer:coarse), (max-width:700px)").matches;let _=h?1.25:1.6;function y(){a.setPixelRatio(Math.min(devicePixelRatio,_)),a.setSize(innerWidth,innerHeight),l.aspect=innerWidth/innerHeight,l.updateProjectionMatrix()}y(),m(window,"resize",y);function v(O,J,ht,wt=0,Ot=0,rt=0){const Ut=new fe(J,ht);return O.add(Ut),Ut.position.set(wt,Ot,rt),Ut}const b=O=>new Le(O),S=new _n({color:16761964,metalness:.48,roughness:.25}),g=new _n({color:2433086});c.add(new dr(16772607,11638271,1.6));const E=new bs(16768687,2.6);E.position.set(3,5,3),c.add(E);function I(O,J,ht,wt=.015,Ot=S){const rt=v(O,new De(J,wt,8,80),Ot,0,ht);return rt.rotation.x=Math.PI/2,rt}const w=new Nd().load(h?S_:y_,()=>{D[1].needsUpdate=!0}),D=[0,1].map(O=>{const J=O?w.clone():w;return J.colorSpace=wn,J.repeat.x=.497,J.offset.x=O*.5+.001,J.anisotropy=4,J}),F=new bi(4.31,8.58),C=new Oe(.14,.19,8.6,12);for(let O=0;O<12;O++){const J=new Fe;c.add(J),J.rotation.y=ri*O/12;const ht=D[+(O%3===0)];v(J,F,b({map:ht,color:13024746}),0,4.29,-8),v(J,F,b({map:ht,color:8879817}),0,-4.29,-8).scale.y=-1,v(J,C,g,2.14,4.3,-7.89);for(const wt of[.22,7.98,8.4])v(J,new Oe(.25,.26,.12,12),S,2.14,wt,-7.89)}v(c,new Ss(8.5,100),b({color:593193,transparent:!0,opacity:.77}),0,0).rotation.x=-Math.PI/2;for(const O of[1.2,1.32,3.21,3.28,4.75,4.83,7.5])I(c,O,.012,.01);for(let O=0;O<48;O++){const J=ri*O/48,ht=v(c,new ve(.08),S,Math.sin(J)*3.06,.018,Math.cos(J)*3.06);ht.rotation.y=J,ht.scale.set(.48,.12,O%4?1:3)}for(const O of[5.8,6.1,8.48])I(c,O===8.48?8:2.7,O,.045);const G=document.createElement("canvas");G.width=G.height=128;const z=G.getContext("2d"),B=z.createRadialGradient(64,64,0,64,64,64);B.addColorStop(0,"white"),B.addColorStop(.28,"#ffffff60"),B.addColorStop(1,"#ffffff00"),z.fillStyle=B,z.fillRect(0,0,128,128);const k=new ad(G);function X(O,J,ht,wt,Ot){const rt=new id(new Fu({map:k,color:J,transparent:!0,opacity:Ot,blending:er,depthWrite:!1}));return rt.scale.setScalar(ht),rt.position.y=wt,O.add(rt),rt}function P(O,J,ht,wt,Ot,rt,Ut=Math.random){const Ft=[];for(let se=0;se<J;se++){const Ce=Ut()*ri,he=Math.sqrt(Ut())*ht;Ft.push(Math.sin(Ce)*he,Ut()*wt,Math.cos(Ce)*he)}const It=new Ge;It.setAttribute("position",new ge(Ft,3));const Zt=new zu(It,new Ml({color:Ot,size:rt,map:k,transparent:!0,depthWrite:!1,blending:er}));return O.add(Zt),Zt}const Z=P(c,2600,8,11,16768415,.073);P(c,2600,14,3,11656703,.12).position.y=8.5;const dt=[];for(let O=0;O<3;O++)I(c,1.25+O*.28,4.8,.019).rotation.set(.55+O*.9,O*1.7,.4);const _t=v(c,new Ke(.44,36,24),b({color:16772541}),0,4.8);X(_t,16759912,4,0,.83);for(let O=0;O<12;O++){const J=O*ri/12,ht=v(c,new ve(.1),b({color:16766090}),Math.sin(J)*2.7,5.94,Math.cos(J)*2.7);ht.scale.y=1.7}function bt(O,J){const ht=su(O.id+O.text),wt=J*ri/12,Ot=new Fe;c.add(Ot),Ot.position.set(Math.sin(wt)*4,0,-Math.cos(wt)*4);const rt=new te(O.hue).offsetHSL((ht()-.5)*.12,0,-.09);for(const[We,vn,Vn,Nt,Bt]of[[.47,.56,.08,.16,g],[.22,.37,.48,.68,g],[.44,.22,.87,.17,S],[.46,.46,.98,.09,g]])v(Ot,new Oe(We,vn,Nt,32),Bt,0,Vn);for(const[We,vn]of[[.55,.065],[.47,.16],[.32,.4],[.245,.74],[.46,1.025]])I(Ot,We,vn);I(Ot,.34,1.03,.012,b({color:rt}));const Ut=new Fe;Ot.add(Ut),Ut.position.y=1.56;const Ft=.24+ht()*.105,It=.85+ht()*.42,Zt=ht()*.13,se=[[0,-.31],[.16,-.3],[Ft,-.21],[Ft+.028,-Zt],[Ft,.08],[.12,.24],[.085,.29],[.09,.39]],Ce=new bl(se.map(([We,vn])=>new Ht(We,vn*It))),he=new wl(Ce.getPoints(44),48),He=new Hn({transparent:!0,depthWrite:!1,uniforms:{tint:{value:rt}},vertexShader:`
 varying vec3 N,V;
 void main(){vec4 p=modelViewMatrix*vec4(position,1.);N=normalMatrix*normal;V=-p.xyz;gl_Position=projectionMatrix*p;}`,fragmentShader:`
 varying vec3 N,V;uniform vec3 tint;
 void main(){vec3 n=normalize(N),v=normalize(V);float f=pow(1.-abs(dot(n,v)),2.);
 float s=pow(max(0.,dot(reflect(-v,n),normalize(vec3(-.6,.7,.3)))),28.);
 gl_FragColor=vec4(tint*(.52+f)+vec3(f*.85+s),.23+.73*f+.68*s);
 #include <colorspace_fragment>
 }`});v(Ut,he,He);const ln=v(Ut,new mi(.084+ht()*.04,0),new Rd({color:rt,emissive:rt,emissiveIntensity:.65,flatShading:!0})),cn=I(Ut,.177,0,.005);cn.rotation.z=ht()*3,cn.rotation.x=ht()*2,P(Ut,85,Ft*.74,.34,16777215,.026,ht).position.y=-.18,X(Ut,rt,1.6,0,.48),X(Ut,rt,.68,0,.95);const ae=.39*It;for(const We of[ae,ae-.085])I(Ut,.104,We,.019);v(Ut,new Oe(.083,.07,.112,20),S,0,ae+.052),v(Ut,new ve(.058),b({color:rt}),0,ae+.15),I(Ut,.161,-.298*It,.014);const qe=v(Ut,new Ke(.43,12,8),b({visible:!1}));qe.userData.i=J,dt.push({base:Ot,body:Ut,core:ln,hit:qe,phase:ht()*ri})}const nt=Math.floor(d/12)*12;t.slice(nt,nt+12).forEach(bt);const lt=new Fe;c.add(lt);for(let O=0;O<36;O++){const J=ri*O/36,ht=2.5+Math.sin(7*J)*1.3,wt=v(lt,new ve(.06),b({color:O%2?16768161:10091263}),Math.sin(J)*ht,3.4+Math.cos(J*5)*.64,Math.cos(J)*ht);wt.scale.y=1.8,X(wt,wt.material.color,.78,0,.7)}const Tt=ze("#help"),$=ze("#focusDream"),it=ze("#stick"),V=new Set,pt=new Ht,Y=new Ll,Q=getComputedStyle(it).display!=="none";function gt(O){if(d=(O+t.length)%t.length,Math.floor(d/12)*12!==nt){o({idx:d,pos:new K(0,1.56,0),yaw:-d%12*ri/12,pitch:0});return}x=dt[d-nt].base.position.clone().multiplyScalar(.51),x.y=1.56,s(460+d%12*24)}let xt=!1,At,ct=null,Lt=null,Et,Dt=0;const Pt=ze("#room"),yt=ze("#back");let st=null;const ft=document.createElement("button");ft.id="gate",ft.textContent=ye("✧ 伙伴家园");const U=Jx(Pt,ft,t.length>0),Wt=hf(ze("#tourBar"),ee),Vt=Wx(ze("#tourBar"),t,O=>{const J=O%12*ri/12;o({idx:O,yaw:-J,pitch:0,pos:new K(Math.sin(J)*2,1.56,-Math.cos(J)*2),direct:!0})}),zt=document.createElement("button");zt.id="sail",zt.textContent=R("✧ 每周探险","✧ Weekly quest"),ze("#tourBar").append(zt),zt.onclick=()=>{st||ct||Lt||(Rt(),U.close(),Pt.classList.add("visiting"),Ct(!1))};function Ct(O,J=0,ht=!1){st==null||st.dispose(),Rt(),st=(O?Gx:kx)({reset:Rt,joy:pt,chart:()=>Ct(!O,J,ht),id:J,hard:ht,swap:(wt,Ot=ht)=>Ct(!1,wt,Ot),room:Pt,renderer:a,glow:X,sparks:P,keys:V,exit:Kt,still:n,ping:s})}function ee(O,J){var Ot;if(["home","plant","wish","decor"].includes(O)&&U.invite()){st&&Kt();return}if(O==="dream"){st&&Kt(),U.close(),$.click();return}st||ft.click();const ht=ze("#haven");if(!ht)return;const wt={expand:"expand",plant:"tab1",decor:"tab2",home:"tab0"}[O];wt&&!(O==="home"&&ht.querySelector("#starterTask:not([hidden])"))&&((Ot=ht.querySelector('[data-action="'+wt+'"]'))==null||Ot.click()),(O==="gather"||O==="wish")&&(ht.querySelector('[data-life="open"]').click(),O==="wish"&&ze("#islandLife [data-life=tab4]").click()),ht.querySelector("section p").textContent=J}function Kt(){try{Wt(Cn()),Vt()}catch{}Rt(),st==null||st.dispose(),st=null,Pt.classList.remove("visiting")}ft.onclick=()=>{ct||st||Lt||(Rt(),U.close(),Pt.classList.add("visiting"),st=i_(Pt,a,X,P,n,s,Kt,V,pt,Rt,ee))};function qt(O){U.close();const J=t[O],ht=dt[O-nt];Hx(J),Et={idx:O,pos:u.clone(),yaw:f,pitch:p},x=null,Rt(),at=null,a.shadowMap.enabled=!h,a.shadowMap.type=Ys,ct=M_(J,su(J.id+J.text),X,P,h),At=s_(Pt,ct.quest,s,()=>xt=!1);const wt=ht.body.getWorldPosition(new K),Ot=new pn(68,l.aspect,.04,80);if(Ot.position.set(0,ct.flying?5:1.6,l.aspect<.6?5.35:4),ct.flying){const It=document.createElement("div");It.id="flight",It.innerHTML='<button aria-label="Up">↑</button><button aria-label="Down">↓</button>',Pt.append(It);for(const[Zt,se]of[...It.children].entries()){const Ce=Zt?"lower":"raise";se.onpointerdown=he=>{se.setPointerCapture(he.pointerId),V.add(Ce)},se.onlostpointercapture=()=>V.delete(Ce)}}const rt=new kn(h?384:640,h?384:640),Ut=v(c,new Ss(1,64),b({map:rt.texture,transparent:!0,depthTest:!1,fog:!1}));Ut.renderOrder=100,Ut.position.copy(wt),Lt={begin:performance.now(),center:wt,view:Ot,rt,portal:Ut,from:l.quaternion.clone(),to:null};const Ft=l.clone();Ft.lookAt(wt),Lt.to=Ft.quaternion,Pt.className="entering",yt.textContent="‹ Museum",yt.onclick=()=>o(Et),ze("#add").textContent="Journal",ze("#add").onclick=()=>r(J,Et),ze(".heading").firstChild.textContent="✧　"+ye(J.title)+"　✧",ze(".heading div").textContent="",$.textContent="Follow light",$.onclick=()=>{if(J.id==="SKY"&&(ct.passed>=7||!ct.nearest))return o(Et);ct.quest.stop(),xt=!xt},i.setAttribute("aria-label","Dream world")}function N(){if(!Lt)return;const{rt:O,portal:J}=Lt;c.remove(J),J.geometry.dispose(),J.material.dispose(),O.dispose(),Lt=null}function T(O){const{begin:J,center:ht,view:wt,rt:Ot,portal:rt,from:Ut,to:Ft}=Lt,It=n?1:Math.min(1,Math.max(0,(O-J)/2700)),Zt=It*It*(3-2*It);u.lerpVectors(Et.pos,ht,Zt*.982),l.quaternion.slerpQuaternions(Ut,Ft,Math.min(1,Zt*3)),rt.quaternion.copy(l.quaternion),rt.scale.setScalar(.105+.32*Zt),rt.material.opacity=Math.min(1,It*4);const se=l.aspect;wt.aspect=se,wt.updateProjectionMatrix();const Ce=2*u.distanceTo(ht)*Math.tan(l.fov*Math.PI/360),he=rt.scale.x*2/Ce;Ot.texture.repeat.set(he/se,he),Ot.texture.offset.set(.5-he/se/2,.5-he/2),ct.update(n?0:It,wt.position,O,s),a.setRenderTarget(Ot),a.render(ct.scene,wt),a.setRenderTarget(null),a.render(c,l),(he>Math.hypot(1,se)||It===1)&&(N(),f=p=0,u.copy(wt.position),Dt=n?0:It,Pt.className="dreaming",Rt(),s(1046))}function ut(O){if(ct)return;const J=dt[O-nt];if(Math.hypot(u.x-J.base.position.x,u.z-J.base.position.z)>2.65){gt(O);return}s(880),qt(O)}ze("#prev").onclick=()=>gt(d-1),ze("#next").onclick=()=>gt(d+1),$.onclick=()=>t.length?ut(d):ze("#add").click();for(const O of["#prev","#next"])ze(O).hidden=t.length<2;m(window,"keydown",O=>{if(!document.querySelector("#friends,#islandLife[open],#weekBook[open],#album[open]")){if(st){O.code==="Escape"?Kt():V.add(O.code);return}if(O.code==="KeyE"&&t.length&&!O.repeat){ct&&!Lt?At.activate():ut(d);return}if(ct&&O.code==="Escape"){o(Et);return}ct!=null&&ct.flying&&O.code==="Space"&&O.preventDefault(),V.add(O.code)}}),m(window,"keyup",O=>V.delete(O.code));function Rt(){V.clear(),pt.set(0,0),it.firstChild.style.transform=""}m(window,"blur",Rt);function et(O){const J=it.getBoundingClientRect();pt.set(O.clientX-J.left-48,O.clientY-J.top-48).clampLength(0,34),it.firstChild.style.transform="translate("+pt.x+"px,"+pt.y+"px)",pt.divideScalar(34)}it.onpointerdown=O=>{it.setPointerCapture(O.pointerId),et(O)},it.onpointermove=O=>{it.hasPointerCapture(O.pointerId)&&et(O)},it.onlostpointercapture=()=>{pt.set(0,0),it.firstChild.style.transform=""};let at;i.onpointerdown=O=>{at||(i.setPointerCapture(O.pointerId),st==null||st.start(O),at={x:O.clientX,y:O.clientY,id:O.pointerId,total:0})},i.onpointermove=O=>{if((at==null?void 0:at.id)!==O.pointerId)return;const J=O.clientX-at.x,ht=O.clientY-at.y;if(at.total+=Math.hypot(J,ht),at.x=O.clientX,at.y=O.clientY,st)return st.move(O,J,ht,at.total);at.total>5&&(x=null,f-=J*.005,p=_s.clamp(p-ht*.004,-1.18,1.4))},i.onpointercancel=O=>{O.pointerId===(at==null?void 0:at.id)&&(st==null||st.finish(!0),at=null)},i.onpointerup=O=>{if((at==null?void 0:at.id)!==O.pointerId)return;const J=at.total<6;if(at=null,st==null||st.finish(J),!J||Lt)return;if(st)return st.tap(O);if(Y.setFromCamera(new Ht(2*O.clientX/innerWidth-1,1-2*O.clientY/innerHeight),l),ct){ct.touch(Y,performance.now(),s);return}const ht=Y.intersectObjects(dt.map(wt=>wt.hit),!1)[0];ht&&ut(nt+ht.object.userData.i)};let H=performance.now();const W=new K,q=new K,ot=new K(0,1,0);let vt=0,L=0;function j(O){var Ce;const J=Math.min(.075,(O-H)/1e3);if(H=O,st)return st.frame(O);if(Lt){T(O);return}if(h&&!document.hidden&&(vt++,L+=J,vt===60)){const he=L>2.25?Math.max(.85,_-.2):L<1.25?Math.min(1.25,_+.1):_;he!==_&&(_=he,y()),vt=L=0}const ht=n?0:O*.001;Z.rotation.y=ht*.018,lt.rotation.y=ht*.038;const wt=he=>Number(V.has(he)),Ot=wt("ArrowLeft")-wt("ArrowRight");if(f+=Ot*J*1.8,W.set(wt("KeyD")-wt("KeyA")+pt.x,0,wt("KeyS")-wt("KeyW")+wt("ArrowDown")-wt("ArrowUp")+pt.y).clampLength(0,1),ct!=null&&ct.quest.talk.current){xt=!1,Rt(),At.update();const he=u.clone(),He=l.quaternion.clone();ct.quest.frameSpeaker(l),a.render(ct.scene,l),u.copy(he),l.quaternion.copy(He);return}if(ct){const he=ct.flying?Math.sign(wt("Space")+wt("raise")-wt("ShiftLeft")-wt("ShiftRight")-wt("lower")):0;(W.lengthSq()||Ot||at||he)&&(xt=!1,ct.quest.stop());const He=ct.quest.destination||(xt?ct.nearest:null);if(He){W.subVectors(He,u),ct.flying||(W.y=0);const vn=Math.atan2(-W.x,-W.z)-f;f+=Math.atan2(Math.sin(vn),Math.cos(vn))*(n?1:1-Math.exp(-J*5)),p*=Math.exp(-J*5);const Vn=W.length(),Nt=ct.quest.destination?ct.quest.stopDistance:.6;u.addScaledVector(W.normalize(),n?Math.max(0,Vn-Nt):Math.min(Vn,J*4.4*ct.quest.boost))}else ct.flying&&(W.applyAxisAngle(new K(1,0,0),p),he&&(W.y=he)),u.addScaledVector(W.applyAxisAngle(ot,f),J*(ct.flying?6.4:4.2));l.rotation.set(p,f,0,"YXZ"),Dt+=n?0:J;const[ln,cn]=ct.update(Dt,u,O,s,f);At.update(),(ln.startsWith("「")||!ct.nearest)&&(xt=!1);const ae=((Ce=t[d])==null?void 0:Ce.id)==="SKY"&&(ct.passed>=7||!ct.nearest);$.hidden=!ae&&(!ct.nearest||ln.startsWith("「"));const qe=ae?"✧ My museum":xt?"Stop":"Follow light";$.textContent!==qe&&($.textContent=qe),Tt.textContent!==ln&&(Tt.textContent=ln);const We=ct.flying?(Q?"Hold ↑ ↓ to fly":"Space up · Shift down")+"　"+u.y.toFixed(1)+" m　✦ "+cn+"　◎ "+ct.passed+"/7":"Fragments　"+cn;ze(".heading div").textContent!==We&&(ze(".heading div").textContent=We),a.render(ct.scene,l);return}if((W.lengthSq()||Ot)&&(x=null),x){const he=n?1:1-Math.exp(-J*5);u.lerp(x,he);const He=Math.atan2(-x.x,-x.z)-f;f+=Math.atan2(Math.sin(He),Math.cos(He))*he,p*=1-he,u.distanceTo(x)<.01&&Math.cos(He)>.999&&(x=null)}else u.addScaledVector(W.applyAxisAngle(ot,f),J*2.9);u.y=0,u.clampLength(0,7.35);for(const he of dt)W.subVectors(u,he.base.position),W.length()<.83&&u.copy(he.base.position).add(W.setLength(.83));u.y=1.56,l.rotation.set(p,f,0,"YXZ"),l.getWorldDirection(q);let rt=.86;dt.forEach(({body:he,base:He,core:ln,phase:cn},ae)=>{he.position.y=1.56+.053*Math.sin(ht*1.45+cn),he.rotation.y=ht*.47+cn,ln.rotation.x=ht+cn,W.subVectors(He.position,u),W.y=0;const qe=W.normalize().dot(q);!x&&qe>rt&&(rt=qe,d=nt+ae)});const Ut=dt[d-nt],Ft=Ut&&Math.hypot(u.x-Ut.base.position.x,u.z-Ut.base.position.z)<=2.65,It=Ut?(Ft?"Visit":"Approach")+" · "+ye(t[d].title):"Write a dream",Zt=t[d],se=Zt?(t.length>12?"Room "+(nt/12+1)+" · ":"")+Zt.date+"　·　"+Zt.symbols.split(" · ")[0]+"　·　"+(d+1)+" / "+t.length:"Write a dream to light a bottle";ze(".heading div").textContent!==se&&(ze(".heading div").textContent=se),$.textContent!==It&&($.textContent=It,Tt.textContent=Q?"Move with joystick · Drag to look · Tap a bottle":"WASD to move · Drag to look · Press E"),a.render(c,l)}return e!=null&&e.direct&&(l.rotation.set(p,f,0,"YXZ"),qt(d)),e!=null&&e.direct||U.start(),a.setAnimationLoop(j),()=>{N(),Kt(),ct==null||ct.dispose(),M.abort(),a.setAnimationLoop(null),c.traverse(O=>{var J,ht;(J=O.geometry)==null||J.dispose(),(ht=O.material)==null||ht.dispose()}),D.forEach(O=>O.dispose()),k.dispose(),a.dispose(),a.forceContextLoss()}}export{w_ as explore};
