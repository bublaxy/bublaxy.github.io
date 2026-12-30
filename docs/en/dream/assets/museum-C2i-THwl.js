import{s as _,t as vt,c as Jt,l as bn,j as ws,a as Er,p as pn,f as qn,i as ir,b as Sa,d as Tf,e as lo,g as vo,r as Wu,h as Bo,k as Xu,m as Qi,n as Ui,o as qu,q as Yu,u as sc,v as Ku,w as co,x as Zu,y as ba,z as Ju,A as ko,B as $u,C as ar,D as Qu,E as wa,F as ju,G as eh}from"./index-BhT_bh0C.js";const li={fish:["银鳞鱼","Silverscale",4,2],ore:["星矿","Star ore",5,3],wood:["星木","Wood",4,2],dew:["月露","Dew",3,1],dust:["星砂","Dust",6,3],stew:["月露鱼汤","Moon soup",0,8],grill:["星火烤鱼","Star roast",0,12],tank:["星海鱼缸","Star aquarium",0,17],clock:["潮汐钟","Tide clock",0,21],spring:["樱花灯","Bloom lantern"],summer:["珊瑚灯","Coral lantern"],fall:["枫叶灯","Maple lantern"],winter:["冰晶灯","Frost lantern"],coin:["月币","Coins"]},Ea={stew:{fish:1,dew:1},grill:{fish:2,dust:1},tank:{fish:1,ore:2,wood:1},clock:{ore:3,wood:2,dust:1}},th=[["winter","冰湖星祭","Frozen Lake Festival",{ore:3,stew:1}],["spring","花朝集会","Blossom Fair",{wood:2,fish:2}],["summer","潮汐夜市","Summer Tides",{fish:3,dew:1}],["fall","丰收晚宴","Harvest Feast",{grill:1,wood:2}]],En=i=>_(...li[i]),Wi=(i,e)=>{var n;const t=["wood","dew","dust"].indexOf(e);return t>=0?i.bag[t]:((n=i.life)==null?void 0:n.stock[e])||0},Aa=(i,e)=>Object.entries(e).every(([t,n])=>Wi(i,t)>=n);function Ut(i,e,t){if(["tank","clock","spring","summer","fall","winter"].includes(e)&&(t>0||Wi(i,e)>0)){const s=i.keepsakes??(i.keepsakes=[]);s.includes(e)||s.push(e)}const n=["wood","dew","dust"].indexOf(e);n>=0?i.bag[n]+=t:i.life.stock[e]=Wi(i,e)+t}function hi(i){const e=new Date(i),t=e.getMonth(),n=e.getFullYear(),s=Math.floor(Date.UTC(n,t,e.getDate())/864e5),r=th[Math.floor((t+1)%12/3)];return{serial:s,season:r,festival:r[0]+(n+(t===11?1:0)),tasks:["fish","ore",["cook","sell","craft"][s%3]]}}function sn(i,e){const t=i.life??(i.life={stock:{coin:10},jobs:{},festivals:[],thanks:{},boost:0}),{serial:n}=hi(e);return(!t.day||t.day.serial!==n)&&(t.day={serial:n,progress:{},claimed:[],wishes:[]}),t}function Rf(i){return Array.from(i).reduce((e,t)=>e+t.codePointAt(0),0)}const Cf=(i,e)=>["fish","ore","stew","grill"][(Rf(i)+e)%4],lr=(i,e)=>["fish","ore","wood"][(Rf(i)+e)%3];function nh(i,e,t){var r;const n=sn(i,t),s=[];for(const o of e){const a=(r=n.jobs)[o]??(r[o]={since:t}),c=Math.max(0,Math.floor((t-a.since)/9e4));if(!c)continue;const l=lr(o,hi(a.since).serial),f=Math.min(c,6)*(1+Math.min(2,Math.floor((n.thanks[o]||0)/3)));Ut(i,l,f),s.push({who:o,id:l,n:f}),a.since+=c*9e4}return s}function ih(i,e,t,n=[],s=Date.now()){var d,x;const r=sn(i,s),o=r.day,{festival:a,season:c,tasks:l}=hi(s);let f={},h={},m=e;if(e==="catch"&&["fish","ore"].includes(t)){i.gathers=Math.min(2,(i.gathers||0)+1);const y=n.some(p=>lr(p,o.serial)===t);h[t]=1+Number(y)+ +(r.boost>0),r.boost&&r.boost--,m=t}else if(e==="make"&&Object.hasOwn(Ea,t))f=Ea[t],h[t]=1,m=["stew","grill"].includes(t)?"cook":"craft";else if(e==="eat"&&["stew","grill"].includes(t)){if(r.boost||!Wi(i,t))return;f[t]=1,r.boost=t==="stew"?3:5}else if(e==="buy"&&((d=li[t])!=null&&d[2]))f.coin=li[t][2],h[t]=1;else if(e==="sell"&&((x=li[t])!=null&&x[3]))f[t]=1,h.coin=li[t][3];else if(e==="wish"&&n.includes(t)){if(o.wishes.includes(t))return;f[Cf(t,o.serial)]=1,h={coin:12,dust:1}}else if(e==="daily"&&l.includes(t)){if(o.claimed.includes(t)||!o.progress[t])return;h={coin:6,wood:1}}else if(e==="season"&&t===a){if(r.festivals.includes(a))return;f=c[3],h={[c[0]]:1,coin:15}}else return;if(Aa(i,f)){e==="wish"&&(o.wishes.push(t),r.thanks[t]=(r.thanks[t]||0)+1),e==="daily"&&o.claimed.push(t),e==="season"&&r.festivals.push(a),o.progress[m]=(o.progress[m]||0)+1;for(const[y,p]of Object.entries(f))Ut(i,y,-p);for(const[y,p]of Object.entries(h))Ut(i,y,p);return h}}const Ta=[["风羽","Wind feather","狮鹫说，第五座岛从海图上消失的那天，风里只剩半句歌。","The griffin heard half a song the day a fifth island vanished from the chart."],["潮珠","Tide pearl","水母从鲸歌里捞出后半句：有人替我们守着被遗忘的梦。","The medusa finds the missing verse in a whale song. Someone still guards our forgotten dreams."],["月种","Moon seed","古树根下埋着守梦人的信：我快忘了自己的名字。","A letter lies beneath the roots. “I guard your dreams, but my own name is fading.”"],["霜钥","Frost key","冰镜浮现一个名字：织夜。四枚信物能唤醒它，谁来接过它的长夜？","A name appears in the ice. Nightweaver. Four seals can wake it, but who will take its watch?"]];function xr(i){const e=i.voyage;return Ta.map((t,n)=>{var s,r,o,a,c,l,f;return!!((r=(s=i.saga)==null?void 0:s.tokens)!=null&&r.includes(n)||(a=(o=i.album)==null?void 0:o.chapters)!=null&&a.includes(n)||(l=n?(c=e==null?void 0:e.islands)==null?void 0:c[n]:e==null?void 0:e.ruins)!=null&&l.won||!n&&((f=i.album)!=null&&f.lore)&&!i.album.chapters)})}function Pf(i){var t,n;const e=xr(i).flatMap((s,r)=>s?[r]:[]);return!e.length||e.length===((n=(t=i.saga)==null?void 0:t.tokens)==null?void 0:n.length)?!1:((i.saga??(i.saga={})).tokens=e,!0)}const sh=[["长夜的灯","Lamp of night","你接过灯，织夜第一次入睡。天亮时，窗边多了一封它写给你的梦。","You take the lamp. Nightweaver sleeps for the first time and leaves a dream on your sill."],["流星归海","Starfall","你打开星门，旧梦化作流星。织夜跟着最后一颗星，走进了你的家园。","You open the gate. Dreams fall like stars. Nightweaver follows the last one to your home."],["轮值星河","Shared watch","伙伴把灯分成四盏。四岛从此轮流守夜，你和织夜终于能一起做梦。","Your companions split the lamp in four. The islands take turns keeping watch. You and Nightweaver dream together."],["第五个黎明","The fifth dawn","伙伴唤出织夜的名字。梦群循声归来，在你们脚下织出永不消失的第五岛。","Your friends call Nightweaver by name. Returning dreams weave a fifth island that will never fade."]];function rh(i,e,t){var o;if(!((o=i.saga)!=null&&o.victory)||!xr(i).every(Boolean)||![0,1].includes(e))return!1;const n=i.saga,s=e+(t>=5?2:0);n.last=s;const r=n.endings??(n.endings=[]);if(r.includes(s)||(sn(i,Date.now()),Ut(i,"dust",10),r.push(s)),!n.reward){const a=i.visitors??(i.visitors=[]);a.includes("织夜")||a.push("织夜"),Ut(i,"coin",300),n.reward=!0}return!0}const Sl=[["霜晶湾","Frost Bay","霜铃兔","Frost Hare","霜羽","Frost plume",10481663,4678030,"❄"],["樱雾岛","Bloom Isle","樱羽雀","Bloom Finch","花羽","Bloom plume",16755928,5600377,"✿"],["珊瑚礁","Coral Reef","潮汐鲸","Tide Whale","海羽","Tide plume",5832676,2124160,"≈"],["琥珀林","Amber Grove","枫灯狐","Maple Fox","枫羽","Maple plume",16759396,8409690,"❖"]];function Es(i=Date.now()){const{serial:e}=hi(i),t=Math.floor((e+3)/7),n=t*7-3,s=Math.floor((new Date(n*864e5).getUTCMonth()+1)%12/3);let r=t;function o(){return r=Math.imul(r,1664525)+1013904223>>>0,r/4294967296}function a(m){for(let d=m.length-1;d>0;d--){const x=Math.floor(o()*(d+1));[m[d],m[x]]=[m[x],m[d]]}return m}const c=a([0,1,2,3]),l=a([0,1,2,3]),f=a([0,1,2,3]).concat(t%4),h=new Date((n+7)*864e5);return{week:t,season:s,order:c,layout:l,echo:f,pattern:t%4,end:h.getUTCMonth()+1+"/"+h.getUTCDate(),angle:(o()-.5)*.55}}const No=(i,e)=>{var t;return((t=i.voyage)==null?void 0:t.week)===e?i.voyage:{week:e,lit:0,petals:[],chest:!1,echo:0}};function oh(i,e,t,n=Date.now()){var o,a;const s=Es(n);if(e!==s.week||((o=i.voyage)==null?void 0:o.week)>e)return!1;const r=No(i,e);if(t==="chest"){if(r.chest||r.lit!==4)return!1;r.chest=!0;const c=i.beacons??(i.beacons=[]);c.includes(s.season)||c.push(s.season),sn(i,n),Ut(i,"beacon"+s.season,1),Ut(i,"coin",20)}else if(Number.isInteger(t)&&t>=4&&t<=6){if(r.petals.includes(t))return!1;if(r.petals.push(t),r.petals.length===3){const c=i.visitors??(i.visitors=[]),l=Sl[s.season][2];c.includes(l)||c.push(l),sn(i,n),Ut(i,"dust",3)}}else if(Number.isInteger(t)&&t>=0&&t<4)if(r.chest){if(r.echo>=5)return!1;if(r.echo=s.echo[r.echo]===t?r.echo+1:0,r.echo===5){const c=(a=i.album??(i.album={})).plumes??(a.plumes=[]);c.includes(s.season)||c.push(s.season),sn(i,n),Ut(i,"coin",35)}}else{if(r.lit===4)return!1;r.lit=s.order[r.lit]===t?r.lit+1:0}else return!1;return i.voyage=r,!0}const nn=6,Ms=32,ah=[3,7,14,12],si=i=>/鹿|鲸|狗/.test(i)?"ward":/狐|猫(?!头鹰)/.test(i)?"track":/鸟|雀|猫头鹰/.test(i)?"insight":"swift";function Mo(i){let e=i*1987;const t=d=>(e=Math.imul(e,1664525)+1013904223>>>0,Math.floor(e/4294967296*d)),n=Array.from({length:nn*nn},()=>[]),s=[Ms],r=new Set(s);for(;s.length;){const d=s.at(-1),x=[d-1,d+1,d-nn,d+nn].filter(p=>p>=0&&p<nn*nn&&!r.has(p)&&(Math.abs(d-p)===nn||Math.floor(d/nn)===Math.floor(p/nn)));if(!x.length){s.pop();continue}const y=x[t(x.length)];n[d].push(y),n[y].push(d),r.add(y),s.push(y)}function o(d,x){const y=[d],p=new Map([[d,null]]);for(const g of y)for(const S of n[g])p.has(S)||(p.set(S,g),y.push(S));const u=[];for(let g=x;g!=null&&g!==d;g=p.get(g))u.unshift(g);return u}const a=n.map((d,x)=>x).sort((d,x)=>o(Ms,d).length-o(Ms,x).length),c=a.at(-1),l=[a[9+t(5)],a[21+t(6)]],f=a.filter(d=>d!==c&&d!==Ms&&!l.includes(d)&&n[d].length===1).at(-1)??a[18],h=l.map(()=>1+t(13)),m=[t(3),t(3),t(3),t(3)];return{links:n,guardian:c,locks:l,secret:f,path:o,lamps:h,strikes:m}}function Ra(i,e,t=0){var s;const n=No(i,e);return(t?(s=n.islands)==null?void 0:s[t]:n.ruins)||{lit:[],chest:!1,won:!1}}function lh(i,e,t,n=Date.now(),s=0){var a;if(!Number.isInteger(s)||s<0||s>4||s===4&&!xr(i).every(Boolean)||Es(n).week!==e||((a=i.voyage)==null?void 0:a.week)>e)return!1;const r=No(i,e),o=Ra(i,e,s);if(t===0||t===1){if(o.lit.includes(t))return!1;o.lit.push(t)}else if(t==="chest"){if(o.chest)return!1;o.chest=!0,sn(i,n),Ut(i,"relic",1),Ut(i,"dust",5)}else if(t==="won"){if(o.won||o.lit.length!==2)return!1;o.won=!0,sn(i,n),Ut(i,"coin",60),(i.album??(i.album={})).aegis=!0}else return!1;return o.chest&&o.won&&Lf(i,s,n),s?(r.islands??(r.islands={}))[s]=o:r.ruins=o,i.voyage=r,Pf(i),s===4&&o.won&&(i.saga.victory=!0),!0}function Lf(i,e,t){const n=i.album??(i.album={});n.lore=!0;const s=n.chapters??(n.chapters=[]);return s.includes(e)?!1:(s.push(e),sn(i,t),Ut(i,"totem"+e,1),!0)}function ch(i){var e;return!((e=i.album)!=null&&e.lore)||i.album.chapters?!1:Lf(i,0,Date.now())}const fh=[["鹿纹盾","Antler shield","每层护盾 +2","+2 shields per floor"],["寻星铃","Trail bell","击敌星屑 +2","+2 shards per mob"],["月读镜","Lunar glass","每战预知 +2","+2 reveals per duel"],["风切羽","Gale feather","首领少一轮","−1 boss round"],["织夜之翼","Nightweaver wings","每层护盾和每战预知各 +1","+1 shield and +1 reveal"]],Df=i=>i==="织夜"?4:["ward","track","insight","swift"].indexOf(si(i)),rc=[["磐石 · 每层护盾 +1","Stone · +1 shield"],["慧光 · 每战预知 +1","Light · +1 reveal"],["丰饶 · 击敌星屑 +1","Bounty · +1 shard per mob"]],Xi=[["双星壁垒","Twin aegis","护盾 +3","+3 shields","不落晨星","Dawn eternal"],["时隙跃迁","Time fold","推进 2 轮","Advance 2","永夜终曲","Midnight finale"],["流光汲取","Star siphon","回复 2 心、星屑 +3","Heal 2, +3 shards","陨星风暴","Meteor storm"]];function uh(i,e,t,n,s=[]){var o,a;const r=i.armory;if(!r||r.rev!==e)return!1;if(t==="merge"){if(![0,1,2].includes(n)||!(((o=r.gems)==null?void 0:o[n])>=3))return!1;r.gems[n]-=3,(r.prisms??(r.prisms=[0,0,0]))[n]++}else if(t==="bond"){if(!s.includes(n)||(a=r.bonds)!=null&&a.includes(n)||r.ore<4)return!1;r.ore-=4,(r.bonds??(r.bonds=[])).push(n)}else if(t==="echo"){const c=r.items.find(f=>f.id===n),l=r.items.find(f=>f.id===r.worn[2]);if(n!==null&&(!l||(c==null?void 0:c.slot)!==2||c.relic===l.relic))return!1;r.echo=n}else return!1;return r.rev++,!0}function hh(i,e,t){var l;const n=e.find(f=>f.slot===2),s=i.items.find(f=>f.id===i.echo),r=t.filter(f=>{var h;return(h=i.bonds)==null?void 0:h.includes(f)}).map(Df),o=n&&s&&n.relic!==s.relic,a=(l=e.find(f=>e.some(h=>h!==f&&h.set===f.set)))==null?void 0:l.set,c=o?(n.relic+s.relic+(a??0)+r.reduce((f,h)=>f+h+1,0))%3:-1;return{bound:r,combo:c,ultimate:c>=0&&a!=null&&r.length>0}}function dh(i,e,t){var r;const{combo:n,ultimate:s}=i.gear||{};if(!Xi[n]||e<0||e>3||(e<2?i.defeated.includes(e):e===2?i.lit.length!==2:!i.vault||i.eclipseWon||!(i.abyss?i.floor===3:i.floor%5===0)))return!1;if(t){if(!s||i.spent||i.defeated.length!==2||e<2)return!1;i.spent=!0}else{if((r=i.linked)!=null&&r.includes(e))return!1;(i.linked??(i.linked=[])).push(e)}return n===0&&(i.shield+=t?5:3),n===2&&(i.hp+=t?4:2,i.shards+=3),!0}const If=[["推进最多 2 轮并获得 5 盾","Advance up to 2, gain 5 shields"],["推进最多 5 轮","Advance up to 5 rounds"],["推进最多 3 轮，回复 4 心，获得 3 星屑","Advance up to 3, heal 4, gain 3 shards"]],ph=(i,e)=>e?[2,5,3][i]:i===1?2:0,Vs=[["琥珀 · 护盾 +1","Amber · Shield +1"],["月石 · 预知 +1","Moonstone · Sight +1"],["翡翠 · 星屑 +1","Jade · Shards +1"]],ri=[["日蚀斩","Sun cleave","推进至多 2 轮","Advance up to 2",16751426],["命运之线","Fate thread","显示余下答案","Reveal all answers",13080319],["镜阵","Mirror wall","获得 3 盾","Gain 3 shields",7796479],["霜封","Frost seal","推进至多 1 轮，获得 2 盾","Advance up to 1, gain 2 shields",13300479],["春醒","Springrise","回复 3 心","Heal 3 hearts",16748217],["听潮","Tide call","获得 5 星屑，显示答案","Gain 5 shards and reveal answers",5832653],["焰返","Fire return","回复 1 心，推进至多 1 轮","Heal 1 and advance up to 1",16737870],["星渊裂隙","Star rift","推进至多 2 轮，获得 2 盾","Advance up to 2, gain 2 shields",16764276]],bl=(i,e)=>{var t;return i.echo===e.id||e.enchant!=null||e.q===4||i.worn.includes(e.id)||((t=i.builds)==null?void 0:t.some(n=>n==null?void 0:n.includes(e.id)))||e.gem!=null||e.awake||e.tuned||e.offer};function mh(i,e,t,n){var r,o,a;const s=i.armory;if(!s||s.rev!==e||![0,1,2].includes(n))return!1;if(t==="auto")s.auto=n;else if(t==="store"&&s.worn.some(Boolean))(s.builds??(s.builds=[]))[n]=s.worn.slice();else if(t==="recall"&&((o=(r=s.builds)==null?void 0:r[n])!=null&&o.every((c,l)=>!c||s.items.some(f=>f.id===c&&f.slot===l))))s.worn=s.builds[n].slice();else if(t==="forget"&&((a=s.builds)!=null&&a[n]))s.builds[n]=null;else return!1;return s.rev++,!0}function gh(i,e,t,n){var s,r;if(t==="roll"&&i.ore>=2&&!e.offer)i.ore-=2,e.offer={stat:(e.stat+1+Math.floor(Math.random()*3))%4,roll:1+Math.floor(Math.random()*3)};else if((t==="accept"||t==="keep")&&e.offer)t==="accept"&&(Object.assign(e,e.offer),e.tuned=!0),delete e.offer;else if(t==="socket"&&[0,1,2].includes(n)&&((s=i.gems)==null?void 0:s[n])>0&&e.gem==null)i.gems[n]--,e.gem=n;else if(t==="prism"&&[0,1,2].includes(n)&&((r=i.prisms)==null?void 0:r[n])>0&&e.gem==null)i.prisms[n]--,e.gem=n,e.prism=!0;else if(t==="enchant"&&[0,1,2].includes(n)&&i.ore>=3&&e.enchant!==n)i.ore-=3,e.enchant=n;else if(t==="removeGem"&&e.gem!=null)(e.prism?i.prisms:i.gems)[e.gem]++,delete e.prism,delete e.gem;else if(t==="awaken"&&e.slot===2&&!e.awake&&e.lv>=1&&i.ore>=5)e.awake=!0,i.ore-=5;else return!1;return!0}function xh(i,e){var n,s;const t=(n=i.gear)==null?void 0:n.power;return!ri[t]||![0,1,2,3].includes(e)||(s=i.casts)!=null&&s.includes(e)||(e<2?i.defeated.includes(e):e===2?i.lit.length!==2:!i.vault||(i.abyss?i.floor!==3:i.floor%5)||i.eclipseWon)?!1:((i.casts??(i.casts=[])).push(e),t===2&&(i.shield+=3),(t===3||t===7)&&(i.shield+=2),t===4&&(i.hp+=3),t===5&&(i.shards+=5),t===6&&i.hp++,!0)}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const wl="188",_h=0,oc=1,vh=2,cr=1,Mh=2,sr=3,qi=0,mn=1,Nn=2,ys=0,fr=1,As=2,ac=3,lc=4,yh=5,_s=100,Sh=101,bh=102,wh=103,Eh=104,Ah=200,Th=201,Rh=202,Ch=203,Nf=204,Uf=205,Ph=206,Lh=207,Dh=208,Ih=209,Nh=210,Uh=211,Fh=212,Oh=213,Bh=214,Ca=0,Pa=1,La=2,_r=3,Da=4,Ia=5,Na=6,Ua=7,El=0,kh=1,zh=2,fi=0,Ff=1,Of=2,Bf=3,kf=4,zf=5,Gf=6,Hf=7,Vf=300,Ei=301,Yi=302,fo=303,uo=304,Fa=1e3,ci=1001,Oa=1002,Gt=1003,zo=1004,cc=1005,xn=1006,Gh=1007,Ts=1008,yn=1009,Wf=1010,Xf=1011,vr=1012,Al=1013,Kn=1014,Sn=1015,Zn=1016,Tl=1017,Rl=1018,Rs=1020,qf=35902,Yf=35899,Kf=1021,Zf=1022,Yn=1023,di=1026,oi=1027,Cl=1028,Pl=1029,Ki=1030,Ll=1031,Dl=1033,ho=33776,po=33777,mo=33778,go=33779,Ba=35840,ka=35841,za=35842,Ga=35843,Ha=36196,Va=37492,Wa=37496,Xa=37488,qa=37489,yo=37490,Ya=37491,Ka=37808,Za=37809,Ja=37810,$a=37811,Qa=37812,ja=37813,el=37814,tl=37815,nl=37816,il=37817,sl=37818,rl=37819,ol=37820,al=37821,ll=36492,cl=36494,fl=36495,ul=36283,hl=36284,So=36285,dl=36286,Hh=3200,bo=0,Vh=1,wi="",Mn="srgb",wo="srgb-linear",Eo="linear",It="srgb",Go=7680,Wh=519,Xh=512,qh=513,Yh=514,Jf=515,Kh=516,Zh=517,$f=518,Qf=519,jf=35044,fc="300 es",Fn=2e3,Mr=2001;function Jh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function yr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function $h(){const i=yr("canvas");return i.style.display="block",i}const uc={};function Ao(...i){const e="THREE."+i.shift();console.log(e,...i)}function eu(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ct(...i){i=eu(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Tt(...i){i=eu(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function On(...i){const e=i.join(" ");e in uc||(uc[e]=!0,ct(...i))}function Qh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const jh={[Ca]:Ca,[La]:Na,[Da]:Da,[_r]:Ia,[Pa]:Pa,[Na]:La,[Ua]:Ua,[Ia]:_r};class Ji{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let hc=1234567;const ur=Math.PI/180,Sr=180/Math.PI;function Ri(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]+"-"+an[e&255]+an[e>>8&255]+"-"+an[e>>16&15|64]+an[e>>24&255]+"-"+an[t&63|128]+an[t>>8&255]+"-"+an[t>>16&255]+an[t>>24&255]+an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function gt(i,e,t){return Math.max(e,Math.min(t,i))}function Il(i,e){return(i%e+e)%e}function ed(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function td(i,e,t){return i!==e?(t-i)/(e-i):0}function hr(i,e,t){return(1-t)*i+t*e}function nd(i,e,t,n){return hr(i,e,1-Math.exp(-t*n))}function id(i,e=1){return e-Math.abs(Il(i,e*2)-e)}function sd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function rd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function od(i,e){return i+Math.floor(Math.random()*(e-i+1))}function ad(i,e){return i+Math.random()*(e-i)}function ld(i){return i*(.5-Math.random())}function cd(i){i!==void 0&&(hc=i);let e=hc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function fd(i){return i*ur}function ud(i){return i*Sr}function hd(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function dd(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function To(i){return Math.pow(2,Math.floor(Math.log2(i)))}function pd(i,e,t,n,s){const r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),f=o((e+n)/2),h=r((e-n)/2),m=o((e-n)/2),d=r((n-e)/2),x=o((n-e)/2);switch(s){case"XYX":i.set(a*f,c*h,c*m,a*l);break;case"YZY":i.set(c*m,a*f,c*h,a*l);break;case"ZXZ":i.set(c*h,c*m,a*f,a*l);break;case"XZX":i.set(a*f,c*x,c*d,a*l);break;case"YXY":i.set(c*d,a*f,c*x,a*l);break;case"ZYZ":i.set(c*x,c*d,a*f,a*l);break;default:ct("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Uo(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Nl(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;const t=Uo(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Ul(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;const t=Uo(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const Cs={DEG2RAD:ur,RAD2DEG:Sr,generateUUID:Ri,clamp:gt,euclideanModulo:Il,mapLinear:ed,inverseLerp:td,lerp:hr,damp:nd,pingpong:id,smoothstep:sd,smootherstep:rd,randInt:od,randFloat:ad,randFloatSpread:ld,seededRandom:cd,degToRad:fd,radToDeg:ud,isPowerOfTwo:hd,ceilPowerOfTwo:dd,floorPowerOfTwo:To,setQuaternionFromProperEuler:pd,normalize:Ul,denormalize:Nl},ec=class ec{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ec.prototype.isVector2=!0;let Xe=ec;class Fs{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],f=n[s+2],h=n[s+3],m=r[o+0],d=r[o+1],x=r[o+2],y=r[o+3];if(h!==y||c!==m||l!==d||f!==x){let p=c*m+l*d+f*x+h*y;p<0&&(m=-m,d=-d,x=-x,y=-y,p=-p);let u=1-a;if(p<.9995){const g=Math.acos(p),S=Math.sin(g);u=Math.sin(u*g)/S,a=Math.sin(a*g)/S,c=c*u+m*a,l=l*u+d*a,f=f*u+x*a,h=h*u+y*a}else{c=c*u+m*a,l=l*u+d*a,f=f*u+x*a,h=h*u+y*a;const g=1/Math.sqrt(c*c+l*l+f*f+h*h);c*=g,l*=g,f*=g,h*=g}}e[t]=c,e[t+1]=l,e[t+2]=f,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],f=n[s+3],h=r[o],m=r[o+1],d=r[o+2],x=r[o+3];return e[t]=a*x+f*h+c*d-l*m,e[t+1]=c*x+f*m+l*h-a*d,e[t+2]=l*x+f*d+a*m-c*h,e[t+3]=f*x-a*h-c*m-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),f=a(s/2),h=a(r/2),m=c(n/2),d=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=m*f*h+l*d*x,this._y=l*d*h-m*f*x,this._z=l*f*x+m*d*h,this._w=l*f*h-m*d*x;break;case"YXZ":this._x=m*f*h+l*d*x,this._y=l*d*h-m*f*x,this._z=l*f*x-m*d*h,this._w=l*f*h+m*d*x;break;case"ZXY":this._x=m*f*h-l*d*x,this._y=l*d*h+m*f*x,this._z=l*f*x+m*d*h,this._w=l*f*h-m*d*x;break;case"ZYX":this._x=m*f*h-l*d*x,this._y=l*d*h+m*f*x,this._z=l*f*x-m*d*h,this._w=l*f*h+m*d*x;break;case"YZX":this._x=m*f*h+l*d*x,this._y=l*d*h+m*f*x,this._z=l*f*x-m*d*h,this._w=l*f*h-m*d*x;break;case"XZY":this._x=m*f*h-l*d*x,this._y=l*d*h-m*f*x,this._z=l*f*x+m*d*h,this._w=l*f*h+m*d*x;break;default:ct("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],f=t[6],h=t[10],m=n+a+h;if(m>0){const d=.5/Math.sqrt(m+1);this._w=.25/d,this._x=(f-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>h){const d=2*Math.sqrt(1+n-a-h);this._w=(f-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>h){const d=2*Math.sqrt(1+a-n-h);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+f)/d}else{const d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(gt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,f=t._w;return this._x=n*f+o*a+s*l-r*c,this._y=s*f+o*c+r*a-n*l,this._z=r*f+o*l+n*c-s*a,this._w=o*f-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){const l=Math.acos(a),f=Math.sin(l);c=Math.sin(c*l)/f,t=Math.sin(t*l)/f,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const tc=class tc{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(dc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(dc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),f=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*f,this.y=n+c*f+a*l-r*h,this.z=s+c*h+r*f-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ho.copy(this).projectOnVector(e),this.sub(Ho)}reflect(e){return this.sub(Ho.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};tc.prototype.isVector3=!0;let Z=tc;const Ho=new Z,dc=new Fs,nc=class nc{constructor(e,t,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){const f=this.elements;return f[0]=e,f[1]=s,f[2]=a,f[3]=t,f[4]=r,f[5]=c,f[6]=n,f[7]=o,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],f=n[4],h=n[7],m=n[2],d=n[5],x=n[8],y=s[0],p=s[3],u=s[6],g=s[1],S=s[4],M=s[7],w=s[2],b=s[5],v=s[8];return r[0]=o*y+a*g+c*w,r[3]=o*p+a*S+c*b,r[6]=o*u+a*M+c*v,r[1]=l*y+f*g+h*w,r[4]=l*p+f*S+h*b,r[7]=l*u+f*M+h*v,r[2]=m*y+d*g+x*w,r[5]=m*p+d*S+x*b,r[8]=m*u+d*M+x*v,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8];return t*o*f-t*a*l-n*r*f+n*a*c+s*r*l-s*o*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8],h=f*o-a*l,m=a*c-f*r,d=l*r-o*c,x=t*h+n*m+s*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/x;return e[0]=h*y,e[1]=(s*l-f*n)*y,e[2]=(a*n-s*o)*y,e[3]=m*y,e[4]=(f*t-s*c)*y,e[5]=(s*r-a*t)*y,e[6]=d*y,e[7]=(n*c-l*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return On("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Vo.makeScale(e,t)),this}rotate(e){return On("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Vo.makeRotation(-e)),this}translate(e,t){return On("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Vo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};nc.prototype.isMatrix3=!0;let ht=nc;const Vo=new ht,pc=new ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mc=new ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function md(){const i={enabled:!0,workingColorSpace:wo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===It&&(s.r=ui(s.r),s.g=ui(s.g),s.b=ui(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===It&&(s.r=Ss(s.r),s.g=Ss(s.g),s.b=Ss(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===wi?Eo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[wo]:{primaries:e,whitePoint:n,transfer:Eo,toXYZ:pc,fromXYZ:mc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Mn},outputColorSpaceConfig:{drawingBufferColorSpace:Mn}},[Mn]:{primaries:e,whitePoint:n,transfer:It,toXYZ:pc,fromXYZ:mc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Mn}}}),i}const At=md();function ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ss(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ji;class gd{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ji===void 0&&(ji=yr("canvas")),ji.width=e.width,ji.height=e.height;const s=ji.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ji}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=yr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ui(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ui(t[n]/255)*255):t[n]=ui(t[n]);return{data:t,width:e.width,height:e.height}}else return ct("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let xd=0;class Fl{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:xd++}),this.uuid=Ri(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Wo(s[o].image)):r.push(Wo(s[o]))}else r=Wo(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Wo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?gd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ct("Texture: Unable to serialize Texture."),{})}let _d=0;const Xo=new Z;class rn extends Ji{constructor(e=rn.DEFAULT_IMAGE,t=rn.DEFAULT_MAPPING,n=ci,s=ci,r=xn,o=Ts,a=Yn,c=yn,l=rn.DEFAULT_ANISOTROPY,f=wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=Ri(),this.name="",this.source=new Fl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Xe(0,0),this.repeat=new Xe(1,1),this.center=new Xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Xo).x}get height(){return this.source.getSize(Xo).y}get depth(){return this.source.getSize(Xo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){ct(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){ct(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Vf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Fa:e.x=e.x-Math.floor(e.x);break;case ci:e.x=e.x<0?0:1;break;case Oa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Fa:e.y=e.y-Math.floor(e.y);break;case ci:e.y=e.y<0?0:1;break;case Oa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=Vf;rn.DEFAULT_ANISOTROPY=1;const ic=class ic{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=gt(e.w,-1,1);this.w=2*Math.acos(t);const n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const c=e.elements,l=c[0],f=c[4],h=c[8],m=c[1],d=c[5],x=c[9],y=c[2],p=c[6],u=c[10];if(Math.abs(f-m)<.01&&Math.abs(h-y)<.01&&Math.abs(x-p)<.01){if(Math.abs(f+m)<.1&&Math.abs(h+y)<.1&&Math.abs(x+p)<.1&&Math.abs(l+d+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(l+1)/2,M=(d+1)/2,w=(u+1)/2,b=(f+m)/4,v=(h+y)/4,E=(x+p)/4;return S>M&&S>w?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=b/n,r=v/n):M>w?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=b/s,r=E/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=v/r,s=E/r),this.set(n,s,r,t),this}let g=Math.sqrt((p-x)*(p-x)+(h-y)*(h-y)+(m-f)*(m-f));return Math.abs(g)<.001&&(g=1),this.x=(p-x)/g,this.y=(h-y)/g,this.z=(m-f)/g,this.w=Math.acos((l+d+u-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this.w=gt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this.w=gt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ic.prototype.isVector4=!0;let Ot=ic;class vd extends Ji{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ot(0,0,e,t),this.scissorTest=!1,this.viewport=new Ot(0,0,e,t),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new rn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:xn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){const a=this.textures[r],c=a.images?a.images[0]:a.image;c.width=e,c.height=t,c.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Fl(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Bn extends vd{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class tu extends rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Md extends rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Io=class Io{constructor(e,t,n,s,r,o,a,c,l,f,h,m,d,x,y,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,f,h,m,d,x,y,p)}set(e,t,n,s,r,o,a,c,l,f,h,m,d,x,y,p){const u=this.elements;return u[0]=e,u[4]=t,u[8]=n,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=c,u[2]=l,u[6]=f,u[10]=h,u[14]=m,u[3]=d,u[7]=x,u[11]=y,u[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Io().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/es.setFromMatrixColumn(e,0).length(),r=1/es.setFromMatrixColumn(e,1).length(),o=1/es.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),f=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const m=o*f,d=o*h,x=a*f,y=a*h;t[0]=c*f,t[4]=-c*h,t[8]=l,t[1]=d+x*l,t[5]=m-y*l,t[9]=-a*c,t[2]=y-m*l,t[6]=x+d*l,t[10]=o*c}else if(e.order==="YXZ"){const m=c*f,d=c*h,x=l*f,y=l*h;t[0]=m+y*a,t[4]=x*a-d,t[8]=o*l,t[1]=o*h,t[5]=o*f,t[9]=-a,t[2]=d*a-x,t[6]=y+m*a,t[10]=o*c}else if(e.order==="ZXY"){const m=c*f,d=c*h,x=l*f,y=l*h;t[0]=m-y*a,t[4]=-o*h,t[8]=x+d*a,t[1]=d+x*a,t[5]=o*f,t[9]=y-m*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const m=o*f,d=o*h,x=a*f,y=a*h;t[0]=c*f,t[4]=x*l-d,t[8]=m*l+y,t[1]=c*h,t[5]=y*l+m,t[9]=d*l-x,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const m=o*c,d=o*l,x=a*c,y=a*l;t[0]=c*f,t[4]=y-m*h,t[8]=x*h+d,t[1]=h,t[5]=o*f,t[9]=-a*f,t[2]=-l*f,t[6]=d*h+x,t[10]=m-y*h}else if(e.order==="XZY"){const m=o*c,d=o*l,x=a*c,y=a*l;t[0]=c*f,t[4]=-h,t[8]=l*f,t[1]=m*h+y,t[5]=o*f,t[9]=d*h-x,t[2]=x*h-d,t[6]=a*f,t[10]=y*h+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(yd,e,Sd)}lookAt(e,t,n){const s=this.elements;return _n.subVectors(e,t),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),vi.crossVectors(n,_n),vi.lengthSq()===0&&(Math.abs(n.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),vi.crossVectors(n,_n)),vi.normalize(),Cr.crossVectors(_n,vi),s[0]=vi.x,s[4]=Cr.x,s[8]=_n.x,s[1]=vi.y,s[5]=Cr.y,s[9]=_n.y,s[2]=vi.z,s[6]=Cr.z,s[10]=_n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],f=n[1],h=n[5],m=n[9],d=n[13],x=n[2],y=n[6],p=n[10],u=n[14],g=n[3],S=n[7],M=n[11],w=n[15],b=s[0],v=s[4],E=s[8],D=s[12],A=s[1],I=s[5],T=s[9],C=s[13],z=s[2],k=s[6],F=s[10],V=s[14],X=s[3],P=s[7],Y=s[11],de=s[15];return r[0]=o*b+a*A+c*z+l*X,r[4]=o*v+a*I+c*k+l*P,r[8]=o*E+a*T+c*F+l*Y,r[12]=o*D+a*C+c*V+l*de,r[1]=f*b+h*A+m*z+d*X,r[5]=f*v+h*I+m*k+d*P,r[9]=f*E+h*T+m*F+d*Y,r[13]=f*D+h*C+m*V+d*de,r[2]=x*b+y*A+p*z+u*X,r[6]=x*v+y*I+p*k+u*P,r[10]=x*E+y*T+p*F+u*Y,r[14]=x*D+y*C+p*V+u*de,r[3]=g*b+S*A+M*z+w*X,r[7]=g*v+S*I+M*k+w*P,r[11]=g*E+S*T+M*F+w*Y,r[15]=g*D+S*C+M*V+w*de,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],f=e[2],h=e[6],m=e[10],d=e[14],x=e[3],y=e[7],p=e[11],u=e[15],g=c*d-l*m,S=a*d-l*h,M=a*m-c*h,w=o*d-l*f,b=o*m-c*f,v=o*h-a*f;return t*(y*g-p*S+u*M)-n*(x*g-p*w+u*b)+s*(x*S-y*w+u*v)-r*(x*M-y*b+p*v)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],f=e[10];return t*(o*f-a*l)-n*(r*f-a*c)+s*(r*l-o*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8],h=e[9],m=e[10],d=e[11],x=e[12],y=e[13],p=e[14],u=e[15],g=t*a-n*o,S=t*c-s*o,M=t*l-r*o,w=n*c-s*a,b=n*l-r*a,v=s*l-r*c,E=f*y-h*x,D=f*p-m*x,A=f*u-d*x,I=h*p-m*y,T=h*u-d*y,C=m*u-d*p,z=g*C-S*T+M*I+w*A-b*D+v*E;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const k=1/z;return e[0]=(a*C-c*T+l*I)*k,e[1]=(s*T-n*C-r*I)*k,e[2]=(y*v-p*b+u*w)*k,e[3]=(m*b-h*v-d*w)*k,e[4]=(c*A-o*C-l*D)*k,e[5]=(t*C-s*A+r*D)*k,e[6]=(p*M-x*v-u*S)*k,e[7]=(f*v-m*M+d*S)*k,e[8]=(o*T-a*A+l*E)*k,e[9]=(n*A-t*T-r*E)*k,e[10]=(x*b-y*M+u*g)*k,e[11]=(h*M-f*b-d*g)*k,e[12]=(a*D-o*I-c*E)*k,e[13]=(t*I-n*D+s*E)*k,e[14]=(y*S-x*w-p*g)*k,e[15]=(f*w-h*S+m*g)*k,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,f=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,f*a+n,f*c-s*o,0,l*c-s*a,f*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,f=o+o,h=a+a,m=r*l,d=r*f,x=r*h,y=o*f,p=o*h,u=a*h,g=c*l,S=c*f,M=c*h,w=n.x,b=n.y,v=n.z;return s[0]=(1-(y+u))*w,s[1]=(d+M)*w,s[2]=(x-S)*w,s[3]=0,s[4]=(d-M)*b,s[5]=(1-(m+u))*b,s[6]=(p+g)*b,s[7]=0,s[8]=(x+S)*v,s[9]=(p-g)*v,s[10]=(1-(m+y))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=es.set(s[0],s[1],s[2]).length();const a=es.set(s[4],s[5],s[6]).length(),c=es.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Cn.copy(this);const l=1/o,f=1/a,h=1/c;return Cn.elements[0]*=l,Cn.elements[1]*=l,Cn.elements[2]*=l,Cn.elements[4]*=f,Cn.elements[5]*=f,Cn.elements[6]*=f,Cn.elements[8]*=h,Cn.elements[9]*=h,Cn.elements[10]*=h,t.setFromRotationMatrix(Cn),n.x=o,n.y=a,n.z=c,this}makePerspective(e,t,n,s,r,o,a=Fn,c=!1){const l=this.elements,f=2*r/(t-e),h=2*r/(n-s),m=(t+e)/(t-e),d=(n+s)/(n-s);let x,y;if(c)x=r/(o-r),y=o*r/(o-r);else if(a===Fn)x=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===Mr)x=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=m,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Fn,c=!1){const l=this.elements,f=2/(t-e),h=2/(n-s),m=-(t+e)/(t-e),d=-(n+s)/(n-s);let x,y;if(c)x=1/(o-r),y=o/(o-r);else if(a===Fn)x=-2/(o-r),y=-(o+r)/(o-r);else if(a===Mr)x=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=0,l[12]=m,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=x,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Io.prototype.isMatrix4=!0;let Ct=Io;const es=new Z,Cn=new Ct,yd=new Z(0,0,0),Sd=new Z(1,1,1),vi=new Z,Cr=new Z,_n=new Z,gc=new Ct,xc=new Fs;class pi{constructor(e=0,t=0,n=0,s=pi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],f=s[9],h=s[2],m=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(m,l),this._z=0);break;case"YXZ":this._x=Math.asin(-gt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(gt(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-gt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(m,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(gt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(m,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:ct("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return gc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xc.setFromEuler(this),this.setFromQuaternion(xc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}pi.DEFAULT_ORDER="XYZ";class Ol{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let bd=0;const _c=new Z,ts=new Fs,Qn=new Ct,Pr=new Z,Ws=new Z,wd=new Z,Ed=new Fs,vc=new Z(1,0,0),Mc=new Z(0,1,0),yc=new Z(0,0,1),Sc={type:"added"},Ad={type:"removed"},ns={type:"childadded",child:null},qo={type:"childremoved",child:null};let Yo=!0,Ko=!0;class en extends Ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=Ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=en.DEFAULT_UP.clone();const e=new Z,t=new pi,n=new Fs,s=new Z(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ct},normalMatrix:{value:new ht}}),this.matrix=new Ct,this.matrixWorld=new Ct,this.matrixAutoUpdate=Yo,this.matrixWorldAutoUpdate=Ko,this.matrixWorldNeedsUpdate=!1,this.layers=new Ol,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ts.setFromAxisAngle(e,t),this.quaternion.multiply(ts),this}rotateOnWorldAxis(e,t){return ts.setFromAxisAngle(e,t),this.quaternion.premultiply(ts),this}rotateX(e){return this.rotateOnAxis(vc,e)}rotateY(e){return this.rotateOnAxis(Mc,e)}rotateZ(e){return this.rotateOnAxis(yc,e)}translateOnAxis(e,t){return _c.copy(e).applyQuaternion(this.quaternion),this.position.add(_c.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vc,e)}translateY(e){return this.translateOnAxis(Mc,e)}translateZ(e){return this.translateOnAxis(yc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Pr.copy(e):Pr.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qn.lookAt(Ws,Pr,this.up):Qn.lookAt(Pr,Ws,this.up),this.quaternion.setFromRotationMatrix(Qn),s&&(Qn.extractRotation(s.matrixWorld),ts.setFromRotationMatrix(Qn),this.quaternion.premultiply(ts.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Tt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Sc),ns.child=e,this.dispatchEvent(ns),ns.child=null):Tt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ad),qo.child=e,this.dispatchEvent(qo),qo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Sc),ns.child=e,this.dispatchEvent(ns),ns.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,e,wd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,Ed,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){const h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),f=o(e.images),h=o(e.shapes),m=o(e.skeletons),d=o(e.animations),x=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),f.length>0&&(n.images=f),h.length>0&&(n.shapes=h),m.length>0&&(n.skeletons=m),d.length>0&&(n.animations=d),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){const c=[];for(const l in a){const f=a[l];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return On('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Yo}static set DEFAULT_MATRIX_AUTO_UPDATE(e){On('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Yo=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return On('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ko}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){On('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ko=e}}en.DEFAULT_UP=new Z(0,1,0);class Ft extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Td={type:"move"};class Zo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const y of e.hand.values()){const p=t.getJointPose(y,n),u=this._getHandJoint(l,y);p!==null&&(u.matrix.fromArray(p.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=p.radius),u.visible=p!==null}const f=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],m=f.position.distanceTo(h.position),d=.02,x=.005;l.inputState.pinching&&m>d+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&m<=d-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Td)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Ft;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const nu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pn={h:0,s:0,l:0},Fi={h:0,s:0,l:0};function Jo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class it{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,At.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=At.workingColorSpace){return this.r=e,this.g=t,this.b=n,At.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=At.workingColorSpace){if(e=Il(e,1),t=gt(t,0,1),n=gt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Jo(o,r,e+1/3),this.g=Jo(o,r,e),this.b=Jo(o,r,e-1/3)}return At.colorSpaceToWorking(this,s),this}setStyle(e,t=Mn){function n(r){r!==void 0&&parseFloat(r)<1&&ct("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ct("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);ct("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mn){const n=nu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ct("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ui(e.r),this.g=ui(e.g),this.b=ui(e.b),this}copyLinearToSRGB(e){return this.r=Ss(e.r),this.g=Ss(e.g),this.b=Ss(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mn){return At.workingToColorSpace(ln.copy(this),e),Math.round(gt(ln.r*255,0,255))*65536+Math.round(gt(ln.g*255,0,255))*256+Math.round(gt(ln.b*255,0,255))}getHexString(e=Mn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=At.workingColorSpace){At.workingToColorSpace(ln.copy(this),t);const n=ln.r,s=ln.g,r=ln.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const f=(a+o)/2;if(a===o)c=0,l=0;else{const h=o-a;switch(l=f<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=f,e}getRGB(e,t=At.workingColorSpace){return At.workingToColorSpace(ln.copy(this),t),e.r=ln.r,e.g=ln.g,e.b=ln.b,e}getStyle(e=Mn){At.workingToColorSpace(ln.copy(this),e);const t=ln.r,n=ln.g,s=ln.b;return e!==Mn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Pn),this.setHSL(Pn.h+e,Pn.s+t,Pn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Pn),e.getHSL(Fi),Pn.s===0&&(Pn.h=Fi.h),Fi.s===0&&(Fi.h=Pn.h);const n=hr(Pn.h,Fi.h,t),s=hr(Pn.s,Fi.s,t),r=hr(Pn.l,Fi.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ln=new it;it.NAMES=nu;class Os{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new it(e),this.density=t}clone(){return new Os(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Ar extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pi,this.environmentIntensity=1,this.environmentRotation=new pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Ln=new Z,jn=new Z,$o=new Z,ei=new Z,is=new Z,ss=new Z,bc=new Z,Qo=new Z,jo=new Z,ea=new Z,ta=new Ot,na=new Ot,ia=new Ot;class ai{constructor(e=new Z,t=new Z,n=new Z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ln.subVectors(e,t),s.cross(Ln);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ln.subVectors(s,t),jn.subVectors(n,t),$o.subVectors(e,t);const o=Ln.dot(Ln),a=Ln.dot(jn),c=Ln.dot($o),l=jn.dot(jn),f=jn.dot($o),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;const m=1/h,d=(l*c-a*f)*m,x=(o*f-a*c)*m;return r.set(1-d-x,x,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ei)===null?!1:ei.x>=0&&ei.y>=0&&ei.x+ei.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,ei)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ei.x),c.addScaledVector(o,ei.y),c.addScaledVector(a,ei.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return ta.setScalar(0),na.setScalar(0),ia.setScalar(0),ta.fromBufferAttribute(e,t),na.fromBufferAttribute(e,n),ia.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(ta,r.x),o.addScaledVector(na,r.y),o.addScaledVector(ia,r.z),o}static isFrontFacing(e,t,n,s){return Ln.subVectors(n,t),jn.subVectors(e,t),Ln.cross(jn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ln.subVectors(this.c,this.b),jn.subVectors(this.a,this.b),Ln.cross(jn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ai.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ai.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return ai.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return ai.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ai.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let o,a;is.subVectors(s,n),ss.subVectors(r,n),Qo.subVectors(e,n);const c=is.dot(Qo),l=ss.dot(Qo);if(c<=0&&l<=0)return t.copy(n);jo.subVectors(e,s);const f=is.dot(jo),h=ss.dot(jo);if(f>=0&&h<=f)return t.copy(s);const m=c*h-f*l;if(m<=0&&c>=0&&f<=0&&c-f>0)return o=c/(c-f),t.copy(n).addScaledVector(is,o);ea.subVectors(e,r);const d=is.dot(ea),x=ss.dot(ea);if(x>=0&&d<=x)return t.copy(r);const y=d*l-c*x;if(y<=0&&l>=0&&x<=0)return a=l/(l-x),t.copy(n).addScaledVector(ss,a);const p=f*x-d*h;if(p<=0&&h-f>=0&&d-x>=0)return bc.subVectors(r,s),a=(h-f)/(h-f+(d-x)),t.copy(s).addScaledVector(bc,a);const u=1/(p+y+m);return o=y*u,a=m*u,t.copy(n).addScaledVector(is,o).addScaledVector(ss,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class $i{constructor(e=new Z(1/0,1/0,1/0),t=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Dn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Dn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Dn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Dn):Dn.fromBufferAttribute(r,o),Dn.applyMatrix4(e.matrixWorld),this.expandByPoint(Dn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Lr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Lr.copy(n.boundingBox)),Lr.applyMatrix4(e.matrixWorld),this.union(Lr)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Dn),Dn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Xs),Dr.subVectors(this.max,Xs),rs.subVectors(e.a,Xs),os.subVectors(e.b,Xs),as.subVectors(e.c,Xs),!sa(Rd,rs,os,as,Dr)))return!1;Mi.subVectors(os,rs),yi.subVectors(as,os),Oi.subVectors(rs,as);let t=[0,-Mi.z,Mi.y,0,-yi.z,yi.y,0,-Oi.z,Oi.y,Mi.z,0,-Mi.x,yi.z,0,-yi.x,Oi.z,0,-Oi.x,-Mi.y,Mi.x,0,-yi.y,yi.x,0,-Oi.y,Oi.x,0];return sa(t,rs,os,as,Dr)?(Ir.crossVectors(Mi,yi),t=[Ir.x,Ir.y,Ir.z],sa(t,rs,os,as,Dr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Dn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Dn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ti),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ti=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],Dn=new Z,Lr=new $i,rs=new Z,os=new Z,as=new Z,Mi=new Z,yi=new Z,Oi=new Z,Xs=new Z,Dr=new Z,Ir=new Z,Bi=new Z,Rd=[1,0,0,0,1,0,0,0,1];function sa(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Bi.fromArray(i,r);const a=s.x*Math.abs(Bi.x)+s.y*Math.abs(Bi.y)+s.z*Math.abs(Bi.z),c=e.dot(Bi),l=t.dot(Bi),f=n.dot(Bi);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>a)return!1}return!0}const qt=new Z,Nr=new Xe;let Cd=0;class kn extends Ji{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=jf,this.updateRanges=[],this.gpuType=Sn,this.version=0,this._normalizationScale=e!==void 0?Uo(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Nr.fromBufferAttribute(this,t),Nr.applyMatrix3(e),this.setXY(t,Nr.x,Nr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Nl(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ul(e,this.array)}}class iu extends kn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class su extends kn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class St extends kn{constructor(e,t,n){super(new Float32Array(e),t,n)}}const Pd=new $i,qs=new Z,ra=new Z;class Bs{constructor(e=new Z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Pd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qs.subVectors(e,this.center);const t=qs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(qs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ra.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qs.copy(e.center).add(ra)),this.expandByPoint(qs.copy(e.center).sub(ra))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Ld=0;const wn=new Ct,oa=new en,ls=new Z,vn=new $i,Ys=new $i,Gn=new Z,Ur=new Z,Fr=new Z;class Ht extends Ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=Ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Jh(e)?su:iu)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ht().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return wn.makeRotationFromQuaternion(e),this.applyMatrix4(wn),this}rotateX(e){return wn.makeRotationX(e),this.applyMatrix4(wn),this}rotateY(e){return wn.makeRotationY(e),this.applyMatrix4(wn),this}rotateZ(e){return wn.makeRotationZ(e),this.applyMatrix4(wn),this}translate(e,t,n){return wn.makeTranslation(e,t,n),this.applyMatrix4(wn),this}scale(e,t,n){return wn.makeScale(e,t,n),this.applyMatrix4(wn),this}lookAt(e){return oa.lookAt(e),oa.updateMatrix(),this.applyMatrix4(oa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ls).negate(),this.translate(ls.x,ls.y,ls.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new St(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ct("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $i);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Tt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];vn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ur.addVectors(this.boundingBox.min,vn.min),Fr.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(Ur),this.boundingBox.expandByPoint(Fr)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Tt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Tt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(e){const n=this.boundingSphere.center;if(vn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Ys.setFromBufferAttribute(a),this.morphTargetsRelative?(Ur.addVectors(vn.min,Ys.min),Fr.addVectors(vn.max,Ys.max),vn.expandByPoint(Ur),vn.expandByPoint(Fr)):(vn.expandByPoint(Ys.min),vn.expandByPoint(Ys.max))}vn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Gn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Gn));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,f=a.count;l<f;l++)Gn.fromBufferAttribute(a,l),c&&(ls.fromBufferAttribute(e,l),Gn.add(ls)),s=Math.max(s,n.distanceToSquared(Gn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Tt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Tt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new kn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));const a=[],c=[],l=new Uint8Array(n.count);for(let D=0;D<n.count;D++)a[D]=new Z,c[D]=new Z;const f=new Z,h=new Z,m=new Z,d=new Xe,x=new Xe,y=new Xe,p=new Z,u=new Z;function g(D,A,I){l[D]=l[A]=l[I]=1,f.fromBufferAttribute(n,D),h.fromBufferAttribute(n,A),m.fromBufferAttribute(n,I),d.fromBufferAttribute(r,D),x.fromBufferAttribute(r,A),y.fromBufferAttribute(r,I),h.sub(f),m.sub(f),x.sub(d),y.sub(d);const T=1/(x.x*y.y-y.x*x.y);isFinite(T)&&(p.copy(h).multiplyScalar(y.y).addScaledVector(m,-x.y).multiplyScalar(T),u.copy(m).multiplyScalar(x.x).addScaledVector(h,-y.x).multiplyScalar(T),a[D].add(p),a[A].add(p),a[I].add(p),c[D].add(u),c[A].add(u),c[I].add(u))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let D=0,A=S.length;D<A;++D){const I=S[D],T=I.start,C=I.count;for(let z=T,k=Math.min(e.count,T+C);z<k;z+=3)g(e.getX(z+0),e.getX(z+1),e.getX(z+2))}const M=new Z,w=new Z,b=new Z,v=new Z;function E(D){b.fromBufferAttribute(s,D),v.copy(b);const A=a[D];M.copy(A),M.sub(b.multiplyScalar(b.dot(A))).normalize(),M.lengthSq()===0&&(Math.abs(v.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(v,M).normalize()),w.crossVectors(v,A);const T=w.dot(c[D])<0?-1:1;o.setXYZW(D,M.x,M.y,M.z,T)}for(let D=0,A=n.count;D<A;++D)l[D]&&E(D);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new kn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let m=0,d=n.count;m<d;m++)n.setXYZ(m,0,0,0);const s=new Z,r=new Z,o=new Z,a=new Z,c=new Z,l=new Z,f=new Z,h=new Z;if(e)for(let m=0,d=e.count;m<d;m+=3){const x=e.getX(m+0),y=e.getX(m+1),p=e.getX(m+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,p),f.subVectors(o,r),h.subVectors(s,r),f.cross(h),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,p),a.add(f),c.add(f),l.add(f),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let m=0,d=t.count;m<d;m+=3)s.fromBufferAttribute(t,m+0),r.fromBufferAttribute(t,m+1),o.fromBufferAttribute(t,m+2),f.subVectors(o,r),h.subVectors(s,r),f.cross(h),n.setXYZ(m+0,f.x,f.y,f.z),n.setXYZ(m+1,f.x,f.y,f.z),n.setXYZ(m+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Gn.fromBufferAttribute(e,t),Gn.normalize(),e.setXYZ(t,Gn.x,Gn.y,Gn.z)}toNonIndexed(){function e(a,c){const l=a.array,f=a.itemSize,h=a.normalized,m=new l.constructor(c.length*f);let d=0,x=0;for(let y=0,p=c.length;y<p;y++){a.isInterleavedBufferAttribute?d=c[y]*a.data.stride+a.offset:d=c[y]*f;for(let u=0;u<f;u++)m[x++]=l[d++]}return new kn(m,f,h)}if(this.index===null)return ct("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ht,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=e(c,n);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let f=0,h=l.length;f<h;f++){const m=l[f],d=e(m,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],f=[];for(let h=0,m=l.length;h<m;h++){const d=l[h];f.push(d.toJSON(e.data))}f.length>0&&(s[c]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const l in s){const f=s[l];this.setAttribute(l,f.clone(t))}const r=e.morphAttributes;for(const l in r){const f=[],h=r[l];for(let m=0,d=h.length;m<d;m++)f.push(h[m].clone(t));this.morphAttributes[l]=f}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,f=o.length;l<f;l++){const h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Dd{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=jf,this.updateRanges=[],this.version=0,this.uuid=Ri()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=wc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=wc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function wc(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ri()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const un=new Z;class Ro{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Uo(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyMatrix4(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyNormalMatrix(e),this.setXYZ(t,un.x,un.y,un.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.transformDirection(e),this.setXYZ(t,un.x,un.y,un.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ao("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new kn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Ro(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ao("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Nl(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ul(e,this.data.array)}}const aa=new Z,Id=new Z,Nd=new ht;class In{constructor(e=new Z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=aa.subVectors(n,t).cross(Id.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(aa),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Nd.getNormalMatrix(e),s=this.coplanarPoint(aa).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Ud=0;class Ci extends Ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=Ri(),this.name="",this.type="Material",this.blending=fr,this.side=qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nf,this.blendDst=Uf,this.blendEquation=_s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new it(0,0,0),this.blendAlpha=0,this.depthFunc=_r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Go,this.stencilZFail=Go,this.stencilZPass=Go,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){ct(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){ct(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new it().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new In().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Xe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Xe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class ru extends Ci{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new it(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let cs;const Ks=new Z,fs=new Z,us=new Z,hs=new Xe,Zs=new Xe,ou=new Ct,Or=new Z,Js=new Z,Br=new Z,Ec=new Xe,la=new Xe,Ac=new Xe;class Fd extends en{constructor(e=new ru){if(super(),this.isSprite=!0,this.type="Sprite",cs===void 0){cs=new Ht;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Dd(t,5);cs.setIndex([0,1,2,0,2,3]),cs.setAttribute("position",new Ro(n,3,0,!1)),cs.setAttribute("uv",new Ro(n,2,3,!1))}this.geometry=cs,this.material=e,this.center=new Xe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Tt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),fs.setFromMatrixScale(this.matrixWorld),ou.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),us.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&fs.multiplyScalar(-us.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;kr(Or.set(-.5,-.5,0),us,o,fs,s,r),kr(Js.set(.5,-.5,0),us,o,fs,s,r),kr(Br.set(.5,.5,0),us,o,fs,s,r),Ec.set(0,0),la.set(1,0),Ac.set(1,1);let a=e.ray.intersectTriangle(Or,Js,Br,!1,Ks);if(a===null&&(kr(Js.set(-.5,.5,0),us,o,fs,s,r),la.set(0,1),a=e.ray.intersectTriangle(Or,Br,Js,!1,Ks),a===null))return;const c=e.ray.origin.distanceTo(Ks);c<e.near||c>e.far||t.push({distance:c,point:Ks.clone(),uv:ai.getInterpolation(Ks,Or,Js,Br,Ec,la,Ac,new Xe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}}function kr(i,e,t,n,s,r){hs.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Zs.x=r*hs.x-s*hs.y,Zs.y=s*hs.x+r*hs.y):Zs.copy(hs),i.copy(e),i.x+=Zs.x,i.y+=Zs.y,i.applyMatrix4(ou)}const ni=new Z,ca=new Z,zr=new Z,Gr=new Z;class Bl{constructor(e=new Z,t=new Z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ni)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ni.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ni.copy(this.origin).addScaledVector(this.direction,t),ni.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ca.copy(e).add(t).multiplyScalar(.5),zr.copy(t).sub(e).normalize(),Gr.copy(this.origin).sub(ca);const r=e.distanceTo(t)*.5,o=-this.direction.dot(zr),a=Gr.dot(this.direction),c=-Gr.dot(zr),l=Gr.lengthSq(),f=Math.abs(1-o*o);let h,m,d,x;if(f>0)if(h=o*c-a,m=o*a-c,x=r*f,h>=0)if(m>=-x)if(m<=x){const y=1/f;h*=y,m*=y,d=h*(h+o*m+2*a)+m*(o*h+m+2*c)+l}else m=r,h=Math.max(0,-(o*m+a)),d=-h*h+m*(m+2*c)+l;else m=-r,h=Math.max(0,-(o*m+a)),d=-h*h+m*(m+2*c)+l;else m<=-x?(h=Math.max(0,-(-o*r+a)),m=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+m*(m+2*c)+l):m<=x?(h=0,m=Math.min(Math.max(-r,-c),r),d=m*(m+2*c)+l):(h=Math.max(0,-(o*r+a)),m=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+m*(m+2*c)+l);else m=o>0?-r:r,h=Math.max(0,-(o*m+a)),d=-h*h+m*(m+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(ca).addScaledVector(zr,m),d}intersectSphere(e,t){if(e.radius<0)return null;ni.subVectors(e.center,this.origin);const n=ni.dot(this.direction),s=ni.dot(ni)-n*n,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c;const l=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,m=this.origin;return l>=0?(n=(e.min.x-m.x)*l,s=(e.max.x-m.x)*l):(n=(e.max.x-m.x)*l,s=(e.min.x-m.x)*l),f>=0?(r=(e.min.y-m.y)*f,o=(e.max.y-m.y)*f):(r=(e.max.y-m.y)*f,o=(e.min.y-m.y)*f),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-m.z)*h,c=(e.max.z-m.z)*h):(a=(e.max.z-m.z)*h,c=(e.min.z-m.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ni)!==null}intersectTriangle(e,t,n,s,r){const o=this.origin,a=this.direction,c=a.x,l=a.y,f=a.z,h=e.x-o.x,m=e.y-o.y,d=e.z-o.z,x=t.x-o.x,y=t.y-o.y,p=t.z-o.z,u=n.x-o.x,g=n.y-o.y,S=n.z-o.z,M=Math.abs(c),w=Math.abs(l),b=Math.abs(f);let v,E,D,A,I,T,C,z,k,F,V,X;if(M>=w&&M>=b?(D=c,T=h,k=x,X=u,c>=0?(v=l,E=f,A=m,I=d,C=y,z=p,F=g,V=S):(v=f,E=l,A=d,I=m,C=p,z=y,F=S,V=g)):w>=b?(D=l,T=m,k=y,X=g,l>=0?(v=f,E=c,A=d,I=h,C=p,z=x,F=S,V=u):(v=c,E=f,A=h,I=d,C=x,z=p,F=u,V=S)):(D=f,T=d,k=p,X=S,f>=0?(v=c,E=l,A=h,I=m,C=x,z=y,F=u,V=g):(v=l,E=c,A=m,I=h,C=y,z=x,F=g,V=u)),D===0)return null;const P=v/D,Y=E/D,de=1/D,ye=A-P*T,we=I-Y*T,ie=C-P*k,le=z-Y*k,Te=F-P*X,Q=V-Y*X,j=Te*le-Q*ie,J=ye*Q-we*Te,ve=ie*we-le*ye;if(s){if(j<0||J<0||ve<0)return null}else if((j<0||J<0||ve<0)&&(j>0||J>0||ve>0))return null;const q=j+J+ve;if(q===0)return null;const $=de*(j*T+J*k+ve*X);return(q>0?$<0:$>0)?null:this.at($/q,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Nt extends Ci{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=El,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Tc=new Ct,ki=new Bl,Hr=new Bs,Rc=new Z,Vr=new Z,Wr=new Z,Xr=new Z,Cc=new Z,Pc=new Z,Lc=new Z,qr=new Xe,Yr=new Xe,Kr=new Xe,fa=new Ot,Zr=new Ot,Dc=new Z,Jr=new Z;class pt extends en{constructor(e=new Ht,t=new Nt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){const s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);const c=this.morphTargetInfluences;if(o&&c){Zr.setScalar(0);for(let l=0,f=o.length;l<f;l++){const h=c[l];h!==0&&(fa.fromBufferAttribute(o[l],t),a?Zr.addScaledVector(fa,h):Zr.addScaledVector(fa.sub(n),h))}n.add(Zr)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Hr.copy(n.boundingSphere),Hr.applyMatrix4(r),ki.copy(e.ray).recast(e.near),!(Hr.containsPoint(ki.origin)===!1&&(ki.intersectSphere(Hr,Rc)===null||ki.origin.distanceToSquared(Rc)>(e.far-e.near)**2))&&(Tc.copy(r).invert(),ki.copy(e.ray).applyMatrix4(Tc),!(n.boundingBox!==null&&ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ki)))}_computeIntersections(e,t,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,f=r.attributes.uv1,h=r.attributes.normal,m=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,y=m.length;x<y;x++){const p=m[x],u=o[p.materialIndex],g=Math.max(p.start,d.start),S=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let M=g,w=S;M<w;M+=3){const b=a.getX(M),v=a.getX(M+1),E=a.getX(M+2);s=$r(this,u,e,n,l,f,h,b,v,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const x=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let p=x,u=y;p<u;p+=3){const g=a.getX(p),S=a.getX(p+1),M=a.getX(p+2);s=$r(this,o,e,n,l,f,h,g,S,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,y=m.length;x<y;x++){const p=m[x],u=o[p.materialIndex],g=Math.max(p.start,d.start),S=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let M=g,w=S;M<w;M+=3){const b=M,v=M+1,E=M+2;s=$r(this,u,e,n,l,f,h,b,v,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const x=Math.max(0,d.start),y=Math.min(c.count,d.start+d.count);for(let p=x,u=y;p<u;p+=3){const g=p,S=p+1,M=p+2;s=$r(this,o,e,n,l,f,h,g,S,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}}function Od(i,e,t,n,s,r,o,a){let c;if(e.side===mn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===qi,a),c===null)return null;Jr.copy(a),Jr.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Jr);return l<t.near||l>t.far?null:{distance:l,point:Jr.clone(),object:i}}function $r(i,e,t,n,s,r,o,a,c,l){i.getVertexAttribute("position",a,Vr),i.getVertexAttribute("position",c,Wr),i.getVertexAttribute("position",l,Xr);const f=Od(i,e,t,n,Vr,Wr,Xr,Dc);if(f){const h=new Z;ai.getBarycoord(Dc,Vr,Wr,Xr,h),s&&(i.getVertexAttribute("uv",a,qr),i.getVertexAttribute("uv",c,Yr),i.getVertexAttribute("uv",l,Kr),f.uv=new Xe().addScaledVector(qr,h.x).addScaledVector(Yr,h.y).addScaledVector(Kr,h.z)),r&&(i.getVertexAttribute("uv1",a,qr),i.getVertexAttribute("uv1",c,Yr),i.getVertexAttribute("uv1",l,Kr),f.uv1=new Xe().addScaledVector(qr,h.x).addScaledVector(Yr,h.y).addScaledVector(Kr,h.z)),o&&(i.getVertexAttribute("normal",a,Cc),i.getVertexAttribute("normal",c,Pc),i.getVertexAttribute("normal",l,Lc),f.normal=new Z().addScaledVector(Cc,h.x).addScaledVector(Pc,h.y).addScaledVector(Lc,h.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));const m={a,b:c,c:l,normal:new Z,materialIndex:0};ai.getNormal(Vr,Wr,Xr,m.normal),f.face=m,f.barycoord=h}return f}class au extends rn{constructor(e=null,t=1,n=1,s,r,o,a,c,l=Gt,f=Gt,h,m){super(null,o,a,c,l,f,s,r,h,m),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ic extends kn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ds=new Ct,Nc=new Ct,Qr=[],Uc=new $i,Bd=new Ct,$s=new pt,Qs=new Bs;class Zi extends pt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ic(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Bd)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new $i),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ds),Uc.copy(e.boundingBox).applyMatrix4(ds),this.boundingBox.union(Uc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ds),Qs.copy(e.boundingSphere).applyMatrix4(ds),this.boundingSphere.union(Qs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){const n=this.matrixWorld,s=this.count;if($s.geometry=this.geometry,$s.material=this.material,$s.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qs.copy(this.boundingSphere),Qs.applyMatrix4(n),e.ray.intersectsSphere(Qs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ds),Nc.multiplyMatrices(n,ds),$s.matrixWorld=Nc,$s.raycast(e,Qr);for(let o=0,a=Qr.length;o<a;o++){const c=Qr[o];c.instanceId=r,c.object=this,t.push(c)}Qr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ic(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new au(new Float32Array(s*this.count),s,this.count,Cl,Sn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const zi=new Bs,kd=new Xe(.5,.5),jr=new Z;class br{constructor(e=new In,t=new In,n=new In,s=new In,r=new In,o=new In){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Fn,n=!1){const s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],f=r[4],h=r[5],m=r[6],d=r[7],x=r[8],y=r[9],p=r[10],u=r[11],g=r[12],S=r[13],M=r[14],w=r[15];if(s[0].setComponents(l-o,d-f,u-x,w-g).normalize(),s[1].setComponents(l+o,d+f,u+x,w+g).normalize(),s[2].setComponents(l+a,d+h,u+y,w+S).normalize(),s[3].setComponents(l-a,d-h,u-y,w-S).normalize(),n)s[4].setComponents(c,m,p,M).normalize(),s[5].setComponents(l-c,d-m,u-p,w-M).normalize();else if(s[4].setComponents(l-c,d-m,u-p,w-M).normalize(),t===Fn)s[5].setComponents(l+c,d+m,u+p,w+M).normalize();else if(t===Mr)s[5].setComponents(c,m,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zi)}intersectsSprite(e){zi.center.set(0,0,0);const t=kd.distanceTo(e.center);return zi.radius=.7071067811865476+t,zi.applyMatrix4(e.matrixWorld),this.intersectsSphere(zi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(jr.x=s.normal.x>0?e.max.x:e.min.x,jr.y=s.normal.y>0?e.max.y:e.min.y,jr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(jr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Fc=new Ct;class kl{constructor(){this.coordinateSystem=Fn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];Fc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new br),n[s].setFromProjectionMatrix(Fc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new br),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new kl().copy(this)}}class zl extends Ci{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new it(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Oc=new Ct,pl=new Bl,eo=new Bs,to=new Z;class lu extends en{constructor(e=new Ht,t=new zl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),eo.copy(n.boundingSphere),eo.applyMatrix4(s),eo.radius+=r,e.ray.intersectsSphere(eo)===!1)return;Oc.copy(s).invert(),pl.copy(e.ray).applyMatrix4(Oc);const a=r/s.getMaxScaleOnAxis(),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){const m=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let x=m,y=d;x<y;x++){const p=l.getX(x);to.fromBufferAttribute(h,p),Bc(to,p,c,s,e,t,this)}}else{const m=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let x=m,y=d;x<y;x++)to.fromBufferAttribute(h,x),Bc(to,x,c,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Bc(i,e,t,n,s,r,o){const a=pl.distanceSqToPoint(i);if(a<t){const c=new Z;pl.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class cu extends rn{constructor(e=[],t=Ei,n,s,r,o,a,c,l,f){super(e,t,n,s,r,o,a,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class zd extends rn{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ps extends rn{constructor(e,t,n=Kn,s,r,o,a=Gt,c=Gt,l,f=di,h=1){if(f!==di&&f!==oi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const m={width:e,height:t,depth:h};super(m,s,r,o,a,c,f,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Fl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class fu extends Ps{constructor(e,t=Kn,n=Ei,s,r,o=Gt,a=Gt,c,l=di){const f={width:e,height:e,depth:1},h=[f,f,f,f,f,f];super(e,e,t,n,s,r,o,a,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class uu extends rn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class cn extends Ht{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],f=[],h=[];let m=0,d=0;x("z","y","x",-1,-1,n,t,e,o,r,0),x("z","y","x",1,-1,n,t,-e,o,r,1),x("x","z","y",1,1,e,n,t,s,o,2),x("x","z","y",1,-1,e,n,-t,s,o,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new St(l,3)),this.setAttribute("normal",new St(f,3)),this.setAttribute("uv",new St(h,2));function x(y,p,u,g,S,M,w,b,v,E,D){const A=M/v,I=w/E,T=M/2,C=w/2,z=b/2,k=v+1,F=E+1;let V=0,X=0;const P=new Z;for(let Y=0;Y<F;Y++){const de=Y*I-C;for(let ye=0;ye<k;ye++){const we=ye*A-T;P[y]=we*g,P[p]=de*S,P[u]=z,l.push(P.x,P.y,P.z),P[y]=0,P[p]=0,P[u]=b>0?1:-1,f.push(P.x,P.y,P.z),h.push(ye/v),h.push(1-Y/E),V+=1}}for(let Y=0;Y<E;Y++)for(let de=0;de<v;de++){const ye=m+de+k*Y,we=m+de+k*(Y+1),ie=m+(de+1)+k*(Y+1),le=m+(de+1)+k*Y;c.push(ye,we,le),c.push(we,ie,le),X+=6}a.addGroup(d,X,D),d+=X,m+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new cn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Gl extends Ht{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const o=[],a=[],c=[],l=[],f=t/2,h=Math.PI/2*e,m=t,d=2*h+m,x=n*2+r,y=s+1,p=new Z,u=new Z;for(let g=0;g<=x;g++){let S=0,M=0,w=0,b=0;if(g<=n){const D=g/n,A=D*Math.PI/2;M=-f-e*Math.cos(A),w=e*Math.sin(A),b=-e*Math.cos(A),S=D*h}else if(g<=n+r){const D=(g-n)/r;M=-f+D*t,w=e,b=0,S=h+D*m}else{const D=(g-n-r)/n,A=D*Math.PI/2;M=f+e*Math.sin(A),w=e*Math.cos(A),b=e*Math.sin(A),S=h+m+D*h}const v=Math.max(0,Math.min(1,S/d));let E=0;g===0?E=-.5/s:g===x&&(E=.5/s);for(let D=0;D<=s;D++){const A=D/s,I=A*Math.PI*2,T=Math.sin(I),C=Math.cos(I);u.x=-w*C,u.y=M,u.z=w*T,a.push(u.x,u.y,u.z),p.set(-w*C,b,w*T),p.normalize(),c.push(p.x,p.y,p.z),l.push(A+E,v)}if(g>0){const D=(g-1)*y;for(let A=0;A<s;A++){const I=D+A,T=D+A+1,C=g*y+A,z=g*y+A+1;o.push(I,T,C),o.push(T,z,C)}}}this.setIndex(o),this.setAttribute("position",new St(a,3)),this.setAttribute("normal",new St(c,3)),this.setAttribute("uv",new St(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gl(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Ls extends Ht{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],o=[],a=[],c=[],l=new Z,f=new Xe;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,m=3;h<=t;h++,m+=3){const d=n+h/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),f.x=(o[m]/e+1)/2,f.y=(o[m+1]/e+1)/2,c.push(f.x,f.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new St(o,3)),this.setAttribute("normal",new St(a,3)),this.setAttribute("uv",new St(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ls(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class kt extends Ht{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const f=[],h=[],m=[],d=[];let x=0;const y=[],p=n/2;let u=0;g(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(f),this.setAttribute("position",new St(h,3)),this.setAttribute("normal",new St(m,3)),this.setAttribute("uv",new St(d,2));function g(){const M=new Z,w=new Z;let b=0;const v=(t-e)/n;for(let E=0;E<=r;E++){const D=[],A=E/r,I=A*(t-e)+e;for(let T=0;T<=s;T++){const C=T/s,z=C*c+a,k=Math.sin(z),F=Math.cos(z);w.x=I*k,w.y=-A*n+p,w.z=I*F,h.push(w.x,w.y,w.z),M.set(k,v,F).normalize(),m.push(M.x,M.y,M.z),d.push(C,1-A),D.push(x++)}y.push(D)}for(let E=0;E<s;E++)for(let D=0;D<r;D++){const A=y[D][E],I=y[D+1][E],T=y[D+1][E+1],C=y[D][E+1];(e>0||D!==0)&&(f.push(A,I,C),b+=3),(t>0||D!==r-1)&&(f.push(I,T,C),b+=3)}l.addGroup(u,b,0),u+=b}function S(M){const w=x,b=new Xe,v=new Z;let E=0;const D=M===!0?e:t,A=M===!0?1:-1;for(let T=1;T<=s;T++)h.push(0,p*A,0),m.push(0,A,0),d.push(.5,.5),x++;const I=x;for(let T=0;T<=s;T++){const z=T/s*c+a,k=Math.cos(z),F=Math.sin(z);v.x=D*F,v.y=p*A,v.z=D*k,h.push(v.x,v.y,v.z),m.push(0,A,0),b.x=k*.5+.5,b.y=F*.5*A+.5,d.push(b.x,b.y),x++}for(let T=0;T<s;T++){const C=w+T,z=I+T;M===!0?f.push(z,z+1,C):f.push(z+1,z,C),E+=3}l.addGroup(u,E,M===!0?1:2),u+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class An extends kt{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new An(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Tr extends Ht{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],o=[];a(s),l(n),f(),this.setAttribute("position",new St(r,3)),this.setAttribute("normal",new St(r.slice(),3)),this.setAttribute("uv",new St(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(g){const S=new Z,M=new Z,w=new Z;for(let b=0;b<t.length;b+=3)d(t[b+0],S),d(t[b+1],M),d(t[b+2],w),c(S,M,w,g)}function c(g,S,M,w){const b=w+1,v=[];for(let E=0;E<=b;E++){v[E]=[];const D=g.clone().lerp(M,E/b),A=S.clone().lerp(M,E/b),I=b-E;for(let T=0;T<=I;T++)T===0&&E===b?v[E][T]=D:v[E][T]=D.clone().lerp(A,T/I)}for(let E=0;E<b;E++)for(let D=0;D<2*(b-E)-1;D++){const A=Math.floor(D/2);D%2===0?(m(v[E][A+1]),m(v[E+1][A]),m(v[E][A])):(m(v[E][A+1]),m(v[E+1][A+1]),m(v[E+1][A]))}}function l(g){const S=new Z;for(let M=0;M<r.length;M+=3)S.x=r[M+0],S.y=r[M+1],S.z=r[M+2],S.normalize().multiplyScalar(g),r[M+0]=S.x,r[M+1]=S.y,r[M+2]=S.z}function f(){const g=new Z;for(let S=0;S<r.length;S+=3){g.x=r[S+0],g.y=r[S+1],g.z=r[S+2];const M=p(g)/2/Math.PI+.5,w=u(g)/Math.PI+.5;o.push(M,1-w)}x(),h()}function h(){for(let g=0;g<o.length;g+=6){const S=o[g+0],M=o[g+2],w=o[g+4],b=Math.max(S,M,w),v=Math.min(S,M,w);b>.9&&v<.1&&(S<.2&&(o[g+0]+=1),M<.2&&(o[g+2]+=1),w<.2&&(o[g+4]+=1))}}function m(g){r.push(g.x,g.y,g.z)}function d(g,S){const M=g*3;S.x=e[M+0],S.y=e[M+1],S.z=e[M+2]}function x(){const g=new Z,S=new Z,M=new Z,w=new Z,b=new Xe,v=new Xe,E=new Xe;for(let D=0,A=0;D<r.length;D+=9,A+=6){g.set(r[D+0],r[D+1],r[D+2]),S.set(r[D+3],r[D+4],r[D+5]),M.set(r[D+6],r[D+7],r[D+8]),b.set(o[A+0],o[A+1]),v.set(o[A+2],o[A+3]),E.set(o[A+4],o[A+5]),w.copy(g).add(S).add(M).divideScalar(3);const I=p(w);y(b,A+0,g,I),y(v,A+2,S,I),y(E,A+4,M,I)}}function y(g,S,M,w){w<0&&g.x===1&&(o[S]=g.x-1),M.x===0&&M.z===0&&(o[S]=w/2/Math.PI+.5)}function p(g){return Math.atan2(g.z,-g.x)}function u(g){return Math.atan2(-g.y,Math.sqrt(g.x*g.x+g.z*g.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tr(e.vertices,e.indices,e.radius,e.detail)}}class wr extends Tr{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new wr(e.radius,e.detail)}}class mi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ct("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const f=n[s],m=n[s+1]-f,d=(o-f)/m;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new Xe:new Z);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new Z,s=[],r=[],o=[],a=new Z,c=new Ct;for(let d=0;d<=e;d++){const x=d/e;s[d]=this.getTangentAt(x,new Z)}r[0]=new Z,o[0]=new Z;let l=Number.MAX_VALUE;const f=Math.abs(s[0].x),h=Math.abs(s[0].y),m=Math.abs(s[0].z);f<=l&&(l=f,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),m<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const x=Math.acos(gt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,x))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(gt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let x=1;x<=e;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],d*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class hu extends mi{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Xe){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const f=Math.cos(this.aRotation),h=Math.sin(this.aRotation),m=c-this.aX,d=l-this.aY;c=m*f-d*h+this.aX,l=m*h+d*f+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Gd extends hu{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Hl(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,f,h){let m=(o-r)/l-(a-r)/(l+f)+(a-o)/f,d=(a-o)/f-(c-o)/(f+h)+(c-a)/h;m*=f,d*=f,s(o,a,m,d)},calc:function(r){const o=r*r,a=o*r;return i+e*r+t*o+n*a}}}const kc=new Z,zc=new Z,ua=new Hl,ha=new Hl,da=new Hl;class du extends mi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new Z){const n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,f;this.closed||a>0?l=s[(a-1)%r]:(zc.subVectors(s[0],s[1]).add(s[0]),l=zc);const h=s[a%r],m=s[(a+1)%r];if(this.closed||a+2<r?f=s[(a+2)%r]:(kc.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=kc),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let x=Math.pow(l.distanceToSquared(h),d),y=Math.pow(h.distanceToSquared(m),d),p=Math.pow(m.distanceToSquared(f),d);y<1e-4&&(y=1),x<1e-4&&(x=y),p<1e-4&&(p=y),ua.initNonuniformCatmullRom(l.x,h.x,m.x,f.x,x,y,p),ha.initNonuniformCatmullRom(l.y,h.y,m.y,f.y,x,y,p),da.initNonuniformCatmullRom(l.z,h.z,m.z,f.z,x,y,p)}else this.curveType==="catmullrom"&&(ua.initCatmullRom(l.x,h.x,m.x,f.x,this.tension),ha.initCatmullRom(l.y,h.y,m.y,f.y,this.tension),da.initCatmullRom(l.z,h.z,m.z,f.z,this.tension));return n.set(ua.calc(c),ha.calc(c),da.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new Z().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Gc(i,e,t,n,s){const r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function Hd(i,e){const t=1-i;return t*t*e}function Vd(i,e){return 2*(1-i)*i*e}function Wd(i,e){return i*i*e}function dr(i,e,t,n){return Hd(i,e)+Vd(i,t)+Wd(i,n)}function Xd(i,e){const t=1-i;return t*t*t*e}function qd(i,e){const t=1-i;return 3*t*t*i*e}function Yd(i,e){return 3*(1-i)*i*i*e}function Kd(i,e){return i*i*i*e}function pr(i,e,t,n,s){return Xd(i,e)+qd(i,t)+Yd(i,n)+Kd(i,s)}class Zd extends mi{constructor(e=new Xe,t=new Xe,n=new Xe,s=new Xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Xe){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(pr(e,s.x,r.x,o.x,a.x),pr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Jd extends mi{constructor(e=new Z,t=new Z,n=new Z,s=new Z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Z){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(pr(e,s.x,r.x,o.x,a.x),pr(e,s.y,r.y,o.y,a.y),pr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class $d extends mi{constructor(e=new Xe,t=new Xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Xe){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Xe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Qd extends mi{constructor(e=new Z,t=new Z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new Z){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class jd extends mi{constructor(e=new Xe,t=new Xe,n=new Xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Xe){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(dr(e,s.x,r.x,o.x),dr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class pu extends mi{constructor(e=new Z,t=new Z,n=new Z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Z){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(dr(e,s.x,r.x,o.x),dr(e,s.y,r.y,o.y),dr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Vl extends mi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Xe){const n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],f=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Gc(a,c.x,l.x,f.x,h.x),Gc(a,c.y,l.y,f.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new Xe().fromArray(s))}return this}}var ep=Object.freeze({__proto__:null,ArcCurve:Gd,CatmullRomCurve3:du,CubicBezierCurve:Zd,CubicBezierCurve3:Jd,EllipseCurve:hu,LineCurve:$d,LineCurve3:Qd,QuadraticBezierCurve:jd,QuadraticBezierCurve3:pu,SplineCurve:Vl});class Jn extends Tr{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Jn(e.radius,e.detail)}}class Wl extends Ht{constructor(e=[new Xe(0,-.5),new Xe(.5,0),new Xe(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=gt(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],f=1/t,h=new Z,m=new Xe,d=new Z,x=new Z,y=new Z;let p=0,u=0;for(let g=0;g<=e.length-1;g++)switch(g){case 0:p=e[g+1].x-e[g].x,u=e[g+1].y-e[g].y,d.x=u*1,d.y=-p,d.z=u*0,y.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:y.normalize(),c.push(y.x,y.y,y.z);break;default:p=e[g+1].x-e[g].x,u=e[g+1].y-e[g].y,d.x=u*1,d.y=-p,d.z=u*0,x.copy(d),d.x+=y.x,d.y+=y.y,d.z+=y.z,d.normalize(),c.push(d.x,d.y,d.z),y.copy(x)}for(let g=0;g<=t;g++){const S=n+g*f*s,M=Math.sin(S),w=Math.cos(S);for(let b=0;b<=e.length-1;b++){h.x=e[b].x*M,h.y=e[b].y,h.z=e[b].x*w,o.push(h.x,h.y,h.z),m.x=g/t,m.y=b/(e.length-1),a.push(m.x,m.y);const v=c[3*b+0]*M,E=c[3*b+1],D=c[3*b+0]*w;l.push(v,E,D)}}for(let g=0;g<t;g++)for(let S=0;S<e.length-1;S++){const M=S+g*e.length,w=M,b=M+e.length,v=M+e.length+1,E=M+1;r.push(w,b,E),r.push(v,E,b)}this.setIndex(r),this.setAttribute("position",new St(o,3)),this.setAttribute("uv",new St(a,2)),this.setAttribute("normal",new St(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wl(e.points,e.segments,e.phiStart,e.phiLength)}}class yt extends Tr{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new yt(e.radius,e.detail)}}class Ai extends Ht{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,f=c+1,h=e/a,m=t/c,d=[],x=[],y=[],p=[];for(let u=0;u<f;u++){const g=u*m-o;for(let S=0;S<l;S++){const M=S*h-r;x.push(M,-g,0),y.push(0,0,1),p.push(S/a),p.push(1-u/c)}}for(let u=0;u<c;u++)for(let g=0;g<a;g++){const S=g+l*u,M=g+l*(u+1),w=g+1+l*(u+1),b=g+1+l*u;d.push(S,M,b),d.push(M,w,b)}this.setIndex(d),this.setAttribute("position",new St(x,3)),this.setAttribute("normal",new St(y,3)),this.setAttribute("uv",new St(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ai(e.width,e.height,e.widthSegments,e.heightSegments)}}class Xl extends Ht{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],f=[];let h=e;const m=(t-e)/s,d=new Z,x=new Xe;for(let y=0;y<=s;y++){for(let p=0;p<=n;p++){const u=r+p/n*o;d.x=h*Math.cos(u),d.y=h*Math.sin(u),c.push(d.x,d.y,d.z),l.push(0,0,1),x.x=(d.x/t+1)/2,x.y=(d.y/t+1)/2,f.push(x.x,x.y)}h+=m}for(let y=0;y<s;y++){const p=y*(n+1);for(let u=0;u<n;u++){const g=u+p,S=g,M=g+n+1,w=g+n+2,b=g+1;a.push(S,M,b),a.push(M,w,b)}}this.setIndex(a),this.setAttribute("position",new St(c,3)),this.setAttribute("normal",new St(l,3)),this.setAttribute("uv",new St(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xl(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class $t extends Ht{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const f=[],h=new Z,m=new Z,d=[],x=[],y=[],p=[];for(let u=0;u<=n;u++){const g=[],S=u/n,M=o+S*a,w=e*Math.cos(M),b=Math.sqrt(e*e-w*w);let v=0;u===0&&o===0?v=.5/t:u===n&&c===Math.PI&&(v=-.5/t);for(let E=0;E<=t;E++){const D=E/t,A=s+D*r;h.x=-b*Math.cos(A),h.y=w,h.z=b*Math.sin(A),x.push(h.x,h.y,h.z),m.copy(h).normalize(),y.push(m.x,m.y,m.z),p.push(D+v,1-S),g.push(l++)}f.push(g)}for(let u=0;u<n;u++)for(let g=0;g<t;g++){const S=f[u][g+1],M=f[u][g],w=f[u+1][g],b=f[u+1][g+1];(u!==0||o>0)&&d.push(S,M,b),(u!==n-1||c<Math.PI)&&d.push(M,w,b)}this.setIndex(d),this.setAttribute("position",new St(x,3)),this.setAttribute("normal",new St(y,3)),this.setAttribute("uv",new St(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $t(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Rt extends Ht{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);const c=[],l=[],f=[],h=[],m=new Z,d=new Z,x=new Z;for(let y=0;y<=n;y++){const p=o+y/n*a;for(let u=0;u<=s;u++){const g=u/s*r;d.x=(e+t*Math.cos(p))*Math.cos(g),d.y=(e+t*Math.cos(p))*Math.sin(g),d.z=t*Math.sin(p),l.push(d.x,d.y,d.z),m.x=e*Math.cos(g),m.y=e*Math.sin(g),x.subVectors(d,m).normalize(),f.push(x.x,x.y,x.z),h.push(u/s),h.push(y/n)}}for(let y=1;y<=n;y++)for(let p=1;p<=s;p++){const u=(s+1)*y+p-1,g=(s+1)*(y-1)+p-1,S=(s+1)*(y-1)+p,M=(s+1)*y+p;c.push(u,g,M),c.push(g,S,M)}this.setIndex(c),this.setAttribute("position",new St(l,3)),this.setAttribute("normal",new St(f,3)),this.setAttribute("uv",new St(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rt(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class ql extends Ht{constructor(e=new pu(new Z(-1,-1,0),new Z(-1,1,0),new Z(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new Z,c=new Z,l=new Xe;let f=new Z;const h=[],m=[],d=[],x=[];y(),this.setIndex(x),this.setAttribute("position",new St(h,3)),this.setAttribute("normal",new St(m,3)),this.setAttribute("uv",new St(d,2));function y(){for(let S=0;S<t;S++)p(S);p(r===!1?t:0),g(),u()}function p(S){f=e.getPointAt(S/t,f);const M=o.normals[S],w=o.binormals[S];for(let b=0;b<=s;b++){const v=b/s*Math.PI*2,E=Math.sin(v),D=-Math.cos(v);c.x=D*M.x+E*w.x,c.y=D*M.y+E*w.y,c.z=D*M.z+E*w.z,c.normalize(),m.push(c.x,c.y,c.z),a.x=f.x+n*c.x,a.y=f.y+n*c.y,a.z=f.z+n*c.z,h.push(a.x,a.y,a.z)}}function u(){for(let S=1;S<=t;S++)for(let M=1;M<=s;M++){const w=(s+1)*(S-1)+(M-1),b=(s+1)*S+(M-1),v=(s+1)*S+M,E=(s+1)*(S-1)+M;x.push(w,b,E),x.push(b,v,E)}}function g(){for(let S=0;S<=t;S++)for(let M=0;M<=s;M++)l.x=S/t,l.y=M/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new ql(new ep[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function Ds(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(Hc(s))s.isRenderTargetTexture?(ct("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Hc(s[0])){const r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function hn(i){const e={};for(let t=0;t<i.length;t++){const n=Ds(i[t]);for(const s in n)e[s]=n[s]}return e}function Hc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function tp(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function mu(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:At.workingColorSpace}const np={clone:Ds,merge:hn};var ip=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class zn extends Ci{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ip,this.fragmentShader=sp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ds(e.uniforms),this.uniformsGroups=tp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new it().setHex(s.value);break;case"v2":this.uniforms[n].value=new Xe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ot().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ht().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ct().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class rp extends zn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class gn extends Ci{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new it(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new it(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bo,this.normalScale=new Xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class op extends gn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Xe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new it(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new it(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new it(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return gt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return On('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){On('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class ap extends Ci{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new it(16777215),this.specular=new it(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new it(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bo,this.normalScale=new Xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=El,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class lp extends Ci{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class cp extends Ci{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const pa={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Vc(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Vc(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Vc(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class fp{constructor(e,t,n){const s=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,h){return l.push(f,h),this},this.removeHandler=function(f){const h=l.indexOf(f);return h!==-1&&l.splice(h,2),this},this.getHandler=function(f){for(let h=0,m=l.length;h<m;h+=2){const d=l[h],x=l[h+1];if(d.global&&(d.lastIndex=0),d.test(f))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const up=new fp;class Yl{constructor(e){this.manager=e!==void 0?e:up,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Yl.DEFAULT_MATERIAL_NAME="__DEFAULT";const ps=new WeakMap;class hp extends Yl{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=pa.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=ps.get(o);h===void 0&&(h=[],ps.set(o,h)),h.push({onLoad:t,onError:s})}return o}const a=yr("img");function c(){f(),t&&t(this);const h=ps.get(this)||[];for(let m=0;m<h.length;m++){const d=h[m];d.onLoad&&d.onLoad(this)}ps.delete(this),r.manager.itemEnd(e)}function l(h){f(),s&&s(h),pa.remove(`image:${e}`);const m=ps.get(this)||[];for(let d=0;d<m.length;d++){const x=m[d];x.onError&&x.onError(h)}ps.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function f(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),pa.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}}class dp extends Yl{constructor(e){super(e)}load(e,t,n,s){const r=new rn,o=new hp(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class Kl extends en{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new it(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Rr extends Kl{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.groundColor=new it(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const ma=new Ct,Wc=new Z,Xc=new Z;class gu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xe(512,512),this.mapType=yn,this.map=null,this.mapPass=null,this.matrix=new Ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new br,this._frameExtents=new Xe(1,1),this._viewportCount=1,this._viewports=[new Ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Wc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Wc),Xc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Xc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){ma.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ma,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Mr||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(ma)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const no=new Z,io=new Fs,Hn=new Z;class xu extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ct,this.projectionMatrix=new Ct,this.projectionMatrixInverse=new Ct,this.coordinateSystem=Fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(no,io,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(no,io,Hn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){const s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(no,io,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(no,io,Hn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const Si=new Z,qc=new Xe,Yc=new Xe;class dn extends xu{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Sr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ur*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Sr*2*Math.atan(Math.tan(ur*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Si.x,Si.y).multiplyScalar(-e/Si.z),Si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Si.x,Si.y).multiplyScalar(-e/Si.z)}getViewSize(e,t){return this.getViewBounds(e,qc,Yc),t.subVectors(Yc,qc)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ur*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class pp extends gu{constructor(){super(new dn(90,1,.5,500)),this.isPointLightShadow=!0}}class _u extends Kl{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new pp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Zl extends xu{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=f*this.view.offsetY,c=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class mp extends gu{constructor(){super(new Zl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Is extends Kl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new mp}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const ms=-90,gs=1;class Jl extends en{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new dn(ms,gs,e,t);s.layers=this.layers,this.add(s);const r=new dn(ms,gs,e,t);r.layers=this.layers,this.add(r);const o=new dn(ms,gs,e,t);o.layers=this.layers,this.add(o);const a=new dn(ms,gs,e,t);a.layers=this.layers,this.add(a);const c=new dn(ms,gs,e,t);c.layers=this.layers,this.add(c);const l=new dn(ms,gs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(const l of t)this.remove(l);if(e===Fn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Mr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,f]=this.children,h=e.getRenderTarget(),m=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;const y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(h,m,d),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}}class gp extends dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const Kc=new Ct;class $l{constructor(e,t,n=0,s=1/0){this.ray=new Bl(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Ol,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Tt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Kc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Kc),this}intersectObject(e,t=!0,n=[]){return ml(e,this,n,t),n.sort(Zc),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)ml(e[s],this,n,t);return n.sort(Zc),n}}function Zc(i,e){return i.distance-e.distance}function ml(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)ml(r[o],e,t,!0)}}function Jc(i,e,t,n){const s=xp(n);switch(t){case Kf:return i*e;case Cl:return i*e/s.components*s.byteLength;case Pl:return i*e/s.components*s.byteLength;case Ki:return i*e*2/s.components*s.byteLength;case Ll:return i*e*2/s.components*s.byteLength;case Zf:return i*e*3/s.components*s.byteLength;case Yn:return i*e*4/s.components*s.byteLength;case Dl:return i*e*4/s.components*s.byteLength;case ho:case po:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case mo:case go:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ka:case Ga:return Math.max(i,16)*Math.max(e,8)/4;case Ba:case za:return Math.max(i,8)*Math.max(e,8)/2;case Ha:case Va:case Xa:case qa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Wa:case yo:case Ya:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ka:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Za:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ja:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case $a:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Qa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ja:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case el:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case tl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case nl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case il:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case sl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case rl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ol:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case al:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ll:case cl:case fl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ul:case hl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case So:case dl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function xp(i){switch(i){case yn:case Wf:return{byteLength:1,components:1};case vr:case Xf:case Zn:return{byteLength:2,components:1};case Tl:case Rl:return{byteLength:2,components:4};case Kn:case Al:case Sn:return{byteLength:4,components:1};case qf:case Yf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:wl}}));typeof window<"u"&&(window.__THREE__?ct("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=wl);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function vu(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function _p(i){const e=new WeakMap;function t(c,l){const f=c.array,h=c.usage,m=f.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,f,h),c.onUploadCallback();let x;if(f instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)x=i.HALF_FLOAT;else if(f instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)x=i.SHORT;else if(f instanceof Uint32Array)x=i.UNSIGNED_INT;else if(f instanceof Int32Array)x=i.INT;else if(f instanceof Int8Array)x=i.BYTE;else if(f instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:d,type:x,bytesPerElement:f.BYTES_PER_ELEMENT,version:c.version,size:m}}function n(c,l,f){const h=l.array,m=l.updateRanges;if(i.bindBuffer(f,c),m.length===0)i.bufferSubData(f,0,h);else{m.sort(s);let d=0;for(let x=1;x<m.length;x++){const y=m[d],p=m[x];p.start<=y.start+y.count+1?y.count=Math.max(y.count,p.start+p.count-y.start):(++d,m[d]=p)}m.length=d+1;for(let x=0,y=m.length;x<y;x++){const p=m[x];i.bufferSubData(f,p.start*h.BYTES_PER_ELEMENT,h,p.start,p.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);const l=e.get(c);l&&(i.deleteBuffer(l.buffer),e.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){const h=e.get(c);(!h||h.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}const f=e.get(c);if(f===void 0)e.set(c,t(c,l));else if(f.version<c.version){if(f.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,c,l),f.version=c.version}}return{get:r,remove:o,update:a}}var vp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mp=`#ifdef USE_ALPHAHASH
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
#endif`,yp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ep=`#ifdef USE_AOMAP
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
#endif`,Ap=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tp=`#ifdef USE_BATCHING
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
#endif`,Rp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Dp=`#ifdef USE_IRIDESCENCE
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
#endif`,Ip=`#ifdef USE_BUMPMAP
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
#endif`,Np=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Up=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Op=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,kp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,zp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Gp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Hp=`#define PI 3.141592653589793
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
} // validated`,Vp=`vec3 transformedNormal = objectNormal;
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
#endif`,Wp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Kp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jp=`#ifdef USE_ENVMAP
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
#endif`,$p=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Qp=`#ifdef USE_ENVMAP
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
#endif`,jp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,e0=`#ifdef USE_ENVMAP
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
#endif`,t0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,n0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,i0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,s0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,r0=`#ifdef USE_GRADIENTMAP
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
}`,o0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,a0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,l0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,c0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,f0=`#ifdef USE_ANISOTROPY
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
#endif`,u0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,h0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,d0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,p0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,m0=`PhysicalMaterial material;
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
#endif`,g0=`uniform sampler2D dfgLUT;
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
}`,x0=`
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
#endif`,_0=`#if defined( RE_IndirectDiffuse )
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
#endif`,v0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,M0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,y0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,S0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,b0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,E0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,A0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,T0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,R0=`#if defined( USE_POINTS_UV )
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
#endif`,C0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,P0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,L0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,D0=`#if defined( USE_MORPHCOLORS )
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
#endif`,I0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N0=`#ifdef USE_MORPHTARGETS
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
#endif`,U0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,F0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,O0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,B0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,G0=`#ifdef USE_NORMALMAP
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
#endif`,H0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,V0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,W0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,X0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,q0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Y0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,K0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Z0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,J0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Q0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,j0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,em=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,im=`float getShadowMask() {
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
}`,sm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rm=`#ifdef USE_SKINNING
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
#endif`,om=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,am=`#ifdef USE_SKINNING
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
#endif`,lm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,um=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hm=`#ifdef USE_TRANSMISSION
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
#endif`,dm=`#ifdef USE_TRANSMISSION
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
#endif`,pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const _m=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vm=`uniform sampler2D t2D;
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
}`,Mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ym=`uniform float backgroundBlurriness;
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
}`,Sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wm=`#include <common>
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
}`,Em=`#if DEPTH_PACKING == 3200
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
}`,Am=`#define DISTANCE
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
}`,Tm=`#define DISTANCE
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
}`,Rm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pm=`uniform float scale;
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
}`,Lm=`uniform vec3 diffuse;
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
}`,Dm=`#include <common>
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
}`,Im=`uniform vec3 diffuse;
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
}`,Nm=`#define LAMBERT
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
}`,Um=`#define LAMBERT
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
}`,Fm=`#define MATCAP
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
}`,Om=`#define MATCAP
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
}`,Bm=`#define NORMAL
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
}`,km=`#define NORMAL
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
}`,zm=`#define PHONG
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
}`,Gm=`#define PHONG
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
}`,Hm=`#define STANDARD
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
}`,Vm=`#define STANDARD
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
}`,Wm=`#define TOON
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
}`,Xm=`#define TOON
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
}`,qm=`uniform float size;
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
}`,Ym=`uniform vec3 diffuse;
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
}`,Km=`#include <common>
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
}`,Zm=`uniform vec3 color;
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
}`,Jm=`uniform float rotation;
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
}`,$m=`uniform vec3 diffuse;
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
}`,xt={alphahash_fragment:vp,alphahash_pars_fragment:Mp,alphamap_fragment:yp,alphamap_pars_fragment:Sp,alphatest_fragment:bp,alphatest_pars_fragment:wp,aomap_fragment:Ep,aomap_pars_fragment:Ap,batching_pars_vertex:Tp,batching_vertex:Rp,begin_vertex:Cp,beginnormal_vertex:Pp,bsdfs:Lp,iridescence_fragment:Dp,bumpmap_pars_fragment:Ip,clipping_planes_fragment:Np,clipping_planes_pars_fragment:Up,clipping_planes_pars_vertex:Fp,clipping_planes_vertex:Op,color_fragment:Bp,color_pars_fragment:kp,color_pars_vertex:zp,color_vertex:Gp,common:Hp,defaultnormal_vertex:Vp,displacementmap_pars_vertex:Wp,displacementmap_vertex:Xp,emissivemap_fragment:qp,emissivemap_pars_fragment:Yp,colorspace_fragment:Kp,colorspace_pars_fragment:Zp,envmap_fragment:Jp,envmap_common_pars_fragment:$p,envmap_pars_fragment:Qp,envmap_pars_vertex:jp,envmap_physical_pars_fragment:f0,envmap_vertex:e0,fog_vertex:t0,fog_pars_vertex:n0,fog_fragment:i0,fog_pars_fragment:s0,gradientmap_pars_fragment:r0,lightmap_pars_fragment:o0,lights_lambert_fragment:a0,lights_lambert_pars_fragment:l0,lights_pars_begin:c0,lights_toon_fragment:u0,lights_toon_pars_fragment:h0,lights_phong_fragment:d0,lights_phong_pars_fragment:p0,lights_physical_fragment:m0,lights_physical_pars_fragment:g0,lights_fragment_begin:x0,lights_fragment_maps:_0,lights_fragment_end:v0,lightprobes_pars_fragment:M0,logdepthbuf_fragment:y0,logdepthbuf_pars_fragment:S0,logdepthbuf_pars_vertex:b0,logdepthbuf_vertex:w0,map_fragment:E0,map_pars_fragment:A0,map_particle_fragment:T0,map_particle_pars_fragment:R0,metalnessmap_fragment:C0,metalnessmap_pars_fragment:P0,morphinstance_vertex:L0,morphcolor_vertex:D0,morphnormal_vertex:I0,morphtarget_pars_vertex:N0,morphtarget_vertex:U0,normal_fragment_begin:F0,normal_fragment_maps:O0,normal_pars_fragment:B0,normal_pars_vertex:k0,normal_vertex:z0,normalmap_pars_fragment:G0,clearcoat_normal_fragment_begin:H0,clearcoat_normal_fragment_maps:V0,clearcoat_pars_fragment:W0,iridescence_pars_fragment:X0,opaque_fragment:q0,packing:Y0,premultiplied_alpha_fragment:K0,project_vertex:Z0,dithering_fragment:J0,dithering_pars_fragment:$0,roughnessmap_fragment:Q0,roughnessmap_pars_fragment:j0,shadowmap_pars_fragment:em,shadowmap_pars_vertex:tm,shadowmap_vertex:nm,shadowmask_pars_fragment:im,skinbase_vertex:sm,skinning_pars_vertex:rm,skinning_vertex:om,skinnormal_vertex:am,specularmap_fragment:lm,specularmap_pars_fragment:cm,tonemapping_fragment:fm,tonemapping_pars_fragment:um,transmission_fragment:hm,transmission_pars_fragment:dm,uv_pars_fragment:pm,uv_pars_vertex:mm,uv_vertex:gm,worldpos_vertex:xm,background_vert:_m,background_frag:vm,backgroundCube_vert:Mm,backgroundCube_frag:ym,cube_vert:Sm,cube_frag:bm,depth_vert:wm,depth_frag:Em,distance_vert:Am,distance_frag:Tm,equirect_vert:Rm,equirect_frag:Cm,linedashed_vert:Pm,linedashed_frag:Lm,meshbasic_vert:Dm,meshbasic_frag:Im,meshlambert_vert:Nm,meshlambert_frag:Um,meshmatcap_vert:Fm,meshmatcap_frag:Om,meshnormal_vert:Bm,meshnormal_frag:km,meshphong_vert:zm,meshphong_frag:Gm,meshphysical_vert:Hm,meshphysical_frag:Vm,meshtoon_vert:Wm,meshtoon_frag:Xm,points_vert:qm,points_frag:Ym,shadow_vert:Km,shadow_frag:Zm,sprite_vert:Jm,sprite_frag:$m};class Ql extends Bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new cu(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new cn(5,5,5),r=new zn({name:"CubemapFromEquirect",uniforms:Ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:mn,blending:ys});r.uniforms.tEquirect.value=t;const o=new pt(s,r),a=t.minFilter;return t.minFilter===Ts&&(t.minFilter=xn),new Jl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}}class Mu{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Jl(1,10,null),this._boxMesh=new pt(new cn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Ei||e.mapping===Yi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qc(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=$c(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qc(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$c(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Co(i,e,t){return new Ql(i,{minFilter:Ts,generateMipmaps:e,type:Zn,colorSpace:wo,depthBuffer:t})}function ks(i,e,t){return new zn({name:i,uniforms:e,vertexShader:xt.cube_vert,fragmentShader:t,side:mn,blending:ys,depthTest:!1,depthWrite:!1})}function $c(i){return ks(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Qc(i){return ks(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const Qm=256,jc=256,jm=512;class eg{constructor(e){this._cubeMapGenerator=new Mu(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){const s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(To(6/r),16),Qm),a=Math.min(2*o,jc),c=2/a,l=2/o,f=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Co(o,!1,!1),n.texture.minFilter=xn);const h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=tg());const m=this._blurMaterial.uniforms;return m.envMap.value=h.texture,m.falloff.value=-.5/(f*f),m.level.value=Math.log2(h.width/a),m.sourceSize.value=a,m.radius.value=o>16?Math.ceil(4*f/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,s=e.mapping===Ei||e.mapping===Yi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(To(s),jc),jm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Co(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function tg(){return ks("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const Ke={common:{diffuse:{value:new it(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},envMapRotation:{value:new ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new Xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new it(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new it(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new it(16777215)},opacity:{value:1},center:{value:new Xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}},Xn={basic:{uniforms:hn([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.fog]),vertexShader:xt.meshbasic_vert,fragmentShader:xt.meshbasic_frag},lambert:{uniforms:hn([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,Ke.lights,{emissive:{value:new it(0)},envMapIntensity:{value:1}}]),vertexShader:xt.meshlambert_vert,fragmentShader:xt.meshlambert_frag},phong:{uniforms:hn([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,Ke.lights,{emissive:{value:new it(0)},specular:{value:new it(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xt.meshphong_vert,fragmentShader:xt.meshphong_frag},standard:{uniforms:hn([Ke.common,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.roughnessmap,Ke.metalnessmap,Ke.fog,Ke.lights,{emissive:{value:new it(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag},toon:{uniforms:hn([Ke.common,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.gradientmap,Ke.fog,Ke.lights,{emissive:{value:new it(0)}}]),vertexShader:xt.meshtoon_vert,fragmentShader:xt.meshtoon_frag},matcap:{uniforms:hn([Ke.common,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,{matcap:{value:null}}]),vertexShader:xt.meshmatcap_vert,fragmentShader:xt.meshmatcap_frag},points:{uniforms:hn([Ke.points,Ke.fog]),vertexShader:xt.points_vert,fragmentShader:xt.points_frag},dashed:{uniforms:hn([Ke.common,Ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xt.linedashed_vert,fragmentShader:xt.linedashed_frag},depth:{uniforms:hn([Ke.common,Ke.displacementmap]),vertexShader:xt.depth_vert,fragmentShader:xt.depth_frag},normal:{uniforms:hn([Ke.common,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,{opacity:{value:1}}]),vertexShader:xt.meshnormal_vert,fragmentShader:xt.meshnormal_frag},sprite:{uniforms:hn([Ke.sprite,Ke.fog]),vertexShader:xt.sprite_vert,fragmentShader:xt.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xt.background_vert,fragmentShader:xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ht}},vertexShader:xt.backgroundCube_vert,fragmentShader:xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xt.cube_vert,fragmentShader:xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xt.equirect_vert,fragmentShader:xt.equirect_frag},distance:{uniforms:hn([Ke.common,Ke.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xt.distance_vert,fragmentShader:xt.distance_frag},shadow:{uniforms:hn([Ke.lights,Ke.fog,{color:{value:new it(0)},opacity:{value:1}}]),vertexShader:xt.shadow_vert,fragmentShader:xt.shadow_frag}};Xn.physical={uniforms:hn([Xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new Xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ht},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new it(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new Xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new it(0)},specularColor:{value:new it(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new Xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag};const so={r:0,b:0,g:0},ng=new Ct,yu=new ht;yu.set(-1,0,0,0,1,0,0,0,1);function ig(i,e,t,n,s,r){const o=new it(0);let a=s===!0?0:1,c,l,f=null,h=0,m=null,d=new WeakMap,x=null;function y(w){let b=w.isScene===!0?w.background:null;if(b&&b.isTexture){const v=b.mapping;(v===Ei||v===Yi||v===fo||v===uo)&&w.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=p(w):b=e.get(b)}return b}function p(w){const b=w.background;let v=d.get(w);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},d.set(w,v));const E=w.backgroundBlurriness;if(v.texture!==b||v.version!==b.pmremVersion||v.blurriness!==E){const D=b.image;if(!(D&&(b.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;x===null&&(x=new eg(i)),v.renderTarget=x.fromTexture(b,E,v.renderTarget),v.texture!==b&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),b.addEventListener("dispose",v.onTextureDispose),v.texture=b),v.version=b.pmremVersion,v.blurriness=E}return v.renderTarget.texture}function u(w){let b=!1;const v=y(w);v===null?S(o,a):v&&v.isColor&&(S(v,1),b=!0);const E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(w,b){const v=y(b);v&&v.isCubeTexture?(l===void 0&&(l=new pt(new cn(1,1,1),new zn({name:"BackgroundCubeMaterial",uniforms:Ds(Xn.backgroundCube.uniforms),vertexShader:Xn.backgroundCube.vertexShader,fragmentShader:Xn.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,D,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(ng.makeRotationFromEuler(b.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(yu),l.material.toneMapped=At.getTransfer(v.colorSpace)!==It,(f!==v||h!==v.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,f=v,h=v.version,m=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new pt(new Ai(2,2),new zn({name:"BackgroundMaterial",uniforms:Ds(Xn.background.uniforms),vertexShader:Xn.background.vertexShader,fragmentShader:Xn.background.fragmentShader,side:qi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=At.getTransfer(v.colorSpace)!==It,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||h!==v.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,f=v,h=v.version,m=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function S(w,b){w.getRGB(so,mu(i)),t.buffers.color.setClear(so.r,so.g,so.b,b,r)}function M(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return o},setClearColor:function(w,b=1){o.set(w),a=b,S(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,S(o,a)},render:u,addToRenderList:g,dispose:M}}function sg(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=m(null);let r=s,o=!1;function a(I,T,C,z,k){let F=!1;const V=h(I,z,C,T);r!==V&&(r=V,l(r.object)),F=d(I,z,C,k),F&&x(I,z,C,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,M(I,T,C,z),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function c(){return i.createVertexArray()}function l(I){return i.bindVertexArray(I)}function f(I){return i.deleteVertexArray(I)}function h(I,T,C,z){const k=z.wireframe===!0;let F=n[T.id];F===void 0&&(F={},n[T.id]=F);const V=I.isInstancedMesh===!0?I.id:0;let X=F[V];X===void 0&&(X={},F[V]=X);let P=X[C.id];P===void 0&&(P={},X[C.id]=P);let Y=P[k];return Y===void 0&&(Y=m(c()),P[k]=Y),Y}function m(I){const T=[],C=[],z=[];for(let k=0;k<t;k++)T[k]=0,C[k]=0,z[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:C,attributeDivisors:z,object:I,attributes:{},index:null}}function d(I,T,C,z){const k=r.attributes,F=T.attributes;let V=0;const X=C.getAttributes();for(const P in X)if(X[P].location>=0){const de=k[P];let ye=F[P];if(ye===void 0&&(P==="instanceMatrix"&&I.instanceMatrix&&(ye=I.instanceMatrix),P==="instanceColor"&&I.instanceColor&&(ye=I.instanceColor)),de===void 0||de.attribute!==ye||ye&&de.data!==ye.data)return!0;V++}return r.attributesNum!==V||r.index!==z}function x(I,T,C,z){const k={},F=T.attributes;let V=0;const X=C.getAttributes();for(const P in X)if(X[P].location>=0){let de=F[P];de===void 0&&(P==="instanceMatrix"&&I.instanceMatrix&&(de=I.instanceMatrix),P==="instanceColor"&&I.instanceColor&&(de=I.instanceColor));const ye={};ye.attribute=de,de&&de.data&&(ye.data=de.data),k[P]=ye,V++}r.attributes=k,r.attributesNum=V,r.index=z}function y(){const I=r.newAttributes;for(let T=0,C=I.length;T<C;T++)I[T]=0}function p(I){u(I,0)}function u(I,T){const C=r.newAttributes,z=r.enabledAttributes,k=r.attributeDivisors;C[I]=1,z[I]===0&&(i.enableVertexAttribArray(I),z[I]=1),k[I]!==T&&(i.vertexAttribDivisor(I,T),k[I]=T)}function g(){const I=r.newAttributes,T=r.enabledAttributes;for(let C=0,z=T.length;C<z;C++)T[C]!==I[C]&&(i.disableVertexAttribArray(C),T[C]=0)}function S(I,T,C,z,k,F,V){V===!0?i.vertexAttribIPointer(I,T,C,k,F):i.vertexAttribPointer(I,T,C,z,k,F)}function M(I,T,C,z){y();const k=z.attributes,F=C.getAttributes(),V=T.defaultAttributeValues;for(const X in F){const P=F[X];if(P.location>=0){let Y=k[X];if(Y===void 0&&(X==="instanceMatrix"&&I.instanceMatrix&&(Y=I.instanceMatrix),X==="instanceColor"&&I.instanceColor&&(Y=I.instanceColor)),Y!==void 0){const de=Y.normalized,ye=Y.itemSize,we=e.get(Y);if(we===void 0)continue;const ie=we.buffer,le=we.type,Te=we.bytesPerElement,Q=le===i.INT||le===i.UNSIGNED_INT||Y.gpuType===Al;if(Y.isInterleavedBufferAttribute){const j=Y.data,J=j.isInterleavedBuffer===!0?j.stride:j.itemSize,ve=Y.offset;if(j.isInstancedInterleavedBuffer||j.isInstancedBufferAttribute){for(let q=0;q<P.locationSize;q++)u(P.location+q,j.meshPerAttribute);I.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let q=0;q<P.locationSize;q++)p(P.location+q);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let q=0;q<P.locationSize;q++)S(P.location+q,ye/P.locationSize,le,de,J*Te,(ve+ye/P.locationSize*q)*Te,Q)}else{if(Y.isInstancedBufferAttribute){for(let j=0;j<P.locationSize;j++)u(P.location+j,Y.meshPerAttribute);I.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let j=0;j<P.locationSize;j++)p(P.location+j);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let j=0;j<P.locationSize;j++)S(P.location+j,ye/P.locationSize,le,de,ye*Te,ye/P.locationSize*j*Te,Q)}}else if(V!==void 0){const de=V[X];if(de!==void 0)switch(de.length){case 2:i.vertexAttrib2fv(P.location,de);break;case 3:i.vertexAttrib3fv(P.location,de);break;case 4:i.vertexAttrib4fv(P.location,de);break;default:i.vertexAttrib1fv(P.location,de)}}}}g()}function w(){D();for(const I in n){const T=n[I];for(const C in T){const z=T[C];for(const k in z){const F=z[k];for(const V in F)f(F[V].object),delete F[V];delete z[k]}}delete n[I]}}function b(I){if(n[I.id]===void 0)return;const T=n[I.id];for(const C in T){const z=T[C];for(const k in z){const F=z[k];for(const V in F)f(F[V].object),delete F[V];delete z[k]}}delete n[I.id]}function v(I){for(const T in n){const C=n[T];for(const z in C){const k=C[z];if(k[I.id]===void 0)continue;const F=k[I.id];for(const V in F)f(F[V].object),delete F[V];delete k[I.id]}}}function E(I){for(const T in n){const C=n[T],z=I.isInstancedMesh===!0?I.id:0,k=C[z];if(k!==void 0){for(const F in k){const V=k[F];for(const X in V)f(V[X].object),delete V[X];delete k[F]}delete C[z],Object.keys(C).length===0&&delete n[T]}}}function D(){A(),o=!0,r!==s&&(r=s,l(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:E,releaseStatesOfProgram:v,initAttributes:y,enableAttribute:p,disableUnusedAttributes:g}}function rg(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function o(c,l,f){f!==0&&(i.drawArraysInstanced(n,c,l,f),t.update(l,n,f))}function a(c,l,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,f);let m=0;for(let d=0;d<f;d++)m+=l[d];t.update(m,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function og(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const v=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==Yn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){const E=v===Zn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==yn&&v!==Sn&&!E&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const f=c(l);f!==l&&(ct("WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&ct("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&ct("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),g=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:m,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:p,maxAttributes:u,maxVertexUniforms:g,maxVaryings:S,maxFragmentUniforms:M,maxSamples:w,samples:b}}function ag(i){const e=this;let t=null,n=0,s=!1,r=!1;const o=new In,a=new ht,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,m){const d=h.length!==0||m||n!==0||s;return s=m,n=h.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,m){t=f(h,m,0)},this.setState=function(h,m,d){const x=h.clippingPlanes,y=h.clipIntersection,p=h.clipShadows,u=i.get(h);if(!s||x===null||x.length===0||r&&!p)r?f(null):l();else{const g=r?0:n,S=g*4;let M=u.clippingState||null;c.value=M,M=f(x,m,S,d);for(let w=0;w!==S;++w)M[w]=t[w];u.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=g}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(h,m,d,x){const y=h!==null?h.length:0;let p=null;if(y!==0){if(p=c.value,x!==!0||p===null){const u=d+y*4,g=m.matrixWorldInverse;a.getNormalMatrix(g),(p===null||p.length<u)&&(p=new Float32Array(u));for(let S=0,M=d;S!==y;++S,M+=4)o.copy(h[S]).applyMatrix4(g,a),o.normal.toArray(p,M),p[M+3]=o.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,p}}const ef=256,lg=3,cg=20,Su=256,bu=16,fg=3,ug=new Z,hg=new it;class Po{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Mu(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:o=256,position:a=ug}=r,c=this._renderer;this._setSize(o);const l=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);const h=c.autoClear,m=c.autoClearColor,d=c.autoClearDepth,x=c.autoClearStencil,y=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,y===null&&(e.background=c.getClearColor(hg));const p=new Jl(n,s,f);return p.position.copy(a),p.update(c,e),c.autoClear=h,c.autoClearColor=m,c.autoClearDepth=d,c.autoClearStencil=x,e.background=y,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ef,To(e))}_fromTexture(e,t){e.mapping===Ei||e.mapping===Yi?this._setSize(e.image.length===0?ef:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=Co(e,!1,!1),n=Math.log2(e)-lg;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Co(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=dg(),this._integrationMaterial=pg());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/bu);for(let o=0;o<=n;o++){const a=Po.lodToRoughness(o,n);if(o>n-fg)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{const c=a>0?Math.log2(t)+.5*Math.log2(6/(Su*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=mg());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}}function dg(){return ks("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Su}u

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
	`)}function pg(){return ks("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:bu}},`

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
	`)}function mg(){return ks("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${cg}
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
	`)}function gg(i){let e=new WeakMap,t=new WeakMap,n=null;function s(m,d=!1){return m==null?null:d?o(m):r(m)}function r(m){if(m&&m.isTexture){const d=m.mapping;if(d===fo||d===uo)if(e.has(m)){const x=e.get(m).texture;return a(x,m.mapping)}else{const x=m.image;if(x&&x.height>0){const y=new Ql(x.height);return y.fromEquirectangularTexture(i,m),e.set(m,y),m.addEventListener("dispose",l),a(y.texture,m.mapping)}else return null}}return m}function o(m){if(m&&m.isTexture&&m.isPMREMTexture!==!0){const d=m.mapping,x=d===fo||d===uo,y=d===Ei||d===Yi;if(x||y){let p=t.get(m);const u=p!==void 0?p.texture.pmremVersion:0;if(m.isRenderTargetTexture&&m.pmremVersion!==u)return n===null&&(n=new Po(i)),p=x?n.fromEquirectangular(m,p):n.fromCubemap(m,p),p.texture.pmremVersion=m.pmremVersion,t.set(m,p),p.texture;if(p!==void 0)return p.texture;{const g=m.image;return x&&g&&g.height>0||y&&g&&c(g)?(n===null&&(n=new Po(i)),p=x?n.fromEquirectangular(m):n.fromCubemap(m),p.texture.pmremVersion=m.pmremVersion,t.set(m,p),m.addEventListener("dispose",f),p.texture):null}}}return m}function a(m,d){return d===fo?m.mapping=Ei:d===uo&&(m.mapping=Yi),m}function c(m){let d=0;const x=6;for(let y=0;y<x;y++)m[y]!==void 0&&d++;return d===x}function l(m){const d=m.target;d.removeEventListener("dispose",l);const x=e.get(d);x!==void 0&&(e.delete(d),x.dispose())}function f(m){const d=m.target;d.removeEventListener("dispose",f);const x=t.get(d);x!==void 0&&(t.delete(d),x.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function xg(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&On("WebGLRenderer: "+n+" extension not supported."),s}}}function _g(i,e,t,n){const s={},r=new WeakMap,o=new FinalizationRegistry(x=>delete s[x]);function a(x){c(x.target)}function c(x){x.index!==null&&e.remove(x.index);for(const p in x.attributes)e.remove(x.attributes[p]);x.removeEventListener("dispose",a),delete s[x.id],o.unregister(x);const y=r.get(x);y&&(e.remove(y),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function l(x,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function f(x){const y=x.attributes;for(const p in y)e.update(y[p],i.ARRAY_BUFFER)}function h(x){const y=x.index,p=x.attributes.position;let u=0;if(p===void 0)return;const g=y!==null?y.count:p.count-1,S=p.count>=65535?su:iu,M=new S(Math.ceil(g/3)*6,1),w=M.array;if(y!==null){const v=y.array;u=y.version;for(let E=0,D=0;E<g;E+=3){const A=v[E+0],I=v[E+1],T=v[E+2];w[D++]=A,w[D++]=I,w[D++]=I,w[D++]=T,w[D++]=T,w[D++]=A}}else{u=p.version;for(let v=0,E=0;v<g;v+=3){const D=v+0,A=v+1,I=v+2;w[E++]=D,w[E++]=A,w[E++]=A,w[E++]=I,w[E++]=I,w[E++]=D}}M.version=u;const b=r.get(x);b&&e.remove(b),r.set(x,M)}function m(x){const y=r.get(x);if(y){const p=x.index;p!==null&&y.version<p.version&&h(x)}else h(x);return r.get(x)}function d(){for(const x in s){const y=s[x].deref();y!==void 0&&c(y)}}return{get:l,update:f,getWireframeAttribute:m,dispose:d}}function vg(i,e,t){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,m){i.drawElements(n,m,r,h*o),t.update(m,n,1)}function l(h,m,d){d!==0&&(i.drawElementsInstanced(n,m,r,h*o,d),t.update(m,n,d))}function f(h,m,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,h,0,d);let y=0;for(let p=0;p<d;p++)y+=m[p];t.update(y,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=f}function Mg(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Tt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function yg(i,e,t){const n=new WeakMap,s=new Ot;function r(o,a,c){const l=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=f!==void 0?f.length:0;let m=n.get(a);if(m===void 0||m.count!==h){let D=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",D)};m!==void 0&&m.texture.dispose();const d=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],g=a.morphAttributes.color||[];let S=0;d===!0&&(S=1),x===!0&&(S=2),y===!0&&(S=3);let M=a.attributes.position.count*S,w=1;M>e.maxTextureSize&&(w=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const b=new Float32Array(M*w*4*h),v=new tu(b,M,w,h);v.type=Sn,v.needsUpdate=!0;const E=S*4;for(let A=0;A<h;A++){const I=p[A],T=u[A],C=g[A],z=M*w*4*A;for(let k=0;k<I.count;k++){const F=k*E;d===!0&&(s.fromBufferAttribute(I,k),b[z+F+0]=s.x,b[z+F+1]=s.y,b[z+F+2]=s.z,b[z+F+3]=0),x===!0&&(s.fromBufferAttribute(T,k),b[z+F+4]=s.x,b[z+F+5]=s.y,b[z+F+6]=s.z,b[z+F+7]=0),y===!0&&(s.fromBufferAttribute(C,k),b[z+F+8]=s.x,b[z+F+9]=s.y,b[z+F+10]=s.z,b[z+F+11]=C.itemSize===4?s.w:1)}}m={count:h,texture:v,size:new Xe(M,w)},n.set(a,m),a.addEventListener("dispose",D)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let y=0;y<l.length;y++)d+=l[y];const x=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",m.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:r}}function Sg(i,e,t,n,s){let r=new WeakMap;function o(l){const f=s.render.frame,h=l.geometry,m=e.get(l,h);if(r.get(m)!==f&&(e.update(m),r.set(m,f)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==f&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,f))),l.isSkinnedMesh){const d=l.skeleton;r.get(d)!==f&&(d.update(),r.set(d,f))}return m}function a(){r=new WeakMap}function c(l){const f=l.target;f.removeEventListener("dispose",c),n.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:o,dispose:a}}const bg={[Ff]:"LINEAR_TONE_MAPPING",[Of]:"REINHARD_TONE_MAPPING",[Bf]:"CINEON_TONE_MAPPING",[kf]:"ACES_FILMIC_TONE_MAPPING",[Gf]:"AGX_TONE_MAPPING",[Hf]:"NEUTRAL_TONE_MAPPING",[zf]:"CUSTOM_TONE_MAPPING"};function wg(i,e,t,n,s,r){const o=new Bn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,c=null,l=null;const f=new Ht;f.setAttribute("position",new St([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new St([0,2,0,0,2,0],2));const h=new rp({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new pt(f,h),d=new Zl(-1,1,1,-1,0,1);let x=null,y=null,p=!1,u,g=null,S=[],M=!1,w=performance.now();this.setSize=function(b,v){o.setSize(b,v),a!==null&&a.setSize(b,v),c!==null&&c.setSize(b,v);for(let E=0;E<S.length;E++){const D=S[E];D.setSize&&D.setSize(b,v)}},this.setEffects=function(b){S=b,M=S.length>0&&S[0].isRenderPass===!0;const v=o.width,E=o.height;S.length>0&&a===null&&(a=new Bn(v,E,{type:Zn,depthBuffer:!1,stencilBuffer:!1}),c=new Bn(v,E,{type:Zn,depthBuffer:!1,stencilBuffer:!1}));const D=s===!0&&S.some(A=>A.needsDepthTexture===!0);D!==(o.depthTexture!==null)&&(D===!0&&l===null&&(l=new Ps(v,E),r===!0&&(l.format=oi,l.type=Rs)),o.dispose(),o.depthTexture=D?l:null,o.resolveDepthBuffer=D,o.storeMultisampledDepthBuffer=D);for(let A=0;A<S.length;A++){const I=S[A];I.setSize&&I.setSize(v,E),D&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(l)}},this.begin=function(b,v){if(p||b.toneMapping===fi&&S.length===0)return!1;if(g=v,v!==null){const E=v.width,D=v.height;(o.width!==E||o.height!==D)&&this.setSize(E,D)}return M===!1&&b.setRenderTarget(o),u=b.toneMapping,b.toneMapping=fi,!0},this.hasRenderPass=function(){return M},this.end=function(b){b.toneMapping=u,p=!0;const v=performance.now(),E=(v-w)/1e3;w=v;let D=o,A=a;for(let I=0;I<S.length;I++){const T=S[I];T.enabled!==!1&&(T.render(b,A,D,E),T.needsSwap!==!1&&(D=A,A=A===a?c:a))}if(x!==b.outputColorSpace||y!==b.toneMapping){x=b.outputColorSpace,y=b.toneMapping,h.defines={},At.getTransfer(x)===It&&(h.defines.SRGB_TRANSFER="");const I=bg[y];I&&(h.defines[I]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=D.texture,b.setRenderTarget(g),b.render(m,d),g=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),f.dispose(),h.dispose()}}const wu=new rn,Eu=new Ps(1,1),Au=new fu(1),Tu=new tu,Ru=new Md,Cu=new cu,tf=[],nf=[],sf=new Float32Array(16),rf=new Float32Array(9),of=new Float32Array(4);function zs(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=tf[s];if(r===void 0&&(r=new Float32Array(s),tf[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Qt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function jt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Fo(i,e){let t=nf[e];t===void 0&&(t=new Int32Array(e),nf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Eg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Ag(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2fv(this.addr,e),jt(t,e)}}function Tg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qt(t,e))return;i.uniform3fv(this.addr,e),jt(t,e)}}function Rg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4fv(this.addr,e),jt(t,e)}}function Cg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),jt(t,e)}else{if(Qt(t,n))return;of.set(n),i.uniformMatrix2fv(this.addr,!1,of),jt(t,n)}}function Pg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),jt(t,e)}else{if(Qt(t,n))return;rf.set(n),i.uniformMatrix3fv(this.addr,!1,rf),jt(t,n)}}function Lg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),jt(t,e)}else{if(Qt(t,n))return;sf.set(n),i.uniformMatrix4fv(this.addr,!1,sf),jt(t,n)}}function Dg(i,e){const t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ig(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2iv(this.addr,e),jt(t,e)}}function Ng(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;i.uniform3iv(this.addr,e),jt(t,e)}}function Ug(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4iv(this.addr,e),jt(t,e)}}function Fg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Og(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2uiv(this.addr,e),jt(t,e)}}function Bg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;i.uniform3uiv(this.addr,e),jt(t,e)}}function kg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4uiv(this.addr,e),jt(t,e)}}function Oo(i){return i.version===0&&(i.compareFunction=Qf,i.needsUpdate=!0),i}function zg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Oo(Eu):r=wu,t.setTexture2D(e||r,s)}function Gg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Ru,s)}function Hg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Oo(Au):r=Cu,t.setTextureCube(e||r,s)}function Vg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Tu,s)}function Wg(i){switch(i){case 5126:return Eg;case 35664:return Ag;case 35665:return Tg;case 35666:return Rg;case 35674:return Cg;case 35675:return Pg;case 35676:return Lg;case 5124:case 35670:return Dg;case 35667:case 35671:return Ig;case 35668:case 35672:return Ng;case 35669:case 35673:return Ug;case 5125:return Fg;case 36294:return Og;case 36295:return Bg;case 36296:return kg;case 35678:case 36198:case 36298:case 36306:case 35682:return zg;case 35679:case 36299:case 36307:return Gg;case 35680:case 36300:case 36308:case 36293:return Hg;case 36289:case 36303:case 36311:case 36292:return Vg}}function Xg(i,e){i.uniform1fv(this.addr,e)}function qg(i,e){const t=zs(e,this.size,2);i.uniform2fv(this.addr,t)}function Yg(i,e){const t=zs(e,this.size,3);i.uniform3fv(this.addr,t)}function Kg(i,e){const t=zs(e,this.size,4);i.uniform4fv(this.addr,t)}function Zg(i,e){const t=zs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Jg(i,e){const t=zs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function $g(i,e){const t=zs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Qg(i,e){i.uniform1iv(this.addr,e)}function jg(i,e){i.uniform2iv(this.addr,e)}function ex(i,e){i.uniform3iv(this.addr,e)}function tx(i,e){i.uniform4iv(this.addr,e)}function nx(i,e){i.uniform1uiv(this.addr,e)}function ix(i,e){i.uniform2uiv(this.addr,e)}function sx(i,e){i.uniform3uiv(this.addr,e)}function rx(i,e){i.uniform4uiv(this.addr,e)}function ox(i,e,t){const n=this.cache,s=e.length,r=Fo(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Oo(Eu):o=wu;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function ax(i,e,t){const n=this.cache,s=e.length,r=Fo(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Ru,r[o])}function lx(i,e,t){const n=this.cache,s=e.length,r=Fo(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Oo(Au):o=Cu;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function cx(i,e,t){const n=this.cache,s=e.length,r=Fo(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Tu,r[o])}function fx(i){switch(i){case 5126:return Xg;case 35664:return qg;case 35665:return Yg;case 35666:return Kg;case 35674:return Zg;case 35675:return Jg;case 35676:return $g;case 5124:case 35670:return Qg;case 35667:case 35671:return jg;case 35668:case 35672:return ex;case 35669:case 35673:return tx;case 5125:return nx;case 36294:return ix;case 36295:return sx;case 36296:return rx;case 35678:case 36198:case 36298:case 36306:case 35682:return ox;case 35679:case 36299:case 36307:return ax;case 35680:case 36300:case 36308:case 36293:return lx;case 36289:case 36303:case 36311:case 36292:return cx}}class ux{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Wg(t.type)}}class hx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=fx(t.type)}}class dx{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],n)}}}const ga=/(\w+)(\])?(\[|\.)?/g;function af(i,e){i.seq.push(e),i.map[e.id]=e}function px(i,e,t){const n=i.name,s=n.length;for(ga.lastIndex=0;;){const r=ga.exec(n),o=ga.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){af(t,l===void 0?new ux(a,i,e):new hx(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new dx(a),af(t,h)),t=h}}}class xo{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);px(a,c,this)}const s=[],r=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function lf(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const mx=37297;let gx=0;function xx(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const cf=new ht;function _x(i){At._getMatrix(cf,At.workingColorSpace,i);const e=`mat3( ${cf.elements.map(t=>t.toFixed(4))} )`;switch(At.getTransfer(i)){case Eo:return[e,"LinearTransferOETF"];case It:return[e,"sRGBTransferOETF"];default:return ct("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ff(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+xx(i.getShaderSource(e),a)}else return r}function vx(i,e){const t=_x(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Mx={[Ff]:"Linear",[Of]:"Reinhard",[Bf]:"Cineon",[kf]:"ACESFilmic",[Gf]:"AgX",[Hf]:"Neutral",[zf]:"Custom"};function yx(i,e){const t=Mx[e];return t===void 0?(ct("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ro=new Z;function Sx(){At.getLuminanceCoefficients(ro);const i=ro.x.toFixed(4),e=ro.y.toFixed(4),t=ro.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function bx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(rr).join(`
`)}function wx(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ex(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function rr(i){return i!==""}function uf(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function hf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Ax=/^[ \t]*#include +<([\w\d./]+)>/gm;function gl(i){return i.replace(Ax,Tx)}function Tx(i,e){const t=xt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return gl(t)}const Rx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function df(i){return i.replace(Rx,Cx)}function Cx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function pf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const Px={[cr]:"SHADOWMAP_TYPE_PCF",[sr]:"SHADOWMAP_TYPE_VSM"};function Lx(i){return Px[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Dx={[Yi]:"ENVMAP_MODE_REFRACTION"};function Ix(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Dx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Nx={[El]:"ENVMAP_BLENDING_MULTIPLY",[kh]:"ENVMAP_BLENDING_MIX",[zh]:"ENVMAP_BLENDING_ADD"};function Ux(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Nx[i.combine]||"ENVMAP_BLENDING_NONE"}function Fx(i,e,t,n){const s=i.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=Lx(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=Ix(t),h=Ux(t),m=bx(t),d=wx(r),x=s.createProgram();let y,p,u=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(rr).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(rr).join(`
`),p.length>0&&(p+=`
`)):(y=[pf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(rr).join(`
`),p=[pf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+f:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==fi?"#define TONE_MAPPING":"",t.toneMapping!==fi?xt.tonemapping_pars_fragment:"",t.toneMapping!==fi?yx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",xt.colorspace_pars_fragment,vx("linearToOutputTexel",t.outputColorSpace),Sx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(rr).join(`
`)),o=gl(o),o=uf(o,t),o=hf(o,t),a=gl(a),a=uf(a,t),a=hf(a,t),o=df(o),a=df(a),t.isRawShaderMaterial!==!0&&(u=`#version 300 es
`,y=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",t.glslVersion===fc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===fc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const g=u+y+o,S=u+p+a,M=lf(s,s.VERTEX_SHADER,g),w=lf(s,s.FRAGMENT_SHADER,S);s.attachShader(x,M),s.attachShader(x,w),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function b(A){if(i.debug.checkShaderErrors){const I=s.getProgramInfoLog(x)||"",T=s.getShaderInfoLog(M)||"",C=s.getShaderInfoLog(w)||"",z=I.trim(),k=T.trim(),F=C.trim();let V=!0,X=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,M,w);else{const P=ff(s,M,"vertex"),Y=ff(s,w,"fragment");Tt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+z+`
`+P+`
`+Y)}else z!==""?ct("WebGLProgram: Program Info Log:",z):(k===""||F==="")&&(X=!1);X&&(A.diagnostics={runnable:V,programLog:z,vertexShader:{log:k,prefix:y},fragmentShader:{log:F,prefix:p}})}s.deleteShader(M),s.deleteShader(w),v=new xo(s,x),E=Ex(s,x)}let v;this.getUniforms=function(){return v===void 0&&b(this),v};let E;this.getAttributes=function(){return E===void 0&&b(this),E};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(x,mx)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=gx++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=w,this}let Ox=0;class Bx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new kx(e),t.set(e,n)),n}}class kx{constructor(e){this.id=Ox++,this.code=e,this.usedTimes=0}}function zx(i){return i===Ki||i===yo||i===So}function Gx(i,e,t,n,s,r){const o=new Ol,a=new Bx,c=new Set,l=[],f=new Map,h=n.logarithmicDepthBuffer,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return c.add(v),v===0?"uv":`uv${v}`}function x(v,E,D,A,I,T){const C=A.fog,z=I.geometry,k=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?A.environment:null,F=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,V=e.get(v.envMap||k,F),X=m[v.type];let P=n.precision;v.precision!==null&&(P=n.getMaxPrecision(v.precision),P!==v.precision&&ct("WebGLProgram.getParameters:",v.precision,"not supported, using",P,"instead."));const Y=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,de=Y!==void 0?Y.length:0;let ye=0;z.morphAttributes.position!==void 0&&(ye=1),z.morphAttributes.normal!==void 0&&(ye=2),z.morphAttributes.color!==void 0&&(ye=3);let we,ie,le,Te;if(X){const Ne=Xn[X];we=Ne.vertexShader,ie=Ne.fragmentShader}else{we=v.vertexShader,ie=v.fragmentShader;const Ne=a.getVertexShaderStage(v),tt=a.getFragmentShaderStage(v);a.update(v,Ne,tt),le=Ne.id,Te=tt.id}const Q=i.getRenderTarget(),j=i.state.buffers.depth.getReversed(),J=I.isInstancedMesh===!0,ve=I.isBatchedMesh===!0,q=!!v.map,$=!!v.matcap,Me=!!V,Ee=Me&&V.isPMREMTexture===!0,De=!!v.aoMap,ce=!!v.lightMap,Ie=!!v.bumpMap&&v.wireframe===!1,Se=!!v.normalMap,Ue=!!v.displacementMap,Fe=!!v.emissiveMap,ge=!!v.metalnessMap,re=!!v.roughnessMap,Ae=v.anisotropy>0,B=v.clearcoat>0,qe=v.diffuseRoughness>0,Ge=v.dispersion>0,Oe=v.retroreflectivity>0,Le=v.iridescence>0,at=v.sheen>0,$e=v.transmission>0,je=Ae&&!!v.anisotropyMap,U=B&&!!v.clearcoatMap,R=B&&!!v.clearcoatNormalMap,oe=B&&!!v.clearcoatRoughnessMap,Ce=qe&&!!v.diffuseRoughnessMap,te=Le&&!!v.iridescenceMap,fe=Le&&!!v.iridescenceThicknessMap,G=at&&!!v.sheenColorMap,H=at&&!!v.sheenRoughnessMap,W=!!v.specularMap,K=!!v.specularColorMap,he=!!v.specularIntensityMap,N=$e&&!!v.transmissionMap,se=$e&&!!v.thicknessMap,O=!!v.gradientMap,ee=!!v.alphaMap,xe=v.alphaTest>0,Re=!!v.alphaHash,Be=!!v.extensions;let ue=fi;v.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(ue=i.toneMapping);const ke=Ee?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,ze={shaderID:X,shaderType:v.type,shaderName:v.name,vertexShader:we,fragmentShader:ie,defines:v.defines,customVertexShaderID:le,customFragmentShaderID:Te,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:P,batching:ve,batchingColor:ve&&I._colorsTexture!==null,instancing:J,instancingColor:J&&I.instanceColor!==null,instancingMorph:J&&I.morphTexture!==null,outputColorSpace:Q===null?i.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:At.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:q,matcap:$,envMap:Me,envMapMode:Me&&V.mapping,envMapPMREM:Ee,envMapMaxLod:Ee?ke.length-1:null,envMapSize:Ee?ke[0].width:null,aoMap:De,lightMap:ce,bumpMap:Ie,normalMap:Se,displacementMap:Ue,emissiveMap:Fe,normalMapObjectSpace:Se&&v.normalMapType===Vh,normalMapTangentSpace:Se&&v.normalMapType===bo,packedNormalMap:Se&&v.normalMapType===bo&&zx(v.normalMap.format),metalnessMap:ge,roughnessMap:re,anisotropy:Ae,anisotropyMap:je,clearcoat:B,clearcoatMap:U,clearcoatNormalMap:R,clearcoatRoughnessMap:oe,diffuseRoughness:qe,diffuseRoughnessMap:Ce,dispersion:Ge,retroreflection:Oe,iridescence:Le,iridescenceMap:te,iridescenceThicknessMap:fe,sheen:at,sheenColorMap:G,sheenRoughnessMap:H,specularMap:W,specularColorMap:K,specularIntensityMap:he,transmission:$e,transmissionMap:N,thicknessMap:se,gradientMap:O,opaque:v.transparent===!1&&v.blending===fr&&v.alphaToCoverage===!1,alphaMap:ee,alphaTest:xe,alphaHash:Re,combine:v.combine,mapUv:q&&d(v.map.channel),aoMapUv:De&&d(v.aoMap.channel),lightMapUv:ce&&d(v.lightMap.channel),bumpMapUv:Ie&&d(v.bumpMap.channel),normalMapUv:Se&&d(v.normalMap.channel),displacementMapUv:Ue&&d(v.displacementMap.channel),emissiveMapUv:Fe&&d(v.emissiveMap.channel),metalnessMapUv:ge&&d(v.metalnessMap.channel),roughnessMapUv:re&&d(v.roughnessMap.channel),anisotropyMapUv:je&&d(v.anisotropyMap.channel),clearcoatMapUv:U&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:R&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:oe&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ce&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:te&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:G&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:H&&d(v.sheenRoughnessMap.channel),specularMapUv:W&&d(v.specularMap.channel),specularColorMapUv:K&&d(v.specularColorMap.channel),specularIntensityMapUv:he&&d(v.specularIntensityMap.channel),transmissionMapUv:N&&d(v.transmissionMap.channel),thicknessMapUv:se&&d(v.thicknessMap.channel),alphaMapUv:ee&&d(v.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Se||Ae),vertexNormals:!!z.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!z.attributes.uv&&(q||ee),fog:!!C,useFog:v.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||z.attributes.normal===void 0&&Se===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:j,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:ye,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:T.filter(Ne=>Ne.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:ue,decodeVideoTexture:q&&v.map.isVideoTexture===!0&&At.getTransfer(v.map.colorSpace)===It,decodeVideoTextureEmissive:Fe&&v.emissiveMap.isVideoTexture===!0&&At.getTransfer(v.emissiveMap.colorSpace)===It,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Nn,flipSided:v.side===mn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Be&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&v.extensions.multiDraw===!0||ve)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ze.vertexUv1s=c.has(1),ze.vertexUv2s=c.has(2),ze.vertexUv3s=c.has(3),c.clear(),ze}function y(v){const E=[];if(v.shaderID?E.push(v.shaderID):(E.push(v.customVertexShaderID),E.push(v.customFragmentShaderID)),v.defines!==void 0)for(const D in v.defines)E.push(D),E.push(v.defines[D]);return v.isRawShaderMaterial===!1&&(p(E,v),u(E,v)),E.push(v.customProgramCacheKey),E.join()}function p(v,E){v.push(E.precision),v.push(E.outputColorSpace),v.push(E.envMapMode),v.push(E.envMapPMREM),v.push(E.envMapMaxLod),v.push(E.envMapSize),v.push(E.mapUv),v.push(E.alphaMapUv),v.push(E.lightMapUv),v.push(E.aoMapUv),v.push(E.bumpMapUv),v.push(E.normalMapUv),v.push(E.displacementMapUv),v.push(E.emissiveMapUv),v.push(E.metalnessMapUv),v.push(E.roughnessMapUv),v.push(E.anisotropyMapUv),v.push(E.clearcoatMapUv),v.push(E.clearcoatNormalMapUv),v.push(E.clearcoatRoughnessMapUv),v.push(E.diffuseRoughnessMapUv),v.push(E.iridescenceMapUv),v.push(E.iridescenceThicknessMapUv),v.push(E.sheenColorMapUv),v.push(E.sheenRoughnessMapUv),v.push(E.specularMapUv),v.push(E.specularColorMapUv),v.push(E.specularIntensityMapUv),v.push(E.transmissionMapUv),v.push(E.thicknessMapUv),v.push(E.combine),v.push(E.fogExp2),v.push(E.sizeAttenuation),v.push(E.morphTargetsCount),v.push(E.numSunLights),v.push(E.numDirLights),v.push(E.numPointLights),v.push(E.numSpotLights),v.push(E.numSpotLightMaps),v.push(E.numHemiLights),v.push(E.numRectAreaLights),v.push(E.numSunLightShadows),v.push(E.numDirLightShadows),v.push(E.numPointLightShadows),v.push(E.numSpotLightShadows),v.push(E.numSpotLightShadowsWithMaps),v.push(E.numLightProbeGrids),v.push(E.shadowMapType),v.push(E.toneMapping),v.push(E.numClippingPlanes),v.push(E.numClipIntersection),v.push(E.depthPacking)}function u(v,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function g(v){const E=m[v.type];let D;if(E){const A=Xn[E];D=np.clone(A.uniforms)}else D=v.uniforms;return D}function S(v,E){let D=f.get(E);return D!==void 0?++D.usedTimes:(D=new Fx(i,E,v,s),l.push(D),f.set(E,D)),D}function M(v){if(--v.usedTimes===0){const E=l.indexOf(v);l[E]=l[l.length-1],l.pop(),f.delete(v.cacheKey),v.destroy()}}function w(v){a.remove(v)}function b(){a.dispose()}return{getParameters:x,getProgramCacheKey:y,getUniforms:g,acquireProgram:S,releaseProgram:M,releaseShaderCache:w,programs:l,dispose:b}}function Hx(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Vx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function mf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function gf(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(m){let d=0;return m.isInstancedMesh&&(d+=2),m.isSkinnedMesh&&(d+=1),d}function a(m,d,x,y,p,u){let g=i[e];return g===void 0?(g={id:m.id,object:m,geometry:d,material:x,materialVariant:o(m),groupOrder:y,renderOrder:m.renderOrder,z:p,group:u},i[e]=g):(g.id=m.id,g.object=m,g.geometry=d,g.material=x,g.materialVariant=o(m),g.groupOrder=y,g.renderOrder=m.renderOrder,g.z=p,g.group=u),e++,g}function c(m,d,x,y,p,u,g){g.reversedDepth===!0&&(p=-p);const S=a(m,d,x,y,p,u);x.transmission>0?n.push(S):x.transparent===!0?s.push(S):t.push(S)}function l(m,d,x,y,p,u){const g=a(m,d,x,y,p,u);x.transmission>0?n.unshift(g):x.transparent===!0?s.unshift(g):t.unshift(g)}function f(m,d){t.length>1&&t.sort(m||Vx),n.length>1&&n.sort(d||mf),s.length>1&&s.sort(d||mf)}function h(){for(let m=e,d=i.length;m<d;m++){const x=i[m];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:h,sort:f}}function Wx(){let i=new WeakMap;function e(n,s){const r=i.get(n);let o;return r===void 0?(o=new gf,i.set(n,[o])):s>=r.length?(o=new gf,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Xx(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new Z,color:new it};break;case"SpotLight":t={position:new Z,direction:new Z,color:new it,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Z,color:new it,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Z,skyColor:new it,groundColor:new it};break;case"RectAreaLight":t={color:new it,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return i[e.id]=t,t}}}function qx(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Yx=0;function Kx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Zx(i){const e=new Xx,t=qx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new Z,r=new Ct,o=new Ct;function a(l){let f=0,h=0,m=0,d=0,x=0,y=0,p=0,u=0,g=0,S=0,M=0,w=0,b=0,v=0,E=0,D=0;l.sort(Kx);for(let I=0,T=l.length;I<T;I++){const C=l[I],z=C.color,k=C.intensity,F=C.distance;let V=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Ki?V=C.shadow.map.texture:V=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)f+=z.r*k,h+=z.g*k,m+=z.b*k;else if(C.isSunLight){const X=e.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const P=C.shadow,Y=t.get(C);Y.shadowIntensity=P.intensity,Y.shadowBias=P.bias,Y.shadowNormalBias=P.normalBias,Y.shadowRadius=P.radius,Y.shadowMapSize.copy(P.mapSize).multiply(P.getFrameExtents()),n.sunShadow[x]=Y,n.sunShadowMap[x]=V;const de=P.getViewportCount();for(let ye=0;ye<de;ye++)n.sunShadowMatrix[y+ye]=P.getMatrix(ye),n.sunShadowCascade[y+ye]=P._cascadeData[ye];y+=de,x++}n.sun[d]=X,d++}else if(C.isDirectionalLight){const X=e.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const P=C.shadow,Y=t.get(C);Y.shadowIntensity=P.intensity,Y.shadowBias=P.bias,Y.shadowNormalBias=P.normalBias,Y.shadowRadius=P.radius,Y.shadowMapSize=P.mapSize,n.directionalShadow[p]=Y,n.directionalShadowMap[p]=V,n.directionalShadowMatrix[p]=C.shadow.matrix,w++}n.directional[p]=X,p++}else if(C.isSpotLight){const X=e.get(C);X.position.setFromMatrixPosition(C.matrixWorld),X.color.copy(z).multiplyScalar(k),X.distance=F,X.coneCos=Math.cos(C.angle),X.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),X.decay=C.decay,n.spot[g]=X;const P=C.shadow;if(C.map&&(n.spotLightMap[E]=C.map,E++,P.updateMatrices(C),C.castShadow&&D++),n.spotLightMatrix[g]=P.matrix,C.castShadow){const Y=t.get(C);Y.shadowIntensity=P.intensity,Y.shadowBias=P.bias,Y.shadowNormalBias=P.normalBias,Y.shadowRadius=P.radius,Y.shadowMapSize=P.mapSize,n.spotShadow[g]=Y,n.spotShadowMap[g]=V,v++}g++}else if(C.isRectAreaLight){const X=e.get(C);X.color.copy(z).multiplyScalar(k),X.halfWidth.set(C.width*.5,0,0),X.halfHeight.set(0,C.height*.5,0),n.rectArea[S]=X,S++}else if(C.isPointLight){const X=e.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),X.distance=C.distance,X.decay=C.decay,C.castShadow){const P=C.shadow,Y=t.get(C);Y.shadowIntensity=P.intensity,Y.shadowBias=P.bias,Y.shadowNormalBias=P.normalBias,Y.shadowRadius=P.radius,Y.shadowMapSize=P.mapSize,Y.shadowCameraNear=P.camera.near,Y.shadowCameraFar=P.camera.far,n.pointShadow[u]=Y,n.pointShadowMap[u]=V,n.pointShadowMatrix[u]=C.shadow.matrix,b++}n.point[u]=X,u++}else if(C.isHemisphereLight){const X=e.get(C);X.skyColor.copy(C.color).multiplyScalar(k),X.groundColor.copy(C.groundColor).multiplyScalar(k),n.hemi[M]=X,M++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ke.LTC_FLOAT_1,n.rectAreaLTC2=Ke.LTC_FLOAT_2):(n.rectAreaLTC1=Ke.LTC_HALF_1,n.rectAreaLTC2=Ke.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=h,n.ambient[2]=m;const A=n.hash;(A.sunLength!==d||A.directionalLength!==p||A.pointLength!==u||A.spotLength!==g||A.rectAreaLength!==S||A.hemiLength!==M||A.numSunShadows!==x||A.numDirectionalShadows!==w||A.numPointShadows!==b||A.numSpotShadows!==v||A.numSpotMaps!==E)&&(n.sun.length=d,n.directional.length=p,n.spot.length=g,n.rectArea.length=S,n.point.length=u,n.hemi.length=M,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+E-D,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=D,A.sunLength=d,A.directionalLength=p,A.pointLength=u,A.spotLength=g,A.rectAreaLength=S,A.hemiLength=M,A.numSunShadows=x,A.numDirectionalShadows=w,A.numPointShadows=b,A.numSpotShadows=v,A.numSpotMaps=E,n.version=Yx++)}function c(l,f){let h=0,m=0,d=0,x=0,y=0,p=0;const u=f.matrixWorldInverse;for(let g=0,S=l.length;g<S;g++){const M=l[g];if(M.isSunLight){const w=n.sun[h];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(u),h++}else if(M.isDirectionalLight){const w=n.directional[m];w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(u),m++}else if(M.isSpotLight){const w=n.spot[x];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(u),w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(u),x++}else if(M.isRectAreaLight){const w=n.rectArea[y];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(u),o.identity(),r.copy(M.matrixWorld),r.premultiply(u),o.extractRotation(r),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),y++}else if(M.isPointLight){const w=n.point[d];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(u),d++}else if(M.isHemisphereLight){const w=n.hemi[p];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(u),p++}}}return{setup:a,setupView:c,state:n}}function xf(i){const e=new Zx(i),t=[],n=[],s=[];function r(h){f.camera=h,t.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):t.push(h)}function a(h){n.push(h)}function c(){e.setup(t),s.sort((h,m)=>h.priority-m.priority||h.id-m.id)}function l(h){e.setupView(t,h)}const f={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function Jx(i){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new xf(i),e.set(s,[a])):r>=o.length?(a=new xf(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const $x=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qx=`uniform sampler2D shadow_pass;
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
}`,jx=[new Z(1,0,0),new Z(-1,0,0),new Z(0,1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1)],e_=[new Z(0,-1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,-1,0),new Z(0,-1,0)],_f=new Ct,js=new Z,xa=new Z;function t_(i,e,t){let n=new br;const s=new Xe,r=new Xe,o=new Ot,a=new lp,c=new cp,l={},f=t.maxTextureSize,h={[qi]:mn,[mn]:qi,[Nn]:Nn},m=new zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xe},radius:{value:4}},vertexShader:$x,fragmentShader:Qx}),d=m.clone();d.defines.HORIZONTAL_PASS=1;const x=new Ht;x.setAttribute("position",new kn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new pt(x,m),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cr;let u=this.type;this.render=function(b,v,E){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===Mh&&(ct("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=cr);const D=i.getRenderTarget(),A=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),T=i.state;T.setBlending(ys),T.buffers.depth.getReversed()===!0?T.buffers.color.setClear(0,0,0,0):T.buffers.color.setClear(1,1,1,1),T.buffers.depth.setTest(!0),T.setScissorTest(!1);const C=u!==this.type;C&&v.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(k=>k.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,k=b.length;z<k;z++){const F=b[z],V=F.shadow;if(V===void 0){ct("WebGLShadowMap:",F,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);const X=V.getFrameExtents();s.multiply(X),r.copy(V.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/X.x),s.x=r.x*X.x,V.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/X.y),s.y=r.y*X.y,V.mapSize.y=r.y));const P=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=P,V.map===null||C===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===sr){if(F.isPointLight){ct("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Bn(s.x,s.y,{format:Ki,type:Zn,minFilter:xn,magFilter:xn,generateMipmaps:!1}),V.map.texture.name=F.name+".shadowMap",V.map.depthTexture=new Ps(s.x,s.y,Sn),V.map.depthTexture.name=F.name+".shadowMapDepth",V.map.depthTexture.format=di,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Gt,V.map.depthTexture.magFilter=Gt}else F.isPointLight?(V.map=new Ql(s.x),V.map.depthTexture=new fu(s.x,Kn)):(V.map=new Bn(s.x,s.y),V.map.depthTexture=new Ps(s.x,s.y,Kn)),V.map.depthTexture.name=F.name+".shadowMap",V.map.depthTexture.format=di,this.type===cr?(V.map.depthTexture.compareFunction=P?$f:Jf,V.map.depthTexture.minFilter=xn,V.map.depthTexture.magFilter=xn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Gt,V.map.depthTexture.magFilter=Gt);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);const Y=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();F.isPointLight!==!0&&V.updateMatrices(F,E);const de=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:E.layers;for(let ye=0;ye<Y;ye++){const we=V.getCamera(ye);if(F.isPointLight){const ie=V.camera,le=V.matrix,Te=F.distance||ie.far;Te!==ie.far&&(ie.far=Te,ie.updateProjectionMatrix()),js.setFromMatrixPosition(F.matrixWorld),ie.position.copy(js),xa.copy(ie.position),xa.add(jx[ye]),ie.up.copy(e_[ye]),ie.lookAt(xa),ie.updateMatrixWorld(),le.makeTranslation(-js.x,-js.y,-js.z),_f.multiplyMatrices(ie.projectionMatrix,ie.matrixWorldInverse),V._frustum.setFromProjectionMatrix(_f,ie.coordinateSystem,ie.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,ye),i.clear();else{ye===0&&(i.setRenderTarget(V.map),i.clear());const ie=V.getViewport(ye);o.set(r.x*ie.x,r.y*ie.y,r.x*ie.z,r.y*ie.w),T.viewport(o)}n=V.getFrustum(ye),M(v,E,we,F,de,this.type)}V.isPointLightShadow!==!0&&this.type===sr&&g(V,E),V.needsUpdate=!1}u=this.type,p.needsUpdate=!1,i.setRenderTarget(D,A,I)};function g(b,v){const E=e.update(y);m.defines.VSM_SAMPLES!==b.blurSamples&&(m.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,m.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new Bn(s.x,s.y,{format:Ki,type:Zn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),m.uniforms.shadow_pass.value=b.map.depthTexture,m.uniforms.resolution.value.set(b.map.width,b.map.height),m.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(v,null,E,m,y,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(v,null,E,d,y,null)}function S(b,v,E,D){let A=null;const I=E.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)A=I;else if(A=E.isPointLight===!0?c:a,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const T=A.uuid,C=v.uuid;let z=l[T];z===void 0&&(z={},l[T]=z);let k=z[C];k===void 0&&(k=A.clone(),z[C]=k,v.addEventListener("dispose",w)),A=k}if(A.visible=v.visible,A.wireframe=v.wireframe,D===sr?A.side=v.shadowSide!==null?v.shadowSide:v.side:A.side=v.shadowSide!==null?v.shadowSide:h[v.side],A.alphaMap=v.alphaMap,A.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,A.map=v.map,A.clipShadows=v.clipShadows,A.clippingPlanes=v.clippingPlanes,A.clipIntersection=v.clipIntersection,A.displacementMap=v.displacementMap,A.displacementScale=v.displacementScale,A.displacementBias=v.displacementBias,A.wireframeLinewidth=v.wireframeLinewidth,A.linewidth=v.linewidth,E.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const T=i.properties.get(A);T.light=E}return A}function M(b,v,E,D,A,I){if(b.visible===!1)return;if(b.layers.test(A)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&I===sr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,b.matrixWorld);const z=e.update(b),k=b.material;if(Array.isArray(k)){const F=z.groups;for(let V=0,X=F.length;V<X;V++){const P=F[V],Y=k[P.materialIndex];if(Y&&Y.visible){const de=S(b,Y,D,I);b.onBeforeShadow(i,b,v,E,z,de,P),i.renderBufferDirect(E,null,z,de,b,P),b.onAfterShadow(i,b,v,E,z,de,P)}}}else if(k.visible){const F=S(b,k,D,I);b.onBeforeShadow(i,b,v,E,z,F,null),i.renderBufferDirect(E,null,z,F,b,null),b.onAfterShadow(i,b,v,E,z,F,null)}}const C=b.children;for(let z=0,k=C.length;z<k;z++)M(C[z],v,E,D,A,I)}function w(b){b.target.removeEventListener("dispose",w);for(const E in l){const D=l[E],A=b.target.uuid;A in D&&(D[A].dispose(),delete D[A])}}}function n_(i,e){function t(){let N=!1;const se=new Ot;let O=null;const ee=new Ot(0,0,0,0);return{setMask:function(xe){O!==xe&&!N&&(i.colorMask(xe,xe,xe,xe),O=xe)},setLocked:function(xe){N=xe},setClear:function(xe,Re,Be,ue,ke){ke===!0&&(xe*=ue,Re*=ue,Be*=ue),se.set(xe,Re,Be,ue),ee.equals(se)===!1&&(i.clearColor(xe,Re,Be,ue),ee.copy(se))},reset:function(){N=!1,O=null,ee.set(-1,0,0,0)}}}function n(){let N=!1,se=!1,O=null,ee=null,xe=null;return{setReversed:function(Re){if(se!==Re){const Be=e.get("EXT_clip_control");Re?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),se=Re;const ue=xe;xe=null,this.setClear(ue)}},getReversed:function(){return se},setTest:function(Re){Re?j(i.DEPTH_TEST):J(i.DEPTH_TEST)},setMask:function(Re){O!==Re&&!N&&(i.depthMask(Re),O=Re)},setFunc:function(Re){if(se&&(Re=jh[Re]),ee!==Re){switch(Re){case Ca:i.depthFunc(i.NEVER);break;case Pa:i.depthFunc(i.ALWAYS);break;case La:i.depthFunc(i.LESS);break;case _r:i.depthFunc(i.LEQUAL);break;case Da:i.depthFunc(i.EQUAL);break;case Ia:i.depthFunc(i.GEQUAL);break;case Na:i.depthFunc(i.GREATER);break;case Ua:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ee=Re}},setLocked:function(Re){N=Re},setClear:function(Re){xe!==Re&&(xe=Re,se&&(Re=1-Re),i.clearDepth(Re))},reset:function(){N=!1,O=null,ee=null,xe=null,se=!1}}}function s(){let N=!1,se=null,O=null,ee=null,xe=null,Re=null,Be=null,ue=null,ke=null;return{setTest:function(ze){N||(ze?j(i.STENCIL_TEST):J(i.STENCIL_TEST))},setMask:function(ze){se!==ze&&!N&&(i.stencilMask(ze),se=ze)},setFunc:function(ze,Ne,tt){(O!==ze||ee!==Ne||xe!==tt)&&(i.stencilFunc(ze,Ne,tt),O=ze,ee=Ne,xe=tt)},setOp:function(ze,Ne,tt){(Re!==ze||Be!==Ne||ue!==tt)&&(i.stencilOp(ze,Ne,tt),Re=ze,Be=Ne,ue=tt)},setLocked:function(ze){N=ze},setClear:function(ze){ke!==ze&&(i.clearStencil(ze),ke=ze)},reset:function(){N=!1,se=null,O=null,ee=null,xe=null,Re=null,Be=null,ue=null,ke=null}}}const r=new t,o=new n,a=new s;let c={};const l=new WeakMap;let f={},h={},m={},d=new WeakMap,x=[],y=null,p=!1,u=null,g=null,S=null,M=null,w=null,b=null,v=null,E=new it(0,0,0),D=0,A=!1,I=null,T=null,C=null,z=null,k=null;const F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,X=0;const P=i.getParameter(i.VERSION);P.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(P)[1]),V=X>=1):P.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),V=X>=2);let Y=null,de={};const ye=i.getParameter(i.SCISSOR_BOX),we=i.getParameter(i.VIEWPORT),ie=new Ot().fromArray(ye),le=new Ot().fromArray(we);function Te(N,se,O,ee){const xe=new Uint8Array(4),Re=i.createTexture();i.bindTexture(N,Re),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Be=0;Be<O;Be++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(se,0,i.RGBA,1,1,ee,0,i.RGBA,i.UNSIGNED_BYTE,xe):i.texImage2D(se+Be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xe);return Re}const Q={};Q[i.TEXTURE_2D]=Te(i.TEXTURE_2D,i.TEXTURE_2D,1),Q[i.TEXTURE_CUBE_MAP]=Te(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[i.TEXTURE_2D_ARRAY]=Te(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Q[i.TEXTURE_3D]=Te(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(i.DEPTH_TEST),o.setFunc(_r),Se(!1),Ue(oc),j(i.CULL_FACE),ce(ys);function j(N){f[N]!==!0&&(i.enable(N),f[N]=!0)}function J(N){f[N]!==!1&&(i.disable(N),f[N]=!1)}function ve(N,se){return N===i.FRAMEBUFFER?m[i.DRAW_FRAMEBUFFER]===se&&m[i.READ_FRAMEBUFFER]===se?!1:(i.bindFramebuffer(i.FRAMEBUFFER,se),m[i.DRAW_FRAMEBUFFER]=se,m[i.READ_FRAMEBUFFER]=se,!0):m[N]===se?!1:(i.bindFramebuffer(N,se),m[N]=se,!0)}function q(N){return N===i.FRAMEBUFFER&&(N=i.DRAW_FRAMEBUFFER),m[N]||null}function $(N,se){let O=x,ee=!1;if(N){O=d.get(se),O===void 0&&(O=[],d.set(se,O));const xe=N.textures;if(O.length!==xe.length||O[0]!==i.COLOR_ATTACHMENT0){for(let Re=0,Be=xe.length;Re<Be;Re++)O[Re]=i.COLOR_ATTACHMENT0+Re;O.length=xe.length,ee=!0}}else O[0]!==i.BACK&&(O[0]=i.BACK,ee=!0);ee&&i.drawBuffers(O)}function Me(N){return y!==N?(i.useProgram(N),y=N,!0):!1}const Ee={[_s]:i.FUNC_ADD,[Sh]:i.FUNC_SUBTRACT,[bh]:i.FUNC_REVERSE_SUBTRACT};Ee[wh]=i.MIN,Ee[Eh]=i.MAX;const De={[Ah]:i.ZERO,[Th]:i.ONE,[Rh]:i.SRC_COLOR,[Nf]:i.SRC_ALPHA,[Nh]:i.SRC_ALPHA_SATURATE,[Dh]:i.DST_COLOR,[Ph]:i.DST_ALPHA,[Ch]:i.ONE_MINUS_SRC_COLOR,[Uf]:i.ONE_MINUS_SRC_ALPHA,[Ih]:i.ONE_MINUS_DST_COLOR,[Lh]:i.ONE_MINUS_DST_ALPHA,[Uh]:i.CONSTANT_COLOR,[Fh]:i.ONE_MINUS_CONSTANT_COLOR,[Oh]:i.CONSTANT_ALPHA,[Bh]:i.ONE_MINUS_CONSTANT_ALPHA};function ce(N,se,O,ee,xe,Re,Be,ue,ke,ze){if(N===ys){p===!0&&(J(i.BLEND),p=!1);return}if(p===!1&&(j(i.BLEND),p=!0),N!==yh){if(N!==u||ze!==A){if((g!==_s||w!==_s)&&(i.blendEquation(i.FUNC_ADD),g=_s,w=_s),ze)switch(N){case fr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case As:i.blendFunc(i.ONE,i.ONE);break;case ac:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case lc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Tt("WebGLState: Invalid blending: ",N);break}else switch(N){case fr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case As:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ac:Tt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case lc:Tt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Tt("WebGLState: Invalid blending: ",N);break}S=null,M=null,b=null,v=null,E.set(0,0,0),D=0,u=N,A=ze}return}xe=xe||se,Re=Re||O,Be=Be||ee,(se!==g||xe!==w)&&(i.blendEquationSeparate(Ee[se],Ee[xe]),g=se,w=xe),(O!==S||ee!==M||Re!==b||Be!==v)&&(i.blendFuncSeparate(De[O],De[ee],De[Re],De[Be]),S=O,M=ee,b=Re,v=Be),(ue.equals(E)===!1||ke!==D)&&(i.blendColor(ue.r,ue.g,ue.b,ke),E.copy(ue),D=ke),u=N,A=!1}function Ie(N,se){N.side===Nn?J(i.CULL_FACE):j(i.CULL_FACE);let O=N.side===mn;se&&(O=!O),Se(O),N.blending===fr&&N.transparent===!1?ce(ys):ce(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);const ee=N.stencilWrite;a.setTest(ee),ee&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ge(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):J(i.SAMPLE_ALPHA_TO_COVERAGE)}function Se(N){I!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),I=N)}function Ue(N){N!==_h?(j(i.CULL_FACE),N!==T&&(N===oc?i.cullFace(i.BACK):N===vh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):J(i.CULL_FACE),T=N}function Fe(N){N!==C&&(V&&i.lineWidth(N),C=N)}function ge(N,se,O){N?(j(i.POLYGON_OFFSET_FILL),(z!==se||k!==O)&&(z=se,k=O,o.getReversed()&&(se=-se,O=-O),i.polygonOffset(se,O))):J(i.POLYGON_OFFSET_FILL)}function re(N){N?j(i.SCISSOR_TEST):J(i.SCISSOR_TEST)}function Ae(N){N===void 0&&(N=i.TEXTURE0+F-1),Y!==N&&(i.activeTexture(N),Y=N)}function B(N,se,O){O===void 0&&(Y===null?O=i.TEXTURE0+F-1:O=Y);let ee=de[O];ee===void 0&&(ee={type:void 0,texture:void 0},de[O]=ee),(ee.type!==N||ee.texture!==se)&&(Y!==O&&(i.activeTexture(O),Y=O),i.bindTexture(N,se||Q[N]),ee.type=N,ee.texture=se)}function qe(){const N=de[Y];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Ge(){try{i.compressedTexImage2D(...arguments)}catch(N){Tt("WebGLState:",N)}}function Oe(){try{i.compressedTexImage3D(...arguments)}catch(N){Tt("WebGLState:",N)}}function Le(){try{i.texSubImage2D(...arguments)}catch(N){Tt("WebGLState:",N)}}function at(){try{i.texSubImage3D(...arguments)}catch(N){Tt("WebGLState:",N)}}function $e(){try{i.compressedTexSubImage2D(...arguments)}catch(N){Tt("WebGLState:",N)}}function je(){try{i.compressedTexSubImage3D(...arguments)}catch(N){Tt("WebGLState:",N)}}function U(){try{i.texStorage2D(...arguments)}catch(N){Tt("WebGLState:",N)}}function R(){try{i.texStorage3D(...arguments)}catch(N){Tt("WebGLState:",N)}}function oe(){try{i.texImage2D(...arguments)}catch(N){Tt("WebGLState:",N)}}function Ce(){try{i.texImage3D(...arguments)}catch(N){Tt("WebGLState:",N)}}function te(N){return h[N]!==void 0?h[N]:i.getParameter(N)}function fe(N,se){h[N]!==se&&(i.pixelStorei(N,se),h[N]=se)}function G(N){ie.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),ie.copy(N))}function H(N){le.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),le.copy(N))}function W(N,se){let O=l.get(se);O===void 0&&(O=new WeakMap,l.set(se,O));let ee=O.get(N);ee===void 0&&(ee=i.getUniformBlockIndex(se,N.name),i.uniformBlockBinding(se,ee,ee),O.set(N,ee))}function K(N,se,O){const xe=l.get(se).get(N);c[xe]!==O&&(i.bindBufferBase(i.UNIFORM_BUFFER,xe,O),c[xe]=O)}function he(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},h={},Y=null,de={},m={},c={},d=new WeakMap,x=[],y=null,p=!1,u=null,g=null,S=null,M=null,w=null,b=null,v=null,E=new it(0,0,0),D=0,A=!1,I=null,T=null,C=null,z=null,k=null,ie.set(0,0,i.canvas.width,i.canvas.height),le.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:j,disable:J,bindFramebuffer:ve,getBoundFramebuffer:q,drawBuffers:$,useProgram:Me,setBlending:ce,setMaterial:Ie,setFlipSided:Se,setCullFace:Ue,setLineWidth:Fe,setPolygonOffset:ge,setScissorTest:re,activeTexture:Ae,bindTexture:B,unbindTexture:qe,compressedTexImage2D:Ge,compressedTexImage3D:Oe,texImage2D:oe,texImage3D:Ce,pixelStorei:fe,getParameter:te,updateUBOMapping:W,uniformBlockBinding:K,texStorage2D:U,texStorage3D:R,texSubImage2D:Le,texSubImage3D:at,compressedTexSubImage2D:$e,compressedTexSubImage3D:je,scissor:G,viewport:H,reset:he}}function i_(i,e,t,n,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Xe,f=new WeakMap,h=new Set;let m;const d=new WeakMap,x=new Set,y=new FinalizationRegistry(U=>x.delete(U));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function u(U,R){return p?new OffscreenCanvas(U,R):yr("canvas")}function g(U,R,oe){let Ce=1;const te=je(U);if((te.width>oe||te.height>oe)&&(Ce=oe/Math.max(te.width,te.height)),Ce<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const fe=Math.floor(Ce*te.width),G=Math.floor(Ce*te.height);m===void 0&&(m=u(fe,G));const H=R?u(fe,G):m;return H.width=fe,H.height=G,H.getContext("2d").drawImage(U,0,0,fe,G),ct("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+fe+"x"+G+")."),H}else return"data"in U&&ct("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),U;return U}function S(U){return U.type===Sn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:U.generateMipmaps}function M(U){i.generateMipmap(U)}function w(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(U,R,oe,Ce,te,fe=!1){if(U!==null){if(i[U]!==void 0)return i[U];ct("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let G;Ce&&(G=e.get("EXT_texture_norm16"),G||ct("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let H=R;if(R===i.RED&&(oe===i.FLOAT&&(H=i.R32F),oe===i.HALF_FLOAT&&(H=i.R16F),oe===i.UNSIGNED_BYTE&&(H=i.R8),oe===i.UNSIGNED_SHORT&&G&&(H=G.R16_EXT),oe===i.SHORT&&G&&(H=G.R16_SNORM_EXT)),R===i.RED_INTEGER&&(oe===i.UNSIGNED_BYTE&&(H=i.R8UI),oe===i.UNSIGNED_SHORT&&(H=i.R16UI),oe===i.UNSIGNED_INT&&(H=i.R32UI),oe===i.BYTE&&(H=i.R8I),oe===i.SHORT&&(H=i.R16I),oe===i.INT&&(H=i.R32I)),R===i.RG&&(oe===i.FLOAT&&(H=i.RG32F),oe===i.HALF_FLOAT&&(H=i.RG16F),oe===i.UNSIGNED_BYTE&&(H=i.RG8),oe===i.UNSIGNED_SHORT&&G&&(H=G.RG16_EXT),oe===i.SHORT&&G&&(H=G.RG16_SNORM_EXT)),R===i.RG_INTEGER&&(oe===i.UNSIGNED_BYTE&&(H=i.RG8UI),oe===i.UNSIGNED_SHORT&&(H=i.RG16UI),oe===i.UNSIGNED_INT&&(H=i.RG32UI),oe===i.BYTE&&(H=i.RG8I),oe===i.SHORT&&(H=i.RG16I),oe===i.INT&&(H=i.RG32I)),R===i.RGB_INTEGER&&(oe===i.UNSIGNED_BYTE&&(H=i.RGB8UI),oe===i.UNSIGNED_SHORT&&(H=i.RGB16UI),oe===i.UNSIGNED_INT&&(H=i.RGB32UI),oe===i.BYTE&&(H=i.RGB8I),oe===i.SHORT&&(H=i.RGB16I),oe===i.INT&&(H=i.RGB32I)),R===i.RGBA_INTEGER&&(oe===i.UNSIGNED_BYTE&&(H=i.RGBA8UI),oe===i.UNSIGNED_SHORT&&(H=i.RGBA16UI),oe===i.UNSIGNED_INT&&(H=i.RGBA32UI),oe===i.BYTE&&(H=i.RGBA8I),oe===i.SHORT&&(H=i.RGBA16I),oe===i.INT&&(H=i.RGBA32I)),R===i.RGB&&(oe===i.UNSIGNED_SHORT&&G&&(H=G.RGB16_EXT),oe===i.SHORT&&G&&(H=G.RGB16_SNORM_EXT),oe===i.UNSIGNED_INT_5_9_9_9_REV&&(H=i.RGB9_E5),oe===i.UNSIGNED_INT_10F_11F_11F_REV&&(H=i.R11F_G11F_B10F)),R===i.RGBA){const W=fe?Eo:At.getTransfer(te);oe===i.FLOAT&&(H=i.RGBA32F),oe===i.HALF_FLOAT&&(H=i.RGBA16F),oe===i.UNSIGNED_BYTE&&(H=W===It?i.SRGB8_ALPHA8:i.RGBA8),oe===i.UNSIGNED_SHORT&&G&&(H=G.RGBA16_EXT),oe===i.SHORT&&G&&(H=G.RGBA16_SNORM_EXT),oe===i.UNSIGNED_SHORT_4_4_4_4&&(H=i.RGBA4),oe===i.UNSIGNED_SHORT_5_5_5_1&&(H=i.RGB5_A1)}return(H===i.R16F||H===i.R32F||H===i.RG16F||H===i.RG32F||H===i.RGBA16F||H===i.RGBA32F)&&e.get("EXT_color_buffer_float"),H}function v(U,R){let oe;return U?R===null||R===Kn||R===Rs?oe=i.DEPTH24_STENCIL8:R===Sn?oe=i.DEPTH32F_STENCIL8:R===vr&&(oe=i.DEPTH24_STENCIL8,ct("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Kn||R===Rs?oe=i.DEPTH_COMPONENT24:R===Sn?oe=i.DEPTH_COMPONENT32F:R===vr&&(oe=i.DEPTH_COMPONENT16),oe}function E(U,R){return S(U)===!0||U.isFramebufferTexture&&U.minFilter!==Gt&&U.minFilter!==xn?Math.log2(Math.max(R.width,R.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?R.mipmaps.length:1}function D(U){const R=new WeakRef(U);n.get(U).__ref=R,x.add(R),y.register(U,R,R)}function A(U){const R=n.get(U).__ref;R!==void 0&&(x.delete(R),y.unregister(R))}function I(U){C(U.target)}function T(U){z(U.target)}function C(U){U.removeEventListener("dispose",I),A(U),F(U),U.isVideoTexture&&f.delete(U),U.isHTMLTexture&&h.delete(U)}function z(U){U.removeEventListener("dispose",T),A(U),X(U)}function k(){for(const U of x){const R=U.deref();R!==void 0&&(R.isRenderTarget===!0?z(R):C(R))}x.clear(),h.clear()}function F(U){const R=n.get(U);if(R.__webglInit===void 0)return;const oe=U.source,Ce=d.get(oe);if(Ce){const te=Ce[R.__cacheKey];te.usedTimes--,te.usedTimes===0&&V(U),Object.keys(Ce).length===0&&d.delete(oe)}n.remove(U)}function V(U){const R=n.get(U);i.deleteTexture(R.__webglTexture);const oe=U.source,Ce=d.get(oe);delete Ce[R.__cacheKey],o.memory.textures--}function X(U){const R=n.get(U);R.__depthDisposeCallback&&R.__depthDisposeCallback();const oe=U.depthTexture;if(oe&&oe.renderTarget===U&&C(oe),U.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(R.__webglFramebuffer[te]))for(let fe=0;fe<R.__webglFramebuffer[te].length;fe++)i.deleteFramebuffer(R.__webglFramebuffer[te][fe]);else i.deleteFramebuffer(R.__webglFramebuffer[te]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[te])}else{if(Array.isArray(R.__webglFramebuffer))for(let te=0;te<R.__webglFramebuffer.length;te++)i.deleteFramebuffer(R.__webglFramebuffer[te]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let te=0;te<R.__webglColorRenderbuffer.length;te++)R.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[te]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const Ce=U.textures;for(let te=0,fe=Ce.length;te<fe;te++){const G=n.get(Ce[te]);G.__webglTexture&&(i.deleteTexture(G.__webglTexture),o.memory.textures--),n.remove(Ce[te])}n.remove(U)}let P=0;function Y(){P=0}function de(){return P}function ye(U){P=U}function we(){const U=P;return U>=s.maxTextures&&ct("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+s.maxTextures),P+=1,U}function ie(U){const R=[];return R.push(U.wrapS),R.push(U.wrapT),R.push(U.wrapR||0),R.push(U.magFilter),R.push(U.minFilter),R.push(U.anisotropy),R.push(U.internalFormat),R.push(U.format),R.push(U.type),R.push(U.generateMipmaps),R.push(U.mipmapsAutoUpdate),R.push(U.premultiplyAlpha),R.push(U.flipY),R.push(U.unpackAlignment),R.push(U.colorSpace),R.join()}function le(U,R){const oe=n.get(U);if(U.isVideoTexture&&at(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&oe.__version!==U.version){const Ce=U.image;if(Ce===null)ct("WebGLRenderer: Texture marked for update but no image data found.");else if(Ce.complete===!1)ct("WebGLRenderer: Texture marked for update but image is incomplete");else{ce(oe,U,R);return}}else U.isExternalTexture&&(oe.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,oe.__webglTexture,i.TEXTURE0+R)}function Te(U,R){const oe=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&oe.__version!==U.version){ce(oe,U,R);return}else U.isExternalTexture&&(oe.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,oe.__webglTexture,i.TEXTURE0+R)}function Q(U,R){const oe=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&oe.__version!==U.version){ce(oe,U,R);return}t.bindTexture(i.TEXTURE_3D,oe.__webglTexture,i.TEXTURE0+R)}function j(U,R){const oe=n.get(U);if(U.version>0&&oe.__version!==U.version){Ie(oe,U,R);return}t.bindTexture(i.TEXTURE_CUBE_MAP,oe.__webglTexture,i.TEXTURE0+R)}const J={[Fa]:i.REPEAT,[ci]:i.CLAMP_TO_EDGE,[Oa]:i.MIRRORED_REPEAT},ve={[Gt]:i.NEAREST,[zo]:i.NEAREST_MIPMAP_NEAREST,[cc]:i.NEAREST_MIPMAP_LINEAR,[xn]:i.LINEAR,[Gh]:i.LINEAR_MIPMAP_NEAREST,[Ts]:i.LINEAR_MIPMAP_LINEAR},q={[Xh]:i.NEVER,[Qf]:i.ALWAYS,[qh]:i.LESS,[Jf]:i.LEQUAL,[Yh]:i.EQUAL,[$f]:i.GEQUAL,[Kh]:i.GREATER,[Zh]:i.NOTEQUAL};function $(U,R){let oe=R.magFilter,Ce=R.minFilter;if(R.type===Sn&&R.format!==di&&R.format!==oi&&e.has("OES_texture_float_linear")===!1&&((oe!==Gt||Ce!==Gt&&Ce!==zo)&&On("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),oe=Gt,Ce=Ce!==Gt&&Ce!==xn&&R.mipmaps.length>0?zo:Gt),i.texParameteri(U,i.TEXTURE_WRAP_S,J[R.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,J[R.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,J[R.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,ve[oe]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,ve[Ce]),R.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,q[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Gt||R.minFilter!==cc&&R.minFilter!==Ts||R.type===Sn&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){const te=e.get("EXT_texture_filter_anisotropic");i.texParameterf(U,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function Me(U,R){let oe=!1;U.__webglInit===void 0&&(U.__webglInit=!0,R.addEventListener("dispose",I),D(R));const Ce=R.source;let te=d.get(Ce);te===void 0&&(te={},d.set(Ce,te));const fe=ie(R);if(fe!==U.__cacheKey){te[fe]===void 0&&(te[fe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,oe=!0),te[fe].usedTimes++;const G=te[U.__cacheKey];G!==void 0&&(te[U.__cacheKey].usedTimes--,G.usedTimes===0&&V(R)),U.__cacheKey=fe,U.__webglTexture=te[fe].texture}return oe}function Ee(U,R,oe){return Math.floor(Math.floor(U/oe)/R)}function De(U,R,oe,Ce){const fe=U.updateRanges;if(fe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,R.width,R.height,oe,Ce,R.data);else{fe.sort((he,N)=>he.start-N.start);let G=0;for(let he=1;he<fe.length;he++){const N=fe[G],se=fe[he],O=N.start+N.count,ee=Ee(se.start,R.width,4),xe=Ee(N.start,R.width,4);se.start<=O+1&&ee===xe&&Ee(se.start+se.count-1,R.width,4)===ee?N.count=Math.max(N.count,se.start+se.count-N.start):(++G,fe[G]=se)}fe.length=G+1;const H=t.getParameter(i.UNPACK_ROW_LENGTH),W=t.getParameter(i.UNPACK_SKIP_PIXELS),K=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,R.width);for(let he=0,N=fe.length;he<N;he++){const se=fe[he],O=Math.floor(se.start/4),ee=Math.ceil(se.count/4),xe=O%R.width,Re=Math.floor(O/R.width),Be=ee,ue=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,xe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Re),t.texSubImage2D(i.TEXTURE_2D,0,xe,Re,Be,ue,oe,Ce,R.data)}U.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,H),t.pixelStorei(i.UNPACK_SKIP_PIXELS,W),t.pixelStorei(i.UNPACK_SKIP_ROWS,K)}}function ce(U,R,oe){let Ce=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(Ce=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(Ce=i.TEXTURE_3D);const te=Me(U,R),fe=R.source;t.bindTexture(Ce,U.__webglTexture,i.TEXTURE0+oe);const G=n.get(fe);if(fe.version!==G.__version||te===!0){if(t.activeTexture(i.TEXTURE0+oe),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){const ue=At.getPrimaries(At.workingColorSpace),ke=R.colorSpace===wi?null:At.getPrimaries(R.colorSpace),ze=R.colorSpace===wi||ue===ke?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze)}t.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment);let W=g(R.image,!1,s.maxTextureSize);W=$e(R,W);const K=r.convert(R.format,R.colorSpace),he=r.convert(R.type);let N=b(R.internalFormat,K,he,R.normalized,R.colorSpace,R.isVideoTexture);$(Ce,R);let se;const O=R.mipmaps,ee=R.isVideoTexture!==!0,xe=G.__version===void 0||te===!0,Re=fe.dataReady,Be=E(R,W);if(R.isDepthTexture)N=v(R.format===oi,R.type),xe&&(ee?t.texStorage2D(i.TEXTURE_2D,1,N,W.width,W.height):t.texImage2D(i.TEXTURE_2D,0,N,W.width,W.height,0,K,he,null));else if(R.isDataTexture)if(O.length>0){ee&&xe&&t.texStorage2D(i.TEXTURE_2D,Be,N,O[0].width,O[0].height);for(let ue=0,ke=O.length;ue<ke;ue++)se=O[ue],ee?Re&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,se.width,se.height,K,he,se.data):t.texImage2D(i.TEXTURE_2D,ue,N,se.width,se.height,0,K,he,se.data);R.generateMipmaps=!1}else ee?(xe&&t.texStorage2D(i.TEXTURE_2D,Be,N,W.width,W.height),Re&&De(R,W,K,he)):t.texImage2D(i.TEXTURE_2D,0,N,W.width,W.height,0,K,he,W.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){ee&&xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Be,N,O[0].width,O[0].height,W.depth);for(let ue=0,ke=O.length;ue<ke;ue++)if(se=O[ue],R.format!==Yn)if(K!==null)if(ee){if(Re)if(R.layerUpdates.size>0){const ze=Jc(se.width,se.height,R.format,R.type);for(const Ne of R.layerUpdates){const tt=se.data.subarray(Ne*ze/se.data.BYTES_PER_ELEMENT,(Ne+1)*ze/se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,Ne,se.width,se.height,1,K,tt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,se.width,se.height,W.depth,K,se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ue,N,se.width,se.height,W.depth,0,se.data,0,0);else ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ee?Re&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,se.width,se.height,W.depth,K,he,se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ue,N,se.width,se.height,W.depth,0,K,he,se.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{ee&&xe&&t.texStorage2D(i.TEXTURE_2D,Be,N,O[0].width,O[0].height);for(let ue=0,ke=O.length;ue<ke;ue++)se=O[ue],R.format!==Yn?K!==null?ee?Re&&t.compressedTexSubImage2D(i.TEXTURE_2D,ue,0,0,se.width,se.height,K,se.data):t.compressedTexImage2D(i.TEXTURE_2D,ue,N,se.width,se.height,0,se.data):ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ee?Re&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,se.width,se.height,K,he,se.data):t.texImage2D(i.TEXTURE_2D,ue,N,se.width,se.height,0,K,he,se.data)}else if(R.isDataArrayTexture)if(ee){if(xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Be,N,W.width,W.height,W.depth),Re)if(R.layerUpdates.size>0){const ue=Jc(W.width,W.height,R.format,R.type);for(const ke of R.layerUpdates){const ze=W.data.subarray(ke*ue/W.data.BYTES_PER_ELEMENT,(ke+1)*ue/W.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ke,W.width,W.height,1,K,he,ze)}R.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,W.width,W.height,W.depth,K,he,W.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,N,W.width,W.height,W.depth,0,K,he,W.data);else if(R.isData3DTexture)ee?(xe&&t.texStorage3D(i.TEXTURE_3D,Be,N,W.width,W.height,W.depth),Re&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,W.width,W.height,W.depth,K,he,W.data)):t.texImage3D(i.TEXTURE_3D,0,N,W.width,W.height,W.depth,0,K,he,W.data);else if(R.isFramebufferTexture){if(xe)if(ee)t.texStorage2D(i.TEXTURE_2D,Be,N,W.width,W.height);else{let ue=W.width,ke=W.height;for(let ze=0;ze<Be;ze++)t.texImage2D(i.TEXTURE_2D,ze,N,ue,ke,0,K,he,null),ue>>=1,ke>>=1}}else if(R.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){const ue=i.canvas;if(ue.getAttribute("content")!=="drawable"&&ue.setAttribute("content","drawable"),W.hasAttribute("drawable")||W.setAttribute("drawable",""),W.parentNode!==ue){ue.appendChild(W),h.add(R),ue.onpaint=tt=>{const ot=tt.changedElements;for(const Pt of h)ot.includes(Pt.image)&&(Pt.needsUpdate=!0)},ue.requestPaint();return}let ke;try{ke=ue.getElementImageDefaultSize(W)}catch(tt){if(tt.name!=="InvalidStateError")throw tt;ue.requestPaint();return}const ze=Math.ceil(ke.width),Ne=Math.ceil(ke.height);if(ze===0||Ne===0)return;(xe||U.__width!==ze||U.__height!==Ne)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,ze,Ne,0,i.RGBA,i.UNSIGNED_BYTE,null),U.__width=ze,U.__height=Ne),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,W,{width:ze,height:Ne}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(O.length>0){if(ee&&xe){const ue=je(O[0]);t.texStorage2D(i.TEXTURE_2D,Be,N,ue.width,ue.height)}for(let ue=0,ke=O.length;ue<ke;ue++)se=O[ue],ee?Re&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,K,he,se):t.texImage2D(i.TEXTURE_2D,ue,N,K,he,se);R.generateMipmaps=!1}else if(ee){if(xe){const ue=je(W);t.texStorage2D(i.TEXTURE_2D,Be,N,ue.width,ue.height)}Re&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,K,he,W)}else t.texImage2D(i.TEXTURE_2D,0,N,K,he,W);S(R)&&R.mipmapsAutoUpdate===!0&&M(Ce),G.__version=fe.version,R.onUpdate&&R.onUpdate(R)}U.__version=R.version}function Ie(U,R,oe){if(R.image.length!==6)return;const Ce=Me(U,R),te=R.source;t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+oe);const fe=n.get(te);if(te.version!==fe.__version||Ce===!0){t.activeTexture(i.TEXTURE0+oe);const G=At.getPrimaries(At.workingColorSpace),H=R.colorSpace===wi?null:At.getPrimaries(R.colorSpace),W=R.colorSpace===wi||G===H?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,W);const K=R.isCompressedTexture||R.image[0].isCompressedTexture,he=R.image[0]&&R.image[0].isDataTexture,N=[];for(let Ne=0;Ne<6;Ne++)!K&&!he?N[Ne]=g(R.image[Ne],!0,s.maxCubemapSize):N[Ne]=he?R.image[Ne].image:R.image[Ne],N[Ne]=$e(R,N[Ne]);const se=N[0],O=r.convert(R.format,R.colorSpace),ee=r.convert(R.type);let xe=b(R.internalFormat,O,ee,R.normalized,R.colorSpace);const Re=R.isVideoTexture!==!0,Be=fe.__version===void 0||Ce===!0,ue=te.dataReady;let ke=E(R,se);$(i.TEXTURE_CUBE_MAP,R);let ze;if(R.isDepthTexture){if(xe=v(R.format===oi,R.type),Be)if(Re)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,xe,se.width,se.height);else for(let Ne=0;Ne<6;Ne++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,xe,se.width,se.height,0,O,ee,null)}else if(K){Re&&Be&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ke,xe,se.width,se.height);for(let Ne=0;Ne<6;Ne++){ze=N[Ne].mipmaps;for(let tt=0;tt<ze.length;tt++){const ot=ze[tt];R.format!==Yn?O!==null?Re?ue&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,tt,0,0,ot.width,ot.height,O,ot.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,tt,xe,ot.width,ot.height,0,ot.data):ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Re?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,tt,0,0,ot.width,ot.height,O,ee,ot.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,tt,xe,ot.width,ot.height,0,O,ee,ot.data)}}}else{if(ze=R.mipmaps,Re&&Be){ze.length>0&&ke++;const Ne=je(N[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ke,xe,Ne.width,Ne.height)}for(let Ne=0;Ne<6;Ne++)if(he){Re?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,N[Ne].width,N[Ne].height,O,ee,N[Ne].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,xe,N[Ne].width,N[Ne].height,0,O,ee,N[Ne].data);for(let tt=0;tt<ze.length;tt++){const Pt=ze[tt].image[Ne].image;Re?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,tt+1,0,0,Pt.width,Pt.height,O,ee,Pt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,tt+1,xe,Pt.width,Pt.height,0,O,ee,Pt.data)}}else{Re?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,O,ee,N[Ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,xe,O,ee,N[Ne]);for(let tt=0;tt<ze.length;tt++){const ot=ze[tt];Re?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,tt+1,0,0,O,ee,ot.image[Ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,tt+1,xe,O,ee,ot.image[Ne])}}}S(R)&&R.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),fe.__version=te.version,R.onUpdate&&R.onUpdate(R)}U.__version=R.version}function Se(U,R,oe,Ce,te,fe){const G=r.convert(oe.format,oe.colorSpace),H=r.convert(oe.type),W=b(oe.internalFormat,G,H,oe.normalized,oe.colorSpace),K=n.get(R),he=n.get(oe);if(he.__renderTarget=R,!K.__hasExternalTextures){const N=Math.max(1,R.width>>fe),se=Math.max(1,R.height>>fe);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?t.texImage3D(te,fe,W,N,se,R.depth,0,G,H,null):t.texImage2D(te,fe,W,N,se,0,G,H,null)}t.bindFramebuffer(i.FRAMEBUFFER,U),Le(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ce,te,he.__webglTexture,0,Oe(R)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Ce,te,he.__webglTexture,fe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ue(U,R,oe){if(i.bindRenderbuffer(i.RENDERBUFFER,U),R.depthBuffer){const Ce=R.depthTexture,te=Ce&&Ce.isDepthTexture?Ce.type:null,fe=v(R.stencilBuffer,te),G=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Le(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Oe(R),fe,R.width,R.height):oe?i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe(R),fe,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,fe,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,G,i.RENDERBUFFER,U)}else{const Ce=R.textures;for(let te=0;te<Ce.length;te++){const fe=Ce[te],G=r.convert(fe.format,fe.colorSpace),H=r.convert(fe.type),W=b(fe.internalFormat,G,H,fe.normalized,fe.colorSpace);Le(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Oe(R),W,R.width,R.height):oe?i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe(R),W,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,W,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Fe(U,R,oe){const Ce=R.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,U),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const te=n.get(R.depthTexture);te.__renderTarget=R;const fe=Ce?R.depthTexture.image[0]:R.depthTexture.image;(!te.__webglTexture||fe.width!==R.width||fe.height!==R.height)&&(fe.width=R.width,fe.height=R.height,R.depthTexture.needsUpdate=!0),Ce?j(R.depthTexture,0):le(R.depthTexture,0);const G=te.__webglTexture,H=Oe(R),W=Ce?i.TEXTURE_CUBE_MAP_POSITIVE_X+oe:i.TEXTURE_2D,K=R.depthTexture.format===oi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(R.depthTexture.format===di)Le(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,W,G,0,H):i.framebufferTexture2D(i.FRAMEBUFFER,K,W,G,0);else if(R.depthTexture.format===oi)Le(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,W,G,0,H):i.framebufferTexture2D(i.FRAMEBUFFER,K,W,G,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ge(U){const R=n.get(U),oe=U.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==U.depthTexture){const Ce=U.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),Ce){const te=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,Ce.removeEventListener("dispose",te)};Ce.addEventListener("dispose",te),R.__depthDisposeCallback=te}R.__boundDepthTexture=Ce}if(U.depthTexture&&!R.__autoAllocateDepthBuffer)if(oe)for(let Ce=0;Ce<6;Ce++)Fe(R.__webglFramebuffer[Ce],U,Ce);else U.texture.mipmaps.length>0?Fe(R.__webglFramebuffer[0],U,0):Fe(R.__webglFramebuffer,U,0);else if(oe){R.__webglDepthbuffer=[];for(let Ce=0;Ce<6;Ce++)if(t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[Ce]),R.__webglDepthbuffer[Ce]===void 0)R.__webglDepthbuffer[Ce]=i.createRenderbuffer(),Ue(R.__webglDepthbuffer[Ce],U,!1);else{const te=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=R.__webglDepthbuffer[Ce];i.bindRenderbuffer(i.RENDERBUFFER,fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,fe)}}else if(U.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),Ue(R.__webglDepthbuffer,U,!1);else{const te=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,fe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function re(U,R,oe){const Ce=n.get(U);R!==void 0&&Se(Ce.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),oe!==void 0&&ge(U)}function Ae(U){const R=U.texture,oe=n.get(U),Ce=n.get(R);U.addEventListener("dispose",T),D(U);const te=U.textures,fe=U.isWebGLCubeRenderTarget===!0,G=te.length>1;if(G||(Ce.__webglTexture===void 0&&(Ce.__webglTexture=i.createTexture()),Ce.__version=R.version,o.memory.textures++),fe){oe.__webglFramebuffer=[];for(let H=0;H<6;H++)if(R.mipmaps.length>0){oe.__webglFramebuffer[H]=[];for(let W=0;W<R.mipmaps.length;W++)oe.__webglFramebuffer[H][W]=i.createFramebuffer()}else oe.__webglFramebuffer[H]=i.createFramebuffer()}else{if(R.mipmaps.length>0){oe.__webglFramebuffer=[];for(let H=0;H<R.mipmaps.length;H++)oe.__webglFramebuffer[H]=i.createFramebuffer()}else oe.__webglFramebuffer=i.createFramebuffer();if(G)for(let H=0,W=te.length;H<W;H++){const K=n.get(te[H]);K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture(),o.memory.textures++)}if(U.samples>0&&Le(U)===!1){oe.__webglMultisampledFramebuffer=i.createFramebuffer(),oe.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglMultisampledFramebuffer);for(let H=0;H<te.length;H++){const W=te[H];oe.__webglColorRenderbuffer[H]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,oe.__webglColorRenderbuffer[H]);const K=r.convert(W.format,W.colorSpace),he=r.convert(W.type),N=b(W.internalFormat,K,he,W.normalized,W.colorSpace,U.isXRRenderTarget===!0),se=Oe(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,se,N,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+H,i.RENDERBUFFER,oe.__webglColorRenderbuffer[H])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(oe.__webglDepthRenderbuffer=i.createRenderbuffer(),Ue(oe.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(fe){t.bindTexture(i.TEXTURE_CUBE_MAP,Ce.__webglTexture),$(i.TEXTURE_CUBE_MAP,R);for(let H=0;H<6;H++)if(R.mipmaps.length>0)for(let W=0;W<R.mipmaps.length;W++)Se(oe.__webglFramebuffer[H][W],U,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+H,W);else Se(oe.__webglFramebuffer[H],U,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+H,0);S(R)?M(i.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}else if(G){for(let H=0,W=te.length;H<W;H++){const K=te[H],he=n.get(K);let N=i.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(N=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(N,he.__webglTexture),$(N,K),Se(oe.__webglFramebuffer,U,K,i.COLOR_ATTACHMENT0+H,N,0),S(K)&&M(N)}t.unbindTexture()}else{let H=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(H=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(H,Ce.__webglTexture),$(H,R),R.mipmaps.length>0)for(let W=0;W<R.mipmaps.length;W++)Se(oe.__webglFramebuffer[W],U,R,i.COLOR_ATTACHMENT0,H,W);else Se(oe.__webglFramebuffer,U,R,i.COLOR_ATTACHMENT0,H,0);S(R)?M(H):R.mipmaps.length>0&&i.texParameteri(H,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}U.depthBuffer&&ge(U)}function B(U){const R=U.textures;for(let oe=0,Ce=R.length;oe<Ce;oe++){const te=R[oe];if(S(te)&&te.mipmapsAutoUpdate===!0){const fe=w(U),G=n.get(te).__webglTexture;t.bindTexture(fe,G),M(fe),t.unbindTexture()}}}const qe=[];function Ge(U){if(U.samples>0){if(Le(U)===!1){const R=U.textures,oe=U.width,Ce=U.height;let te=i.COLOR_BUFFER_BIT;const fe=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,G=n.get(U),H=R.length>1;if(H)for(let K=0;K<R.length;K++)t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,G.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,G.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,G.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,G.__webglFramebuffer);for(let K=0;K<R.length;K++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),H){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,G.__webglColorRenderbuffer[K]);const he=n.get(R[K]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,he,0)}i.blitFramebuffer(0,0,oe,Ce,0,0,oe,Ce,te,i.NEAREST),c===!0&&(qe.length=0,qe.push(i.COLOR_ATTACHMENT0+K),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&qe.push(fe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,qe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),H)for(let K=0;K<R.length;K++){t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,G.__webglColorRenderbuffer[K]);const he=n.get(R[K]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,G.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.TEXTURE_2D,he,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,G.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&c){const R=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function Oe(U){return Math.min(s.maxSamples,U.samples)}function Le(U){const R=n.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function at(U){const R=o.render.frame;f.get(U)!==R&&(f.set(U,R),U.update())}function $e(U,R){const oe=U.colorSpace,Ce=U.format,te=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||oe!==wo&&oe!==wi&&(At.getTransfer(oe)===It?(Ce!==Yn||te!==yn)&&ct("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Tt("WebGLTextures: Unsupported texture color space:",oe)),R}function je(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(l.width=U.naturalWidth||U.width,l.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(l.width=U.displayWidth,l.height=U.displayHeight):(l.width=U.width,l.height=U.height),l}this.allocateTextureUnit=we,this.resetTextureUnits=Y,this.getTextureUnits=de,this.setTextureUnits=ye,this.setTexture2D=le,this.setTexture2DArray=Te,this.setTexture3D=Q,this.setTextureCube=j,this.rebindTextures=re,this.setupRenderTarget=Ae,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=Ge,this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=Le,this.dispose=k}function s_(i,e){function t(n,s=wi){let r;const o=At.getTransfer(s);if(n===yn)return i.UNSIGNED_BYTE;if(n===Tl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Rl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===qf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Yf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Wf)return i.BYTE;if(n===Xf)return i.SHORT;if(n===vr)return i.UNSIGNED_SHORT;if(n===Al)return i.INT;if(n===Kn)return i.UNSIGNED_INT;if(n===Sn)return i.FLOAT;if(n===Zn)return i.HALF_FLOAT;if(n===Kf)return i.ALPHA;if(n===Zf)return i.RGB;if(n===Yn)return i.RGBA;if(n===di)return i.DEPTH_COMPONENT;if(n===oi)return i.DEPTH_STENCIL;if(n===Cl)return i.RED;if(n===Pl)return i.RED_INTEGER;if(n===Ki)return i.RG;if(n===Ll)return i.RG_INTEGER;if(n===Dl)return i.RGBA_INTEGER;if(n===ho||n===po||n===mo||n===go)if(o===It)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ho)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ho)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===mo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===go)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ba||n===ka||n===za||n===Ga)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ba)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ka)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===za)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ga)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ha||n===Va||n===Wa||n===Xa||n===qa||n===yo||n===Ya)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ha||n===Va)return o===It?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Wa)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Xa)return r.COMPRESSED_R11_EAC;if(n===qa)return r.COMPRESSED_SIGNED_R11_EAC;if(n===yo)return r.COMPRESSED_RG11_EAC;if(n===Ya)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ka||n===Za||n===Ja||n===$a||n===Qa||n===ja||n===el||n===tl||n===nl||n===il||n===sl||n===rl||n===ol||n===al)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ka)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Za)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ja)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$a)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Qa)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ja)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===el)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===tl)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===nl)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===il)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===sl)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===rl)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ol)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===al)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ll||n===cl||n===fl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ll)return o===It?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===cl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===fl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ul||n===hl||n===So||n===dl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ul)return r.COMPRESSED_RED_RGTC1_EXT;if(n===hl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===So)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===dl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Rs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const r_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,o_=`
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

}`;class a_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new uu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new zn({vertexShader:r_,fragmentShader:o_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pt(new Ai(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class l_ extends Ji{constructor(e,t){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,f=null,h=null,m=null,d=null,x=null;const y=typeof XRWebGLBinding<"u",p=new a_,u={},g=t.getContextAttributes();let S=null,M=null;const w=[],b=[],v=new Xe;let E=null,D=null;const A=new dn;A.viewport=new Ot;const I=new dn;I.viewport=new Ot;const T=[A,I],C=new gp;let z=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let le=w[ie];return le===void 0&&(le=new Zo,w[ie]=le),le.getTargetRaySpace()},this.getControllerGrip=function(ie){let le=w[ie];return le===void 0&&(le=new Zo,w[ie]=le),le.getGripSpace()},this.getHand=function(ie){let le=w[ie];return le===void 0&&(le=new Zo,w[ie]=le),le.getHandSpace()};function F(ie){const le=b.indexOf(ie.inputSource);if(le===-1)return;const Te=w[le];Te!==void 0&&(Te.update(ie.inputSource,ie.frame,l||o),Te.dispatchEvent({type:ie.type,data:ie.inputSource}))}function V(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",X);for(let ie=0;ie<w.length;ie++){const le=b[ie];le!==null&&(b[ie]=null,w[ie].disconnect(le))}z=null,k=null,p.reset();for(const ie in u)delete u[ie];if(e.setRenderTarget(S),d=null,m=null,h=null,s=null,M=null,we.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(v.width,v.height,!1),D!==null){const ie=D.camera;ie.fov=D.fov,ie.zoom=D.zoom,ie.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ie){r=ie,n.isPresenting===!0&&ct("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){a=ie,n.isPresenting===!0&&ct("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(ie){l=ie},this.getBaseLayer=function(){return m!==null?m:d},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(ie){if(s=ie,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",V),s.addEventListener("inputsourceschange",X),g.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(v),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Te=null,Q=null,j=null;g.depth&&(j=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Te=g.stencil?oi:di,Q=g.stencil?Rs:Kn);const J={colorFormat:t.RGBA8,depthFormat:j,scaleFactor:r};h=this.getBinding(),m=h.createProjectionLayer(J),s.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),M=new Bn(m.textureWidth,m.textureHeight,{format:Yn,type:yn,depthTexture:new Ps(m.textureWidth,m.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,Te),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{const Te={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Te),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Bn(d.framebufferWidth,d.framebufferHeight,{format:Yn,type:yn,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),we.setContext(s),we.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function X(ie){for(let le=0;le<ie.removed.length;le++){const Te=ie.removed[le],Q=b.indexOf(Te);Q>=0&&(b[Q]=null,w[Q].disconnect(Te))}for(let le=0;le<ie.added.length;le++){const Te=ie.added[le];let Q=b.indexOf(Te);if(Q===-1){for(let J=0;J<w.length;J++)if(J>=b.length){b.push(Te),Q=J;break}else if(b[J]===null){b[J]=Te,Q=J;break}if(Q===-1)break}const j=w[Q];j&&j.connect(Te)}}function P(ie,le){le===null?ie.matrixWorld.copy(ie.matrix):ie.matrixWorld.multiplyMatrices(le.matrixWorld,ie.matrix),ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(s===null)return;let le=ie.near,Te=ie.far;p.texture!==null&&(p.depthNear>0&&(le=p.depthNear),p.depthFar>0&&(Te=p.depthFar)),C.near=I.near=A.near=le,C.far=I.far=A.far=Te,(z!==C.near||k!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),z=C.near,k=C.far),C.layers.mask=ie.layers.mask|6,A.layers.mask=C.layers.mask&-5,I.layers.mask=C.layers.mask&-3;const Q=ie.parent,j=C.cameras;P(C,Q);for(let J=0;J<j.length;J++)P(j[J],Q);C.projectionMatrix.copy(A.projectionMatrix),C.projectionMatrixInverse.copy(A.projectionMatrixInverse),D===null&&ie.isPerspectiveCamera&&(D={camera:ie,fov:ie.fov,zoom:ie.zoom}),Y(ie,C,Q)};function Y(ie,le,Te){Te===null?ie.matrix.copy(le.matrixWorld):(ie.matrix.copy(Te.matrixWorld),ie.matrix.invert(),ie.matrix.multiply(le.matrixWorld)),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.updateMatrixWorld(!0),ie.projectionMatrix.copy(le.projectionMatrix),ie.projectionMatrixInverse.copy(le.projectionMatrixInverse),ie.isPerspectiveCamera&&(ie.fov=Sr*2*Math.atan(1/ie.projectionMatrix.elements[5]),ie.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(m===null&&d===null))return c},this.setFoveation=function(ie){c=ie,m!==null&&(m.fixedFoveation=ie),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ie)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(C)},this.getCameraTexture=function(ie){return u[ie]};let de=null;function ye(ie,le){if(f=le.getViewerPose(l||o),x=le,f!==null){const Te=f.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let Q=!1;Te.length!==C.cameras.length&&(C.cameras.length=0,Q=!0);for(let q=0;q<Te.length;q++){const $=Te[q];let Me=null;if(d!==null)Me=d.getViewport($);else{const De=h.getViewSubImage(m,$);Me=De.viewport,q===0&&(e.setRenderTargetTextures(M,De.colorTexture,De.depthStencilTexture),e.setRenderTarget(M))}let Ee=T[q];Ee===void 0&&(Ee=new dn,Ee.layers.enable(q),Ee.viewport=new Ot,T[q]=Ee),Ee.matrix.fromArray($.transform.matrix),Ee.matrix.decompose(Ee.position,Ee.quaternion,Ee.scale),Ee.projectionMatrix.fromArray($.projectionMatrix),Ee.projectionMatrixInverse.copy(Ee.projectionMatrix).invert(),Ee.viewport.set(Me.x,Me.y,Me.width,Me.height),q===0&&(C.matrix.copy(Ee.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Q===!0&&C.cameras.push(Ee)}const j=s.enabledFeatures;if(j&&j.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){h=n.getBinding();const q=h.getDepthInformation(Te[0]);q&&q.isValid&&q.texture&&p.init(q,s.renderState)}if(j&&j.includes("camera-access")&&y){e.state.unbindTexture(),h=n.getBinding();for(let q=0;q<Te.length;q++){const $=Te[q].camera;if($){let Me=u[$];Me||(Me=new uu,u[$]=Me);const Ee=h.getCameraImage($);Me.sourceTexture=Ee}}}}for(let Te=0;Te<w.length;Te++){const Q=b[Te],j=w[Te];Q!==null&&j!==void 0&&j.update(Q,le,l||o)}de&&de(ie,le),le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:le}),x=null}const we=new vu;we.setAnimationLoop(ye),this.setAnimationLoop=function(ie){de=ie},this.dispose=function(){}}}const c_=new Ct,Pu=new ht;Pu.set(-1,0,0,0,1,0,0,0,1);function f_(i,e){function t(p,u){p.matrixAutoUpdate===!0&&p.updateMatrix(),u.value.copy(p.matrix)}function n(p,u){u.color.getRGB(p.fogColor.value,mu(i)),u.isFog?(p.fogNear.value=u.near,p.fogFar.value=u.far):u.isFogExp2&&(p.fogDensity.value=u.density)}function s(p,u,g,S,M){u.isNodeMaterial?u.uniformsNeedUpdate=!1:u.isMeshBasicMaterial?r(p,u):u.isMeshLambertMaterial?(r(p,u),u.envMap&&(p.envMapIntensity.value=u.envMapIntensity)):u.isMeshToonMaterial?(r(p,u),h(p,u)):u.isMeshPhongMaterial?(r(p,u),f(p,u),u.envMap&&(p.envMapIntensity.value=u.envMapIntensity)):u.isMeshStandardMaterial?(r(p,u),m(p,u),u.isMeshPhysicalMaterial&&d(p,u,M)):u.isMeshMatcapMaterial?(r(p,u),x(p,u)):u.isMeshDepthMaterial?r(p,u):u.isMeshDistanceMaterial?(r(p,u),y(p,u)):u.isMeshNormalMaterial?r(p,u):u.isLineBasicMaterial?(o(p,u),u.isLineDashedMaterial&&a(p,u)):u.isPointsMaterial?c(p,u,g,S):u.isSpriteMaterial?l(p,u):u.isShadowMaterial?(p.color.value.copy(u.color),p.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(p,u){p.opacity.value=u.opacity,u.color&&p.diffuse.value.copy(u.color),u.emissive&&p.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(p.map.value=u.map,t(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,t(u.alphaMap,p.alphaMapTransform)),u.bumpMap&&(p.bumpMap.value=u.bumpMap,t(u.bumpMap,p.bumpMapTransform),p.bumpScale.value=u.bumpScale,u.side===mn&&(p.bumpScale.value*=-1)),u.normalMap&&(p.normalMap.value=u.normalMap,t(u.normalMap,p.normalMapTransform),p.normalScale.value.copy(u.normalScale),u.side===mn&&p.normalScale.value.negate()),u.displacementMap&&(p.displacementMap.value=u.displacementMap,t(u.displacementMap,p.displacementMapTransform),p.displacementScale.value=u.displacementScale,p.displacementBias.value=u.displacementBias),u.emissiveMap&&(p.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,p.emissiveMapTransform)),u.specularMap&&(p.specularMap.value=u.specularMap,t(u.specularMap,p.specularMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest);const g=e.get(u),S=g.envMap,M=g.envMapRotation;S&&(p.envMap.value=S,p.envMapRotation.value.setFromMatrix4(c_.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Pu),p.reflectivity.value=u.reflectivity,p.ior.value=u.ior,p.refractionRatio.value=u.refractionRatio),u.lightMap&&(p.lightMap.value=u.lightMap,p.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,p.lightMapTransform)),u.aoMap&&(p.aoMap.value=u.aoMap,p.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,p.aoMapTransform))}function o(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,u.map&&(p.map.value=u.map,t(u.map,p.mapTransform))}function a(p,u){p.dashSize.value=u.dashSize,p.totalSize.value=u.dashSize+u.gapSize,p.scale.value=u.scale}function c(p,u,g,S){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.size.value=u.size*g,p.scale.value=S*.5,u.map&&(p.map.value=u.map,t(u.map,p.uvTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,t(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function l(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.rotation.value=u.rotation,u.map&&(p.map.value=u.map,t(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,t(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function f(p,u){p.specular.value.copy(u.specular),p.shininess.value=Math.max(u.shininess,1e-4)}function h(p,u){u.gradientMap&&(p.gradientMap.value=u.gradientMap)}function m(p,u){p.metalness.value=u.metalness,u.metalnessMap&&(p.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,p.metalnessMapTransform)),p.roughness.value=u.roughness,u.roughnessMap&&(p.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,p.roughnessMapTransform)),u.envMap&&(p.envMapIntensity.value=u.envMapIntensity)}function d(p,u,g){p.ior.value=u.ior,u.diffuseRoughness>0&&(p.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=u.diffuseRoughnessMap,t(u.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),u.sheen>0&&(p.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),p.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(p.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,p.sheenColorMapTransform)),u.sheenRoughnessMap&&(p.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,p.sheenRoughnessMapTransform))),u.clearcoat>0&&(p.clearcoat.value=u.clearcoat,p.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(p.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,p.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(p.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===mn&&p.clearcoatNormalScale.value.negate())),u.dispersion>0&&(p.dispersion.value=u.dispersion),u.retroreflectivity>0&&(p.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(p.iridescence.value=u.iridescence,p.iridescenceIOR.value=u.iridescenceIOR,p.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap&&(p.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,p.iridescenceMapTransform)),u.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),u.transmission>0&&(p.transmission.value=u.transmission,p.transmissionSamplerMap.value=g.texture,p.transmissionSamplerSize.value.set(g.width,g.height),u.transmissionMap&&(p.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,p.transmissionMapTransform)),p.thickness.value=u.thickness,u.thicknessMap&&(p.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=u.attenuationDistance,p.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(p.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(p.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=u.specularIntensity,p.specularColor.value.copy(u.specularColor),u.specularColorMap&&(p.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,p.specularColorMapTransform)),u.specularIntensityMap&&(p.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,u){u.matcap&&(p.matcap.value=u.matcap)}function y(p,u){const g=e.get(u).light;p.referencePosition.value.setFromMatrixPosition(g.matrixWorld),p.nearDistance.value=g.shadow.camera.near,p.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function u_(i,e,t,n){let s={},r={};function o(g,S){const M=S.program;n.uniformBlockBinding(g,M,s[g.id])}function a(g,S){let M=s[g.id];M===void 0&&(x(g),M=c(g),s[g.id]=M,g.addEventListener("dispose",p));const w=S.program;n.updateUBOMapping(g,w);const b=e.render.frame;r[g.id]!==b&&(l(g),r[g.id]=b)}function c(g){const S=i.createBuffer(),M=g.__size,w=g.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,M,w),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function l(g){const S=s[g.id],M=g.uniforms,w=g.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let b=0,v=M.length;b<v;b++){const E=M[b];if(Array.isArray(E))for(let D=0,A=E.length;D<A;D++)f(E[D],b,D,w);else f(E,b,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(g,S,M,w){if(m(g,S,M,w)===!0){const b=g.__offset,v=g.value;if(Array.isArray(v)){let E=0;for(let D=0;D<v.length;D++){const A=v[D],I=y(A,!0);h(A,g.__data,E),E+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else h(v,g.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,g.__data)}}function h(g,S,M){typeof g=="number"||typeof g=="boolean"?S[M]=g:g.isMatrix3?(S[M]=g.elements[0],S[M+1]=g.elements[1],S[M+2]=g.elements[2],S[M+3]=0,S[M+4]=g.elements[3],S[M+5]=g.elements[4],S[M+6]=g.elements[5],S[M+7]=0,S[M+8]=g.elements[6],S[M+9]=g.elements[7],S[M+10]=g.elements[8],S[M+11]=0):ArrayBuffer.isView(g)?S.set(g.subarray(0,S.length-M),M):g.toArray(S,M)}function m(g,S,M,w){const b=g.value,v=S+"_"+M;if(Array.isArray(b)){w[v]===void 0&&(w[v]=[]);const E=w[v];let D=!1;for(let A=0;A<b.length;A++)d(b[A],E,A)===!0&&(D=!0);return D}return d(b,w,v)}function d(g,S,M){if(S[M]===void 0)return typeof g=="number"||typeof g=="boolean"?S[M]=g:ArrayBuffer.isView(g)?S[M]=g.slice():S[M]=g.clone(),!0;{const w=S[M];if(typeof g=="number"||typeof g=="boolean"){if(w!==g)return S[M]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(w.equals(g)===!1)return w.copy(g),!0}}return!1}function x(g){const S=g.uniforms;let M=0;const w=16;for(let v=0,E=S.length;v<E;v++){const D=Array.isArray(S[v])?S[v]:[S[v]];for(let A=0,I=D.length;A<I;A++){const T=D[A],C=Array.isArray(T.value)?T.value:[T.value],z=Array.isArray(S[v])||Array.isArray(T.value);let k=M;for(let V=0,X=C.length;V<X;V++){const P=C[V],Y=y(P,z),de=M%w,ye=de%Y.boundary,we=de+ye;M+=ye,we!==0&&w-we<Y.storage&&(M+=w-we),V===0&&(k=M),M+=Y.storage}const F=T.type==="int"?Int32Array:T.type==="uint"?Uint32Array:Float32Array;T.__data=new F((M-k)/Float32Array.BYTES_PER_ELEMENT),T.__offset=k}}const b=M%w;return b>0&&(M+=w-b),g.__size=M,g.__cache={},this}function y(g,S){const M={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(M.boundary=4,M.storage=4):g.isVector2?(M.boundary=8,M.storage=8):g.isVector3||g.isColor?(M.boundary=16,M.storage=12):g.isVector4?(M.boundary=16,M.storage=16):g.isMatrix3?(M.boundary=16,M.storage=48):g.isMatrix4?(M.boundary=16,M.storage=64):g.isTexture?ct("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(g)?(M.boundary=16,M.storage=g.byteLength):ct("WebGLRenderer: Unsupported uniform value type.",g),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(g){const S=g.target;S.removeEventListener("dispose",p),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function u(){for(const g in s)i.deleteBuffer(s[g]);s={},r={}}return{bind:o,update:a,dispose:u}}const h_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Vn=null;function d_(){return Vn===null&&(Vn=new au(h_,16,16,Ki,Zn),Vn.name="DFG_LUT",Vn.minFilter=xn,Vn.magFilter=xn,Vn.wrapS=ci,Vn.wrapT=ci,Vn.generateMipmaps=!1,Vn.needsUpdate=!0),Vn}class p_{constructor(e={}){const{canvas:t=$h(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:m=!1,outputBufferType:d=yn}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=o;const y=d,p=new Set([Dl,Ll,Pl]),u=new Set([yn,Kn,vr,Rs,Tl,Rl]),g=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]};let w=null,b=null;const v=[],E=[];let D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let I=!1,T=null,C=null,z=null,k=null;this._outputColorSpace=Mn;let F=0,V=0,X=null,P=-1,Y=null;const de=new Ot,ye=new Ot;let we=null;const ie=new it(0);let le=0,Te=t.width,Q=t.height,j=1,J=null,ve=null;const q=new Ot(0,0,Te,Q),$=new Ot(0,0,Te,Q);let Me=!1;const Ee=new br,De=new kl;let ce=!1,Ie=!1;const Se=new Ct,Ue=new Z,Fe=new Ot,ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let re=!1;function Ae(){return X===null?j:1}let B=n;function qe(L,ne){return t.getContext(L,ne)}let Ge,Oe,Le,at,$e,je,U,R,oe,Ce,te,fe,G,H,W,K,he,N,se,O,ee,xe,Re;try{const L={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${wl}`),t.addEventListener("webglcontextlost",ke,!1),t.addEventListener("webglcontextrestored",ze,!1),t.addEventListener("webglcontextcreationerror",Ne,!1),B===null){const ne="webgl2";if(B=qe(ne,L),B===null)throw qe(ne)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Be()}catch(L){throw t.removeEventListener("webglcontextlost",ke,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),Tt("WebGLRenderer: "+L.message),L}function Be(){Ge=new xg(B),Ge.init(),ee=new s_(B,Ge),Oe=new og(B,Ge,e,ee),Le=new n_(B,Ge),Oe.reversedDepthBuffer&&m&&Le.buffers.depth.setReversed(!0),C=B.createFramebuffer(),z=B.createFramebuffer(),k=B.createFramebuffer(),at=new Mg(B),$e=new Hx,je=new i_(B,Ge,Le,$e,Oe,ee,at),U=new gg(A),R=new _p(B),xe=new sg(B,R),oe=new _g(B,R,at,xe),Ce=new Sg(B,oe,R,xe,at),N=new yg(B,Oe,je),W=new ag($e),te=new Gx(A,U,Ge,Oe,xe,W),fe=new f_(A,$e),G=new Wx,H=new Jx(Ge),he=new ig(A,U,Le,Ce,x,c),K=new t_(A,Ce,Oe),Re=new u_(B,at,Oe,Le),se=new rg(B,Ge,at),O=new vg(B,Ge,at),at.programs=te.programs,A.capabilities=Oe,A.extensions=Ge,A.properties=$e,A.renderLists=G,A.shadowMap=K,A.state=Le,A.info=at}y!==yn&&(D=new wg(y,t.width,t.height,a,s,r));const ue=new l_(A,B);this.xr=ue,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const L=Ge.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){const L=Ge.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(L){L===void 0||L===j||(j=L,this.setSize(Te,Q,!1))},this.getSize=function(L){return L.set(Te,Q)},this.setSize=function(L,ne,ae=!0){if(ue.isPresenting){ct("WebGLRenderer: Can't change size while VR device is presenting.");return}Te=L,Q=ne,t.width=Math.floor(L*j),t.height=Math.floor(ne*j),ae===!0&&(t.style.width=L+"px",t.style.height=ne+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,L,ne)},this.getDrawingBufferSize=function(L){return L.set(Te*j,Q*j).floor()},this.setDrawingBufferSize=function(L,ne,ae){Te=L,Q=ne,j=ae,t.width=Math.floor(L*ae),t.height=Math.floor(ne*ae),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,L,ne)},this.setEffects=function(L){if(y===yn){Tt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let ne=0;ne<L.length;ne++)if(L[ne].isOutputPass===!0){ct("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(de)},this.getViewport=function(L){return L.copy(q)},this.setViewport=function(L,ne,ae,me){L.isVector4?q.set(L.x,L.y,L.z,L.w):q.set(L,ne,ae,me),Le.viewport(de.copy(q).multiplyScalar(Ae()).round())},this.getScissor=function(L){return L.copy($)},this.setScissor=function(L,ne,ae,me){L.isVector4?$.set(L.x,L.y,L.z,L.w):$.set(L,ne,ae,me),Le.scissor(ye.copy($).multiplyScalar(Ae()).round())},this.getScissorTest=function(){return Me},this.setScissorTest=function(L){Le.setScissorTest(Me=L)},this.setOpaqueSort=function(L){J=L},this.setTransparentSort=function(L){ve=L},this.getClearColor=function(L){return L.copy(he.getClearColor())},this.setClearColor=function(){he.setClearColor(...arguments)},this.getClearAlpha=function(){return he.getClearAlpha()},this.setClearAlpha=function(){he.setClearAlpha(...arguments)},this.clear=function(L=!0,ne=!0,ae=!0){let me=0;if(L){let _e=!1;if(X!==null){const He=X.texture.format;_e=p.has(He)}if(_e){const He=X.texture.type,Qe=u.has(He),Ve=he.getClearColor(),Ye=he.getClearAlpha(),st=Ve.r,pe=Ve.g,be=Ve.b;Qe?(g[0]=st,g[1]=pe,g[2]=be,g[3]=Ye,B.clearBufferuiv(B.COLOR,0,g)):(S[0]=st,S[1]=pe,S[2]=be,S[3]=Ye,B.clearBufferiv(B.COLOR,0,S))}else me|=B.COLOR_BUFFER_BIT}ne&&(me|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ae&&(me|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),me!==0&&B.clear(me)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),T=L},this.dispose=function(){t.removeEventListener("webglcontextlost",ke,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),D!==null&&D.dispose(),he.dispose(),G.dispose(),H.dispose(),je.dispose(),$e.dispose(),U.dispose(),Ce.dispose(),oe.dispose(),xe.dispose(),Re.dispose(),te.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",Wt),ue.removeEventListener("sessionend",Kt),ft.stop()};function ke(L){L.preventDefault(),Ao("WebGLRenderer: Context Lost."),I=!0}function ze(){Ao("WebGLRenderer: Context Restored."),I=!1;const L=at.autoReset,ne=K.enabled,ae=K.autoUpdate,me=K.needsUpdate,_e=K.type;Be(),at.autoReset=L,K.enabled=ne,K.autoUpdate=ae,K.needsUpdate=me,K.type=_e}function Ne(L){Tt("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function tt(L){const ne=L.target;ne.removeEventListener("dispose",tt),ot(ne)}function ot(L){Pt(L),$e.remove(L)}function Pt(L){const ne=$e.get(L).programs;ne!==void 0&&(ne.forEach(function(ae){te.releaseProgram(ae)}),(L.isShaderMaterial||L.isNodeMaterial)&&te.releaseShaderCache(L))}this.renderBufferDirect=function(L,ne,ae,me,_e,He){ne===null&&(ne=ge);const Qe=_e.isMesh&&_e.matrixWorld.determinantAffine()<0,Ve=xi(L,ne,ae,me,_e);Le.setMaterial(me,Qe);let Ye=ae.index,st=1;if(me.wireframe===!0){if(Ye=oe.getWireframeAttribute(ae),Ye===void 0)return;st=2}const pe=ae.drawRange,be=ae.attributes.position;let Pe=pe.start*st,We=(pe.start+pe.count)*st;He!==null&&(Pe=Math.max(Pe,He.start*st),We=Math.min(We,(He.start+He.count)*st)),Ye!==null?(Pe=Math.max(Pe,0),We=Math.min(We,Ye.count)):be!=null&&(Pe=Math.max(Pe,0),We=Math.min(We,be.count));const Ze=We-Pe;if(Ze<0||Ze===1/0)return;xe.setup(_e,me,Ve,ae,Ye);let nt,lt=se;if(Ye!==null&&(nt=R.get(Ye),lt=O,lt.setIndex(nt)),_e.isMesh)me.wireframe===!0?(Le.setLineWidth(me.wireframeLinewidth*Ae()),lt.setMode(B.LINES)):lt.setMode(B.TRIANGLES);else if(_e.isLine){let Lt=me.linewidth;Lt===void 0&&(Lt=1),Le.setLineWidth(Lt*Ae()),_e.isLineSegments?lt.setMode(B.LINES):_e.isLineLoop?lt.setMode(B.LINE_LOOP):lt.setMode(B.LINE_STRIP)}else _e.isPoints?lt.setMode(B.POINTS):_e.isSprite&&lt.setMode(B.TRIANGLES);if(_e.isBatchedMesh)if(Ge.get("WEBGL_multi_draw"))lt.renderMultiDraw(_e._multiDrawStarts,_e._multiDrawCounts,_e._multiDrawCount);else{const Lt=_e._multiDrawStarts,Je=_e._multiDrawCounts,Vt=_e._multiDrawCount,Mt=Ye?R.get(Ye).bytesPerElement:1,fn=$e.get(me).currentProgram.getUniforms();for(let Zt=0;Zt<Vt;Zt++)fn.setValue(B,"_gl_DrawID",Zt),lt.render(Lt[Zt]/Mt,Je[Zt])}else if(_e.isInstancedMesh)lt.renderInstances(Pe,Ze,_e.count);else if(ae.isInstancedBufferGeometry){const Lt=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,Je=Math.min(ae.instanceCount,Lt);lt.renderInstances(Pe,Ze,Je)}else lt.render(Pe,Ze)};function _t(L,ne,ae,me){T!==null&&L.isNodeMaterial&&T.setObject(me,L),ce===!0&&W.setState(L,ae,!1),L.transparent===!0&&L.side===Nn&&L.forceSinglePass===!1?(L.side=mn,L.needsUpdate=!0,gi(L,ne,me),L.side=qi,L.needsUpdate=!0,gi(L,ne,me),L.side=Nn):gi(L,ne,me)}this.compile=function(L,ne,ae=null){ae===null&&(ae=L),T!==null&&T.renderStart(L,ne,ae),b=H.get(ae),b.init(ne),E.push(b),ae.traverseVisible(function(_e){_e.isLight&&_e.layers.test(ne.layers)&&(b.pushLight(_e),_e.castShadow&&b.pushShadow(_e))}),L!==ae&&L.traverseVisible(function(_e){_e.isLight&&_e.layers.test(ne.layers)&&(b.pushLight(_e),_e.castShadow&&b.pushShadow(_e))}),b.setupLights(),T!==null&&T.updateLights(b.state.lightsArray),Ie=this.localClippingEnabled,ce=W.init(this.clippingPlanes,Ie),ce===!0&&W.setGlobalState(this.clippingPlanes,ne),T!==null&&K.render(b.state.shadowsArray,ae,ne);const me=new Set;return L.traverse(function(_e){if(!(_e.isMesh||_e.isPoints||_e.isLine||_e.isSprite))return;const He=_e.material;if(He)if(Array.isArray(He))for(let Qe=0;Qe<He.length;Qe++){const Ve=He[Qe];_t(Ve,ae,ne,_e),me.add(Ve)}else _t(He,ae,ne,_e),me.add(He)}),b=E.pop(),T!==null&&T.renderEnd(),me},this.compileAsync=function(L,ne,ae=null){const me=this.compile(L,ne,ae);return new Promise(_e=>{function He(){if(me.forEach(function(Qe){const Ye=$e.get(Qe).currentProgram;(Ye===void 0||Ye.isReady())&&me.delete(Qe)}),me.size===0){_e(L);return}setTimeout(He,10)}Ge.get("KHR_parallel_shader_compile")!==null?He():setTimeout(He,10)})};let Yt=null;function on(L){Yt&&Yt(L)}function Wt(){ft.stop()}function Kt(){ft.start()}const ft=new vu;ft.setAnimationLoop(on),typeof self<"u"&&ft.setContext(self),this.setAnimationLoop=function(L){Yt=L,ue.setAnimationLoop(L),L===null?ft.stop():ft.start()},ue.addEventListener("sessionstart",Wt),ue.addEventListener("sessionend",Kt),this.render=function(L,ne){if(ne!==void 0&&ne.isCamera!==!0){Tt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;T!==null&&T.renderStart(L,ne);const ae=ue.enabled===!0&&ue.isPresenting===!0,me=D!==null&&(X===null||ae)&&D.begin(A,X);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),ne.parent===null&&ne.matrixWorldAutoUpdate===!0&&ne.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(ne),ne=ue.getCamera()),L.isScene===!0&&L.onBeforeRender(A,L,ne,X),b=H.get(L,E.length),b.init(ne),b.state.textureUnits=je.getTextureUnits(),E.push(b),Se.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),ne.isArrayCamera?De.setFromArrayCamera(ne):Ee.setFromProjectionMatrix(Se,Fn,ne.reversedDepth),Ie=this.localClippingEnabled,ce=W.init(this.clippingPlanes,Ie),w=G.get(L,v.length),w.init(),v.push(w),this.info.render.frame++,ue.enabled===!0&&ue.isPresenting===!0){const Qe=A.xr.getDepthSensingMesh();Qe!==null&&Bt(Qe,ne,-1/0,A.sortObjects)}Bt(L,ne,0,A.sortObjects),w.finish(),T!==null&&T.updateLights(b.state.lightsArray),A.sortObjects===!0&&w.sort(J,ve),re=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,re&&he.addToRenderList(w,L),this.info.autoReset===!0&&this.info.reset(),ce===!0&&W.beginShadows();const _e=b.state.shadowsArray;if(K.render(_e,L,ne),ce===!0&&W.endShadows(),(me&&D.hasRenderPass())===!1){const Qe=w.opaque,Ve=w.transmissive;if(b.setupLights(),ne.isArrayCamera){const Ye=ne.cameras;if(Ve.length>0)for(let st=0,pe=Ye.length;st<pe;st++){const be=Ye[st];wt(Qe,Ve,L,be)}re&&he.render(L);for(let st=0,pe=Ye.length;st<pe;st++){const be=Ye[st];Dt(w,L,be,be.viewport)}}else Ve.length>0&&wt(Qe,Ve,L,ne),re&&he.render(L),Dt(w,L,ne)}X!==null&&V===0&&(je.updateMultisampleRenderTarget(X),je.updateRenderTargetMipmap(X)),me&&D.end(A),L.isScene===!0&&L.onAfterRender(A,L,ne),xe.resetDefaultState(),P=-1,Y=null,E.pop(),E.length>0?(b=E[E.length-1],je.setTextureUnits(b.state.textureUnits),ce===!0&&W.setGlobalState(A.clippingPlanes,b.state.camera)):b=null,v.pop(),v.length>0?w=v[v.length-1]:w=null,T!==null&&T.renderEnd()};function Bt(L,ne,ae,me){if(L.visible===!1)return;if(L.layers.test(ne.layers)){if(L.isGroup)ae=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(ne);else if(L.isLight)b.pushLight(L),L.castShadow&&b.pushShadow(L);else if(L.isSprite){const Qe=ne.isArrayCamera?De:Ee;if(!L.frustumCulled||L.intersectsFrustum(Qe)){me&&Fe.setFromMatrixPosition(L.matrixWorld).applyMatrix4(Se);const Ve=Ce.update(L),Ye=L.material;Ye.visible&&w.push(L,Ve,Ye,ae,Fe.z,null,ne)}}else if(L.isMesh||L.isLine||L.isPoints){const Qe=ne.isArrayCamera?De:Ee;if(!L.frustumCulled||L.intersectsFrustum(Qe)){const Ve=Ce.update(L),Ye=L.material;if(me&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Fe.copy(L.boundingSphere.center)):(Ve.boundingSphere===null&&Ve.computeBoundingSphere(),Fe.copy(Ve.boundingSphere.center)),Fe.applyMatrix4(L.matrixWorld).applyMatrix4(Se)),Array.isArray(Ye)){const st=Ve.groups;for(let pe=0,be=st.length;pe<be;pe++){const Pe=st[pe],We=Ye[Pe.materialIndex];We&&We.visible&&w.push(L,Ve,We,ae,Fe.z,Pe,ne)}}else Ye.visible&&w.push(L,Ve,Ye,ae,Fe.z,null,ne)}}}const He=L.children;for(let Qe=0,Ve=He.length;Qe<Ve;Qe++)Bt(He[Qe],ne,ae,me)}function Dt(L,ne,ae,me){const{opaque:_e,transmissive:He,transparent:Qe}=L;b.setupLightsView(ae),ce===!0&&W.setGlobalState(A.clippingPlanes,ae),me&&Le.viewport(de.copy(me)),_e.length>0&&Tn(_e,ne,ae),He.length>0&&Tn(He,ne,ae),Qe.length>0&&Tn(Qe,ne,ae),Le.buffers.depth.setTest(!0),Le.buffers.depth.setMask(!0),Le.buffers.color.setMask(!0),Le.setPolygonOffset(!1)}function wt(L,ne,ae,me){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[me.id]===void 0){const Pe=Ge.has("EXT_color_buffer_half_float")||Ge.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[me.id]=new Bn(1,1,{generateMipmaps:!0,type:Pe?Zn:yn,minFilter:Ts,samples:Math.max(4,Oe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:At.workingColorSpace})}const He=b.state.transmissionRenderTarget[me.id],Qe=me.viewport||de;He.setSize(Qe.z*A.transmissionResolutionScale,Qe.w*A.transmissionResolutionScale);const Ve=A.getRenderTarget(),Ye=A.getActiveCubeFace(),st=A.getActiveMipmapLevel();A.setRenderTarget(He),A.getClearColor(ie),le=A.getClearAlpha(),le<1&&A.setClearColor(16777215,.5),A.clear(),re&&he.render(ae);const pe=A.toneMapping;A.toneMapping=fi;const be=me.viewport;if(me.viewport!==void 0&&(me.viewport=void 0),b.setupLightsView(me),ce===!0&&W.setGlobalState(A.clippingPlanes,me),Tn(L,ae,me),je.updateMultisampleRenderTarget(He),je.updateRenderTargetMipmap(He),Ge.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let We=0,Ze=ne.length;We<Ze;We++){const nt=ne[We],{object:lt,geometry:Lt,material:Je,group:Vt}=nt;if(Je.side===Nn&&lt.layers.test(me.layers)){const Mt=Je.side;Je.side=mn,Je.needsUpdate=!0,$n(lt,ae,me,Lt,Je,Vt),Je.side=Mt,Je.needsUpdate=!0,Pe=!0}}Pe===!0&&(je.updateMultisampleRenderTarget(He),je.updateRenderTargetMipmap(He))}A.setRenderTarget(Ve,Ye,st),A.setClearColor(ie,le),be!==void 0&&(me.viewport=be),A.toneMapping=pe}function Tn(L,ne,ae){const me=ne.isScene===!0?ne.overrideMaterial:null;for(let _e=0,He=L.length;_e<He;_e++){const Qe=L[_e],{object:Ve,geometry:Ye,group:st}=Qe;let pe=Qe.material;pe.allowOverride===!0&&me!==null&&(pe=me),Ve.layers.test(ae.layers)&&$n(Ve,ne,ae,Ye,pe,st)}}function $n(L,ne,ae,me,_e,He){T!==null&&_e.isNodeMaterial&&T.setObject(L,_e),L.onBeforeRender(A,ne,ae,me,_e,He),L.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),_e.onBeforeRender(A,ne,ae,me,L,He),_e.transparent===!0&&_e.side===Nn&&_e.forceSinglePass===!1?(_e.side=mn,_e.needsUpdate=!0,A.renderBufferDirect(ae,ne,me,_e,L,He),_e.side=qi,_e.needsUpdate=!0,A.renderBufferDirect(ae,ne,me,_e,L,He),_e.side=Nn):A.renderBufferDirect(ae,ne,me,_e,L,He),L.onAfterRender(A,ne,ae,me,_e,He)}function ut(L){let ne=0;for(const ae of L)ae.texture!==null&&ne++;return ne}function gi(L,ne,ae){ne.isScene!==!0&&(ne=ge);const me=$e.get(L),_e=b.state.lights,He=b.state.shadowsArray,Qe=_e.state.version,Ve=te.getParameters(L,_e.state,He,ne,ae,b.state.lightProbeGridArray),Ye=te.getProgramCacheKey(Ve);let st=me.programs;me.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?ne.environment:null,me.fog=ne.fog;const pe=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;me.envMap=U.get(L.envMap||me.environment,pe),me.envMapRotation=me.environment!==null&&L.envMap===null?ne.environmentRotation:L.envMapRotation,st===void 0&&(L.addEventListener("dispose",tt),st=new Map,me.programs=st,me.programVariants=new Map);let be=st.get(Ye);if(be!==void 0){if(me.currentProgram===be&&me.lightsStateVersion===Qe)return tn(L,Ve),be}else Ve.uniforms=te.getUniforms(L),T!==null&&L.isNodeMaterial&&T.build(L,ae,Ve),L.onBeforeCompile(Ve,A),be=te.acquireProgram(Ve,Ye),st.set(Ye,be),me.uniforms=Ve.uniforms;const Pe=me.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Pe.clippingPlanes=W.uniform),tn(L,Ve),me.needsLights=_i(L),me.lightsStateVersion=Qe,me.needsLights&&(Pe.ambientLightColor.value=_e.state.ambient,Pe.sunLights.value=_e.state.sun,Pe.sunLightShadows.value=_e.state.sunShadow,Pe.directionalLights.value=_e.state.directional,Pe.directionalLightShadows.value=_e.state.directionalShadow,Pe.spotLights.value=_e.state.spot,Pe.spotLightShadows.value=_e.state.spotShadow,Pe.rectAreaLights.value=_e.state.rectArea,Pe.ltc_1.value=_e.state.rectAreaLTC1,Pe.ltc_2.value=_e.state.rectAreaLTC2,Pe.pointLights.value=_e.state.point,Pe.pointLightShadows.value=_e.state.pointShadow,Pe.hemisphereLights.value=_e.state.hemi,Pe.sunShadowMatrix.value=_e.state.sunShadowMatrix,Pe.sunShadowCascade.value=_e.state.sunShadowCascade,Pe.directionalShadowMatrix.value=_e.state.directionalShadowMatrix,Pe.spotLightMatrix.value=_e.state.spotLightMatrix,Pe.spotLightMap.value=_e.state.spotLightMap,Pe.pointShadowMatrix.value=_e.state.pointShadowMatrix),me.numLightProbeGrids=ut(b.state.lightProbeGridArray),me.currentProgram=be,me.uniformsList=null,be}function Pi(L,ne,ae,me,_e){const He=$e.get(L),Qe=He.currentProgram.id+","+me+","+_e;let Ve=He.programVariants.get(Qe);return Ve===void 0?(Ve=gi(L,ne,ae),He.programVariants.set(Qe,Ve)):(He.currentProgram=Ve,He.uniformsList=null,He.outputColorSpace=me,He.toneMapping=_e),Ve}function Li(L){if(L.uniformsList===null){const ne=L.currentProgram.getUniforms();L.uniformsList=xo.seqWithValue(ne.seq,L.uniforms)}return L.uniformsList}function tn(L,ne){const ae=$e.get(L);ae.outputColorSpace=ne.outputColorSpace,ae.batching=ne.batching,ae.batchingColor=ne.batchingColor,ae.instancing=ne.instancing,ae.instancingColor=ne.instancingColor,ae.instancingMorph=ne.instancingMorph,ae.skinning=ne.skinning,ae.morphTargets=ne.morphTargets,ae.morphNormals=ne.morphNormals,ae.morphColors=ne.morphColors,ae.morphTargetsCount=ne.morphTargetsCount,ae.numClippingPlanes=ne.numClippingPlanes,ae.numIntersection=ne.numClipIntersection,ae.vertexAlphas=ne.vertexAlphas,ae.vertexTangents=ne.vertexTangents,ae.toneMapping=ne.toneMapping}function xi(L,ne,ae,me,_e){ne.isScene!==!0&&(ne=ge),je.resetTextureUnits();const He=ne.fog,Qe=me.isMeshStandardMaterial||me.isMeshLambertMaterial||me.isMeshPhongMaterial?ne.environment:null,Ve=X===null?A.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:At.workingColorSpace,Ye=me.isMeshStandardMaterial||me.isMeshLambertMaterial&&!me.envMap||me.isMeshPhongMaterial&&!me.envMap,st=U.get(me.envMap||Qe,Ye),pe=me.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,be=!!ae.attributes.tangent&&(!!me.normalMap||me.anisotropy>0),Pe=!!ae.morphAttributes.position,We=!!ae.morphAttributes.normal,Ze=!!ae.morphAttributes.color;let nt=fi;me.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(nt=A.toneMapping);const lt=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,Lt=lt!==void 0?lt.length:0,Je=$e.get(me),Vt=b.state.lights;if(ce===!0&&(Ie===!0||L!==Y)){const mt=L===Y&&me.id===P;W.setState(me,L,mt)}let Mt=!1,fn=!1;me.version===Je.__version?Je.needsLights&&Je.lightsStateVersion!==Vt.state.version||_e.isBatchedMesh&&Je.batching===!1||!_e.isBatchedMesh&&Je.batching===!0||_e.isBatchedMesh&&Je.batchingColor===!0&&_e._colorsTexture===null||_e.isBatchedMesh&&Je.batchingColor===!1&&_e._colorsTexture!==null||_e.isInstancedMesh&&Je.instancing===!1||!_e.isInstancedMesh&&Je.instancing===!0||_e.isSkinnedMesh&&Je.skinning===!1||!_e.isSkinnedMesh&&Je.skinning===!0||_e.isInstancedMesh&&Je.instancingColor===!0&&_e.instanceColor===null||_e.isInstancedMesh&&Je.instancingColor===!1&&_e.instanceColor!==null||_e.isInstancedMesh&&Je.instancingMorph===!0&&_e.morphTexture===null||_e.isInstancedMesh&&Je.instancingMorph===!1&&_e.morphTexture!==null||Je.envMap!==st||me.fog===!0&&Je.fog!==He||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==W.numPlanes||Je.numIntersection!==W.numIntersection)||Je.vertexAlphas!==pe||Je.vertexTangents!==be||Je.morphTargets!==Pe||Je.morphNormals!==We||Je.morphColors!==Ze||Je.morphTargetsCount!==Lt||Je.numLightProbeGrids!==ut(b.state.lightProbeGridArray)?Mt=!0:(Je.outputColorSpace!==Ve||Je.toneMapping!==nt)&&(fn=!0):(Mt=!0,Je.__version=me.version);let Zt=Je.currentProgram;(Mt===!0||fn===!0)&&(Zt=fn===!0?Pi(me,ne,_e,Ve,nt):gi(me,ne,_e),T&&me.isNodeMaterial&&T.onUpdateProgram(me,Zt,Je));let Ii=!1,Rn=!1,rt=!1;const et=Zt.getUniforms(),dt=Je.uniforms;if(Le.useProgram(Zt.program)&&(Ii=!0,Rn=!0,rt=!0),me.id!==P&&(P=me.id,Rn=!0),Ii||Y!==L){Le.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),et.setValue(B,"projectionMatrix",L.projectionMatrix),et.setValue(B,"viewMatrix",L.matrixWorldInverse);const bt=et.map.cameraPosition;bt!==void 0&&bt.setValue(B,Ue.setFromMatrixPosition(L.matrixWorld)),Oe.logarithmicDepthBuffer&&et.setValue(B,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(me.isMeshPhongMaterial||me.isMeshToonMaterial||me.isMeshLambertMaterial||me.isMeshBasicMaterial||me.isMeshStandardMaterial||me.isShaderMaterial)&&et.setValue(B,"isOrthographic",L.isOrthographicCamera===!0),Y!==L&&(Y=L,Rn=!0,rt=!0)}if(Je.needsLights&&(Vt.state.sunShadowMap.length>0&&et.setValue(B,"sunShadowMap",Vt.state.sunShadowMap,je),Vt.state.directionalShadowMap.length>0&&et.setValue(B,"directionalShadowMap",Vt.state.directionalShadowMap,je),Vt.state.spotShadowMap.length>0&&et.setValue(B,"spotShadowMap",Vt.state.spotShadowMap,je),Vt.state.pointShadowMap.length>0&&et.setValue(B,"pointShadowMap",Vt.state.pointShadowMap,je)),_e.isSkinnedMesh){et.setOptional(B,_e,"bindMatrix"),et.setOptional(B,_e,"bindMatrixInverse");const mt=_e.skeleton;mt&&(mt.boneTexture===null&&mt.computeBoneTexture(),et.setValue(B,"boneTexture",mt.boneTexture,je))}_e.isBatchedMesh&&(et.setOptional(B,_e,"batchingTexture"),et.setValue(B,"batchingTexture",_e._matricesTexture,je),et.setOptional(B,_e,"batchingIdTexture"),et.setValue(B,"batchingIdTexture",_e._indirectTexture,je),et.setOptional(B,_e,"batchingColorTexture"),_e._colorsTexture!==null&&et.setValue(B,"batchingColorTexture",_e._colorsTexture,je));const Et=ae.morphAttributes;if((Et.position!==void 0||Et.normal!==void 0||Et.color!==void 0)&&N.update(_e,ae,Zt),(Rn||Je.receiveShadow!==_e.receiveShadow)&&(Je.receiveShadow=_e.receiveShadow,et.setValue(B,"receiveShadow",_e.receiveShadow)),(me.isMeshStandardMaterial||me.isMeshLambertMaterial||me.isMeshPhongMaterial)&&me.envMap===null&&ne.environment!==null&&(dt.envMapIntensity.value=ne.environmentIntensity),dt.dfgLUT!==void 0&&(dt.dfgLUT.value=d_()),Rn){if(et.setValue(B,"toneMappingExposure",A.toneMappingExposure),Je.needsLights&&Gs(dt,rt),He&&me.fog===!0&&fe.refreshFogUniforms(dt,He),fe.refreshMaterialUniforms(dt,me,j,Q,b.state.transmissionRenderTarget[L.id]),Je.needsLights&&Je.numLightProbeGrids>0){const mt=M;let bt=0;for(const Xt of b.state.lightProbeGridArray)Xt.texture!==null&&(mt.textures[bt]=Xt.texture,mt.min[bt]=Xt.boundingBox.min,mt.max[bt]=Xt.boundingBox.max,mt.resolution[bt]=Xt.resolution,mt.intensity[bt]=Xt.intensity,bt++);for(const Xt in mt)mt[Xt].length=bt;dt.probesSH.value=mt.textures,dt.probesMin.value=mt.min,dt.probesMax.value=mt.max,dt.probesResolution.value=mt.resolution,dt.probesIntensity.value=mt.intensity}xo.upload(B,Li(Je),dt,je)}if(me.isShaderMaterial&&me.uniformsNeedUpdate===!0&&(xo.upload(B,Li(Je),dt,je),me.uniformsNeedUpdate=!1),me.isSpriteMaterial&&et.setValue(B,"center",_e.center),et.setValue(B,"modelViewMatrix",_e.modelViewMatrix),et.setValue(B,"normalMatrix",_e.normalMatrix),et.setValue(B,"modelMatrix",_e.matrixWorld),me.uniformsGroups!==void 0){const mt=me.uniformsGroups;for(let bt=0,Xt=mt.length;bt<Xt;bt++){const Ni=mt[bt];Re.update(Ni,Zt),Re.bind(Ni,Zt)}}return Zt}function Gs(L,ne){L.ambientLightColor.needsUpdate=ne,L.sunLights.needsUpdate=ne,L.sunLightShadows.needsUpdate=ne,L.directionalLights.needsUpdate=ne,L.directionalLightShadows.needsUpdate=ne,L.pointLights.needsUpdate=ne,L.pointLightShadows.needsUpdate=ne,L.spotLights.needsUpdate=ne,L.spotLightShadows.needsUpdate=ne,L.rectAreaLights.needsUpdate=ne,L.hemisphereLights.needsUpdate=ne}function _i(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(L,ne,ae){const me=$e.get(L);me.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,me.__autoAllocateDepthBuffer===!1&&(me.__useRenderToTexture=!1),$e.get(L.texture).__webglTexture=ne,$e.get(L.depthTexture).__webglTexture=me.__autoAllocateDepthBuffer?void 0:ae,me.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,ne){const ae=$e.get(L);ae.__webglFramebuffer=ne,ae.__useDefaultFramebuffer=ne===void 0},this.setRenderTarget=function(L,ne=0,ae=0){X=L,F=ne,V=ae;let me=null,_e=!1,He=!1;if(L){const Ve=$e.get(L);if(Ve.__useDefaultFramebuffer!==void 0){Le.bindFramebuffer(B.FRAMEBUFFER,Ve.__webglFramebuffer),de.copy(L.viewport),ye.copy(L.scissor),we=L.scissorTest,Le.viewport(de),Le.scissor(ye),Le.setScissorTest(we),P=-1;return}else if(Ve.__webglFramebuffer===void 0)je.setupRenderTarget(L);else if(Ve.__hasExternalTextures)je.rebindTextures(L,$e.get(L.texture).__webglTexture,$e.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){const pe=L.depthTexture;if(Ve.__boundDepthTexture!==pe){if(pe!==null&&$e.has(pe)&&(L.width!==pe.image.width||L.height!==pe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");je.setupDepthRenderbuffer(L)}}const Ye=L.texture;(Ye.isData3DTexture||Ye.isDataArrayTexture||Ye.isCompressedArrayTexture)&&(He=!0);const st=$e.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(st[ne])?me=st[ne][ae]:me=st[ne],_e=!0):L.samples>0&&je.useMultisampledRTT(L)===!1?me=$e.get(L).__webglMultisampledFramebuffer:Array.isArray(st)?me=st[ae]:me=st,de.copy(L.viewport),ye.copy(L.scissor),we=L.scissorTest}else de.copy(q).multiplyScalar(j).round(),ye.copy($).multiplyScalar(j).round(),we=Me;if(ae!==0&&(me=C),Le.bindFramebuffer(B.FRAMEBUFFER,me)&&Le.drawBuffers(L,me),Le.viewport(de),Le.scissor(ye),Le.setScissorTest(we),_e){const Ve=$e.get(L.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ve.__webglTexture,ae)}else if(He){const Ve=ne;for(let Ye=0;Ye<L.textures.length;Ye++){const st=$e.get(L.textures[Ye]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Ye,st.__webglTexture,ae,Ve)}}else if(L!==null&&ae!==0){const Ve=$e.get(L.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ve.__webglTexture,ae)}P=-1};function Di(L){const ne=$e.get(L);return(ne.__readFormat!==L.format||ne.__readType!==L.type)&&(ne.__readFormat=L.format,ne.__readType=L.type,ne.__formatReadable=Oe.textureFormatReadable(L.format),ne.__typeReadable=Oe.textureTypeReadable(L.type)),ne}this.readRenderTargetPixels=function(L,ne,ae,me,_e,He,Qe,Ve=0){if(!(L&&L.isWebGLRenderTarget)){Tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ye=$e.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Qe!==void 0&&(Ye=Ye[Qe]),Array.isArray(Ye)&&(Ye=Ye[0]),Ye){const st=Le.getBoundFramebuffer(B.READ_FRAMEBUFFER);Le.bindFramebuffer(B.READ_FRAMEBUFFER,Ye);try{const pe=L.textures[Ve],be=pe.format,Pe=pe.type;L.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ve);const We=Di(pe);if(We.__formatReadable===!1){Tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(We.__typeReadable===!1){Tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ne>=0&&ne<=L.width-me&&ae>=0&&ae<=L.height-_e&&B.readPixels(ne,ae,me,_e,ee.convert(be),ee.convert(Pe),He)}finally{Le.bindFramebuffer(B.READ_FRAMEBUFFER,st)}}},this.readRenderTargetPixelsAsync=async function(L,ne,ae,me,_e,He,Qe,Ve=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ye=$e.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Qe!==void 0&&(Ye=Ye[Qe]),Array.isArray(Ye)&&(Ye=Ye[0]),Ye)if(ne>=0&&ne<=L.width-me&&ae>=0&&ae<=L.height-_e){const st=Le.getBoundFramebuffer(B.READ_FRAMEBUFFER);Le.bindFramebuffer(B.READ_FRAMEBUFFER,Ye);const pe=L.textures[Ve],be=pe.format,Pe=pe.type;L.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ve);const We=Di(pe);if(We.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(We.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ze=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Ze),B.bufferData(B.PIXEL_PACK_BUFFER,He.byteLength,B.STREAM_READ),B.readPixels(ne,ae,me,_e,ee.convert(be),ee.convert(Pe),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),Le.bindFramebuffer(B.READ_FRAMEBUFFER,st);const nt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Qh(B,nt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Ze),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,He),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Ze),B.deleteSync(nt),He}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,ne=null,ae=0){const me=Math.pow(2,-ae),_e=Math.floor(L.image.width*me),He=Math.floor(L.image.height*me),Qe=ne!==null?ne.x:0,Ve=ne!==null?ne.y:0;je.setTexture2D(L,0),Le.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,ae,0,0,Qe,Ve,_e,He),Le.unbindTexture()},this.copyTextureToTexture=function(L,ne,ae=null,me=null,_e=0,He=0){let Qe,Ve,Ye,st,pe,be,Pe,We,Ze;const nt=L.isCompressedTexture?L.mipmaps[He]:L.image;if(ae!==null)Qe=ae.max.x-ae.min.x,Ve=ae.max.y-ae.min.y,Ye=ae.isBox3?ae.max.z-ae.min.z:1,st=ae.min.x,pe=ae.min.y,be=ae.isBox3?ae.min.z:0;else{const et=Math.pow(2,-_e);Qe=Math.floor(L.width*et),Ve=Math.floor(L.height*et),L.isDataArrayTexture?Ye=nt.depth:L.isData3DTexture?Ye=Math.floor(nt.depth*et):Ye=1,st=0,pe=0,be=0}me!==null?(Pe=me.x,We=me.y,Ze=me.z):(Pe=0,We=0,Ze=0);const lt=ee.convert(ne.format),Lt=ee.convert(ne.type);let Je;ne.isData3DTexture?(je.setTexture3D(ne,0),Je=B.TEXTURE_3D):ne.isDataArrayTexture||ne.isCompressedArrayTexture?(je.setTexture2DArray(ne,0),Je=B.TEXTURE_2D_ARRAY):(je.setTexture2D(ne,0),Je=B.TEXTURE_2D),Le.activeTexture(B.TEXTURE0),Le.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,ne.flipY),Le.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ne.premultiplyAlpha),Le.pixelStorei(B.UNPACK_ALIGNMENT,ne.unpackAlignment);const Vt=Le.getParameter(B.UNPACK_ROW_LENGTH),Mt=Le.getParameter(B.UNPACK_IMAGE_HEIGHT),fn=Le.getParameter(B.UNPACK_SKIP_PIXELS),Zt=Le.getParameter(B.UNPACK_SKIP_ROWS),Ii=Le.getParameter(B.UNPACK_SKIP_IMAGES);Le.pixelStorei(B.UNPACK_ROW_LENGTH,nt.width),Le.pixelStorei(B.UNPACK_IMAGE_HEIGHT,nt.height),Le.pixelStorei(B.UNPACK_SKIP_PIXELS,st),Le.pixelStorei(B.UNPACK_SKIP_ROWS,pe),Le.pixelStorei(B.UNPACK_SKIP_IMAGES,be);const Rn=L.isDataArrayTexture||L.isData3DTexture,rt=ne.isDataArrayTexture||ne.isData3DTexture;if(L.isDepthTexture){const et=$e.get(L),dt=$e.get(ne),Et=$e.get(et.__renderTarget),mt=$e.get(dt.__renderTarget);Le.bindFramebuffer(B.READ_FRAMEBUFFER,Et.__webglFramebuffer),Le.bindFramebuffer(B.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let bt=0;bt<Ye;bt++)Rn&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,$e.get(L).__webglTexture,_e,be+bt),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,$e.get(ne).__webglTexture,He,Ze+bt)),B.blitFramebuffer(st,pe,st+Qe,pe+Ve,Pe,We,Pe+Qe,We+Ve,B.DEPTH_BUFFER_BIT,B.NEAREST);Le.bindFramebuffer(B.READ_FRAMEBUFFER,null),Le.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(_e!==0||L.isRenderTargetTexture||$e.has(L)){const et=$e.get(L),dt=$e.get(ne);Le.bindFramebuffer(B.READ_FRAMEBUFFER,z),Le.bindFramebuffer(B.DRAW_FRAMEBUFFER,k);for(let Et=0;Et<Ye;Et++)Rn?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,et.__webglTexture,_e,be+Et):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,et.__webglTexture,_e),rt?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,dt.__webglTexture,He,Ze+Et):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,dt.__webglTexture,He),_e!==0?B.blitFramebuffer(st,pe,st+Qe,pe+Ve,Pe,We,Pe+Qe,We+Ve,B.COLOR_BUFFER_BIT,B.NEAREST):rt?B.copyTexSubImage3D(Je,He,Pe,We,Ze+Et,st,pe,Qe,Ve):B.copyTexSubImage2D(Je,He,Pe,We,st,pe,Qe,Ve);Le.bindFramebuffer(B.READ_FRAMEBUFFER,null),Le.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else rt?L.isDataTexture||L.isData3DTexture?B.texSubImage3D(Je,He,Pe,We,Ze,Qe,Ve,Ye,lt,Lt,nt.data):ne.isCompressedArrayTexture?B.compressedTexSubImage3D(Je,He,Pe,We,Ze,nt.width,nt.height,Ye,lt,nt.data):B.texSubImage3D(Je,He,Pe,We,Ze,Qe,Ve,Ye,lt,Lt,nt):L.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,He,Pe,We,Qe,Ve,lt,Lt,nt.data):L.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,He,Pe,We,nt.width,nt.height,lt,nt.data):B.texSubImage2D(B.TEXTURE_2D,He,Pe,We,Qe,Ve,lt,Lt,nt);Le.pixelStorei(B.UNPACK_ROW_LENGTH,Vt),Le.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Mt),Le.pixelStorei(B.UNPACK_SKIP_PIXELS,fn),Le.pixelStorei(B.UNPACK_SKIP_ROWS,Zt),Le.pixelStorei(B.UNPACK_SKIP_IMAGES,Ii),He===0&&ne.generateMipmaps===!0&&ne.mipmapsAutoUpdate===!0&&B.generateMipmap(Je),Le.unbindTexture()},this.initRenderTarget=function(L){$e.get(L).__webglFramebuffer===void 0&&je.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?je.setTextureCube(L,0):L.isData3DTexture?je.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?je.setTexture2DArray(L,0):je.setTexture2D(L,0),Le.unbindTexture()},this.resetState=function(){F=0,V=0,X=null,Le.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=At._getDrawingBufferColorSpace(e),t.unpackColorSpace=At._getUnpackColorSpace()}}function m_(i,e,t,n){const s=new Ft;s.position.x=110,i.add(s),e(s,0,1.6,0,1.16,1.35,1,4203608,new Jn(1,1)),e(s,0,1.65,.94,.74,.46,.22,16763757,t,!0),e(s,0,1.65,1.1,.14,.39,.08,3806541,t);const r=new Rt(1.75,.04,5,40);for(const o of[-1,1]){e(s,0,1.65,0,1,.75,1,16752595,r,!0).rotation.z=o*.63;for(let a=0;a<5;a++)e(s,o*(1.1+.28*a),2.5-.22*a,-.2,.18,.91-.07*a,.23,a%2?16763499:12284671,t,!0).rotation.z=-o*(.28+a*.23)}if(n){for(let o=-3;o<=3;o++)e(s,o*.38,3.1+.1*Math.abs(o),0,.22,o?.6:.95,.25,o%2?7012334:16759911,t,!0).rotation.z=-o*.2;for(const o of[-1,1])e(s,o*.86,1.62,.9,.21,.33,.15,7012334,t,!0)}return s}function vf(i,e,t,n=!1){const s=n?16763492:ri[e][4],r=new Ft;i.add(r);const o=new Nt({color:s,transparent:!0,depthWrite:!1,blending:As}),a=new pt(new Rt(1,.035,5,40),o);r.add(a);const c=innerWidth<900?18:36,l=new Zi(new yt(.11),o,c);l.frustumCulled=!1,r.add(l);const f=new en,h=performance.now();return(m,d)=>{r.position.copy(d.position),r.position.y+=1.6;const x=Math.max(0,(m-h)/(t?400:1080));if(r.visible=x<1,!r.visible)return i.remove(r),l.dispose(),l.geometry.dispose(),a.geometry.dispose(),o.dispose(),!1;const y=t?.35:x;o.opacity=1-x*x,a.rotation.set(e%2?.85:.35,.4*Math.sin(y*6),y*3),a.scale.setScalar(.6+(n?4:2.6)*y);for(let p=0;p<c;p++){const u=p*2*Math.PI/c+y*(e%3+1),g=.4+(1-(1-y)**3)*(1.1+p%4*.45);f.position.set(g*Math.cos(u),g*Math.sin(u),.3+Math.sin(3*u+y*7)),(e===0||e===6)&&f.position.set((p/c-.5)*6,(p/c-.5)*5+Math.sin(p)*y,1+y),(e===1||e===5)&&f.position.set(2*Math.sin(u),2.3*Math.cos(u*2+y),1+Math.cos(u)),(e===2||e===3)&&f.position.set(Math.cos(u)*(2+y),Math.sin(u)*(2+y),1+.3*Math.cos(u*6)),e===4&&f.position.set(Math.sin(u)*1.7,(p/c+y)%1*5-2.5,1+Math.cos(u)),f.rotation.set(0,u,-Math.PI/2+u),f.scale.set(.42,1+e%4,.6),f.updateMatrix(),l.setMatrixAt(p,f.matrix)}l.instanceMatrix.needsUpdate=!0}}const _a=[["普通","Common"],["稀有","Rare"],["史诗","Epic"],["传说","Legendary"],["神话","Mythic"]],Lu=[["星刃","Blade"],["斗篷","Cloak"],["神器","Artifact"]],g_=[["每层护盾","Shield / floor"],["每战预知","Reveals / fight"],["击敌星屑","Shards / mob"],["通关月币","Coins / clear"]],mr=[["晨曦","Dawn","两件 · 护盾 +1，守护伙伴或星盾再 +1","Pair · +1 shield, +1 with Ward or defender"],["夜幕","Dusk","两件 · 首领少一轮，织夜或破阵再少一轮","Pair · −1 boss round, −1 more with Nightweaver or Breach"],["流星","Comet","两件 · 击敌获得 1 星屑，寻宝伙伴或炼金再得 2","Pair · +1 shard per mob, +2 with Scout or Alchemy"]],or=[["吞日之牙","Solar fang","首领少一轮","−1 boss round"],["虚空纺锤","Void spindle","每战预知 +1","+1 reveal per fight"],["万镜之心","Mirror heart","每层护盾 +1","+1 shield per floor"],["霜铃","Frost bell","每层护盾 +1","+1 shield per floor"],["花神冠","Bloom crown","击败精英回复 1 心","Heal 1 per elite"],["潮汐螺","Tide shell","每战预知 +1","+1 reveal per fight"],["枫火灯","Maple lamp","首领少一轮","−1 boss round"],["星渊之眼","Abyss eye","每战预知 +1","Sight +1 per fight"]],Du=["winter","spring","summer","fall"],Iu=i=>(i.roll+i.q+i.lv)*(i.stat===3?5:1),jl=()=>({rev:0,seq:0,items:[],seen:[],worn:[],ore:0});function Hi(i,e,t=-1,n=!1){const s=i.armory??(i.armory=jl());let r=(e.seed^Math.imul(e.floor,2654435761)^Math.imul(t+2,2246822519))>>>0;function o(f){return r=Math.imul(r,1664525)+1013904223>>>0,Math.floor(r/4294967296*f)}const a=o(100),c={id:++s.seq,slot:t>=0?2:o(2),set:o(3),stat:o(4),roll:1+o(2),q:n?4:t>=3?3:t>=0?2+ +(a<40):a<5?3:a<25?2:a<65?1:0,lv:0,relic:t};t>=0&&!s.seen.includes(t)&&s.seen.push(t);const l=o(3);return(s.gems??(s.gems=[0,0,0]))[l]++,(e.stones??(e.stones=[])).push(l),c.slot!==2&&c.q<Math.min(2,s.auto||0)?(s.ore+=c.q+1,e.recycled=(e.recycled||0)+1):(s.items.unshift(c),(e.loot??(e.loot=[])).push(c.id)),s.ore+=t>=0?5:2,s.rev++,c}function Nu(i,e){return i.items.filter(t=>t.id!==e.id&&t.q===e.q&&t.slot!==2&&!t.lv&&!bl(i,t))}function x_(i,e,t,n,s){const r=i.armory;if(!r||r.rev!==e)return!1;const o=r.items.find(a=>a.id===t);if(!o)return!1;if(n==="wear")r.worn[o.slot]=r.worn[o.slot]===t?null:t;else if(n==="upgrade"){const a=2*(o.lv+1);if(o.lv>=3||r.ore<a)return!1;r.ore-=a,o.lv++}else if(n==="fuse"){if(o.q>=3||!Nu(r,o).some(a=>a.id===s))return!1;r.items=r.items.filter(a=>a.id!==s),o.q++}else if(n==="salvage"){if(bl(r,o)||o.relic>=3||o.slot===2&&!r.items.some(a=>a.id!==t&&a.relic===o.relic))return!1;r.items=r.items.filter(a=>a.id!==t),r.ore+=o.q+1}else if(!gh(r,o,n,s))return!1;return r.rev++,!0}function Lo(i,e=[]){var o,a,c;const t=i.armory||jl(),n=t.worn.map(l=>t.items.find(f=>f.id===l)).filter(Boolean),s=[0,0,0,0];for(const l of n)s[l.stat]+=Iu(l),l.enchant!=null&&s[l.enchant]++,l.gem!=null&&(s[l.gem]+=(l.prism?3:1)*(1+Number(l.gem===l.set&&n.some(f=>f!==l&&f.set===l.set))));const r=hh(t,n,e);for(const l of r.bound)l===0&&(s[0]+=2),l===1&&(s[2]+=2),l===2&&(s[1]+=2),l===4&&(s[0]++,s[1]++);return{...r,bonus:s,power:((o=n.find(l=>l.awake))==null?void 0:o.relic)??-1,set:mr.findIndex((l,f)=>n.filter(h=>h.set===f).length>=2),relic:((a=n.find(l=>l.slot===2))==null?void 0:a.relic)??-1,trio:n.length===3&&n.every(l=>l.set===n[0].set),talent:((c=i.training)==null?void 0:c.levels.some(l=>l>0))||!1}}function Un(i){var a,c;const{bonus:e,set:t,relic:n,trio:s,talent:r}=i.gear||{bonus:[0,0,0,0],set:-1,relic:-1},o=i.party.map(si);return{shield:e[0]+Number([2,3].includes(n))+(t===0?1+Number(o.includes("ward")||i.skills[0]>0):0)+Number(s&&r),reveal:e[1]+Number([1,5,7].includes(n)),shards:e[2]+(t===2?1+2*Number(o.includes("track")||i.skills[5]>0):0),coins:e[3],heal:+(n===4),cut:Number((c=(a=i.gear)==null?void 0:a.bound)==null?void 0:c.includes(3))+Number([0,6].includes(n))+(t===1?1+Number(i.party.includes("织夜")||i.skills[3]>0):0)}}function __(i){var t;if(!i.run||!i.training||i.training.clears<10)return!1;const e=Du.findIndex(n=>{var s;return(s=i.training.season)==null?void 0:s.startsWith(n)});return e<0||(t=i.armory)!=null&&t.seen.includes(e+3)?!1:(Hi(i,i.run,e+3),!0)}function bi(i){return _(...mr[i.set])+" · "+_(...or[i.relic]||Lu[i.slot])+" +"+i.lv}const er=i=>_(...g_[i.stat])+" +"+Iu(i),v_=["#d8efff","#79e3ff","#e6a7ff","#ffcc72","#ff94d4"];function M_({archive:i,title:e,hint:t,button:n,go:s,roster:r,state:o}){var y,p;const a=i.armory||jl();function c(u="list"){o.view=u,s("armory")}const l=a.items.find(u=>u.id===o.id);function f(u,g){const S=Jt(M=>x_(M,a.rev,l.id,u,g));if(!S){t.textContent=_("存档已变化，请重新进入。","Save changed. Reopen your armory.");return}i.armory=S.armory,c(u==="roll"?"tune":u==="salvage"?"list":"detail")}function h(u,g){const S=Math.max(1,Math.ceil(u.length/4));o.page=Math.min(o.page,S-1);for(const M of u.slice(o.page*4,o.page*4+4)){const w=n("gear"+M.id,(a.worn.includes(M.id)?"✓ ":"")+bi(M)+" · "+_(..._a[M.q]),()=>g(M));va(w,M.relic>=0?M.relic:M.slot+8),w.className="gearRow",w.style.setProperty("--rarity",v_[M.q])}S>1&&(n("prev","‹ "+(o.page+1)+"/"+S,()=>{o.page=(o.page+S-1)%S,c(o.view)}),n("more",_("下页 ›","More ›"),()=>{o.page=(o.page+1)%S,c(o.view)}))}const m=_("三件同套 + 任一天赋，每层再加 1 盾。","Three matching pieces + any talent grant 1 extra shield per floor.");function d(u,g){const S=Jt(M=>mh(M,a.rev,u,g));if(!S){t.textContent=_("存档已变化，请重新进入。","Save changed. Reopen.");return}i.armory=S.armory,o.note=u==="recall"?_("已换装，下一层生效。","Equipped for the next floor."):_("已保存","Saved"),c("builds")}function x(u,g){const S=Jt(M=>uh(M,a.rev,u,g,r));if(!S){t.textContent=_("材料不足或存档已变化","Insufficient materials or save changed");return}i.armory=S.armory,c(o.view)}if(o.view==="resonance"){const u=Lo(i,r.slice(0,2)),g=a.items.find(S=>S.id===a.worn[2]);if(e.textContent=_("双神器共鸣","Artifact resonance"),t.textContent=_("穿戴一件神器，再选择另一种神器共鸣。两件同套装备和一位佩戴专属装备的出战伙伴可解锁奥义。每层击败两只梦魇后对首领释放一次。","Equip one artifact and link a different one. Add a matching pair and a party member with signature gear. Defeat both mobs to unleash one ultimate per floor."),u.combo>=0&&(t.textContent+=`
`+_("预览 ","Preview ")+r.slice(0,2).map(S=>vt(S)).join(" × ")+" · "+_(...Xi[u.combo])+" · "+_(...Xi[u.combo].slice(2,4))),g){const S=new Map;for(const M of a.items)M.slot===2&&M.relic!==g.relic&&(!S.has(M.relic)||M.id===a.echo)&&S.set(M.relic,M);S.forEach(M=>n("echo"+M.relic,_(...or[M.relic]),()=>x("echo",M.id)).setAttribute("aria-pressed",a.echo===M.id))}a.echo&&n("unlink",_("解除共鸣","Unlink"),()=>x("echo",null)),n("pack",_("返回","Back"),()=>c())}else if(o.view==="partners"){e.textContent=_("专属装备 · ","Signature gear · ")+a.ore+" ◆";const u=r[o.pal||0],g=fh[Df(u)];t.textContent=vt(u)+" · "+_(...g)+" · "+_(...g.slice(2))+`
`+_("仅为选中伙伴锻造，出战自动穿戴，下一层生效。","Forged for this friend. Auto-equipped when deployed, starting next floor.");const S=(y=a.bonds)==null?void 0:y.includes(u);n("bind",S?_("已装备","Equipped"):_("锻造 4 ◆","Forge 4 ◆"),()=>x("bond",u)).disabled=S||a.ore<4,n("pack",_("返回","Back"),()=>c()),r.forEach((M,w)=>{var b;return n("pal"+w,((b=a.bonds)!=null&&b.includes(M)?"✦ ":"")+vt(M),()=>{o.pal=w,c("partners")}).setAttribute("aria-pressed",u===M)})}else if(o.view==="merge")e.textContent=_("宝石合成","Gem fusion"),t.textContent=_("三颗同色宝石合成一颗棱晶。属性提升至 +3，套装共鸣时 +6。","Fuse three identical gems into one prism. Bonus rises to +3, or +6 with a matching set."),Vs.forEach((u,g)=>{var S,M,w;return n("merge"+g,_(...u).split(" · ")[0]+" ×"+(((S=a.gems)==null?void 0:S[g])||0)+" → ◇ "+(((M=a.prisms)==null?void 0:M[g])||0),()=>x("merge",g)).disabled=!(((w=a.gems)==null?void 0:w[g])>=3)}),n("pack",_("返回","Back"),()=>c());else if(o.view==="enchant"&&l)e.textContent=_("附魔 · ","Enchant · ")+a.ore+" ◆",t.textContent=_("每次 3 锻晶，替换原附魔，下一层生效。","3 crystals. Replaces the previous enchantment next floor."),rc.forEach((u,g)=>n("enchant"+g,(l.enchant===g?"✓ ":"")+_(...u),()=>f("enchant",g)).disabled=a.ore<3||l.enchant===g),n("cancel",_("取消","Cancel"),()=>c("detail"));else if(o.view==="builds"){e.textContent=_("流派预设","Loadouts"),t.textContent=(o.note||_("保存当前三个装备槽，下一层生效。","Save all three slots. Changes apply next floor."))+`
`+_("自动分解仅处理新掉落的武器和斗篷，返还锻晶。","Auto-salvage converts only new blades and cloaks into crystals.");for(let u=0;u<3;u++){const g=(p=a.builds)==null?void 0:p[u],S=n("recall"+u,u+1+" · "+(g?g.map(M=>a.items.find(w=>w.id===M)).filter(Boolean).map(M=>_(...mr[M.set])).join(" / "):_("空位","Empty")),()=>d("recall",u));S.className="loadout",S.disabled=!g,S.setAttribute("aria-pressed",!!g&&JSON.stringify(g)===JSON.stringify(a.worn)),n("store"+u,_("保存","Save"),()=>{g?(o.target=u,c("overwrite")):d("store",u)}).disabled=!a.worn.some(Boolean),g&&n("forget"+u,"−",()=>d("forget",u)).setAttribute("aria-label",_("删除预设","Delete loadout"))}[_("关闭","Off"),_("普通","Common"),_("普通及稀有","Through rare")].forEach((u,g)=>n("auto"+g,u,()=>d("auto",g)).setAttribute("aria-pressed",(a.auto||0)===g)),n("pack",_("返回","Back"),()=>c())}else if(o.view==="overwrite")e.textContent=_("替换预设 ","Replace loadout ")+(o.target+1),t.textContent=_("仅替换预设，装备仍在库中。","All items remain in your armory."),n("cancel",_("取消","Cancel"),()=>c("builds")),n("replace",_("替换","Replace"),()=>d("store",o.target));else if(o.view==="tune"&&l)e.textContent=_("洗练 · ","Reforge · ")+bi(l),t.textContent=er(l)+(l.offer?" → "+er({...l,...l.offer}):_(" · 2 锻晶随机更换词条，可保留原属性，费用不退。"," · Spend 2 crystals for a new stat. Keeping the original does not refund the cost.")),l.offer?(n("accept",_("替换词条","Accept"),()=>f("accept")),n("keep",_("保留原词条","Keep original"),()=>f("keep"))):n("roll",_("洗练 2 ◆","Roll 2 ◆"),()=>f("roll")).disabled=a.ore<2,n("cancel",_("返回","Back"),()=>c("detail"));else if(o.view==="gem"&&l)e.textContent=_("宝石镶嵌","Socket a gem"),t.textContent=_("掉落装备时获得宝石，免费拆卸。激活两件套时，同套共鸣宝石效果翻倍。","Each drop grants a gem. Remove free. Matching gems double on an active pair.")+`
✦ `+_(...Vs[l.set]),Vs.forEach((u,g)=>{var S,M;return n("gem"+g,(g===l.set?"✦ ":"")+_(...u)+" ×"+(((S=a.gems)==null?void 0:S[g])||0),()=>f("socket",g)).disabled=l.gem!=null||!((M=a.gems)!=null&&M[g])}),Vs.forEach((u,g)=>{var S;(S=a.prisms)!=null&&S[g]&&(n("prism"+g,"◇ "+_(...u).replace("+1","+3")+" ×"+a.prisms[g],()=>f("prism",g)).disabled=l.gem!=null)}),l.gem!=null&&n("unsocket",_("拆卸","Remove gem"),()=>f("removeGem")),n("cancel",_("返回","Back"),()=>c("detail"));else if(o.view==="awake"&&l)e.textContent=_(...ri[l.relic]),t.textContent=_(...ri[l.relic].slice(2))+" · "+_("强化至 +1，花费 5 锻晶觉醒。穿戴后每战主动释放一次。","Enhance to +1 and spend 5 crystals. Cast once per fight while equipped."),n("awaken",_("觉醒 5 ◆","Awaken 5 ◆"),()=>f("awaken")).disabled=l.lv<1||a.ore<5,n("cancel",_("返回","Back"),()=>c("detail"));else if(o.view==="book"){e.textContent=_("神器图鉴 ","Artifact atlas ")+a.seen.length+"/8";const u=o.index??0,[g,S,M,w]=or[u];t.textContent=_(g,S)+" · "+_(M,w)+" · "+_(...ri[u])+" · "+(u===7?_("每五层进入隐室，击败蚀星兽","Defeat the Eclipse beast in the vault every fifth floor"):u<3?_("第 "+(u+1)*10+" 层起，每 30 层掉落","Every 30 floors from F"+(u+1)*10):_(["冬","春","夏","秋"][u-3]+"季累计通关 10 层","Clear 10 floors in "+["winter","spring","summer","fall"][u-3])),or.forEach(([b,v],E)=>{const D=n("artifact"+E,(a.seen.includes(E)?"✦ ":"◇ ")+_(b,v),()=>{o.index=E,c("book")});va(D,E),D.setAttribute("aria-pressed",E===u)}),n("pack",_("装备库","Armory"),()=>c())}else if(o.view==="fuse"&&l){e.textContent=_("合成 · 选择素材","Fuse · Choose material"),t.textContent=_("消耗一件同品质、未穿戴、未强化的武器或斗篷。保留主件属性并提升一档品质。","Consume one unworn, unenhanced non-artifact of equal rarity. Promote the base item one tier.");const u=Nu(a,l);u.length||(t.textContent+=_(" 暂无可用素材。"," No eligible materials.")),h(u,g=>{o.other=g.id,c("confirm")}),n("cancel",_("取消","Cancel"),()=>c("detail"))}else if((o.view==="confirm"||o.view==="scrap")&&l){const u=o.view==="confirm",g=u?a.items.find(S=>S.id===o.other):l;e.textContent=u?bi(l)+" → "+_(..._a[l.q+1]):_("分解获得 ","Salvage for ")+(l.q+1)+" ◆",t.textContent=_("将永久消耗 ","Permanently consume ")+bi(g)+" · "+er(g)+" #"+g.id,n("cancel",_("取消","Cancel"),()=>c("detail")),n("confirm",_("确认消耗","Confirm"),()=>f(u?"fuse":"salvage",g.id))}else if(o.view==="detail"&&l){const u=a.worn.includes(l.id),g=2*(l.lv+1),S=a.items.find(M=>M.id===a.worn[l.slot]);e.textContent=bi(l)+" · "+_(..._a[l.q]),va(e,l.relic>=0?l.relic:l.slot+8),t.textContent=er(l)+(l.relic>=0?" · "+_(...or[l.relic].slice(2)):"")+`
`+_(...mr[l.set].slice(2))+`
`+m+(S&&!u?`
`+_("替换 ","Replace ")+bi(S)+" · "+er(S):"")+`
◆ `+a.ore+_(" 锻晶 · 下一层生效"," crystals · Applies next floor"),l.gem!=null&&(t.textContent+=" · "+_(...Vs[l.gem]).replace("+1",l.prism?"+3":"+1")),l.enchant!=null&&(t.textContent+=" · "+_(...rc[l.enchant])),l.awake&&(t.textContent+=" · "+_(...ri[l.relic])+" "+_(...ri[l.relic].slice(2))),n("wear",u?_("卸下","Remove"):_("穿戴","Equip"),()=>f("wear")),n("upgrade",l.lv===3?"MAX":_("强化 ","Enhance ")+g+" ◆",()=>f("upgrade")).disabled=l.lv===3||g>a.ore,n("enchant",_("附魔","Enchant"),()=>c("enchant")),n("tune",_("洗练","Reforge"),()=>c("tune")),n("socket",_("宝石","Gems"),()=>c("gem")),l.slot===2&&!l.awake&&n("awake",_("神器觉醒","Awaken"),()=>c("awake")),l.q<3&&n("fuse",_("合成","Fuse"),()=>{o.page=0,c("fuse")}),!bl(a,l)&&(l.slot!==2||l.relic<3&&a.items.some(M=>M.id!==l.id&&M.relic===l.relic))&&n("scrap",_("分解","Salvage"),()=>c("scrap")),n("pack",_("装备库","Armory"),()=>{o.page=0,c()})}else{const u=Lo(i);e.textContent=_("装备库","Armory")+" · "+a.items.length+"　◆ "+a.ore,t.textContent=u.set>=0?_(...mr[u.set].slice(2))+(u.trio?" "+m:""):_("精英掉落装备与锻晶，每十层首领掉落神器。同套两件激活效果，下一层或新局生效。","Elites drop gear and crystals. Every tenth boss drops an artifact. Match two pieces. Changes apply next floor or run."),n("book",_("神器图鉴 ","Atlas ")+a.seen.length+"/8",()=>c("book")),n("resonance",_("共鸣","Link"),()=>c("resonance")),n("merge",_("合成宝石","Fuse gems"),()=>c("merge")),n("partners",_("伙伴专装","Friends"),()=>c("partners")),n("builds",_("预设与分解","Loadouts & salvage"),()=>{o.note="",c("builds")}),[_("全部","All"),...Lu.map(g=>_(...g))].forEach((g,S)=>n("slot"+S,g,()=>{o.slot=S,o.page=0,c()}).setAttribute("aria-pressed",o.slot===S)),h(a.items.filter(g=>!o.slot||o.slot===g.slot+1),g=>{o.id=g.id,c("detail")}),n("backGear",_("返回","Back"),()=>s(o.back))}}const y_=["M5 3Q24 3 8 22Q13 11 5 3ZM4 7L19 4M15 12L18 14","M6 4L18 20M18 4L6 20M4 4H20M4 20H20M5 12L12 6L19 12L12 18Z","M12 21L3 10L6 4L12 7L18 4L21 10ZM3 10H21M12 7V21","M3 18Q6 15 6 10A6 6 0 0 1 18 10Q18 15 21 18ZM10 21H14M12 2V6M9 11H15M12 8V14","M3 7L8 12L12 4L16 12L21 7L18 19H6ZM6 16H18M12 11V14","M5 18Q-1 3 13 3C24 3 24 17 14 17C5 17 7 7 13 8C18 9 15 14 12 12M5 18L16 21L14 17","M5 7H19L17 18H7ZM12 2L5 7M12 2L19 7M12 18V22M12 10L14 13L12 15L10 13Z","M2 12Q12 0 22 12Q12 24 2 12ZM12 8L15 12L12 16L9 12Z","M3 21L8 16M5 12L12 19M7 14L17 4L21 3L20 8L10 17Z","M8 4Q12 1 16 4L15 8L21 20Q12 17 3 20L9 8ZM9 8H15M12 8L10 15"];function va(i,e){const t="http://www.w3.org/2000/svg",n=document.createElementNS(t,"svg"),s=document.createElementNS(t,"path");n.setAttribute("viewBox","0 0 24 24"),n.setAttribute("aria-hidden","true"),s.setAttribute("d",y_[e]),n.append(s),i.prepend(n)}const xl={winter:["雪夜星环","Snow halo"],spring:["花雨星环","Petal halo"],summer:["潮光星环","Surf halo"],fall:["焰枫星环","Maple halo"]},S_=[["吞日龙","Sun eater"],["虚空织者","Void weaver"],["万镜女王","Mirror queen"]],b_=[["星井倒映出两个月亮。带走哪一枚？","Two moons in a well. Which will you take?",["满月 · 生命 +2","Full · +2 HP"],["弯月 · 星屑 +4","Crescent · +4 shards"]],["流浪铁匠愿意替你重铸一件装备。","A wandering smith offers a new tool.",["锻盾 · 护盾 +2","Shield · +2 blocks"],["铸钥 · 星钥 +1","Key · +1 skip"]],["迷路的星鲸背上藏着两份礼物。","A lost whale carries two gifts.",["鲸歌 · 洞察 +1","Song · +1 Sight"],["星贝 · 星屑 +5","Shell · +5 shards"]]],Uu=[["心露 +2","Heal 2",3],["护盾 +2","Block 2",4],["星钥 +1","Key +1",5],["洞察 +1","Sight +1",6]],Fu=[["初始生命","Starting HP"],["每层护盾","Floor shield"],["初始星屑","Starting shards"]];function w_(i,e){const t=i.training;return!t||!Fu[e]||t.levels[e]>=3||t.points<=t.levels[e]?!1:(t.points-=t.levels[e]+1,t.levels[e]++,!0)}function Ns(i){const e=i.party.map(si),t=n=>e.includes(n);return[t("ward")&&i.skills[0]>0,t("track")&&i.skills[5]>0,t("swift")&&i.skills[3]>0,t("insight")&&i.skills[2]>0,i.party.includes("织夜")&&t("ward")]}const E_=[["反震 · 击败精英回复 1 心","Rebound · Heal 1 on elite wins"],["寻金 · 击败梦魇多得 2 星屑","Prospect · +2 shards per mob"],["突袭 · 梦魇少一轮","Ambush · One less mob round"],["明镜 · 预知翻倍","Mirror · Double Sight"],["双星 · 每层多一盾","Twin stars · +1 shield per floor"]];function Ti(i){const e=Math.imul(i.seed,2654435761)+Math.imul(i.floor,2246822519)>>>0;return{event:e%3,elite:i.abyss||i.floor%2===0?(e>>>5)%2:-1,legend:i.abyss?i.floor-1:i.floor%10===0?(Math.floor(i.floor/10)-1)%3:-1,sale:(e>>>9)%4}}function A_(i,e){const{event:t,sale:n}=Ti(i);if(e==="gift0"||e==="gift1"){if(i.gift)return!1;i.gift=e;const s=e==="gift1";t===0&&(s?i.shards+=4:i.hp+=2),t===1&&(s?i.skills[4]++:i.shield+=2),t===2&&(s?i.shards+=5:i.skills[2]++)}else if(/^buy[0-3]$/.test(e)){const s=Number(e.at(-1)),r=Uu[s][2]-+(s===n);if(i.shards<r||i.bought.includes(s))return!1;i.bought.push(s),i.shards-=r,s===0&&(i.hp+=2),s===1&&(i.shield+=2),s===2&&i.skills[4]++,s===3&&i.skills[2]++}else if(e==="vault"){if(!i.chest||i.vault)return!1;i.vault=!0,i.shards+=4,i.shield++}else return!1;return!0}function T_(i,e,t){var a;const{season:n,festival:s}=hi(t),r=i.training??(i.training={points:0,levels:[0,0,0]}),o=Ti(e).legend>=0;if(r.points+=o?3:1,o&&(Ut(i,"relic",1),Ut(i,"coin",120)),r.season!==s&&(r.season=s,r.clears=0),r.clears++,r.clears===10){const c=(a=i.album??(i.album={})).mantles??(a.mantles=[]);c.includes(n[0])||c.push(n[0]),e.prize=n[0]}}const Mf=[["星盾 · 每层多挡一次","Ward · Block one more hit per floor"],["复苏 · 恢复 3 心","Bloom · Heal 3 hearts"],["洞察 · 每战多预知一次","Sight · One more reveal per battle"],["破阵 · 守护者少一轮","Breach · One less boss round"],["星钥 · 跳过一道机关","Key · Skip one puzzle"],["炼金 · 每层多得 15 月币","Alchemy · 15 extra coins per floor"]],R_=[["焰尾蝠","Ember bat"],["棘刺灵","Thorn wisp"],["冰晶蛾","Frost moth"],["潮汐眼","Tide eye"]];function _l(i){let e=i.seed+Math.imul(i.floor,2654435761)>>>0;function t(d){return e=Math.imul(e,1664525)+1013904223>>>0,Math.floor(e/4294967296*d)}const n=Mo(e),s=t(5),r=t(5),o=[t(4),t(4)],a=[t(5),t(5)];o[1]===o[0]&&(o[1]=(o[1]+1)%4);const c=[0,1,2,3,4,5].filter(d=>![0,3].includes(d)||i.skills[d]<4),l=Array.from({length:3},()=>c.splice(t(c.length),1)[0]),f=[...o,r].map((d,x)=>Array.from({length:x===2?Math.max(3,Math.min(16,4+Math.floor(i.floor/2))-Math.min(4,i.skills[3])-Un(i).cut):Math.min(6,1+Math.ceil(i.floor/4))},(y,p)=>[t(3),(d+p+t(3))%3])),{elite:h,legend:m}=Ti(i);if(h>=0&&f[h].push([t(3),1],[t(3),2]),Ns(i)[2])for(const d of f.slice(0,2))d.pop();if(m>=0)for(let d=0;d<6;d++)f[2].push([t(3),(m+d)%3]);if((i.abyss?i.floor===3:i.floor%5===0)&&f.push(Array.from({length:Math.max(6,Math.min(18,9+Math.floor(i.floor/5))-Un(i).cut)},(d,x)=>[t(3),(x+t(3))%3])),i.abyss)for(const[d,x]of f.entries())for(let y=0;y<i.floor+2+(d===3?4:0);y++)x.push([t(3),t(3)]);return{map:n,theme:s,boss:r,enemies:o,locks:a,draft:l,battles:f}}function Ou(i,e){i.gear=Lo(e,i.party),i.linked=[],i.spent=!1,i.loot=[],i.stones=[],i.casts=[],i.eclipseWon=!1,i.recycled=0,Object.assign(i,{lit:[],defeated:[],won:!1,chest:!1,gift:null,bought:[],vault:!1,prize:null,picked:!1,shield:(i.armor||0)+Un(i).shield+Number(Ns(i)[4])+Math.min(4,i.skills[0])+Number(i.party.some(t=>si(t)==="ward"))})}function C_(i,e,t,n=!1){var r,o,a,c;if(!((r=i.saga)!=null&&r.reward)||!e.length||e.length>2||new Set(e).size!==e.length||!e.every(l=>t.includes(l)))return!1;const s={abyss:n,seed:Math.floor(Math.random()*2**32),floor:1,hp:5+(((o=i.training)==null?void 0:o.levels[0])||0),armor:((a=i.training)==null?void 0:a.levels[1])||0,shards:3+2*(((c=i.training)==null?void 0:c.levels[2])||0),party:e,skills:[0,0,0,0,0,0],rev:0};return Ou(s,i),i[n?"abyss":"run"]=s,!0}function P_(i,e,t){const n=e.abyss?i.abyss:i.run;if(!n||n.seed!==e.seed||n.rev!==e.rev||!n.hp)return!1;if(n.bought??(n.bought=[]),n.shards??(n.shards=3),n.won){if(t!=="next"||n.abyss&&n.floor===3)return!1;n.floor++,Ou(n,i)}else if(n.picked){if(/^(link|ultimate)[0-3]$/.test(t)){if(!dh(n,Number(t.at(-1)),t.startsWith("ultimate")))return!1}else if(/^cast[0-3]$/.test(t)){if(!xh(n,Number(t.at(-1))))return!1}else if(t==="eclipse"){if(!n.vault||n.eclipseWon||(n.abyss?n.floor!==3||n.lit.length!==2:n.floor%5))return!1;n.eclipseWon=!0,n.abyss?(Hi(i,n,7,!0),(i.album??(i.album={})).abyss=!0):Hi(i,n,7)}else if(t==="hit")n.shield?n.shield--:n.hp=Math.max(0,n.hp-(n.abyss?2:1));else if(t==="chest"){if(n.chest)return!1;n.chest=!0,n.hp++,sn(i,Date.now()),Ut(i,"dust",5)}else if(t==="mob0"||t==="mob1"){const s=Number(t.at(-1));if(n.defeated.includes(s))return!1;n.defeated.push(s);const r=Ti(n).elite===s;r&&(Hi(i,n),n.hp+=Un(n).heal),n.shards+=Un(n).shards+(r?5:2)+(Ns(n)[1]?2:0),r&&Ns(n)[0]&&n.hp++}else if([0,1,"skip0","skip1"].includes(t)){const s=Number(String(t).at(-1));if(!n.defeated.includes(s)||n.lit.includes(s))return!1;if(typeof t=="string"){if(!n.skills[4])return!1;n.skills[4]--}n.lit.push(s)}else if(t==="won"){if(n.lit.length!==2)return!1;n.won=!0,sn(i,Date.now()),T_(i,n,Date.now());const s=Ti(n).legend;s>=0&&Hi(i,n,s),n.prize&&Hi(i,n,3+Du.indexOf(n.prize)),Ut(i,"coin",30+Un(n).coins+15*n.skills[5]),Ut(i,"dust",5),n.floor%3===0&&Ut(i,"relic",1),n.abyss?n.floor===3&&Hi(i,n,-1,!0):i.depth=Math.max(i.depth||0,n.floor),i.depth>=3&&((i.album??(i.album={})).eclipse=!0),i.depth>=5&&(i.saga.ascended=!0)}else if(!A_(n,t))return!1}else{if(!_l(n).draft.includes(t))return!1;const s=Un(n).shield;n.skills[t]++,n.shield+=Un(n).shield-s,n.picked=!0,t===1&&(n.hp+=3),t===0&&n.shield++}return n.rev++,!0}function L_({title:i,hint:e,button:t,mode:n,archive:s,roster:r,selected:o,go:a,swap:c,save:l,r:f,plan:h}){var b,v,E;const m=n==="deepParty"||!!f.abyss,d=m?s.abyss:s.run,x=()=>c(0,!1),y=()=>c(0,m?"abyss":"endless"),p=_("最高通关 ","Best clear ")+(s.depth||0),{season:u,festival:g}=hi(Date.now()),S=s.training||{points:0,levels:[0,0,0]},M=S.season===g?S.clears:0,w=_(u[1],u[2])+" · "+Math.min(M,10)+"/10 "+_(...xl[u[0]]);if(n==="talents")i.textContent=_("永久天赋 · ","Talents · ")+S.points+_(" 点"," points"),e.textContent=_("新挑战生效。每级消耗 1 / 2 / 3 点。赛季累计通关 10 层得外观和限定神器。","Applies to new runs. Levels cost 1 / 2 / 3 points. Clear 10 floors this season for a look and artifact. ")+w,Fu.forEach(([D,A],I)=>t("train"+I,_(D,A)+" +"+S.levels[I]*(I===2?2:1)+" → "+(S.levels[I]===3?_("已满","MAX"):(I===2?2:1)*(S.levels[I]+1)),()=>{const T=Jt(C=>w_(C,I));T&&(s.training=T.training,a("talents"))}).disabled=S.levels[I]>=3||S.points<=S.levels[I]),t("tower",_("返回","Back"),()=>a("tower"));else if(n==="fortune"){const[D,A,...I]=b_[Ti(f).event];i.textContent=_("星途奇遇","Crossroads"),e.textContent=_(D,A),I.forEach((T,C)=>t("gift"+C,_(...T),()=>{l("gift"+C)&&a("")}))}else if(n==="vault")i.textContent=_("隐室 · 星砂宝库","Hidden vault"),e.textContent=f.vault?f.eclipseWon?_("已获得限定神器「星渊之眼」。","Abyss eye acquired."):_("宝库已开启。每五层可挑战蚀星兽。","Vault claimed. Eclipse beast appears every fifth floor."):_("星门背后藏着古老的防护符。","An ancient ward glows behind the gate."),f.abyss&&(e.textContent=f.eclipseWon?_("神话星渊之眼与深渊极光已解锁！","Mythic Abyss eye and Abyss aurora unlocked!"):_("第三层点亮两道机关后，领取宝库奖励可挑战渊皇。","Claim this vault and solve both seals on floor 3 to challenge the sovereign.")),f.vault||t("claimVault",_("领取 4 星屑和 1 盾","Take 4 shards + 1 shield"),()=>{l("vault")&&a("vault")}),t("shop",_("神秘商店","Mystery shop"),()=>a("shop"));else if(n==="shop")i.textContent=_("神秘商店 · 星屑 ","Mystery shop · Shards ")+(f.shards??3),e.textContent=_("每种商品每层限购一次。★ 本层特价","One of each per floor. ★ Floor deal"),Uu.forEach(([D,A,I],T)=>{var F;const C=T===Ti(f).sale,z=I-Number(C),k=(F=f.bought)==null?void 0:F.includes(T);t("buy"+T,(C?"★ ":"")+_(D,A)+" · "+(k?_("售罄","Sold"):z+" ✦"),()=>{l("buy"+T)&&a("shop")}).disabled=k||(f.shards??3)<z});else if(n==="tower")i.textContent=_("无尽梦境","Endless dreams")+" · "+p,e.textContent=_("两名伙伴同行。每层击退两只梦魇、解机关、挑战守护者。第三层解锁蚀月羽冠，第五层织夜进化。","Bring up to two friends. Defeat two nightmares, solve seals and face a keeper. Floor 3 grants the Eclipse crest. Nightweaver evolves on floor 5."),e.textContent+=" "+w,t("talents",_("永久天赋 ","Talents ")+S.points,()=>a("talents")),d!=null&&d.hp&&t("resumeRun",_("续玩 · 第 ","Resume · F")+d.floor+" ♥"+d.hp,y),t("deep",_("深渊副本","Abyss"),()=>a("deep")),t("party",_("新挑战","New run"),()=>a("party"));else if(n==="deep")i.textContent=_("深渊 · 三重试炼","Abyss · Three trials"),e.textContent=_("独立进度。每层迎战传说首领，破盾后每次失误扣 2 心。第三层解开两道机关，先回宝库击败渊皇，再挑战守护者。奖励神话装备与深渊极光外观。","Separate save. Three legends. Unshielded misses cost 2 HP. On floor 3 solve both seals, then visit the vault before the keeper. Defeat the Abyss sovereign for mythic gear and the Aurora look."),(b=s.abyss)!=null&&b.hp&&!(s.abyss.floor===3&&s.abyss.won)&&t("resumeDeep",_("深渊续玩","Resume Abyss"),()=>c(0,"abyss")),t("deepParty",_("深渊组队","Abyss party"),()=>a("deepParty"));else if(n==="party"||n==="deepParty"){i.textContent=_("选择伙伴 ","Choose party ")+o.length+"/2",e.textContent=d!=null&&d.hp?_("开始新挑战会替换当前挑战进度，保留纪录与奖励。","Starting replaces this run. Records and rewards stay."):_("选择一至两名伙伴。每层选一次强化。","Select one or two friends. Draft one perk per floor."),e.textContent+=_(" 鹿配星盾、狐配炼金、疾行配破阵、洞察伙伴配洞察。织夜与守护伙伴每层多一盾。"," Pair Ward with deer, Alchemy with foxes, Breach with Dash and Sight with Insight. Nightweaver + a defender adds a shield.");const D=Lo(s,o);if(D.combo>=0){const A=Xi[D.combo];e.textContent+=" ✦ "+_(...A)+" · "+_(...A.slice(2,4))+(D.ultimate?" · "+_(...A.slice(4))+" · "+_(...If[D.combo]):"")}for(const[A,I]of r.entries())t("ally"+A,(o.includes(I)?"✓ ":"")+vt(I),()=>{const T=o.indexOf(I);T>=0?o.splice(T,1):(o.length===2&&o.shift(),o.push(I)),a(n)});t("startRun",_("开始挑战","Begin run"),()=>{Jt(A=>C_(A,o,r,m))?y():e.textContent=_("存档失败，请重试","Could not save. Retry.")}).disabled=!o.length}else if(n==="draft"){i.textContent=_("第 ","Floor ")+f.floor+_(" 层 · 选择强化"," · Pick a perk")+" ♥"+f.hp,e.textContent=_("本局持续生效。护盾强化上限 4，破阵上限 4。","Run perks persist. Ward and Breach cap at 4.");for(const D of h.draft)t("perk"+D,_(...Mf[D]),()=>{l(D)&&a("fortune")})}else if(n==="lost")i.textContent=_("梦醒 · 第 ","Awake · Floor ")+f.floor+" · "+p,e.textContent=_("本局结束，已获得的奖励保留。","Run over. Your earned rewards are safe."),t("retry",_("重新组队","New party"),()=>a(m?"deepParty":"party")),t("leaveRun",_("返回主线","Back to saga"),x);else if(n==="cleared"){i.textContent=m?_("深渊通关 ","Abyss cleared ")+f.floor+"/3":_("通关 · 第 ","Cleared · Floor ")+f.floor+" · "+p,e.textContent="✦ "+(30+Un(f).coins+15*f.skills[5])+_(" 月币 · 5 星砂"," coins · 5 dust")+(f.floor%3===0?_(" · 古钥匙"," · Ancient key"):"")+(!f.abyss&&f.floor===3?_(" · 蚀月羽冠已解锁，前往收藏册穿戴。"," · Eclipse crest unlocked in Companions."):"")+(f.floor===5?_(" · 织夜进化为星翼形态，每战额外预知一次。"," · Nightweaver evolved into Starwing. One extra reveal per fight."):""),e.textContent+=(f.abyss||f.floor%10===0?_(" · 传说奖励 +120 月币、古钥匙、3 天赋点"," · Legendary bonus +120 coins, key, 3 talent points"):_(" · 天赋点 +1"," · Talent +1"))+" · "+(f.prize?_("解锁 ","Unlocked ")+_(...xl[f.prize]):w);const D=(f.loot||[]).map(A=>{var I;return(I=s.armory)==null?void 0:I.items.find(T=>T.id===A)}).filter(Boolean);if(D.length&&(e.textContent+=_(" · 本层掉落 "," · Loot ")+D.map(bi).join(" / ")),(v=f.stones)!=null&&v.length&&(e.textContent+=_(" · 宝石 ×"," · Gems ×")+f.stones.length),f.recycled&&(e.textContent+=_(" · 自动分解 ×"," · Auto-salvaged ×")+f.recycled),f.abyss&&f.floor===3){e.textContent+=_(" · 神话装备已入库。"," · Mythic gear added to Armory."),t("leaveRun",_("深渊通关 · 返回","Abyss complete · Exit"),x);return}t("nextFloor",_("下一层","Next floor"),()=>{l("next")&&y()}),t("leaveRun",_("稍后继续","Save & exit"),x)}else{i.textContent=f.party.map(T=>vt(T)).join(" × ")+" · "+p,e.textContent="♥ "+f.hp+" · ♢ "+f.shield+`
`+f.skills.map((T,C)=>T?_(...Mf[C]).split(" · ")[0]+" ×"+T:"").filter(Boolean).join(" · "),e.textContent+=" · "+Ns(f).map((T,C)=>T?_(...E_[C]):"").filter(Boolean).join(" · ");const D=Un(f),A=[["护盾","Shield",D.shield],["预知","Sight",D.reveal],["星屑","Shards",D.shards],["月币","Coins",D.coins],["首领减轮","Rounds off",D.cut],["精英回复","Elite heal",D.heal]].filter(T=>T[2]).map(([T,C,z])=>_(T,C)+" +"+z);A.length&&(e.textContent+=_(" · 本层装备 "," · Active gear ")+A.join(" / "));const I=Xi[(E=f.gear)==null?void 0:E.combo];I&&(e.textContent+=" · "+_(...I)+" · "+_(...I.slice(2,4))+(f.gear.ultimate?" ✦ "+_(...I.slice(4))+" · "+_("击败双怪后可用，每层一次","Once per floor after both mobs"):"")),t("shop",_("神秘商店","Mystery shop"),()=>a("shop")),f.gift||t("fortune",_("奇遇","Encounter"),()=>a("fortune")),t("leaveRun",_("保存并返回","Save & exit"),x)}}const Bu=i=>[0,1,2,3].every(e=>{var t;return(t=i==null?void 0:i.endings)==null?void 0:t.includes(e)}),Vi=i=>{var e,t;return((t=(e=i.saga)==null?void 0:e.night)==null?void 0:t.rooms.filter(n=>n.won).length)||0};function D_(i){const e=i.saga;if(!(e!=null&&e.reward)||e.night)return!1;const t=[0,1,2,3,4];for(let n=4;n>0;n--){const s=Math.floor(Math.random()*(n+1));[t[n],t[s]]=[t[s],t[n]]}return e.night={seed:Math.floor(Math.random()*1e8),rooms:t.map(n=>({event:n,lit:[],won:!1,chest:!1}))},!0}function I_(i,e){const t=Mo(i+e*3571);return t.strikes.push(...Mo(i+e*3571+1).strikes.slice(0,e===4?4:2)),t}const N_=(i,e)=>(i.event+e+(e%2?1:0)+Math.floor(e/3))%3;function U_(i,e,t){var s,r;const n=(r=(s=i.saga)==null?void 0:s.night)==null?void 0:r.rooms[e];if(!n||e>Vi(i))return!1;if(t===0||t===1){if(n.lit.includes(t))return!1;n.lit.push(t)}else if(t==="chest"){if(n.chest)return!1;n.chest=!0,sn(i,Date.now()),Ut(i,"dust",15)}else if(t==="listen"||t==="guard"){if(n.choice||n.lit.length!==2)return!1;n.choice=t}else if(t==="won"){if(!n.choice||n.won||n.lit.length!==2)return!1;n.won=!0,sn(i,Date.now()),Ut(i,"coin",100),e===4&&Ut(i,"totem5",1)}else return!1;return!0}function F_(i){var e;return!((e=i.saga)!=null&&e.victory)||!Bu(i.saga)||i.saga.dawn?!1:(sn(i,Date.now()),Ut(i,"totem6",1),i.saga.dawn=!0,!0)}const O_=[["无声的钟","Silent bell","钟摆停在你出生前一刻。","The pendulum stopped just before your birth.","钟里藏着你第一次笑的声音。","Inside the bell you hear your very first laugh."],["逆流来信","Letter upstream","一封湿透的信逆流而上，收件人是织夜。","A sodden letter floats upstream to Nightweaver.","信上只有一行：这次，换我等你回家。","One line remains. “My turn to wait for you at home.”"],["睡着的树","Sleeping tree","树在梦里轻声喊你的名字。","A tree whispers your name in its sleep.","树根缠着一枚旧路标，箭头指向你的枕边。","Roots cradle a signpost pointing to your pillow."],["雪中足迹","Snow prints","身后的脚印比你们多一双。","An extra trail of footsteps follows you.","是年幼的织夜。它一直害怕独自醒来。","A younger Nightweaver was afraid to wake alone."],["掉色的星","Fading star","星星的光从织夜指尖漏下。","Starlight slips through Nightweaver’s fingers.","每一束光都是一个醒来后仍记得它的人。","Each ray belongs to someone who remembered it after waking."]],bs=[{name:["天空之城","Sky City"],boss:["风翼狮鹫","Wind griffin"],story:["狮鹫把城里最后一阵风藏在钥匙中。钟声响起，沉睡百年的浮岛终于再次起航。","The griffin hid the last wind inside the key. As the bells ring, the city sails again after a century asleep."],colors:[9549805,8551332,14600089,16768393,15723519],signs:["☀","☾","✦"]},{name:["海底遗迹","Sunken Ruins"],boss:["潮汐水母","Tide medusa"],story:["钥匙是一枚鲸歌音叉。水母点亮珊瑚，失散的鲸群循着歌声找到了回家的路。","The key hums like a whale. The medusa lights the coral, and a lost pod follows the song home."],colors:[342360,1267047,3115401,7208946,16748214],signs:["≈","◇","☾"]},{name:["魔法森林","Enchanted Grove"],boss:["古树鹿灵","Elder stag"],story:["鹿灵用钥匙打开树洞，里面藏着每个离家孩子的笑声。风吹过时，整片森林都笑了。","The stag unlocks a hollow full of laughter left by children who grew up. A breeze sets the whole forest laughing."],colors:[1262142,2380359,5804118,14286733,16753883],signs:["♧","✿","☀"]},{name:["冰雪城堡","Ice Castle"],boss:["霜晶王后","Frost queen"],story:["王后把最后一场春雨冻成了钥匙。你们把它捧暖，城堡的每一扇窗都开出了花。","The queen froze the last spring rain into a key. Warmed in your hands, it makes flowers bloom in every castle window."],colors:[3491457,5732268,10081789,12255231,13347839],signs:["❄","♢","✦"]},{name:["永夜星环","Midnight Halo"],boss:["终焉守护者 · 织夜","Nightweaver"],story:["星匣里是织夜守护的第一场梦：四座小岛第一次点灯。","Inside lies the first dream Nightweaver kept. Four islands light their lamps for the first time."],colors:[2298947,4732014,16760689,7733215,15052287],signs:["☀","☾","✦"]}];function B_(i,e){if(i===4){const n=Array.from({length:4},(o,a)=>(e+a*(e%2?1:3))%4),s=["羽","珠","种","钥"].map((o,a)=>_(o,["Wind","Tide","Seed","Key"][a]));let r=0;return{view:()=>[_("逆流星轨","Rewind")+" "+r+"/4",_("从右向左触碰信物 ","Tap right to left ")+n.map(o=>s[o]).join(" · "),s],press(o){return r=o===n[3-r]?r+1:0,r===4}}}if(i===1){let n=0,s=0;const r=e%2?4:2;return{view:()=>[_("潮汐池","Tide pools")+" "+n+"/3 · "+s+"/5",_("让右池恰好有 "+r+" 格水。倒水直到满或空。","Leave "+r+" units on the right. Pour until full or empty."),[_("满左","Fill L"),_("满右","Fill R"),"→","←",_("清左","Drain L"),_("清右","Drain R")]],press(o){if(o===0&&(n=3),o===1&&(s=5),o===2){const a=Math.min(n,5-s);n-=a,s+=a}if(o===3){const a=Math.min(s,3-n);s-=a,n+=a}return o===4&&(n=0),o===5&&(s=0),s===r}}}if(i===2){const n=[0,1,2,3],s=["✿","♧","❀","✾"];for(let o=3;o>0;o--){const a=e%(o+1);[n[a],n[o]]=[n[o],n[a]],e=Math.floor(e/2)}let r=0;return{view:()=>[_("花径 ","Bloom ")+r+"/4",_("按花瓣数从少到多授粉，点错重来。","Pollinate from fewest petals to most. Mistakes reset."),n.map((o,a)=>s[a]+" "+(o+3))],press(o){return r=n[o]===r?r+1:0,r===4}}}const t=[1+e%3,e%4,(e+1)%4];return{view:()=>[_("冰轮 ","Ice dials ")+t.map(n=>"↑→↓←"[n]).join("　"),_("全部转向上。转一格，右邻也会转。","Point all arrows up. Each dial turns its right neighbor too."),["1 ↻","2 ↻","3 ↻"]],press(n){for(let s=n;s<Math.min(3,n+2);s++)t[s]=(t[s]+1)%4;return t.every(s=>s===0)}}}function k_(i,e,t){return(e+[2,0,1,t%2?2:0,[2,0,1][t%3]][i])%3}function z_(i,e,t,n,s){const[r,o,a,c,l]=bs[i].colors,f=new Jn(1,0),h=new An(1,1,8),m=new kt(1,1,1,8),d=new Rt(1,.07,5,24),x=new Map;function y(u,g,S,M,w,b,v,E=s,D=!1,A=0){const I=t(e,u,g,S,M,w,b,v,E,D);I.rotation.z=A;const T=E.uuid+I.material.uuid;x.has(T)||x.set(T,[]),x.get(T).push(I)}function p(u,g,S,M){y(u,S/2,g,M,S,M,o,m);for(const w of[.5,S-.42,S])y(u,w,g,M*1.16,.18,M*1.16,a,m);y(u,S+M,g,M*1.15,M*2,M*1.15,i===3?c:l,h),y(u,S+M*2+.25,g,.14,.42,.14,c,n,!0);for(let w=0;w<6;w++)y(u+Math.sin(w*1.047)*M*.95,S*.65,g+Math.cos(w*1.047)*M*.95,.14,.75,.14,c,s,!0)}for(let u=0;u<32;u++){const g=u*Math.PI/16,S=19+3*(u%3),M=S*Math.sin(g),w=S*Math.cos(g),b=3+u%6;if(i===4)y(M,b,w,2,2,2,a,d,!0),y(M,b,w,.8,1.65,.8,u%2?c:l,n,!0),y(M,b-4,w,1.15,2,1.15,o,n);else if(i===0)p(M,w,b,1.35),y(M,-1,w,3.6,1.1,2.3,16512767,f),y(M-1.8,-.65,w,1.8,1.5,1.6,16512767,f);else if(i===1){y(M,b/2,w,.72,b,.72,a,m),y(M,b,w,2,.42,2,o);for(let v=-2;v<=2;v++)y(M+v*.46,1.1,w+1.4,.14,2.8-Math.abs(v)*.5,.14,l,m,!1,-v*.32);for(let v=0;v<3;v++)y(M+.44*v,b+v*.8,w,.17,.17,.17,c,f,!0)}else if(i===2){y(M,2,w,.74,5,.74,5452871,m);for(let v=-1;v<=1;v++)y(M+v*1.3,b*.7+1-Math.abs(v),w,2.6,2,2.6,v===0?a:o,f);y(M,2.3,w+1,.32,.52,.32,l,n,!0)}else p(M,w,b+2,1.9),y(M,0,w,3.7,2,3.7,15268607,f)}for(let u=0;u<36;u++){const g=u%6*4-12,S=Math.floor(u/6)*4-12;if(i===0)y(g,2.1,S,.48,.08,.48,c,m),u%3===0&&y(g,2.47,S,.56,.56,.56,c,d,!0);else if(i===1){for(let M=-1;M<=1;M++)y(g+M*.2,1.96,S,.065,.86-Math.abs(M)*.18,.065,l,m,!1,-M*.58);y(g,2.52,S,.085,.085,.085,c,f,!0)}else if(i===2){y(g,1.78,S,.68,.37,.68,a,f),y(g,2.08,S,.26,.26,.26,l,f,!0);for(let M=0;M<3;M++)y(g+.3+M*.34,.17,S+.46,.16,.22,.16,M%2?c:l,f)}else for(let M=-1;M<=1;M++)y(g+.24*M,1.94,S,.24,1.65-Math.abs(M)*.7,.24,M?l:c,h,!1,-M*.36)}for(let u=-10;u<=10;u+=4)for(let g=-10;g<=10;g+=4){const S=(g+u)%8===0?1:-1,M=g+S*1.4,w=u-1.38;if(i===0){for(let b=0;b<3;b++)y(M+b*.22,.3+b*.16,w,.34,.17,.32,16773091,f);y(M,.83,w,.29,.29,.29,c,d,!0)}else if(i===1){for(let b=0;b<4;b++)y(M+.18*Math.cos(b*3),.33+b*.34,w,.1,.1,.1,c,d,!0);for(let b=-1;b<=1;b++)y(M+b*.17,.25,w+.22,.08,.54,.08,l,m,!1,-b*.44)}else if(i===2){y(M,.38,w,.13,.83,.13,16766622,m),y(M,.79,w,.45,.28,.45,l,f);for(let b=-1;b<=1;b++)y(M+b*.19,.99-Math.abs(b)*.055,w,.056,.056,.056,c,f,!0)}else for(let b=-1;b<=1;b++)y(M+b*.2,.52,w,.16,.78-Math.abs(b)*.25,.16,b?l:c,n,!1,-b*.43)}for(const u of x.values()){const g=new Zi(u[0].geometry,u[0].material,u.length);u.forEach((S,M)=>{S.updateMatrix(),g.setMatrixAt(M,S.matrix),e.remove(S)}),e.add(g)}}function G_(i,e,t,n){const[,s,r,o,a]=bs[i].colors,c=new Jn(1,1),l=(f,h,m,d,x,y,p,u=c,g=0)=>{const S=t(e,f,h,m,d,x,y,p,u,p===o);S.rotation.z=g};l(0,1.62,0,.79,i===1?.55:.97,.74,i===1?a:s);for(const f of[-1,1])if(l(.32*f,1.72,.68,.105,.17,.085,o,n),i===4){l(f*.95,1.85,-.2,1,1.7,1,r,new Rt(1,.05,5,28),-f*.48);for(let h=0;h<4;h++)l(f*(1+h*.34),2.7-h*.44,-.2,.24,.55,.24,h%2?o:a,n,-f*.8)}else if(i===0){l(0,1.42,.85,.23,.26,.36,r,n);for(let h=0;h<5;h++)l(f*(.85+h*.21),1.7+h*.12,0,.24,.95-h*.08,.14,h%2?o:a,n,-f*.6)}else if(i===1)for(let h=0;h<4;h++)l(f*(.11+h*.18),.88,0,.055,.63+h*.025,.055,h%2?o:r,c,f*.16);else if(i===2){l(f*.65,2.65,0,.085,.84,.095,r,c,-f*.44);for(let h=0;h<3;h++)l(f*(.76+h*.23),2.54+h*.3,0,.065,.36,.065,o,n,-f*.72)}else{l(f*.6,1.12,0,.47,.98,.47,r,n,f*.55);for(let h=0;h<3;h++)l(f*h*.22,2.55,0,.16,.64-h*.1,.16,o,n,-f*h*.25)}}function Us(i,e,t,n,s){let r=7;for(const g of i)r=r*31+g.charCodeAt(0)>>>0;const o=new Ft;e.add(o);const a=new it().setHSL(r%360/360,.83,.73),c=s.form;c&&a.lerp(new it(c.color),.72);const l=s.skin;l&&a.setHex({abyss:5570520,winter:11333631,spring:16750285,summer:4521915,fall:16746786,eclipse:12747263,aegis:16760180,plume0:10481663,plume1:16755928,plume2:5832676,plume3:16759396,rose:16749254,aqua:6220543,star:11901439}[l]);const f=new gn({color:a,emissive:a,emissiveIntensity:.47,roughness:.18}),h=new Nt({color:16770471}),m=new Nt({color:1188675}),d=new $t(1,14,10);function x(g,S,M,w,b,v,E,D=d){const A=new pt(D,g);return A.position.set(S,M,w),A.scale.set(b,v,E),o.add(A),A}if(["winter","spring","summer","fall"].includes(l)&&(x(f,0,.23,0,1,1,1,new Rt(.24,.014,5,24)).rotation.x=1.25),l==="abyss"){const g=new yt;for(const S of[-1,1])for(let M=0;M<4;M++)x(M%2?f:h,S*(.18+.042*M),.16-M*.055,-.11,.032,.2-M*.02,.04,g).rotation.z=-S*(.46+.3*M)}if(s.ascended||l==="eclipse"){const g=new yt;for(let S=0;S<7;S++){const M=(S-3)*.38;x(S%2?h:f,.29*Math.sin(M),.32*Math.cos(M),-.08,.026,.069,.026,g).rotation.z=-M}if(s.ascended)for(const S of[-1,1])x(f,S*.27,.08,-.08,.054,.21,.06,g).rotation.z=-S*.83}if(i==="织夜"){const g=new Rt(.19,.009,5,24);for(const S of[-1,1])x(h,0,.06,-.085,1,1.45,1,g).rotation.z=.65*S;x(f,0,.31,0,.034,.062,.034,new yt)}x(f,0,0,0,.155,.142,.14);const y=[];for(const g of[-1,1])x(m,g*.054,0,.13,.013,.023,.012),y.push(x(h,g*.182,.035,-.022,.111,.035,.046)),/狐|猫|兔|狗|鹿/.test(i)&&(x(f,g*.095,.128,0,.062,/兔/.test(i)?.225:.124,.055,new An(1,1,6)).rotation.z=-g*.24);x(h,0,.238,0,1,1,1,new Rt(.12,.009,6,26)).rotation.x=1.3;const p=new Ft;if(o.add(p),c){const g=new yt(1);for(let S=0;S<6;S++){const M=S*Math.PI/3;if(c.id==="wind"){const w=S%2?1:-1,b=Math.floor(S/2);x(f,w*(.26-b*.025),.1-b*.06,-.04,.165-b*.02,.028,.03,g).rotation.z=w*(.65-b*.32)}else{const w=c.id==="bloom",b=x(S%2?h:f,Math.cos(M)*.19,w?.22:Math.sin(M)*.24,w?Math.sin(M)*.19:-.08,.04,w?.074:.038,.035,g);p.add(b)}}c.id==="moon"&&p.add(x(h,0,0,-.08,1,1,1,new Rt(.24,.007,5,32))),s.master&&x(h,0,.36,0,.05,.085,.05,g)}if(l!=null&&l.startsWith("plume")||/霜铃兔|樱羽雀|潮汐鲸|枫灯狐/.test(i))for(const g of[-1,1])for(let S=0;S<4;S++){const M=x(S===3?h:f,g*(.16+S*.034),.13-S*.042,-.09,.034,.15-S*.014,.035,new yt(1));M.rotation.z=-g*(.55+S*.24)}if(l==="aqua")for(const g of[-1,1])for(let S=0;S<3;S++){const M=x(f,g*(.21+S*.017),.105-S*.065,-.06,.165,.036,.02);M.rotation.z=g*(.6-S*.33)}if(l==="rose")for(let g=0;g<8;g++){const S=g*Math.PI/4;x(g%2?h:f,Math.cos(S)*.15,.155,Math.sin(S)*.15,.048,.06,.038,new yt(1))}if(l==="star"){const g=x(f,0,-.09,0,1,1,1,new Rt(.235,.012,6,32));g.rotation.x=1.2;for(let S=-2;S<=2;S++)x(h,.075*S,-.18-.03*(2-Math.abs(S)),-.07,.025,.06,.025,new yt(1))}if(l==="aegis"){for(let g=-2;g<=2;g++)x(h,g*.067,.22+.024*(2-Math.abs(g)),.09,.044,.085,.035,new yt(1));x(f,0,.31,.11,.035,.07,.035,new yt(1))}if(n(o,a,1.24,0,.67),!t)return o;const u=t.register(o,i);return u.spirit=!0,(g,S,M,w,b,v=1)=>{const E=v*(innerWidth<620?.48:1.28);o.position.set(g.x+E*Math.cos(S)-2.15*Math.sin(S),g.y+.36+.09*Math.sin(M*2),g.z-E*Math.sin(S)-2.15*Math.cos(S)),w&&o.position.lerp(b,.22),f.emissiveIntensity=w?1.2+.4*Math.sin(M*7):.47,p.rotation[(c==null?void 0:c.id)==="moon"?"z":"y"]=M*.7,o.rotation.y=S-v*.22,y.forEach((D,A)=>D.rotation.z=(A?1:-1)*(.45+.53*Math.sin(M*6)))}}function H_({room:i,renderer:e,glow:t,sparks:n,keys:s,joy:r,reset:o,exit:a,chart:c,id:l,swap:f,hard:h,still:m,ping:d}){var Ye,st;const x=h==="abyss",y=x?"abyss":"run",p=x||h==="endless",u=p?_l(bn()[y]):null;p&&(h=!1,l=u.theme);const g=Es(),S=bs[l],[M,w,b,v]=S.colors,E=p?u.map:h?I_(bn().saga.night.seed,l):Mo(g.week+l*7919),D=ws();!p&&!h&&l===4&&E.strikes.push((E.strikes[1]+1)%3,(E.strikes[0]+2)%3);let A=Jt(pe=>{const be=ch(pe),Pe=__(pe);return Pf(pe)||be||Pe})||bn(),I=xr(A),T=p?A[y]:h?A.saga.night.rooms[l]:Ra(A,g.week,l);const C={},z=[...new Set([...h?["织夜"]:[],...Er(D),...Object.keys(D.friends).filter(pe=>pn(pe,D).unlocked)])];(Ye=A.saga)!=null&&Ye.reward&&!z.includes("织夜")&&z.push("织夜");const{elite:k,legend:F}=p?Ti(T):{elite:-1,legend:-1},V=p&&T.party.some(pe=>si(pe)==="swift"),X=(((st=A.run)==null?void 0:st.party)||z).slice(0,2),P=new Ar,Y=new dn(68,innerWidth/innerHeight,.04,125);P.background=new it(x?1247275:M),P.fog=new Os(x?3610443:M,.035),P.add(new Rr(16772351,9924257,1.8));const de=new Is(16770732,2.3);de.position.set(-8,14,6),P.add(de);const ye=n(P,innerWidth<900?p?320:480:980,44,20,v,.18),we=pe=>new Z((pe%nn-2.5)*4,0,(Math.floor(pe/nn)-2.5)*4),ie=pe=>Math.floor((pe.z+12)/4)*nn+Math.floor((pe.x+12)/4),le=new cn(1,1,1),Te=new yt(1),Q=new Map;function j(pe,be,Pe,We,Ze,nt,lt,Lt,Je=le,Vt=!1){const Mt=Lt+":"+Vt;Q.has(Mt)||Q.set(Mt,Vt?new Nt({color:Lt}):new gn({color:Lt,flatShading:!0}));const fn=new pt(Je,Q.get(Mt));return pe.add(fn),fn.position.set(be,Pe,We),fn.scale.set(Ze,nt,lt),fn}j(P,0,-1,0,19,1.9,19,3289173,new kt(1,.77,1,18)),j(P,0,-.23,0,18,.3,18,w,new kt(1,1,1,18)),j(P,0,-2.5,0,120,.1,120,1656427);const J=j(P,-10,11,-27,3,3,3,16770988,new $t(1,24,16),!0);t(J,16767634,4,0,.6),z_(l,P,j,Te,le);const ve=j(P,0,-2.42,0,22,22,22,v,new Rt(1,.001,4,64),!0);ve.rotation.x=Math.PI/2;const q=[],$=[];function Me(pe,be,Pe){const We=Pe?4.22:.28,Ze=Pe?.28:4.22;q.push([pe,be,We/2+.235,Ze/2+.235]),$.push(j(P,pe,.61,be,We,1.22,Ze,w),j(P,pe,1.25,be,We+.04,.09,Ze+.04,b),j(P,pe,.96,be,We+.02,.038,Ze+.02,v,le,!0))}for(let pe=0;pe<nn*nn;pe++){const{x:be,z:Pe}=we(pe);$.push(j(P,be,-.09,Pe,3.98,.18,3.98,pe%2?w:M));for(const We of E.links[pe]){const Ze=we(We).sub(we(pe)).normalize();for(let nt=0;nt<3;nt++){const lt=.7+nt*.48;$.push(j(P,be+Ze.x*lt,.012,Pe+Ze.z*lt,.13,.018,.13,9156794))}}if(pe%3===1){const We=j(P,be-1.6,.45,Pe-1.6,.08,.36,.08,16768902,Te,!0);t(We,16756050,7,0,.52)}E.links[pe].includes(pe+1)||Me(be+2,Pe,!1),E.links[pe].includes(pe+nn)||Me(be,Pe+2,!0),pe%nn===0&&Me(be-2,Pe,!1),pe<nn&&Me(be,Pe-2,!0),$.push(j(P,be-2,.8,Pe-2,.48,1.65,.48,3748703),j(P,be-2,1.84,Pe-2,.16,.29,.16,v,Te,!0))}for(const pe of Q.values()){const be=$.filter(We=>We.material===pe);if(!be.length)continue;const Pe=new Zi(be[0].geometry,pe,be.length);be.forEach((We,Ze)=>{We.updateMatrix(),Pe.setMatrixAt(Ze,We.matrix),P.remove(We)}),P.add(Pe)}const Ee=pe=>{const be=new Ft;return be.position.copy(we(pe)),P.add(be),be},De=E.locks.map(pe=>{const be=Ee(pe);j(be,0,.22,0,.72,.44,.72,4338519,new kt(1,1,1,8));const Pe=j(be,0,1.1,0,.44,.65,.44,16759410,Te,!0);return t(be,16760420,3,1,.85),Pe}),ce=Ee(E.secret);j(ce,0,.36,0,1.36,.72,.87,11687235);for(const pe of[-.48,.48])j(ce,pe,.4,0,.12,.86,.99,16762717);j(ce,0,.85,0,1.45,.18,.96,16702322),t(ce,16761960,3,1,.8);const Ie=Ee(E.guardian);if(G_(F>=0?[0,4,3][F]:(u==null?void 0:u.boss)??l,Ie,j,Te),F>=0){const pe=[16749398,11501823,10027001][F];Ie.scale.setScalar(1.14);for(const be of[-1,1])if(F===0)j(Ie,be*.51,2.62,.18,.14,.82,.18,pe,Te,!0).rotation.z=-be*.46,j(Ie,be*.17,1.42,.92,.18,.09,.26,pe,Te,!0);else if(F===1)for(let Pe=0;Pe<3;Pe++)j(Ie,be*(.55+Pe*.18),.7,-.1,.065,.73,.08,pe,Te,!0).rotation.z=be*(.2+Pe*.22);else j(Ie,be*1.22,1.86,.12,.38,.78,.11,pe,Te,!0);j(Ie,0,1.9,-.65,1.9,1.9,1.9,pe,new Rt(1,.04,6,32),!0);for(let be=0;be<8;be++){const Pe=be*Math.PI/4;j(Ie,1.92*Math.sin(Pe),1.9+1.92*Math.cos(Pe),-.55,.18,.42,.2,pe,Te,!0).rotation.z=-Pe}}let Se;function Ue(){if(!Se){Se=new Ft,P.add(Se),Se.position.x=80,j(Se,0,-.25,0,15,.5,16,w),j(Se,0,3,-4,16,8,.4,w);for(const pe of[-1,1]){j(Se,pe*4,3,0,.4,8,12,w);for(let be=0;be<3;be++)j(Se,pe*3,3,be*3-3,.56,6,.56,b),j(Se,pe*2.8,2,be*3-3,.24,1,.24,v,Te,!0)}j(Se,0,2,-2.9,2.3,2.3,1,v,new Rt(1,.045,5,40),!0),j(Se,0,.6,0,2,1.2,2,b),j(Se,0,2.2,0,.78,1,.78,16764776,Te,!0),t(Se,16759123,4,2.2,.2)}}const Fe=p?E.locks.map((pe,be)=>{const Pe=Ee(pe),We=u.enemies[be],Ze=[16741724,9565075,8966143,12418303][We];if(be===k){Pe.scale.setScalar(1.2);for(let nt=-1;nt<=1;nt++)j(Pe,.36*nt,2.38,.1,.16,.4,.16,16760900,Te,!0)}j(Pe,0,1.35,0,.83,1,.68,Ze,Te);for(const nt of[-1,1]){j(Pe,.24*nt,1.45,.4,.09,.16,.09,16774314,Te,!0);for(let lt=0;lt<=We;lt++)j(Pe,nt*(.67+.11*lt),1.45-.22*lt,0,.25+.1*We,.61,.19,Ze,Te,lt===0).rotation.z=-nt*(We+1)*.32}return Pe}):[];let ge=2,re,Ae,B;const qe=()=>ge===3?re:ge===2?Ie:Fe[ge];function Ge(pe){K=pe,o(),G=[],ae()}t(Ie,v,5,1.5,.6);const Oe=we(Ms),Le=new Ft;P.add(Le),j(Le,0,.45,0,.24,.39,.24,16772004,Te,!0),t(Le,16762209,1.15,.47,.76);const at=new _u(16763522,5,6);at.position.y=1.55,Le.add(at);const $e=n(P,400,17,3,16768392,.14),je=new Map;let U,R,oe,Ce=0,te=.4,fe=performance.now(),G=[],H=-1,W=-1,K="",he=0,N=!1,se=!1,O=!1,ee=0;const xe=[...E.lamps],Re=xe.map((pe,be)=>B_((u==null?void 0:u.locks[be])??l,pe+be));let Be,ue,ke=0;const ze=[],Ne=n(P,100,1.6,2,v,.28);Ne.visible=!1;const tt=document.createElement("div");tt.id="ruins",i.append(tt),i.classList.add("islandWalk","inRuins");const ot=(pe,be,Pe,We)=>{const Ze=document.createElement(be);return Ze.textContent=Pe,We&&(Ze.onclick=We),pe.append(Ze),Ze},Pt=ot(tt,"div","");Pt.className="rBar",ot(Pt,"button",_("回馆","Exit"),a),p||ot(Pt,"button",_("海图","Chart"),c);const _t=ot(Pt,"button",_("换岛","Islands"),()=>f((l+1)%(h?Math.min(5,Vi(A)+1):I.every(Boolean)?5:4)));function Yt(){K=p?"stats":"saga",o(),G=[],ae()}const on=ot(Pt,"button","",Yt);on.id="sagaOpen",_t.id="swapIsland",_t.hidden=p;const Wt=ot(Pt,"button","",()=>p||h?Yt():gi((z.indexOf(U)+1)%z.length)),Kt=ot(tt,"canvas","");Kt.width=Kt.height=264,Kt.id="rMap";const ft=Kt.getContext("2d"),Bt=ot(tt,"div","");Bt.className="rPanel";const Dt=ot(Bt,"strong",""),wt=ot(Bt,"div",""),Tn=ot(Bt,"div","");wt.setAttribute("aria-live","polite");const $n=ot(tt,"output","");$n.hidden=!0;function ut(pe,be,Pe){const We=ot(Tn,"button",be,Pe);return We.dataset.ruin=pe,We}function gi(pe){if(U=p?T.party[0]:z[pe],ue&&(ue.visible=!1),Be=p?T.party[1]:h?z[1]:z.length>1?z[(pe+1)%z.length]:null,Be&&!je.has(Be)){const be=Us(Be,P,null,t,pn(Be,D));be.scale.setScalar(2),je.set(Be,be)}if(ue=je.get(Be),ue&&(ue.visible=!0),oe=si(U||""),R&&R!==ue&&(R.visible=!1),!je.has(U)){const be=U?Us(U,P,null,t,pn(U,D)):new Ft;U||(P.add(be),t(be,v,1,0,1)),be.scale.setScalar(2),je.set(U,be)}R=je.get(U),R.visible=!0,Wt.textContent=(U?vt(U):_("萤火","Firefly"))+" · "+{ward:_("守护","Shield"),track:_("寻宝","Scout"),insight:_("解锁","Insight"),swift:_("疾行","Dash")}[oe]+(z.length>1?" ↻":""),Be&&(Wt.textContent=vt(U)+" × "+vt(Be)+" ↻"),Wt.disabled=!h&&z.length<2,h&&(Wt.textContent=vt("织夜")+" ✦ "+Vi(A)+"/5"),(oe==="track"||L()||p&&T.party.some(be=>si(be)==="track"))&&(se=!0),K==="boss"&&oe!=="ward"&&(N=!1),Pi(),ae()}function Pi(){ft.fillStyle="#071533e6",ft.fillRect(0,0,264,264),ft.strokeStyle="#a1bde2",ft.lineWidth=4;for(const[be,Pe,We,Ze]of q)ft.beginPath(),ft.moveTo(132+10*(be-(We>Ze?2:0)),132+10*(Pe-(We<Ze?2:0))),ft.lineTo(132+10*(be+(We>Ze?2:0)),132+10*(Pe+(We<Ze?2:0))),ft.stroke();ft.lineWidth=3,ft.strokeStyle="#91ffe7",ft.beginPath(),ft.moveTo(132+Oe.x*10,132+Oe.z*10);for(const be of G)ft.lineTo(132+be.x*10,132+be.z*10);ft.stroke();function pe(be,Pe,We){const Ze=we(be);ft.fillStyle=We,ft.font="bold 28px system-ui",ft.textAlign="center",ft.fillText(Pe,132+Ze.x*10,142+Ze.z*10)}E.locks.forEach((be,Pe)=>pe(be,T.lit.includes(Pe)?"✓":String(Pe+1),"#ffdd87")),pe(E.guardian,"♛","#ff97ca"),(se||T.chest)&&pe(E.secret,"◆","#9bfdea"),ft.save(),ft.translate(132+Oe.x*10,132+Oe.z*10),ft.rotate(-Ce),ft.fillStyle="white",ft.beginPath(),ft.moveTo(0,-12),ft.lineTo(-9,10),ft.lineTo(9,10),ft.fill(),ft.restore()}const Li=pe=>{K||O||(G=[we(ie(Oe)),...E.path(ie(Oe),pe).map(we)],ae(),Pi())};Kt.onclick=pe=>{const be=Kt.getBoundingClientRect(),Pe=We=>Math.max(0,Math.min(5,Math.floor((We*26.4-1.2)/4)));Li(Pe((pe.clientX-be.left)/be.width)+6*Pe((pe.clientY-be.top)/be.height))};function tn(pe){const be=Jt(Pe=>p?P_(Pe,T,pe):h?U_(Pe,l,pe):lh(Pe,g.week,pe,Date.now(),l));return be?(p&&!T.picked&&(u.battles=_l(be[y]).battles),A=be,I=xr(be),T=p?be[y]:h?be.saga.night.rooms[l]:Ra(be,g.week,l),d(880),Pi(),!0):(ae(_("请重新进岛，检查存档或活动时间。","Re-enter and check storage or the week.")),!1)}const xi=S.signs;function Gs(pe){return performance.now()<ke&&ze.includes(pe)}let _i=0,Di=!1;function L(){return U==="织夜"||Be==="织夜"}function ne(){var pe;K="boss",he=0,_i=Number(L())*((Vi(A)>=4?2:1)+ +!!((pe=A.saga)!=null&&pe.ascended))+(p?T.skills[2]+Number(T.party.some(be=>si(be)==="insight")):0),p&&(_i+=Un(T).reveal),p&&Ns(T)[3]&&(_i*=2),p&&(E.strikes=u.battles[ge].map(be=>be[0])),N=p?T.shield:h?+(Vi(A)>=2)+ +(T.choice==="guard"):oe==="ward"||performance.now()<ke||L()&&Vi(A)>=2,o(),G=[],ae()}function ae(pe=""){var Lt,Je,Vt,Mt,fn,Zt,Ii,Rn;if(Tn.replaceChildren(),Bt.scrollTop=0,ce.visible=!T.chest&&(se||W===E.secret),Ie.visible=!T.won,De.forEach((rt,et)=>{p&&(Fe[et].visible=!T.defeated.includes(et)),rt.visible=!T.lit.includes(et)&&(!p||!Fe[et].visible)}),Wt.disabled=!p&&!h&&z.length<2||K==="boss",Bt.classList.toggle("expanded",!!K),O){Dt.textContent=_("新一周已开启","A new week begins"),wt.textContent=_("回馆后重新登岛。","Exit and re-enter.");return}const be=I.filter(Boolean).length;on.disabled=K==="boss",on.textContent=_("主线 ","Saga ")+be+"/4";const Pe=A.saga||{};function We(){Di=!1,K="choice",ae()}const Ze=Vi(A),nt=h?O_[T.event]:null;h&&(Wt.textContent=vt("织夜")+" ✦ "+Ze+"/5"),h&&(on.textContent=_("夜巡 ","NG+ ")+Ze+"/5"),p&&(on.textContent=(x?_("深渊 ","Abyss "):"∞ ")+T.floor+" · ♥"+T.hp+" ♢"+T.shield,Wt.textContent=T.party.map(rt=>vt(rt)).join(" × "),K!=="party"&&K!=="deepParty"&&K!=="armory"&&(K=T.hp?T.won?"cleared":T.picked?K:"draft":"lost"),Bt.classList.toggle("expanded",!!K));function lt(){Pe.reward&&ut("tower",_("∞ 无尽梦境","∞ Endless"),()=>Ge("tower")),Bu(Pe)&&ut("dawn",_("✦ 真结局","✦ True ending"),()=>{if(!Pe.dawn){const rt=Jt(F_);if(!rt)return ae(_("请重新进岛","Please re-enter"));A=rt}K="dawn",ae()}),Pe.reward&&ut("night",_("二周目 · 织夜","NG+ · Nightweaver")+" "+Ze+"/5",()=>{if(!Pe.night){const rt=Jt(D_);if(!rt)return ae(_("请重新进岛","Please re-enter"));A=rt}f(Math.min(Ze,4),!0)})}if(re&&(re.visible=K==="boss"&&ge===3),(K==="vault"||K==="shop")&&Ue(),Se&&(Se.visible=K==="vault"||K==="shop"),Bt.classList.toggle("armory",K==="armory"),K==="armory")M_({archive:A,title:Dt,hint:wt,button:ut,go:Ge,roster:z,state:C});else if(["talents","fortune","vault","shop","tower","deep","deepParty","stats","draft","party","lost","cleared"].includes(K))["tower","stats","cleared","lost"].includes(K)&&ut("armory",_("装备库","Armory")+" ◆"+(((Lt=A.armory)==null?void 0:Lt.ore)||0),()=>{Object.assign(C,{view:"list",page:0,slot:0,back:K}),Ge("armory")}),K==="vault"&&T.vault&&(x?T.floor===3&&T.lit.length===2:T.floor%5===0)&&!T.eclipseWon&&ut("eclipse",x?_("挑战渊皇","Abyss sovereign"):_("挑战蚀星兽","Eclipse beast"),()=>{re??(re=m_(P,j,Te,x)),ge=3,ne()}),L_({title:Dt,hint:wt,button:ut,mode:K,archive:A,roster:z,selected:X,go:Ge,swap:f,save:tn,r:T,plan:u});else if(K==="dawn")Dt.textContent=_("真结局 · 天亮以后","True ending · After sunrise"),wt.textContent=_("四条时间线在海边相遇。你认出一直替自己守夜的，是每一个不肯忘记伙伴的你。织夜吹熄星灯，第一次陪你看见了日出。获得传说家具「晨曦之心」。","Four timelines meet on the shore. The keeper in each was you, refusing to forget a friend. Nightweaver blows out the lamp. For the first time you share a sunrise. Legendary dawn heart unlocked.");else if(h&&K==="saga")Dt.textContent=_("织夜 · 夜巡","Nightweaver · Night watch")+" "+Ze+"/5",wt.textContent=_("依次攻克五岛，手动解开机关。织夜能追踪暗箱，每战可预知一次。胜两岛增加护盾，四岛可预知两次，五岛获得传说织星仪。","Clear five islands in order. Solve seals by hand. Nightweaver tracks caches and reveals one move per duel. Win twice for a shield, four times for two reveals and five for the legendary star loom."),ut("normal",_("返回一周目","Normal mode"),()=>f(0,!1)),ut("resume",_("继续夜巡","Continue NG+"),()=>f(Math.min(Ze,4),!0));else if(K==="event"){Dt.textContent=_(nt[0],nt[1]),wt.textContent=_(nt[2],nt[3]);for(const[rt,et]of[["listen",_("倾听 · 秘闻","Listen · Lore")],["guard",_("封印 · 护盾","Seal · Shield")]])ut(rt,et,()=>{tn(rt)&&(K="echo",ae())})}else if(K==="echo")Dt.textContent=_(nt[0],nt[1]),wt.textContent=T.choice==="listen"?_(nt[4],nt[5]):_("织夜将回声织成一层护盾。","Nightweaver turns the echo into a shield."),ut("fight",_("开始挑战","Begin duel"),ne);else if(K==="saga")lt(),Dt.textContent=_("消失的第五岛","The lost fifth island")+" · "+be+"/4",wt.textContent=be===4?_("四枚信物拼成星门。去永夜星环唤醒织夜。","Four seals form a gate. Wake Nightweaver in Midnight Halo."):_("四岛曾共守一场梦。战胜各岛守护者，找回四枚永久信物。","Four islands shared one dream. Defeat their guardians to recover four permanent seals."),Ta.forEach(([rt,et,dt,Et],mt)=>{ut("chapter"+mt,(I[mt]?"✦ ":"◇ ")+_(...bs[mt].name)+" · "+_(rt,et),()=>{I[mt]?wt.textContent=_(dt,Et):l!==mt?f(mt):(K="",ae())})}),be===4&&l!==4&&ut("portal",_("进入永夜星环","Enter Midnight Halo"),()=>f(4)),Pe.victory&&ut("replay",_("重选结局","Revisit ending")+" "+(((Je=Pe.endings)==null?void 0:Je.length)||0)+"/4",We);else if(K==="choice"){const rt=Di?0:[U,Be].filter(Boolean).reduce((et,dt)=>{var Et,mt;return et+pn(dt,D).score+(((mt=(Et=A.life)==null?void 0:Et.thanks)==null?void 0:mt[dt])||0)},0);Dt.textContent=_("织夜 · 谁来守梦？","Nightweaver · Who will watch?"),wt.textContent=pe||_("队伍羁绊 "+rt+" · 一起经历梦境或完成心愿，满 5 点伙伴就会参与抉择。","Party bond "+rt+" · Share dreams or grant wishes. At 5 points your friends join the decision."),!Di&&rt>=5&&ut("solo",_("独自决定","Decide alone"),()=>{Di=!0,ae()}),[_("接过星灯","Take the lamp"),_("放归旧梦","Free the dreams")].forEach((et,dt)=>ut("path"+dt,et,()=>{const Et=Jt(mt=>rh(mt,dt,rt));if(!Et)return ae(_("存档失败，请重试","Could not save. Retry."));A=Et,K="ending",d(1175),ae()}))}else if(K==="ending"){const[rt,et,dt,Et]=sh[Pe.last];Dt.textContent=_(rt,et)+" · "+Pe.endings.length+"/4",wt.textContent=_(dt,Et)+_(" 首通：传说伙伴织夜、300 月币。每个新结局赠 10 星砂。"," First clear: legendary Nightweaver and 300 coins. Each new ending grants 10 dust."),lt(),ut("replay",_("重选结局","Revisit ending"),We)}else if(K==="lock"&&((u==null?void 0:u.locks[H])??l)){const rt=Re[H],[et,dt,Et]=rt.view();Dt.textContent=et,wt.textContent=dt,Et.forEach((mt,bt)=>ut("lamp"+bt,mt,()=>{d(380+bt*50),rt.press(bt)&&tn(H)&&(K=""),ae()})),!p&&!h&&(oe==="insight"||Gs("insight"))&&ut("solve",_("星灵解锁","Unlock"),()=>{tn(H)&&(K="",ae())})}else if(K==="lock")Dt.textContent=_("共鸣机关 · ","Resonance · ")+xe[H].toString(2).padStart(4,"0").split("").reverse().map(rt=>rt==="1"?"●":"○").join(" "),wt.textContent=_("点击会翻转自身和相邻灯。让四盏灯全亮。","Flip a lamp and its neighbors. Light all four."),ah.forEach((rt,et)=>ut("lamp"+et,String(et+1),()=>{xe[H]^=rt,d(430+et*85),xe[H]===15&&tn(H)?(K="",ae(_("机关解开了！","Seal released!"))):ae()})),!p&&!h&&(oe==="insight"||Gs("insight"))&&ut("solve",_("星灵解锁","Unlock"),()=>{tn(H)&&(K="",ae())});else if(K==="boss"){Dt.textContent=(p&&ge===k?_("精英 ","Elite "):p&&ge===2&&F>=0?_("传说 ","Legend "):"")+(p?_(...ge===3?x?["渊皇","Abyss sovereign"]:["蚀星兽","Eclipse beast"]:ge===2?F>=0?S_[F]:bs[u.boss].boss:R_[u.enemies[ge]]):_(...S.boss))+" · "+(he+1)+"/"+E.strikes.length+"　"+xi[E.strikes[he]]+(N?" ♡":"");const rt=[_("☀ 克 ☾，☾ 克 ✦，✦ 克 ☀","☀ beats ☾, ☾ beats ✦, ✦ beats ☀"),_("模仿水母的潮汐符号。","Match the medusa’s sign."),_("跟随下一季：♧ → ✿ → ☀ → ♧","Next season: ♧ → ✿ → ☀ → ♧"),he%2?_("退一格：❄ ← ♢ ← ✦ ← ❄","Step back in ❄ → ♢ → ✦ → ❄"):_("镜像：选择相同符号。","Mirror the same sign.")];wt.textContent=(pe||"")+" "+(l===4?[rt[0],_("选择相同符号","Match the sign"),_("下一符号：☀ → ☾ → ✦ → ☀","Next: ☀ → ☾ → ✦ → ☀")][he%3]:rt[l]);const et=p?u.battles[ge][he][1]:N_(T,he),dt=h||p?(E.strikes[he]+et)%3:k_(l,E.strikes[he],he);if(h||p){const bt=[_("同符号","Match"),_("向右一格","Next"),_("向左一格","Previous")];wt.textContent=(pe||"")+" "+bt[et]+" · "+xi.join(" → ")+" → "+xi[0]}p&&ge===2&&F>=0&&he>=E.strikes.length-6&&(wt.textContent=_("终焉阶段 · ","Final phase · ")+wt.textContent);const Et=p?(Vt=T.gear)==null?void 0:Vt.power:-1,mt=p&&((Mt=T.casts)==null?void 0:Mt.includes(ge));if(mt&&[1,5].includes(Et)&&(wt.textContent="✦ "+xi[dt]+" · "+wt.textContent),xi.forEach((bt,Xt)=>ut("counter"+Xt,bt,()=>{if(Xt===dt){if(he===E.strikes.length-1){if(p&&ge===3){tn("eclipse")&&Ge("vault");return}if(p&&ge!==2){tn("mob"+ge)&&Ge("lock");return}tn("won")&&(K="story",ae());return}he++,d(650),ae()}else if(p){const Ni=T.shield;tn("hit")&&(N=T.shield,ae(Ni?_("护盾抵挡","Blocked"):x?_("生命 −2","HP −2"):_("失去一心","Lost a heart")))}else N?(N=Number(N)-1,ae(_("伙伴替你挡住了反击！","Your friend blocked the strike!"))):(he=0,ae(_("重新挑战。","Retry.")))})),p&&Xi[(fn=T.gear)==null?void 0:fn.combo]){let Ni=function(Hs){tn((Hs?"ultimate":"link")+ge)&&(Ae&&Ae(1/0,B),Ae=vf(P,[2,1,4][bt],m,Hs),B=qe(),Qe=0,he=Math.min(E.strikes.length-1,he+ph(bt,Hs)),N=T.shield,d(Hs?1280:960),ae(Hs?_(...If[bt])+" · ":_(...Xt.slice(2,4))+" · "))};const bt=T.gear.combo,Xt=Xi[bt];(Zt=T.linked)!=null&&Zt.includes(ge)||ut("link","✧ "+_(...Xt),()=>Ni(!1)),T.gear.ultimate&&!T.spent&&ge>=2&&T.defeated.length===2&&ut("ultimate","✦ "+_(...Xt.slice(4)),()=>Ni(!0))}if(ri[Et]&&!mt){const bt=ri[Et],Xt=ut("cast","✦ "+_(...bt),()=>{tn("cast"+ge)&&(Ae&&Ae(1/0,B),Ae=vf(P,Et,m),Qe=0,B=qe(),N=T.shield,he=Math.min(E.strikes.length-1,he+[2,0,0,1,0,0,1,2][Et]),d(1080),ae(_(...bt.slice(2))+" · "))});Xt.style.borderColor="#"+bt[4].toString(16).padStart(6,"0"),Xt.title=_(...bt.slice(2))}(L()||p)&&_i&&ut("reveal",_("预知","Foresight")+" ×"+_i,()=>{_i--,ae(_("选 ","Pick ")+xi[dt]+" · ")})}else if(K==="story"&&h)Dt.textContent=_("夜巡胜利","Night watch")+" · "+Ze+"/5",wt.textContent=_("获得 100 月币。","100 coins earned. ")+(T.choice==="listen"||T.chest?_(nt[4],nt[5]):_("开启暗箱可找回秘闻。","Open the cache for lost lore."))+(l===4?_(" 传说织星仪已送到家园。"," Legendary star loom delivered."):Ze===2?_(" 织夜领悟星盾。"," Star shield unlocked."):Ze===4?_(" 预知次数升至两次。"," Two reveals unlocked."):""),l<4?ut("advance",_("下一岛","Next island"),()=>f(l+1)):ut("normal",_("返回一周目","Normal mode"),()=>f(0,!1));else if(K==="story")if(Dt.textContent=_("守护者的誓言","The keeper’s oath"),wt.textContent=(T.chest?_(...S.story)+" ✦ "+_(...qn["totem"+l]):_("「我在等一把钥匙。」去迷宫尽头的岔路找隐藏宝箱。","“I await a key.” Search a dead end for a hidden chest."))+_(" 已获守望星冠和 60 月币。"," Keeper crown and 60 coins earned."),l===4)ut("decide",_("决定织夜的命运","Decide their fate"),We);else{const[rt,et,dt,Et]=Ta[l];Dt.textContent="✦ "+_(rt,et)+" · "+be+"/4",wt.textContent=_(dt,Et)+" "+wt.textContent,ut("next",be===4?_("进入永夜星环","Enter Midnight Halo"):_("下一枚信物","Next seal"),()=>f(be===4?4:I.indexOf(!1)))}else{const rt=E.locks.indexOf(W),et=E.locks.find((dt,Et)=>!T.lit.includes(Et))??E.guardian;Dt.textContent=_(...S.name)+" · "+_("机关 ","Seals ")+T.lit.length+"/2",wt.textContent=pe||(G.length?_("正在寻路，移动可中断","Following trail. Move to stop."):_("拖动环顾，点地图行走。","Drag to look. Tap map to walk.")),x&&T.floor===3&&T.lit.length===2&&!T.eclipseWon&&(wt.textContent=_("先去宝库挑战渊皇，击败守护者后本层结束。","Visit the vault for the sovereign before defeating the keeper."),T.chest&&W!==E.secret&&ut("secretRoute",_("去宝库","Vault"),()=>Li(E.secret))),p&&W===E.secret&&T.chest&&ut("vault",_("进入隐室","Hidden vault"),()=>Ge("vault")),W===E.secret&&!T.chest?ut("cache",_("开启暗箱","Open cache"),()=>{if(tn("chest")){if(p){Ge("vault");return}K=T.won?"story":"",ae(p?_("生命 +1 · 星砂 +5","Heart +1 · Dust +5"):h?_("星砂 ×15","15 dust"):_("古钥匙、星砂 ×5 和秘钥座！","Key, 5 dust and a key shrine!"))}}):rt>=0&&!T.lit.includes(rt)?ut("lock",p&&!T.defeated.includes(rt)?_("击退梦魇","Battle"):_("解机关","Puzzle"),()=>{if(H=rt,p&&!T.defeated.includes(rt)){ge=rt,ne();return}K="lock",o(),G=[],ae()}):W===E.guardian&&T.lit.length===2&&!T.won?ut("duel",_("挑战守护者","Challenge"),()=>{ge=2,h&&!T.choice?(K="event",o(),G=[],ae()):ne()}):T.won?ut("story",_("重读誓言","Story"),()=>{K="story",ae()}):ut("guide",et===E.guardian?_("去守护者","Guardian"):_("去机关","Find seal"),()=>Li(et)),!T.chest&&W!==E.secret&&ut("seek",_("寻宝","Treasure"),()=>{if(p||se||L()||oe==="track"||Gs("track"))Li(E.secret);else{const dt=we(E.secret),Et=(dt.z<0?_("北","north"):_("南","south"))+(dt.x<0?_("西","west"):_("东","east"));wt.textContent=_("暗箱藏在"+(dt.x<0?"西":"东")+(dt.z<0?"北":"南")+"方的岔路尽头。","Search the "+Et+" dead ends.")}})}if(p&&K==="lock"&&ge===k&&((Ii=T.loot)!=null&&Ii.length)){const rt=(Rn=A.armory)==null?void 0:Rn.items.find(et=>et.id===T.loot[0]);rt&&(wt.textContent+=" · "+_("掉落 ","Loot ")+bi(rt))}if(p&&!K&&ut("shop",_("商店","Shop")+" "+(T.shards??3),()=>Ge("shop")),p&&K==="lock"&&T.skills[4]&&ut("key",_("星钥","Key")+" ×"+T.skills[4],()=>{tn("skip"+H)&&Ge("")}),!p&&!h&&Be&&!T.won&&!K&&!O){const rt=[oe,si(Be)],et=rt.includes("track")?_("双星寻宝","Twin trail"):rt.includes("insight")?_("共鸣解锁","Twin key"):_("星盾疾行","Star rush"),dt=ut("combo",et,()=>{ze.splice(0,2,...rt),ke=performance.now()+15e3,rt.includes("track")&&(se=!0),d(1046),Pi(),ae(_("合击 15 秒，疾行和护盾","15s dash + shield")+(rt.includes("insight")?_("、解锁"," + unlock"):""))});dt.disabled=performance.now()<ke}K&&!["draft","lost","cleared"].includes(K)&&ut("close","×",()=>{K="",ae()})}W=Ms,gi(0);const me=(pe,be)=>!q.some(([Pe,We,Ze,nt])=>Math.abs(pe-Pe)<Ze&&Math.abs(be-We)<nt),_e=new Z;let He=0,Qe=0,Ve="";return{start(){},finish(){},tap(){},move(pe,be,Pe){K||(Ce-=be*.006,te=Cs.clamp(te+Pe*.005,.25,1.18))},frame(pe){const be=Math.max(0,Math.min(.075,(pe-fe)/1e3));if(fe=pe,pe>ee&&(ee=pe+1500,!p&&!h&&!O&&Es().week!==g.week&&(O=!0,K="",G=[],ae())),K&&Ve===K&&innerWidth<900&&pe-Qe<(K==="armory"?100:50))return;if(Qe=pe,Ve=K,!K&&!O){const Ze=r.x+Number(s.has("KeyD"))-Number(s.has("KeyA")),nt=r.y+Number(s.has("KeyS"))-Number(s.has("KeyW"));Ce+=be*2*(Number(s.has("ArrowLeft"))-Number(s.has("ArrowRight")));const lt=pe<ke?10:oe==="swift"||V?7:4.6;if(Ze||nt)G=[],_e.set(Ze*Math.cos(Ce)+nt*Math.sin(Ce),0,nt*Math.cos(Ce)-Ze*Math.sin(Ce)).clampLength(0,1).multiplyScalar(be*lt),me(Oe.x+_e.x,Oe.z)&&(Oe.x+=_e.x),me(Oe.x,Oe.z+_e.z)&&(Oe.z+=_e.z);else if(G.length){const Lt=G[0],Je=Oe.distanceTo(Lt);Oe.lerp(Lt,m||Je<.04?1:Math.min(1,be*lt/Je)),Oe.distanceTo(Lt)<.03&&(G.shift(),G.length||ae())}ie(Oe)!==W&&(W=ie(Oe),ae())}if(Le.position.copy(Oe),R.position.set(Oe.x+.52*Math.cos(Ce),.94+(m?0:.13*Math.sin(pe*.003)),Oe.z-.52*Math.sin(Ce)),R.rotation.y=Ce,ue&&(ue.position.set(Oe.x-.56*Math.cos(Ce),.88+(m?0:.1*Math.cos(pe*.004)),Oe.z+.56*Math.sin(Ce)),ue.rotation.y=Ce),Ne.visible=pe<ke,m||(Ne.rotation.y=pe*.004),$n.hidden=!Ne.visible,Ne.visible){const Ze="✦ "+Math.ceil((ke-pe)/1e3)+"s";$n.textContent!==Ze&&($n.textContent=Ze)}Ne.position.copy(Oe),ke&&pe>=ke&&(ke=0,ae()),Ie.rotation.y=Math.atan2(Oe.x-Ie.position.x,Oe.z-Ie.position.z);const Pe=innerHeight>innerWidth?8.2:7.5,We=Math.cos(te)*Pe;if(Y.aspect!==innerWidth/innerHeight&&(Y.aspect=innerWidth/innerHeight,Y.updateProjectionMatrix()),Y.position.set(Oe.x+We*Math.sin(Ce),1.15+Math.sin(te)*Pe,Oe.z+We*Math.cos(Ce)),Se!=null&&Se.visible)Y.position.set(80,3.1,Y.aspect<1?6.8:5.3),Y.lookAt(80,Y.aspect<1?1.5:.65,0);else if(["boss","event","echo"].includes(K)){const Ze=p?qe():Ie,{x:nt,z:lt}=Ze.position,Lt=ge===3?0:Math.atan2(-nt,-lt);Ze.rotation.y=Lt;const Je=ge===3||F>=0&&ge===2?Y.aspect<1?9:6:Y.aspect<1?6.8:4.6;Y.position.set(nt+Math.sin(Lt)*Je,4.5,lt+Math.cos(Lt)*Je),Y.lookAt(nt,Y.aspect<1?1.35:.55,lt)}else Y.lookAt(Oe.x,.62,Oe.z);m||($e.rotation.y=pe*7e-5),m||(ye.rotation.y=pe*25e-6,Ie.position.y=.2*Math.sin(pe*.002),De.forEach(Ze=>Ze.rotation.y=pe*.001)),!K&&pe-He>(innerWidth<900?110:75)&&(Pi(),He=pe),Ae&&Ae(pe,B)===!1&&(Ae=null),e.render(P,Y)},dispose(){i.classList.remove("islandWalk","inRuins"),tt.remove(),P.traverse(pe=>{var be,Pe;pe.isInstancedMesh&&pe.dispose(),(be=pe.geometry)==null||be.dispose(),(Pe=pe.material)==null||Pe.dispose()})}}}function V_({room:i,chart:e,renderer:t,glow:n,sparks:s,keys:r,exit:o,still:a,ping:c}){const l=Es(),f=Sl[l.season],h=f[6],m=["☾","✦","◇","☀"];let d=No(bn(),l.week);const x=ws(),y=Er(x)[0]||Object.keys(x.friends).find(ge=>pn(ge,x).unlocked),p=y?vt(y):_("引路萤火","Firefly"),u=new Ar,g=new Zl(-7,7,7,-7,.1,80);g.position.set(0,15,13),g.lookAt(0,0,0);const S=new Ft;u.add(S,new Rr(16772863,5461126,2.1));const M=new Is(16772305,2.2);M.position.set(-6,10,4),u.add(M);const w=s(u,360,10,6,h,.18),b=[_("从左往右 ","Left to right "),_("从右往左 ","Right to left "),_("先两端后中间 ","Outer pair first "),_("先中间后两端 ","Inner pair first ")],v=[[0,1,2,3],[3,2,1,0],[0,3,1,2],[1,2,0,3]][l.pattern],E=[];v.forEach((ge,re)=>E[ge]=l.order[re]);function D(ge,re,Ae,B,qe,Ge=!1){const Oe=new pt(ge,Ge?new Nt({color:re}):new gn({color:re,flatShading:!0}));return S.add(Oe),Oe.position.set(Ae,B,qe),Oe}const A=(ge,re,Ae,B,qe,Ge)=>D(new kt(ge,ge*.91,re,12),Ge,Ae,B,qe);A(5.35,1.4,0,-.96,0,3421273);const I=A(5.2,.36,0,-.33,0,f[7]);A(5.12,.04,0,-.54,0,h);for(let ge=0;ge<3;ge++){const re=D(new Rt(5.6+ge*.55,.016,4,72),ge===0?h:5462158,0,-1.15,0,!0);re.rotation.x=Math.PI/2}for(let ge=0;ge<26;ge++){const re=ge*2.4+l.angle,Ae=4.7+ge%4*.12,B=Ae*Math.sin(re),qe=Ae*Math.cos(re);ge%4===0?(A(.08,.7,B,.18,qe,5519705),D(l.season===0?new An(.5,1.35,6):new Jn(.49,0),h,B,.83,qe)):D(new yt(.16+ge%3*.06),ge%3?f[7]:h,B,.04,qe).scale.y=1+ge%4*.5}const T=y?Us(y,u,null,n,pn(y,x)):new Ft;y||(u.add(T),n(T,16768902,1,0,1)),T.scale.setScalar(2.3),T.position.set(0,.8,1.35);const C=new Ft;u.add(C);const z=new pt(new $t(.19,14,10),new Nt({color:16772546}));C.add(z),n(C,16760156,1.4,0,.94),C.position.set(0,.34,1.5);const k=document.createElement("div");k.id="voyage",i.append(k);const F=(ge,re,Ae,B)=>{const qe=document.createElement(re);return qe.textContent=Ae,B&&(qe.onclick=B),ge.append(qe),qe},V=F(k,"div","");V.className="vTop",F(V,"strong",_(f[0],f[1])+" · "+_("至 ","Until ")+l.end),F(V,"button",_("迷宫","Maze"),e),F(V,"button",_("回馆","Exit"),o);const X=F(k,"div","");X.className="vInfo";const P=F(X,"strong",""),Y=F(X,"div","");Y.setAttribute("aria-live","polite");const de=F(X,"div",""),ye=F(de,"button",p+" · "+_("引路","Guide"),De),we=F(de,"button","",()=>{const ge=[4,5,6].find(re=>!d.petals.includes(re));ge&&Ee(ge)}),ie=new Map;D(new cn(1.25,.67,.85),12086321,0,.2,0);const le=D(new cn(1.32,.18,.93),16767618,0,.61,0,!0);for(const ge of[-.46,.46])D(new cn(.11,.86,.98),16761187,ge,.28,0);D(new cn(.28,.31,.15),16765569,0,.35,.44,!0),D(new yt(.113),h,0,.35,.55,!0);for(let ge=0;ge<2;ge++){const re=D(new Rt(1.16+ge*.22,.022,4,48),h,0,-.11,0,!0);re.rotation.x=Math.PI/2}const Te=[];let Q=null,j=null,J=0,ve=performance.now(),q=0,$=!1;function Me(ge,re,Ae,B){const qe=new Z(re,.34,Ae),Ge=F(k,"button",B,()=>Ee(ge));Ge.className="vMark",Ge.dataset.rune=ge;const Oe=D(new yt(ge<4?.43:.24),ge<4?16768420:h,re,.52,Ae,!0);n(Oe,h,1.5,0,.65),ie.set(ge,{pos:qe,b:Ge,stone:Oe})}for(let ge=0;ge<4;ge++){const re=ge*Math.PI/2+l.angle,Ae=3.4*Math.cos(re),B=3.4*Math.sin(re);A(.76,.4,Ae,.02,B,4340325),A(.64,.07,Ae,.25,B,h),Me(l.layout[ge],Ae,B,m[l.layout[ge]]);const qe=D(new cn(1.65,.04,.085),h,Ae*.58,-.085,B*.58,!0);qe.rotation.y=-re,Te[l.layout[ge]]=qe;for(const Ge of[-.32,.32]){const Oe=D(new cn(.32,.055,.28),9999799,Ae*.58+Ge*Math.cos(re),-.09,B*.58+Ge*Math.sin(re));Oe.rotation.y=-re}}for(let ge=0;ge<3;ge++){const re=(ge+l.week%4+.5)*Math.PI/2+l.angle;Me(ge+4,3.35*Math.cos(re),3.35*Math.sin(re),f[8])}Me("chest",0,0,"✧");function Ee(ge){$||(d.chest&&ge<4&&J&&(J=0,ce()),j=ge,Q=ie.get(ge).pos.clone())}function De(){if(!$){if(d.chest&&d.echo<5){J=performance.now()+4e3,ce();return}d.chest||Ee(d.lit===4?"chest":l.order[d.lit])}}function ce(ge=""){const re=d.chest&&d.echo<5;I.material.color.setHex(re?5320819:f[7]),w.material.color.setHex(re?16761087:h),u.background=new it(re?2298946:664647);for(const[B,{b:qe,stone:Ge}]of ie){qe.hidden=B==="chest"?d.lit!==4||d.chest:B>=4?d.petals.includes(B):d.echo===5,Ge.visible=!qe.hidden&&B!=="chest";const Oe=typeof B=="number"&&B<4&&!d.chest&&l.order.slice(0,d.lit).includes(B);B<4&&Te[B].material.color.setHex((re?l.echo.slice(0,d.echo).includes(B):Oe||d.chest)?16771729:3222614),qe.classList.toggle("lit",Oe),qe.disabled=Oe||$}le.rotation.x=d.chest?-1:0,le.position.y=d.chest?.93:.61,ye.hidden=d.echo===5,ye.textContent=re?_("重看星序","Reveal code"):p+" · "+_("引路","Guide"),we.textContent=f[8]+" "+d.petals.length+"/3 · "+vt(f[2]),we.disabled=d.petals.length===3;const Ae=re?l.echo:E;P.textContent=d.echo===5?_("秘境通过 · ","Vault cleared · ")+_(f[4],f[5]):re?_("回声秘境 ","Echo vault ")+d.echo+"/5　"+Ae.map((B,qe)=>J>performance.now()||qe<d.echo?m[B]:"·").join(" "):d.lit===4?_("✧ 打开中央宝箱","✧ Open the chest"):b[l.pattern]+Ae.map(B=>m[B]).join(" "),Y.textContent=ge||(re?_("记住星序后依次点亮，解锁限定外观。","Repeat the code to unlock a look."):d.echo===5?_("在伙伴收藏册换装。","Equip in Collections → Friends."):_("按线索点石碑，收集三枚季节印记。","Tap runes in order. Gather 3 seasonal seals."))}function Ie(ge){const re=Jt(B=>oh(B,l.week,ge));if(!re){ce(_("进度已变化，请返回重进或检查存储。","Reopen the island or check storage."));return}d=re.voyage;let Ae="";ge==="chest"?(J=performance.now()+4800,Ae="✦ "+_(...qn["beacon"+l.season])+_(" +20 月币 · 记住星序！"," +20 coins · Memorize!")):ge>=4?Ae=d.petals.length===3?vt(f[2])+_(" 已入住！ +3 星砂"," joined! +3 dust"):_("季节印记 +1","Seasonal seal +1"):d.echo===5?Ae=_("外观已解锁 · 35 月币","Look unlocked · 35 coins"):(d.chest?d.echo:d.lit)===0&&(Ae=_("顺序不对，重新开始。","Wrong rune. Start again.")),c(Ae?520:760),ce(Ae)}function Se(){const ge=innerWidth>innerHeight*1.4,re=Math.min(innerWidth*(ge?.6:.96),innerHeight-(ge?40:212)),Ae=Math.max(7,re/10.7),B=ge?innerWidth*.32:innerWidth*.5,qe=ge?innerHeight*.52:(innerHeight-60)*.5;g.left=-B/Ae,g.right=(innerWidth-B)/Ae,g.top=qe/Ae,g.bottom=-(innerHeight-qe)/Ae,g.updateProjectionMatrix(),g.updateMatrixWorld();for(const{pos:Ge,b:Oe}of ie.values()){const Le=Ge.clone().project(g);Oe.style.left=(Le.x+1)*50+"%",Oe.style.top=(1-Le.y)*50+"%"}}Se(),d.chest&&d.echo<5&&(J=performance.now()+4e3),ce(),window.addEventListener("resize",Se);const Ue=new $l,Fe=new In(new Z(0,1,0),-.34);return{start(){},move(){},finish(){},tap(ge){Ue.setFromCamera(new Xe(ge.clientX/innerWidth*2-1,1-ge.clientY/innerHeight*2),g);const re=Ue.ray.intersectPlane(Fe,new Z);re&&Math.hypot(re.x,re.z)<5&&(j=null,Q=re)},frame(ge){const re=Math.max(0,Math.min(.08,(ge-ve)/1e3));ve=ge,ge>q&&(q=ge+1500,!$&&Es().week!==l.week&&($=!0,J=0,Q=null,ce(_("新岛已开放，请回馆重新出发。","A new island awaits. Exit and re-enter.")),ye.disabled=we.disabled=!0)),J&&ge>=J&&(J=0,d.echo<5&&ce());const Ae=Number(r.has("KeyD"))-Number(r.has("KeyA")),B=Number(r.has("KeyS"))-Number(r.has("KeyW"));if((Ae||B)&&(Q=null,C.position.x+=Ae*re*4,C.position.z+=B*re*4,C.position.clampLength(0,5),C.position.y=.34),Q){const qe=C.position.distanceTo(Q);C.position.lerp(Q,a||qe<.04?1:Math.min(1,re*7/qe)),C.position.distanceTo(Q)<.04&&(Q=null,j!==null&&Ie(j),j=null)}if(T.position.lerp(C.position.clone().add(new Z(.58,.53+Math.sin(a?0:ge*.003)*.11,.3)),a?1:.13),!a){w.rotation.y+=re*.03;for(const{stone:qe}of ie.values())qe.rotation.y+=re}t.render(u,g)},dispose(){window.removeEventListener("resize",Se),k.remove(),u.traverse(ge=>{var re,Ae;(re=ge.geometry)==null||re.dispose(),(Ae=ge.material)==null||Ae.dispose()})}}}const ku=[["#48dbff","潮汐来信","海浪","Waves"],["#63f6bc","林间秘语","森林","Forest"],["#c4a1ff","失重漫游","飞翔","Flight"],["#909cff","午夜迷宫","迷路","Getting lost"],["#ff9dbb","旧日放映厅","家人","Family"],["#ffcc72","奇遇手记","沙漠","Desert"],["#ffa7d0","樱雨回廊","樱花","Cherry blossoms"],["#a3eaff","雪灯夜话","雪村","Snow village"],["#64dcff","守灯人的海","灯塔","Lighthouse"],["#ff995f","风的信笺","风车","Windmill"]],Do=["tank","clock","spring","summer","fall","winter"],tr={...xl,abyss:["深渊极光","Abyss aurora"],eclipse:["蚀月羽冠","Eclipse crest"],aegis:["守望星冠","Keeper crown"],plume0:["霜羽","Frost plume"],plume1:["花羽","Bloom plume"],plume2:["海羽","Tide plume"],plume3:["枫羽","Maple plume"],aqua:["潮光羽","Tide wings"],rose:["绯樱冠","Petal crown"],star:["星环斗篷","Orbit mantle"]};function W_(i){!i.id||i.id==="SKY"||Jt(e=>{const t=e.album??(e.album={}),n=t.seen??(t.seen=[]);return n.includes(i.id)?!1:(n.push(i.id),!0)})}function vl(i,e,t){var d,x;const n=i.album||{},s=Object.keys(t.friends).map(y=>pn(y,t)),r=new Set([...n.seen||[],...Object.keys(i.claims||{}).map(y=>y.split(".")[0]),...s.flatMap(y=>y.memories.map(p=>p.id)),...e.filter(y=>y.adventure).map(y=>y.id)]),o=i.plots[0].flatMap(y=>(y==null?void 0:y.room)||[]).filter(Boolean),a=Do.filter(y=>{var p,u,g,S,M;return((p=i.life)==null?void 0:p.stock[y])>0||o.some(w=>w.id===y)||((u=i.keepsakes)==null?void 0:u.includes(y))||((S=(g=i.life)==null?void 0:g.festivals)==null?void 0:S.some(w=>w.startsWith(y)))||y==="clock"&&((M=i.week)==null?void 0:M.paid.includes(6))}),c=e.filter(y=>r.has(y.id)),l=new Set(c.map(y=>y.hue)),f=ku.filter(([y])=>l.has(y)).length,h=s.reduce((y,p)=>y+p.score,0),m=[["first","点灯人","Lamplighter","探索梦境","Explore dreams",c.length,1],["sea","逐浪者","Wave rider","探索不同主题","Explore themes",f,3,"aqua"],["week","月湾居民","Bay resident","领取七日成长奖励","Claim journey rewards",((d=i.week)==null?void 0:d.paid.length)||0,7,"orrery"],["friends","知心旅伴","Kindred soul","累计伙伴好感","Earn hearts",h,15,"rose"],["tales","藏星人","Star keeper","解锁小岛奇遇","Discover island tales",i.events.length,3,"tree"],["rare","寻宝家","Treasure hunter","集齐不同珍藏","Collect rare items",a.length,3,"star"],["worlds","梦境绘图师","Dream cartographer","探索不同主题","Explore themes",f,10],["evolve","星契导师","Spirit mentor","进化伙伴","Evolve spirits",s.filter(y=>y.form).length,3],["library","百梦馆长","Grand archivist","探索不同梦瓶","Explore bottles",c.length,100],["master","星灵守护者","Spirit guardian","培养大师伙伴","Master spirits",s.filter(y=>y.master).length,3],["seasons","四季拾光者","Season collector","集齐四季灯","Collect seasonal lamps",a.filter(y=>Do.indexOf(y)>1).length,4],["month","守夜人","Night watch","累计签到","Check in",((x=i.week)==null?void 0:x.count)||0,30]];return{a:n,friends:s,visited:r,found:a,tasks:m,n:f}}function X_(i,e,t,n){const s=vl(i,e,t).tasks.find(a=>a[0]===n);if(!s||s[5]<s[6])return!1;const r=i.album??(i.album={}),o=r.paid??(r.paid=[]);return o.includes(n)?!1:(o.push(n),r.title=n,qn[s[7]]&&(sn(i,Date.now()),Ut(i,s[7],1)),!0)}function q_(i,e,t){const n=(a,c,l,f)=>{const h=document.createElement(c);return h.textContent=l,f&&(h.onclick=f),a.append(h),h},s=n(i,"button","",o);s.id="albumOpen";function r(){try{const{a,tasks:c}=vl(bn(),e,ws()),l=c.find(h=>h[0]===a.title),f=c.filter(h=>{var m;return h[5]>=h[6]&&!((m=a.paid)!=null&&m.includes(h[0]))}).length;s.textContent=(l?"✧ "+_(l[1],l[2])+" · ":"")+_("成就与图鉴","Collections")+(f?"  ✦ "+f:"")}catch{s.hidden=!0}}r();function o(){const a=n(document.body,"dialog","");a.id="album",a.ariaLabel=_("成就与图鉴","Collections");const c=n(a,"div","");c.className="albumTop";const l=n(c,"strong","");n(c,"button","×",()=>a.close()).ariaLabel=_("关闭","Close");const f=n(a,"div","");f.className="albumTabs";const h=n(a,"small","");h.setAttribute("role","status");const m=n(a,"div","");m.className="albumGrid";let d=0;const x=[_("成就","Awards"),_("梦境","Dreams"),_("伙伴","Friends"),_("珍藏","Rare")].map((p,u)=>n(f,"button",p,()=>{d=u,y(),m.scrollTop=0}));function y(p=""){var C,z,k,F,V;const u=m.scrollTop,g=ws(),S=bn(),{tasks:M,visited:w,found:b,friends:v,a:E,n:D}=vl(S,e,g),A=E.paid||[],I=(X,P)=>{const Y=n(m,"div","");return n(Y,"strong",X),n(Y,"small",P),Y};function T(X,P){const Y=Jt(X);r(),y(Y?P:_("未保存，请重试","Could not save. Try again."))}if(x.forEach((X,P)=>X.setAttribute("aria-pressed",String(d===P))),m.replaceChildren(),l.textContent=[_("终身成就","Lifetime awards")+" · "+A.length+"/"+M.length,_("梦境图鉴","Dream atlas")+" · "+D+"/10",_("伙伴收藏册","Companions")+" · "+v.length,_("珍藏","Rare finds")+" · "+(b.length+(((C=S.beacons)==null?void 0:C.length)||0)+(((z=E.plumes)==null?void 0:z.length)||0)+(((k=S.visitors)==null?void 0:k.filter(X=>X!=="织夜").length)||0))+"/18"][d],h.textContent=p||[_("领奖后自动佩戴称号，可随时更换。","Claim a title to wear it. Switch anytime."),_("进入梦瓶点亮主题，试飞不计入。","Visit a personal dream to light its theme."),_("在梦里交谈结识伙伴。外观会随伙伴登岛、入梦。","Meet friends in dreams. Looks travel with them."),_("已获得的物品放置或出售后仍会留在图鉴。","Placed or sold items stay in your collection.")][d],d===0){const X=P=>A.includes(P[0])?2:P[5]>=P[6]?0:1;for(const[P,Y,de,ye,we,ie,le,Te]of M.sort((Q,j)=>X(Q)-X(j))){const Q=tr[Te]?_("外观 · ","Look · ")+_(...tr[Te]):Te?_("家具 · ","Decor · ")+_(...qn[Te]):"",j=I("✧ "+_(Y,de),_(ye,we)+"  "+Math.min(ie,le)+"/"+le),J=n(j,"progress","");J.max=le,J.value=ie,Q&&n(j,"small",Q);const ve=A.includes(P);if(ve||ie>=le){const q=n(j,"button",E.title===P?_("佩戴中","Wearing"):ve?_("佩戴","Wear"):_("领取","Claim"),()=>T($=>{var Me;return ve?(Me=$.album)!=null&&Me.paid.includes(P)?($.album.title=P,!0):!1:X_($,e,g,P)},_("已佩戴 · ","Wearing · ")+_(Y,de)+(Te&&!ve?tr[Te]?_(" · 在伙伴页换装"," · Dress up in Friends"):_(" · 进屋摆放家具"," · Place inside a house"):"")));q.disabled=E.title===P,q.dataset.award=P}}}else if(d===1){const X=new Map;e.forEach((P,Y)=>{X.has(P.hue)||X.set(P.hue,[]),X.get(P.hue).push(Y)});for(const[P,Y,de,ye]of ku){const we=X.get(P)||[],ie=we.filter(Te=>w.has(e[Te].id)).length,le=I((ie?"✦ ":"◇ ")+vt(Y),we.length?_("已探索 ","Visited ")+ie+"/"+we.length:_("线索 · ","Hint · ")+_(de,ye));if(le.style.borderLeftColor=P,we.length){let Te=we.find(J=>!w.has(e[J].id))??we[0];const Q=()=>w.has(e[Te].id)?_("重温","Replay"):_("探索","Explore");if(we.length>1){const J=n(le,"select","");J.ariaLabel=vt(Y);for(const ve of we){const q=e[ve];n(J,"option",(w.has(q.id)?"✦ ":"◇ ")+q.date+" · "+q.symbols).value=ve}J.value=Te,J.onchange=()=>{Te=Number(J.value),j.textContent=Q()}}else n(le,"small",e[Te].date+" · "+e[Te].symbols);const j=n(le,"button",Q(),()=>{a.close(),t(Te)})}}}else if(d===2){const X=M.filter(P=>A.includes(P[0])&&tr[P[7]]).map(P=>P[7]);E.aegis&&X.push("aegis"),E.abyss&&X.push("abyss"),E.eclipse&&X.push("eclipse"),X.push(...E.mantles||[]),X.push(...(E.plumes||[]).map(P=>"plume"+P));for(const P of v){const Y=I(vt(P.id)+(Er(g).includes(P.id)?_(" · 在队"," · Team"):""),"♥ "+P.score+" · "+P.memories.length+_(" 场梦"," dreams")+" · "+vt(P.nature));if(n(Y,"small",P.form?vt(P.form.name):P.unlocked?_("已结契","Bonded"):_("2 场梦和 5 ♥ 后可组队","Team up at 2 dreams and 5 ♥")),X.length)for(const de of["",...X]){const ye=n(Y,"button",de?_(...tr[de]):_("原貌","Original"),()=>T(we=>{var le;const ie=(le=we.album).skins??(le.skins={});return ie[P.id]=de,!0},_("换装成功，下次见面生效","Equipped for your next meeting")));ye.disabled=(((F=E.skins)==null?void 0:F[P.id])||"")===de,ye.dataset.skin=de}}for(const P of["白狐狸","白鹿","猫头鹰","鲸鱼","兔子"])g.friends[P]||I("◇ "+vt(P),_("试着梦见它，再和它说说话。","Dream of this friend and say hello."))}else{bs.forEach((X,P)=>{var de;const Y=(de=E.chapters)==null?void 0:de.includes(P);I((Y?"✦ ":"◇ ")+_(...X.name)+" · "+_(...qn["totem"+P]),Y?_(...X.story):_("同一周打开暗箱并击败守护者。","Open the cache and defeat the keeper in one week."))}),E.lore&&!((V=E.chapters)!=null&&V.length)&&I(_("✦ 守护者的誓言","✦ The keeper’s oath"),_("第一只迷路的伙伴把钥匙藏在岔路尽头，自己留下来为后来者点灯。","The first lost companion hid the key in a dead end and stayed to light the way.")),Sl.forEach((X,P)=>{var we,ie,le;const Y=[(we=S.visitors)==null?void 0:we.includes(X[2]),(ie=S.beacons)==null?void 0:ie.includes(P),(le=E.plumes)==null?void 0:le.includes(P)],de=[vt(X[2]),_(...qn["beacon"+P]),_(X[4],X[5])],ye=I(X[8]+" "+_(X[0],X[1])+" · "+Y.filter(Boolean).length+"/3",_("每周探险 · 印记 / 宝箱 / 秘境","Weekly · Seals / Chest / Vault"));de.forEach((Te,Q)=>n(ye,"small",(Y[Q]?"✦ ":"◇ ")+Te))});for(const X of Do)I((b.includes(X)?"✦ ":"◇ ")+En(X),b.includes(X)?_("已收藏","Collected"):Do.indexOf(X)<2?_("在小岛「生活」制作","Craft in Island Life"):_("在对应季节的活动中兑换","Redeem at the seasonal festival"))}m.scrollTop=u}y(),a.onclose=()=>a.remove(),a.showModal()}return r}const Ml=[{wood:2},{dew:2},{dust:2},{wood:3,dew:2},{fish:2},{ore:3},{coin:30}],zu=[{coin:8},{wood:3},{dust:3},{dew:4},{coin:15},{wood:4,dust:2},{clock:1,coin:50}],Wn=[["窗边的信","Window Letter","用建房礼包建一间小屋，再邀我入住吧。","Build a lodge with your kit and invite me in.","home"],["瓶中寻星","Starlight","点梦瓶进入自己的梦，跟着光收集一枚碎片。没有梦瓶就先记梦吧。","Enter your own bottle and follow the light to a fragment. Write a dream first if needed.","dream"],["月湾采集","Gather","在「生活」钓鱼或采矿，成功两次就好。","Catch fish or mine twice in Life.","gather"],["新岸线","New shores","攒齐 4 星木、2 月露、2 星砂，和我扩建小岛。","Gather 4 wood, 2 dew and 2 dust to grow our island.","expand"],["花间访客","Garden Visitor","种花浇水，花开后别急着收，留在岛上等我带来萤火虫。","Water a flower. Leave it in bloom and stay on the island until I visit.","plant"],["小小心愿","Make a wish","去「生活」看看伙伴的心愿，送出一份礼物。","Visit Wishes in Life and give a friend a gift.","wish"],["月湾合奏","Moon Bay Duet","在两场梦中与另一位伙伴攒够 5 ♥。放一件装饰，留在岛上等两位居民相聚。","Earn 5 ♥ with another friend across two dreams. Place decor and stay for two residents to meet.","decor"]];function gr(i,e=Date.now()){var c;const t=i.week||{count:0,paid:[]},n=[0,1,2].map(l=>i.events.some(f=>f.which===l)),s=i.gathers||0,r=[n[0],Object.keys(i.claims||{}).some(l=>l.includes(".piece")),s>=2,!!i.level,n[1],Object.values(((c=i.life)==null?void 0:c.thanks)||{}).some(Boolean),n[2]],o=r.map((l,f)=>f<t.count&&l&&!t.paid.includes(f)),a=hi(e).serial;return{w:t,today:a,can:t.last==null||a>t.last,done:r,ready:o,n:s}}function Y_(i,e,t=Date.now()){const{w:n,today:s,can:r,ready:o}=gr(i,t);let a;if(e===-1){if(!r)return;a=Ml[n.count%7],n.count++,n.last=s}else{if(!Number.isInteger(e)||!o[e])return;n.paid.push(e),a=zu[e]}i.week=n,sn(i,t);for(const[c,l]of Object.entries(a))Ut(i,c,l);return a}const oo=i=>Object.entries(i).map(([e,t])=>En(e)+" ×"+t).join(" · ");function Gu(i,e){return!i.starter&&[0,4,5,6].includes(e)?_("先领一位伙伴，带它登岛吧。","Adopt a companion and visit the island together."):_(Wn[e][2],Wn[e][3])}function K_(i){var a;if(!((a=i.starter)!=null&&a.paid))return"";const{w:e,ready:t,can:n,done:s}=gr(i),r=Wn.findIndex((c,l)=>l<e.count&&!s[l]),o=t.some(Boolean)?_("礼物准备好啦，点领奖吧！","Your gift is ready. Tap Claim!"):r>=0?Gu(i,r):n?_("今天的签到礼物还在等你！","Your check-in gift is waiting!"):"";return o?vt(i.starter.name)+" · "+o:""}function Hu(i,e,t=()=>{}){const n=document.createElement("button");n.className="weekBtn",i.prepend(n);function s(r){var a;const o=gr(r);if(n.textContent=o.can?_("✦ 签到","✦ Check in"):o.ready.some(Boolean)?_("✦ 领奖","✦ Claim"):_("七日成长","Journey"),i.tagName==="SECTION"&&((a=r.starter)!=null&&a.name)){const c=Wn.findIndex((l,f)=>f<o.w.count&&!o.done[f]);n.textContent=vt(r.starter.name)+" · "+(!o.can&&!o.ready.some(Boolean)&&c>=0?_(Wn[c][0],Wn[c][1])+" ›":n.textContent)}}try{s(bn())}catch{n.hidden=!0}return n.onclick=()=>{const r=document.createElement("dialog");r.id="weekBook",r.setAttribute("aria-label",_("七日成长","Seven-day journey")),document.body.append(r);const o=setInterval(()=>{var l;r.open&&gr(bn()).can&&((l=r.querySelector("#dailyCheck"))!=null&&l.disabled)&&c()},3e4);r.onclose=()=>{clearInterval(o),r.remove()};const a=(l,f,h,m)=>{const d=document.createElement(f);return d.textContent=h,l.append(d),m&&(d.onclick=m),d};function c(l=""){var v,E;const f=bn(),{w:h,can:m,done:d,ready:x,n:y}=gr(f);s(f),r.replaceChildren(),r.scrollTop=0;const p=a(r,"header","");a(p,"strong",_("七日成长","Seven-day journey")+" · "+Math.min(7,h.count)+"/7"),a(p,"button","×",()=>r.close()).ariaLabel=_("关闭","Close"),a(r,"small",l||_("每天签到解锁一项，漏签不重置。每签到七次循环发奖。","Check in to unlock a step. Missed days won’t reset progress. Gifts repeat every 7 visits.")).setAttribute("role","status");function g(D){let A;const I=Jt(T=>!!(A=Y_(T,D)));I&&t(I),c(I?"✦ +"+oo(A):I===!1?_("存储空间不足","Check storage"):_("进度已更新","Progress updated"))}const S=a(r,"button",m?_("今日签到 · ","Check in · ")+oo(Ml[h.count%7]):_("✓ 已签到 · 明日 ","✓ Checked in · Next ")+oo(Ml[h.count%7]),()=>g(-1));S.disabled=!m,S.id="dailyCheck";const M=x.indexOf(!0)>=0?x.indexOf(!0):Wn.findIndex((D,A)=>!h.paid.includes(A)&&!d[A]&&A<h.count),w=((v=f.starter)==null?void 0:v.name)||Object.keys(((E=f.life)==null?void 0:E.jobs)||{})[0],b=a(r,"p",(w?vt(w):_("守梦人","Dream keeper"))+" · "+(M<0?h.paid.length===7?_("七段旅程都完成了！明天再一起看海吧。","All seven complete! Meet me by the sea tomorrow."):_("明天再来找我吧。","See you tomorrow."):x[M]?_("做到了！快收下礼物吧。","You did it! Claim your gift."):Gu(f,M)));m&&M<0&&h.count<7&&(b.textContent=(w?vt(w):_("守梦人","Dream keeper"))+" · "+_("签到后和我一起出发吧！","Check in and join me!")),Wn.forEach(([D,A,,,I],T)=>{const C=a(r,"div",""),z=a(C,"div",T+1+" · "+_(D,A)+(T===2?" "+Math.min(y,2)+"/2":""));a(z,"small",oo(zu[T]));const k=h.paid.includes(T),F=T>=h.count,V=a(C,"button",k?"✓":F?_("未解锁","Locked"):x[T]?_("领取","Claim"):_("前往","Go"),()=>{if(x[T])return g(T);r.close(),e(I,_(Wn[T][2],Wn[T][3]))});V.disabled=k||F,V.dataset.day=T+1,T===M&&(C.className="current")})}c(),r.showModal()},s}const Vu=["白狐狸","白鹿","猫头鹰"];function yf(){var i;try{return(i=bn().starter)==null?void 0:i.name}catch{return null}}function Z_(i,e){return i.starter||!Vu.includes(e)?!1:(i.starter={name:e},i.bag[1]+=2,!0)}function _o(i){return!i.starter||i.starter.paid?-1:i.events.some(e=>e.which===0)?2:i.plots[0].some(Boolean)?1:0}function J_(i,e){return _o(i)!==e?!1:e===0?(i.starter.kitUsed||(ir.cottage[3].forEach((t,n)=>i.bag[n]+=t),i.starter.kitUsed=!0),Sa(i,0,0,"cottage")):e===1?Tf(i,0,[i.starter.name]):e!==2?!1:(i.starter.paid=!0,sn(i,Date.now()).stock.coin+=20,i.bag[2]+=3,!0)}function $_(i,e){var t;return[(t=e.starter)!=null&&t.kitUsed?_("重新放置松果屋","Restore lodge"):_("✦ 1/3  用礼包建松果屋","✦ 1/3  Build free lodge"),_("✦ 2/3  邀伙伴入住，找彩蛋","✦ 2/3  Welcome your friend"),_("✦ 3/3  拆信领 20 月币和 3 星砂","✦ 3/3  Read letter · +20 coins +3 dust")][i]}const Sf="bublaxy:museum-tour:v1";function Q_(i,e,t){const n=document.createElement("div");n.id="tourBar";const s=document.createElement("button");s.id="tourOpen",s.textContent=_("✧ 导览","✧ Guide");const r=document.createElement("div");r.id="tourCard",r.hidden=!0,r.innerHTML='<strong></strong><p aria-live="polite"></p><div><button id="tourSkip"></button><button id="tourGo"></button><button id="tourNext"></button></div>',n.append(e,s,r),i.append(n);const o=[[_("瓶中的梦","Dreams in bottles"),t?_("拖动环顾，轻点发光的梦瓶走近它，再点一次重温梦境。","Drag to look around. Tap a glowing bottle to approach, then tap again to enter."):_("记下一场梦，它就会变成发光的梦瓶。点梦瓶可以回到梦里。","Write a dream to light your first bottle. Tap it to return to that world."),t?_("找梦瓶","Find bottle"):_("记梦","Write"),()=>i.querySelector("#focusDream").click()],[_("伙伴家园 · 梦境小岛","Companion island"),_("从「伙伴家园」登岛，在「生活」里钓鱼、做饭。在两场梦里结识同一位伙伴，攒够 5 ♥ 就能邀它入住。","Open Spirit haven to visit your island. Tap Life to fish or cook. Meet a friend in two dreams and earn 5 ♥ to have them move in."),_("去小岛","Visit"),()=>e.click()],[_("隐藏彩蛋 · 窗边的信","Secret · Window Letter"),_("在岛上建一间小屋，等伙伴回来休息。打开「奇遇」还能找到另外两条线索。","Build a cottage and wait for a resident to rest. Open Tales for two more clues."),_("看奇遇","Tales"),()=>{var M;e.click(),(M=i.querySelector('[data-action="tab3"]'))==null||M.click()}]],a=ws(),c=Vu.filter(M=>!pn(M,a).unlocked),l=document.createElement("div");l.id="starterChoices",r.querySelector("p").after(l);let f=c[0];function h(M){f=M,Array.from(l.children).forEach((w,b)=>w.setAttribute("aria-pressed",String(c[b]===M)))}for(const M of c){const w=document.createElement("button");w.textContent=vt(M),w.onclick=()=>h(M),l.append(w)}h(f);const m=()=>f&&!yf();function d(){s.textContent=m()&&r.hidden?_("✦ 领伙伴","✦ Adopt"):_("✧ 导览","✧ Guide")}d();let x=0;const y=r.querySelector("#tourSkip"),p=r.querySelector("#tourNext"),u=r.querySelector("#tourGo");function g(){if(!r.hidden){r.hidden=!0,d(),s.setAttribute("aria-expanded","false");try{localStorage.setItem(Sf,"1")}catch{}}}function S(M){x=M;const[w,b,v]=o[M];r.hidden=!1,d(),s.setAttribute("aria-expanded","true"),r.querySelector("strong").textContent="✦ "+(M+1)+" / 3　"+w,r.querySelector("p").textContent=b,y.textContent=M?_("上一步","Back"):_("跳过","Skip"),u.textContent=v,p.textContent=M===2?_("完成","Done"):_("下一步","Next"),l.hidden=!!M||!m(),l.hidden||(r.querySelector("strong").textContent=_("✦ 选择你的第一位伙伴","✦ Choose a companion"),r.querySelector("p").textContent=_("限选一只，陪你登岛。赠松果屋礼包和 2 月露。","Pick one for your island. Includes a free lodge kit and 2 dew."),u.textContent=_("领取并登岛","Adopt & visit")),r.scrollTop=0}return s.onclick=()=>r.hidden?S(0):g(),y.onclick=()=>x?S(x-1):g(),p.onclick=()=>x===2?g():S(x+1),u.onclick=()=>{if(!l.hidden){if(!Jt(b=>Z_(b,f))&&!yf()){r.querySelector("p").textContent=_("无法保存，请检查浏览器存储空间。","Check storage and try again.");return}g(),e.click();return}const M=o[x][3];g(),M()},{close:g,invite(){return m()?(S(0),!0):!1},start(){try{if(localStorage.getItem(Sf))return}catch{}S(0)}}}const ao=i=>Object.entries(i).map(([e,t])=>En(e)+" ×"+t).join(" · "),bf=i=>i==="fish"?_("渔夫","Fisher"):i==="ore"?_("矿工","Miner"):_("伐木工","Woodcutter"),j_=[["采集","Gather"],["厨房","Cook"],["制作","Craft"],["商店","Shop"],["心愿","Wishes"],["日历","Events"]],ev={fish:["钓到鱼","Catch a fish"],ore:["开采星矿","Mine ore"],cook:["烹饪一次","Cook a meal"],craft:["制作家具","Craft furniture"],sell:["卖出物品","Sell an item"]};function tv({ui:i,garden:e,world:t,names:n,ping:s,reset:r,still:o,note:a}){const c=document.createElement("dialog");c.id="islandLife",document.body.append(c);function l(Q,j,J,ve){const q=document.createElement(j);return ve&&(q.className=ve),q.textContent=J,Q.append(q),q}function f(Q,j,J,ve,q=!1){const $=l(Q,"button",J);return $.dataset.life=j,$.disabled=q,$.onclick=ve,$}const h=f(i.querySelector("#islandTools"),"open",_("生活","Life"),()=>z(0)),m=l(c,"div","","lifeHead");l(m,"strong",_("月湾 · 岛上生活","Moon Bay · Island Life")),f(m,"close","×",()=>c.close()).ariaLabel=_("关闭","Close");const d=l(c,"div","","wallet"),x=l(c,"nav",""),y=j_.map((Q,j)=>f(x,"tab"+j,_(...Q),()=>z(j))),p=l(c,"div","","lifeContent"),u=l(c,"div","","lifeStatus");u.setAttribute("role","status");let g,S=0,M,w,b="",v=0,E,D=0;const A=performance.now(),I=_("保存失败，请检查浏览器存储空间","Check browser storage to save"),T=Q=>Wi(g,Q);function C(Q){let j=[];const J=Jt(ve=>(j=nh(ve,n,Q),!0));if(!J){h.disabled=!0,a.textContent=I;return}g=J,E=g.life.day,w=E.serial,v=Math.min(...n.map(ve=>g.life.jobs[ve].since+9e4)),j.length&&(b=j.map(ve=>vt(ve.who)+" +"+ao({[ve.id]:ve.n})).join(" · "),c.open||(a.textContent=b))}C(Date.now());function z(Q){g&&(r(),clearTimeout(M),S=Q,c.open||(C(Date.now()),c.showModal()),Y(),u.textContent=b||_("所有物品自动保存在此浏览器","Items are saved in this browser."),b="",p.scrollTop=0)}c.onclose=()=>{var Q;clearTimeout(M),g&&((Q=e.refresh)==null||Q.call(e,bn())),r()};function k(Q,j){clearTimeout(M);let J;const ve=Jt($=>(J=ih($,Q,j,n),!!J));if(!ve){u.textContent=ve===!1?I:_("材料不足或奖励已领取","Missing supplies or already claimed");return}g=ve,E=g.life.day,w=E.serial,s(830);const q=p.scrollTop;Y(),p.scrollTop=q,u.textContent=Q==="eat"?_("下一轮采集加成 ×","Extra yield for ")+g.life.boost+_(" 次"," gathers"):(Q==="wish"?vt(j)+_("很开心！ "," is delighted! "):"")+"✦ +"+ao(J)}const F=Q=>l(p,"p",Q);function V(Q,j){const J=l(p,"div","","lifeRow"),ve=l(J,"div","");return l(ve,"strong",Q),l(ve,"small",j),J}function X(){const Q=l(p,"div","","activityScene");Q.innerHTML='<svg viewBox="0 0 340 124" aria-hidden="true"><circle cx="84" cy="38" r="21" fill="#ffe6b5"/><path d="M0 75L54 42L104 72L193 19L248 59L309 25L340 57V124H0Z" fill="#475982"/><path d="M0 71Q93 59 195 71T340 74V124H0Z" fill="#206888"/><path d="M0 101L39 68L71 65L130 87L76 89L66 124H0Z" fill="#3e928e"/><path d="M204 124L260 46L280 72L310 48L340 91V124Z" fill="#332d5a"/><path d="M258 95L247 67L254 56L269 83L281 61L287 81L273 98Z" fill="#8fe7fa"/><path d="M88 83H159M114 84V100M146 84V98" stroke="#e5a76d" stroke-width="6"/><path d="M35 110H55M126 117H185M175 90H213M66 78H98" stroke="#9ee9eb" stroke-width="2"/><g class="bobber"><path d="M128 78L171 44L189 96" fill="none" stroke="#ffdaa1" stroke-width="2"/><circle cx="189" cy="96" r="5" fill="#ff9868"/></g></svg>';const j=l(p,"div","","lifeActions"),J=f(j,"fish",_("抛竿","Cast line"),()=>{ve.disabled=!0,J.disabled=!0,Q.classList.add("cast"),u.textContent=_("等待浮漂下沉…","Wait for the float to dip…"),M=setTimeout(()=>{s(670),J.disabled=!1,Q.classList.add("bite"),J.textContent=_("收竿！","Reel in!"),u.textContent=_("上钩了，快收竿！","A bite! Reel it in."),J.onclick=()=>k("catch","fish"),M=setTimeout(()=>{Y(),u.textContent=_("鱼游走了，再试一次吧","It got away. Try again.")},o?12e3:4600)},900+Math.random()*1500)}),ve=f(j,"mine",_("采矿","Mine"),()=>{j.replaceChildren(),Q.remove();const q=l(p,"div","","oreGrid");p.prepend(q);let $=0,Me=-1;function Ee(){let De=(Me+1+Math.floor(Math.random()*8))%9;Me<0&&(De=Math.floor(Math.random()*9)),Me=De,q.replaceChildren(),u.textContent=_("点击发光的晶簇","Tap the glowing crystal")+" · "+$+"/3";for(let ce=0;ce<9;ce++){const Ie=f(q,ce===De?"vein":"rock",ce===De?"✦":"◆",()=>{if(ce!==De){u.textContent=_("这是岩石，找亮起的星星","Look for the bright star.");return}s(430+$*118),++$===3?k("catch","ore"):Ee()});Ie.ariaLabel=ce===De?_("晶簇","Crystal"):_("岩石","Rock")}}Ee()});F(_("钓鱼等浮漂下沉再收竿。采矿连续点亮三颗星。","Reel in when the float dips. Strike three glowing crystals to mine.")),n.length&&F(n.map(q=>vt(q)+" · "+bf(lr(q,w))).join(" / ")),g.life.boost&&F(_("料理加成剩余 ","Meal bonus left: ")+g.life.boost)}function P(){d.replaceChildren();for(const Q of["coin","fish","ore","wood","dew","dust"])l(d,"span",En(Q)+" "+T(Q))}function Y(){if(clearTimeout(M),p.replaceChildren(),P(),y.forEach((Q,j)=>Q.setAttribute("aria-pressed",String(j===S))),S===0)return X();if(S===1||S===2){F(S===1?_("吃下料理可让每次采集多得一份，效果不能叠加。","Eat for +1 per gather. Finish one meal bonus before the next."):_("进屋选择空位摆放。收起时家具会退回背包。","Choose an empty spot inside a home. Removed pieces return to your bag."));for(const[Q,j]of Object.entries(Ea)){if(S===1!==["stew","grill"].includes(Q))continue;const J=V(En(Q)+" ×"+T(Q),ao(j));f(J,Q,_("制作","Make"),()=>k("make",Q),!Aa(g,j)),S===1&&f(J,"eat"+Q,_("吃","Eat")+" ×"+(Q==="stew"?3:5),()=>k("eat",Q),!T(Q)||!!g.life.boost)}if(S===1&&g.life.boost&&F(_("加成剩余 ","Boost left: ")+g.life.boost),S===2)for(const[Q]of Object.entries(li))!li[Q][2]&&!li[Q][3]&&Q!=="coin"&&T(Q)&&F(En(Q)+" ×"+T(Q))}else if(S===3){F(_("价格单位为月币，每次交易一件。","Prices in coins. Trade one item at a time."));for(const[Q,[,,j,J]]of Object.entries(li)){if(!J)continue;const ve=V(En(Q)+" ×"+T(Q),"");j&&f(ve,"buy"+Q,_("买 ","Buy ")+j,()=>k("buy",Q),T("coin")<j),f(ve,"sell"+Q,_("卖 ","Sell ")+J,()=>k("sell",Q),!T(Q))}}else if(S===4){n.length?F(_("每 90 秒工作一次，离线最多积累 6 轮。渔夫和矿工帮你额外采集一份。每实现 3 个心愿，产量 +1，最高 3。","Residents work every 90 s, up to 6 rounds away. Fishers and miners add one to matching gathers. Each 3 wishes raise work yield by one, up to 3.")):F(_("与同一伙伴相遇两场梦并达到 5 ♥，即可入住。","Reach 5 ♥ with a friend in two dreams to welcome them home."));for(const Q of n){const j=Cf(Q,w),J=E.wishes.includes(Q),ve=V(vt(Q)+" · "+bf(lr(Q,w))+"　♡ "+(g.life.thanks[Q]||0),J?_("谢谢你的礼物！","Thanks for the gift!"):_("今天我想要","Today I’d love ")+En(j)+" ×1");f(ve,"wish-"+Q,J?"✓":_("赠送","Give"),()=>k("wish",Q),J||!T(j))}}else{const{tasks:Q,season:j,festival:J}=hi(Date.now()),[ve,q,$,Me]=j,Ee=g.life.festivals.includes(J),De=V("✧ "+_(q,$),ao(Me)+" → "+En(ve)+" +15 "+En("coin"));f(De,"festival",Ee?"✓":_("兑换","Redeem"),()=>k("season",J),Ee||!Aa(g,Me)),F(_("每年 3、6、9、12 月换季，限定灯可在室内摆放。每日任务于本地午夜刷新。","Seasons change in March, June, September and December. Place the special lamp indoors. Daily tasks reset at local midnight."));for(const ce of Q){const Ie=E.claimed.includes(ce),Se=V(_(...ev[ce]),"+6 "+En("coin")+" · +1 "+En("wood"));f(Se,"claim"+ce,Ie?"✓":_("领取","Claim"),()=>k("daily",ce),Ie||!E.progress[ce])}}}const de=new Ft;t.add(de);const ye=new Ft,we=new Ft;de.add(ye,we);function ie(Q,j,J,ve,q,$,Me=!1){const Ee=new pt(j,Me?new Nt({color:J}):new gn({color:J}));return Ee.position.set(ve,q,$),Q.add(Ee),Ee}for(let Q=0;Q<6;Q++)ie(ye,new cn(1,.12,.3),Q%2?12028526:8477012,0,.04,Q*.32-.4);for(const Q of[-.41,.41])ie(ye,new kt(.06,.07,1.4,8),8409159,Q,.06,.92),ie(ye,new $t(.105,9,7),16768904,Q,.78,.92,!0);for(let Q=0;Q<7;Q++){const j=Q*2.39,J=ie(we,new yt(.22+Q*.024),Q%2?7859967:6576263,.41*Math.cos(j),.31,.4*Math.sin(j),Q%2);J.scale.y=1.7,J.rotation.z=Math.cos(j)*.34}function le(){var J,ve;const Q=Date.now();if(g&&!h.disabled&&Q>=D&&(D=Q+1e3,Q>=v||hi(Q).serial!==w)&&!((J=e.drag)!=null&&J.active)){const q=w;C(Q),c.open&&q!==w?z(S):c.open?(P(),S!==0&&Y(),u.textContent=b):g&&((ve=e.refresh)==null||ve.call(e,g))}de.visible=e.inside<0;const j=e.radius;ye.position.set(-j*.69,0,j*.67),ye.rotation.y=-.78,we.position.set(j*.78,0,j*.56)}function Te(Q,j){if(!g||e.inside>=0||Math.floor((j-A)/1e3)%18<13)return;const J=lr(Q,w),ve=J==="fish"?ye.position:we.position;return J==="wood"?[0,1,-e.radius*.84]:[ve.x*.9,1.18,ve.z*.9]}return{tap(Q){if(!de.visible||h.disabled)return!1;const j=Q.intersectObjects(de.children,!0)[0];return j?(z(0),c.querySelector(j.object.parent===ye?"[data-life=fish]":"[data-life=mine]").click(),!0):!1},get active(){return c.open},show:z,update:le,target:Te,dispose(){clearTimeout(M),c.onclose=null,c.remove()}}}function nv({world:i,cam:e,ui:t,room:n,keys:s,joy:r,reset:o,garden:a,sun:c,stars:l,still:f,terrain:h,rim:m,woods:d,moon:x,make:y,note:p}){const u=document.createElement("div");u.id="islandTools",t.querySelector("output").after(u);const g=["walk","sky","weather"].map($=>{const Me=document.createElement("button");return Me.dataset.action=$,u.append(Me),Me}),[S,M,w]=g;M.title=_("切换时段，↻ 表示自动","Change time · ↻ means automatic"),w.title=_("切换天气，↻ 表示自动","Change weather · ↻ means automatic"),S.disabled=!a.walk;const b=new Z(0,1.37,3.55),v=new Z,E=new Z(0,1,0);let D=0,A=-.15,I=performance.now(),T=-1,C=-1,z="",k=0,F=0;const V=()=>Math.floor(Date.now()/6e4)%4,X=[_("晨曦","Dawn"),_("白昼","Day"),_("黄昏","Dusk"),_("夜晚","Night")],P=[15645074,8441582,10971810,1381440].map($=>new it($)),Y=[_("晴","Clear"),_("雨","Rain"),_("雪","Snow")],de=y(new Ls(36,64),2251143,0,-.56,0);de.rotation.x=-Math.PI/2;const ye=[];for(let $=0;$<4;$++){const Me=y(new Xl(1,1.008,96),8781814,0,-.535,0,!0);Me.rotation.x=-Math.PI/2,Me.material.transparent=!0,ye.push(Me)}const we=new Float32Array(540);for(let $=0;$<we.length;$++)we[$]=Math.random()*18-9;const ie=new Ht;ie.setAttribute("position",new kn(we,3));const le=new lu(ie,new zl({color:15137279,size:.056,transparent:!0,opacity:.78}));i.add(le);const Te=new Zi(new $t(1,10,7),new Nt({color:16772572,transparent:!0,opacity:.52,depthWrite:!1}),48),Q=new Ct;for(let $=0;$<48;$++){const Me=Math.floor($/4),Ee=Me*2.4,De=15+Me%3*2,ce=$%4;Te.setMatrixAt($,Q.makeScale(1.9,.36+ce%3*.32,1.1).setPosition(Math.sin(Ee)*De+ce*.97,2+Me%5*.82,Math.cos(Ee)*De))}const j=new Zi(new Ai(1,1),new Nt({color:11335167,transparent:!0,opacity:.49}),380);for(let $=0;$<380;$++){const Me=4.55+$*17%83/5;j.setMatrixAt($,Q.makeRotationX(-Math.PI/2).scale(new Z(.08+$%8*.08,.028,1)).setPosition(Math.sin($*2.4)*Me,-.51,Math.cos($*2.4)*Me))}i.add(Te,j);const J=[de,...ye,le,Te,j],ve=i.children.find($=>$.isHemisphereLight);S.onclick=()=>{o(),a.walk(),a.walking&&(D=0,A=-.12,b.set(0,1.35,a.radius-.41),a.blocked(b.x,b.z)&&b.set(0,1.35,0)),p.textContent=a.walking?_("摇杆或 WASD 移动 · 拖动环顾 · 点房屋进入","Stick or WASD to move · Drag to look · Tap a home"):_("直接拖动物件 · 点选旋转","Drag items to move · Tap to rotate")},M.onclick=()=>{T=T===-1?(k+1)%4:T===V()?-1:(T+1)%4},w.onclick=()=>{C=C===-1?(F+1)%3:C===Math.floor(Date.now()/9e4)%3?-1:(C+1)%3};function q($){const Me=Math.min(.08,($-I)/1e3);I=$;const Ee=a.inside>=0,De=a.walking;k=T<0?V():T,F=C<0?Math.floor(Date.now()/9e4)%3:C;const ce=[Ee,De,k,F,T,C,a.radius].join("/");if(ce!==z){z=ce,n.classList.toggle("islandWalk",De),t.classList.toggle("roaming",De),S.textContent=De?_("俯视","Overview"):_("漫游","Walk"),M.textContent=(T<0?"↻ ":"")+X[k],w.textContent=(C<0?"↻ ":"")+Y[F],u.hidden=Ee,t.querySelector("h2").textContent="✧ "+(Ee?a.cabin.id==="cottage"?_("松果屋","Pine Lodge"):_("观星塔","Star Tower"):_("月湾小岛","Moon Bay Island"))+" ✧",de.material.color.set([5020602,3515050,5925023,1520745][k]),Te.material.color.set([16769206,16775152,16162230,5722765][k]);for(const Ue of[...h,...J])Ue.visible=!Ee;le.visible=!Ee&&F>0,le.material.size=F===1?.042:.091,l.visible=!Ee&&k!==1;const Se=a.radius/4.3;m.forEach(Ue=>Ue.scale.set(Se,Ue.geometry.type==="TorusGeometry"?Se:1,Se)),d.forEach(Ue=>{var Fe;(Fe=Ue.userData).original??(Fe.original=Ue.position.clone()),Ue.position.x=Ue.userData.original.x*Se*1.09,Ue.position.z=Ue.userData.original.z*Se*1.09}),c.intensity=Ee?2.6:[1.9,2.45,1.7,1.32][k],c.color.set(Ee?16770748:[16766362,16775135,16755846,10466815][k]),ve.intensity=Ee?2:F?1.48:1.9,x.material.color.set(k===1?16772511:16770762),i.fog.density=Ee?.007:(F===1?.033:.016)*(De?1:1/Se);for(const Ue of h)(Ue===x||Ue.userData.celestial)&&(Ue.position.z=-a.radius-2.2)}i.background.lerp(Ee?P[3]:P[k],f?1:1-Math.exp(-Me*2.5)),i.fog.color.copy(i.background);const Ie=f?0:$/1e3;if(!De&&!Ee&&!a.editing){const Se=f?0:Math.sin($/9500)*.085;x.rotation.y=Se}if(Te.rotation.y=Ie*.009,j.rotation.y=Ie*.012,j.material.opacity=.33+.15*Math.sin(Ie*1.93),ye.forEach((Se,Ue)=>{const Fe=(Ie*.17+Ue*.25)%1;Se.scale.setScalar(a.radius+.2+Fe*3),Se.material.opacity=.5*(1-Fe)}),le.visible&&!f){for(let Se=1;Se<we.length;Se+=3)we[Se]-=Me*(F===1?7:1.2),we[Se]<-.5&&(we[Se]+=9);ie.attributes.position.needsUpdate=!0,le.rotation.y=Ie*(F===1?.04:.12)}if(e.aspect=innerWidth/innerHeight,e.clearViewOffset(),e.fov=De?71:42,De){const Se=Ue=>Number(s.has(Ue));D+=Me*1.85*(Se("ArrowLeft")-Se("ArrowRight")),v.set(r.x+Se("KeyD")-Se("KeyA"),0,r.y+Se("KeyS")-Se("KeyW")+Se("ArrowDown")-Se("ArrowUp")).clampLength(0,1).applyAxisAngle(E,D).multiplyScalar(Me*2.7);for(const Ue of["x","z"])b[Ue]+=v[Ue],(Math.hypot(b.x,b.z)>a.radius-.16||a.blocked(b.x,b.z))&&(b[Ue]-=v[Ue]);e.position.copy(b),e.rotation.set(A,D,0,"YXZ")}else{const Se=Ee||a.editing,Ue=Ee?3.6:a.radius+.23,Fe=Se?Math.max(2*Ue/(.66*e.aspect),Ue*5.5):Math.max(10,8.65/e.aspect)*a.radius/4.3,ge=Se?1.045:.39;e.position.set(0,(Se?.55:1)+Fe*Math.sin(ge),Fe*Math.cos(ge)),e.lookAt(0,Se?.55:1,0),innerHeight<=550&&e.aspect>1?e.setViewOffset(innerWidth,innerHeight,innerWidth*.21,0,innerWidth,innerHeight):Se&&e.setViewOffset(innerWidth,innerHeight,0,innerHeight*.055,innerWidth,innerHeight)}e.updateProjectionMatrix(),e.updateMatrixWorld()}return{frame:q,look($,Me){D-=$*.005,A=Cs.clamp(A-Me*.005,-1.1,1.15)},activity($,Me){var Ee;return a.inside>=0?((Ee=a.cabin.room)==null?void 0:Ee.find(ce=>(ce==null?void 0:ce.id)===(k===3?"bed":k===1?"desk":"seat")))?k===3?_("在云朵床上打盹","is napping on the cloud bed"):k===1?_("正在绘制星图","is charting the stars"):_("在贝壳椅上休息","is resting in the shell chair"):_("正在房间里探险","is exploring the room"):F===1?_("在听雨声","is listening to the rain"):F===2?_("在追逐小雪花","is chasing snowflakes"):k===3?_("在数星星","is counting stars"):$%2?_("正在海边散步","is strolling by the sea"):_("在寻找今天的第一束花","is looking for flowers")},routine($,Me){var Ee;if(a.inside>=0){const De=((Ee=a.cabin.room)==null?void 0:Ee.filter(Boolean))||[],ce=De.find(Ie=>Ie.id===(k===3?"bed":k===1?"desk":"seat"))||De[$%De.length];return ce?[ce.pos[0]+($%2?.34:-.34)+Math.sin((ce.angle||0)*Math.PI/4)*.43,k===3?.82:1.14,ce.pos[1]+Math.cos((ce.angle||0)*Math.PI/4)*.43+$%3*.39]:[Math.sin($*2.4)*1.67,.92,Math.cos($*2.4)*1.5]}if(F===2&&Math.floor(Me/6e3)%4===3){const De=$*2.4+(f?0:Me/1800);return[Math.sin(De)*a.radius*.65,1.3+.24*Math.sin(De*3),Math.cos(De)*a.radius*.65]}if(a.plots&&(k===3||F===1)&&Math.floor((Me+$*750)/6e3)%4!==1){const De=a.plots[0].flatMap((ce,Ie)=>ce?[Ie]:[]);if(De.length){const[ce,Ie]=lo({plots:a.plots},0,De[$%De.length]),Ue=(a.plots[0][De[$%De.length]].angle||0)*Math.PI/4;return[ce+Math.sin(Ue)*.96+($%2?.42:-.42),.54,Ie+Math.cos(Ue)*.96]}}},dispose(){n.classList.remove("islandWalk"),o()}}}function wf(i,e){const t=(o,a,c,l,f,h,m,d=!1)=>{const x=new pt(new cn(l,f,h),d?new Nt({color:m}):new gn({color:m,roughness:.6}));return i.add(x),x.position.set(o,a,c),x};if(e==="room"||e==="tower"){for(let a=0;a<12;a++)t(0,-.09,a*.5-2.75,6,.18,.49,a%2?9791323:8937812);const o=e==="tower"?3557748:7030879;for(const a of[-2,2])t(a,1.42,-3,2,2.84,.12,o);for(const a of[.4,2.62])t(0,a,-3,2,a<1?.8:.42,.1,o);t(0,1.6,-3.08,2,1.64,.05,e==="tower"?7912959:16760455,!0);for(const a of[-1,1]){const c=e==="tower"?4343428:12341871;for(let l=0;l<3;l++)t(a*(1.01+l*.112),1.54,-2.85,.145,1.95-l*.08,.11,c).rotation.z=a*.065;t(a*1.13,1.22,-2.75,.41,.08,.09,16435324),t(a*2,1.72,-2.85,.24,.47,.19,16766064,!0);for(const l of[1.47,1.98])t(a*2,l,-2.85,.33,.08,.28,16435324);t(a*2,2.36,-2.84,.032,.72,.035,16435324);for(let l=0;l<5;l++)t(1.4*a,.038,-.45+l*.43,.18,.03,.055,15052704)}t(0,.81,-2.87,2.65,.11,.35,8867659);for(const a of[-1,0,1])t(a,1.62,-2.99,.07,1.7,.12,16435324);t(0,1.6,-3,2,.06,.13,16435324);for(const a of[-3,3])t(a,.32,0,.1,.64,6,o),t(a,.68,0,.16,.07,6,16435324),t(a,1.42,-3,.17,2.86,.19,8867659);t(0,2.87,-3,6.2,.13,.2,16435324),t(0,.012,.4,2.75,.022,2.3,4279684);for(const a of[-1,1])t(a*1.28,.03,.4,.035,.01,2.2,16435324)}else if(e.startsWith("totem")){const o=Number(e.at(-1)),a=[16764265,7929343,16745419,8764927,13800191,6946788,16750974][o];if(t(0,.15,0,.78,.3,.72,4337745),t(0,.33,0,.84,.08,.78,16435324),o>=5){for(const l of[-1,1]){const f=new pt(new Rt(.4,.025,6,28),new Nt({color:16435324}));f.position.y=.92,f.rotation.y=l*.7,f.rotation.x=l*.55,i.add(f)}const c=new pt(o===5?new yt(.27):new Jn(.25,1),new Nt({color:a}));c.position.y=.92,i.add(c)}else if(o===3){t(0,.89,-.31,.78,1.1,.14,a);for(let c=-2;c<=2;c++)t(c*.16,1.4-Math.abs(c)*.08,-.31,.11,.6,.11,a,!0);for(const c of[-.34,.34])t(c,.55,0,.12,.36,.72,16435324)}else{const c=new pt(new $t(.28,16,12),new Nt({color:a}));c.position.y=1,i.add(c);for(let l=0;l<8;l++){const f=l*Math.PI/4;o===0?t(.32*Math.sin(f),.7,.32*Math.cos(f),.05,.5+l*.04,.05,16435324):t(.3*Math.sin(f),.66,.3*Math.cos(f),.15,.63,.15,o===4?16435324:o===1?8379370:9630871).rotation.z=-.65*Math.sin(f)}}}else if(e==="relic"){t(0,.12,0,.7,.24,.7,4337745),t(0,.29,0,.55,.1,.55,16435324),t(0,.84,0,.09,.95,.09,16435324,!0);for(const a of[.51,.7])t(.1,a,0,.25,.09,.09,16435324,!0);const o=new pt(new Rt(.24,.055,8,22),new Nt({color:16768895}));o.position.y=1.49,i.add(o),t(0,1.49,0,.14,.14,.14,8387327,!0).rotation.z=.785}else if(e==="orrery"||e==="tree"){t(0,.08,0,.55,.16,.55,4337745),t(0,.19,0,.45,.08,.45,16435324),t(0,.57,0,.09,.76,.09,16435324);const o=(a,c,l,f,h)=>{const m=new pt(a,new Nt({color:c}));return m.position.set(l,f,h),i.add(m),m};if(e==="orrery"){o(new $t(.15,16,10),16771764,0,.95,0);for(let a=0;a<3;a++){const c=.26+a*.09,l=o(new Rt(c,.014,6,36),16435324,0,.95,0);l.rotation.set(.45+a*.52,a*.84,a*.3);const f=o(new $t(.052,10,8),[16751055,8253183,10983935][a],0,0,0);l.add(f),f.position.set(c*Math.cos(a*2),c*Math.sin(a*2),0)}}else for(let a=0;a<14;a++){const c=a*2.4,l=.4-a*.023,f=.68+a*.061,h=t(0,f-.1,0,.034,.034,.034,16435324),m=new Z(Math.cos(c)*l,f-.65,Math.sin(c)*l);h.position.copy(m).multiplyScalar(.5),h.position.y+=.65,h.scale.y=m.length()/.034,h.quaternion.setFromUnitVectors(new Z(0,1,0),m.clone().normalize()),o(new yt(.12),[8388590,13020415,16763114][a%3],m.x,f,m.z).scale.y=1.65}}else if(e.startsWith("beacon")){const o=[10481663,16755928,5832676,16759396][Number(e.slice(-1))];for(let c=0;c<5;c++){const l=.66-c*.07;t(0,.13+.23*c,0,l,.23,l,c%2?4337745:15325103)}t(0,1.17,0,.68,.1,.68,16435324),t(0,1.42,0,.38,.4,.38,o,!0);for(const c of[-.23,.23])for(const l of[-.23,.23])t(c,1.42,l,.055,.4,.055,16435324);const a=new pt(new An(.49,.42,6),new gn({color:4337745}));a.position.y=1.82,i.add(a),t(0,2.08,0,.1,.15,.1,o,!0)}else if(e==="tank"){t(0,.27,0,1.12,.54,.59,4337745),t(0,.84,0,1.08,.61,.52,1674665,!0);for(const o of[.54,1.16])t(0,o,0,1.14,.06,.61,16435324);for(const o of[-.52,.52])t(o,.84,.27,.045,.61,.045,16435324);for(let o=0;o<3;o++){const a=o*.29-.26,c=.78+.13*Math.sin(o*3.8);t(a,c,.278,.18,.09,.025,16767879,!0),t(a-.11,c,.28,.062,.062,.026,16748169,!0).rotation.z=.78}}else if(e==="clock"){t(0,.7,0,.61,1.4,.47,8867659),t(0,.4,.24,.26,.52,.04,4337745),t(0,.46,.28,.022,.43,.02,16435324),t(0,.29,.28,.13,.13,.03,16435324).rotation.z=.78,t(0,1.43,0,.71,.11,.52,16435324);const o=new pt(new Ls(.246,24),new Nt({color:16770493}));o.position.set(0,1.04,.25),i.add(o),t(0,1.11,.27,.033,.16,.02,4337745),t(.06,1.04,.27,.145,.033,.02,4337745)}else if(e==="bed")t(0,.22,0,1.04,.4,1.35,8867659),t(0,.49,0,1.08,.2,1.36,16773338),t(0,.64,.19,1.1,.15,.9,8094669),t(0,.65,-.46,.77,.18,.32,16767715),t(0,.52,-.68,1.12,.92,.09,16435324);else if(e==="desk"){t(0,.69,0,1.09,.12,.77,8867659);for(const o of[-.44,.44])for(const a of[-.3,.3])t(o,.35,a,.09,.7,.09,16435324);t(0,.76,0,.73,.025,.45,16768409),t(.17,.78,0,.27,.018,.28,5204372).rotation.y=.55}else if(e==="shelf"){t(0,.88,-.17,1.19,1.76,.13,4337745);for(const o of[-.61,.61])t(o,.88,0,.08,1.76,.41,8867659);for(let o=0;o<4;o++)if(t(0,.1+o*.53,0,1.32,.09,.42,16435324),o<3)for(let a=0;a<6;a++)t(-.47+.18*a,.34+o*.53,.05,.157,.33+a%3*.05,.28,[10016712,13260656,4351896][(o+a)%3])}else if(e==="seat"){t(0,.24,0,.69,.46,.62,4337745),t(0,.51,0,.7,.14,.62,16030632);for(let o=-2;o<=2;o++)t(.14*o,.77,-.29,.145,.66-.06*Math.abs(o),.16,16760753).rotation.z=-o*.095}else{t(0,.07,0,.42,.14,.42,8867659),t(0,.59,0,.08,1.16,.08,16435324);const o=new pt(new $t(.29,18,12),new Nt({color:16770469}));if(e!=="light"){const c={winter:10678271,spring:16752076,summer:4386748,fall:16745545}[e];o.material.color.setHex(c);for(let l=0;l<6;l++)t(.27*Math.cos(l*1.047),1.22+.27*Math.sin(l*1.047),0,.124,.124,.11,c,!0).rotation.z=.78}o.position.y=1.22,i.add(o);const a=new pt(new Rt(.36,.025,6,24),new Nt({color:16435324}));a.position.y=1.22,a.rotation.x=1.1,i.add(a)}}function iv(i,e,t,n){let s;function r(c,l){const f=c.intersectObjects(i.children,!0).find(x=>{var y;return(y=x.object.parent)==null?void 0:y.userData.handle});if(!f)return;const h=f.object.parent,[m,d]=h.userData.handle;s={group:h,row:m,i:d,inside:l,plane:new In(new Z(0,1,0),-f.point.y),offset:h.position.clone().sub(f.point),origin:h.position.clone()}}function o(c,l){if(!s)return;const f=c.ray.intersectPlane(s.plane,new Z);if(!f)return;f.add(s.offset);const h=[f.x,f.z].map(m=>Math.round(m*100)/100);s.valid=vo(l,s.row,s.i,h,s.inside),s.group.position.set(h[0],s.valid?0:.24,h[1]),s.to=h,e(s.valid?_("松开放置","Release to place"):_("此处放不下，松开撤回","No space here. Release to undo."))}function a(c){if(!s)return!1;const{row:l,i:f,group:h,inside:m,to:d,origin:x,valid:y}=s;return h.position.copy(x),s=null,!c&&y?(n(l,f),t(p=>{if(!vo(p,l,f,d,m))return!1;const u=m<0?p.plots[l][f]:p.plots[0][m].room[f];return u?(u.pos=d,!0):!1},_("已移动","Moved"))):c||e(_("已放回原位","Returned to the original spot")),!0}return{start:r,move:o,finish:a,get active(){return!!s}}}function sv({ui:i,note:e,world:t,make:n,orb:s,glow:r,dispose:o,ping:a,pets:c,routeWeek:l}){const f=i.querySelector("section"),h=document.createElement("output");h.id="supplies",i.querySelector("div").after(h);const m=document.createElement("div"),d=document.createElement("div");m.id="projects",d.id="workbench",f.prepend(m,d);const x=[_("建屋","Build"),_("花圃","Plant"),_("装饰","Decor"),_("奇遇","Tales")];let y=-1,p=0,u,g=!1,S=-1,M=-1,w=-1,b=!1;const v=()=>y>=0&&y<3||w>=0,E=new Ft;t.add(E);const D=_("收集梦境碎片、穿越星门或完成剧情，带回更多材料。","Collect fragments, cross gates or finish a dream for supplies."),A=_("无法保存，请检查浏览器存储空间。","Check your browser storage to save."),I=q=>e.textContent=q;try{u=bn()}catch{g=!0,I(A)}const T=(q,$,Me,Ee)=>{const De=document.createElement("button");return De.textContent=$,De.onclick=Me,Ee&&(De.dataset.action=Ee),q.append(De),De},C=x.map((q,$)=>T(m,q,()=>{y=y===$?-1:$,p=0,y>=0&&y<3&&(p=Math.max(0,u.plots[y].findIndex(Me=>!Me))),ie(),le()},"tab"+$));if(g)return m.hidden=!0,u={level:0},{update(){},target(){},tap(){},feast(){},inside:-1,radius:4.3};const z=document.createElement("button");z.id="starterTask",f.prepend(z);const k=Hu(f,l,q=>{u=q,ie()}),F=f.querySelector(".weekBtn"),V=K_(u);V&&I(V),z.onclick=()=>{const q=_o(u);q<0||(q===2&&(y=3,p=0),we($=>J_($,q),[_("松果屋建好了！","Your lodge is ready!"),_("窗台上多了一封信。","A letter appeared on the sill."),_("已领取 20 月币和 3 星砂！","Received 20 coins and 3 dust!")][q]))};const X=iv(E,I,we,(q,$)=>{y=q,p=$}),P=T(m,"",()=>{y=y===4?-1:4,ie(),le()},"expand"),Y=q=>{w=q,y=0,p=0,b=!1,ie(),le(),I(_("拖动家具摆放，点击选中","Drag furniture to place it. Tap to select."))};function de(){w=-1,y=-1,b=!1,ie(),le(),I(_("返回小岛","Back on the island"))}const ye=q=>_(ir[q][1],ir[q][2]);function we(q,$){const Me=Jt(q);if(!Me){I(Me===!1?A:D);return}u=Me,a(784),I($),ie(),le()}function ie(){var Fe,ge;X.finish(!0);const q=_o(u);if(F.hidden=q>=0||w>=0||y>=0,F.hidden||k(u),z.hidden=w>=0||y>=0||q<0,q>=0&&(z.textContent=$_(q,u)),m.hidden=w>=0,i.classList.toggle("interior",w>=0),P.textContent=_("扩建","Grow"),h.textContent=Wu.map((re,Ae)=>["♧","◊","✧"][Ae]+" "+_(...re)+" "+u.bag[Ae]).join("　"),C.forEach((re,Ae)=>re.setAttribute("aria-pressed",String(Ae===y))),C[3].textContent=x[3]+" "+u.events.length+"/3",d.replaceChildren(),d.hidden=y<0,f.classList.toggle("working",y>=0),y<0)return;const $=document.createElement("div");d.append($);function Me(re){p=(p+re+Ee)%Ee,ie(),le()}const Ee=w>=0?sc.length:y===4?1:y===3?Bo.length:u.plots[y].length;T($,"‹",()=>Me(-1),"prev").ariaLabel=_("上一个","Previous");const De=document.createElement("strong");$.append(De),De.textContent=y===4?_("岛屿","Island")+" Lv."+(1+(u.level||0)):(w>=0?_("家具","Furniture"):x[y])+"　"+(p+1)+" / "+Ee,T($,"›",()=>Me(1),"next").ariaLabel=_("下一个","Next"),T($,"×",()=>{if(w>=0)return de();y=-1,ie(),le()},"close").ariaLabel=_("关闭","Close");const ce=document.createElement("small");if(d.append(ce),y===4){$.querySelectorAll("button").forEach((Ae,B)=>Ae.hidden=B<2);const re=Xu[u.level||0];ce.textContent=re?_("增加一栋房屋、一块花圃和一件装饰的空间","Adds space for a home, a garden bed and a decoration."):_("已扩建到最大面积","Your island is fully expanded."),re&&(T(d,_("扩建 · ","Expand · ")+Qi(re),()=>we(Yu,_("新岸线升起了！","A new shoreline rises!")),"grow").disabled=re.some((Ae,B)=>Ae>u.bag[B]));return}const Ie=()=>T(d,_("↻ 旋转","↻ Rotate"),()=>we(re=>{const Ae=w>=0?re.plots[0][w].room[p]:re.plots[y][p];return Ae?(Ae.angle=((Ae.angle||0)+1)%8,!0):!1},_("已旋转 45°","Rotated 45°")),"rotate");if(w>=0){const re=u.plots[0][w],Ae=(Fe=re.room)==null?void 0:Fe[p];if(ce.textContent=ye(re.id)+" · "+(Ae?_(...qn[Ae.id]):_("选择家具后拖动摆放","Choose a piece, then drag to place.")),Ae)Ie(),T(d,_("收起","Remove"),()=>we(B=>{const qe=B.plots[0][w].room[p];return qe?(qn[qe.id][3]&&Ut(B,qe.id,1),B.plots[0][w].room[p]=null,!0):!1},_("已收起","Removed")),"remove");else for(const[B,qe]of Object.entries(qn))qe[3]&&!Wi(u,B)||T(d,_(...qe),()=>we(Ge=>{var at;const Oe=(at=Ge.plots[0][w]).room??(at.room=Array(sc.length).fill(null)),Le=Ku(Ge,0,p,w,B);if(Oe[p]||!Le)return!1;if(qe[3]){if(!Wi(Ge,B))return!1;Ut(Ge,B,-1)}return Oe[p]={id:B,pos:Le},!0},_("已摆放","Placed")),B);T(d,_("出门","Outside"),de,"outside");return}if(y===3){const re=u.events.find(qe=>qe.which===p),Ae=Bo[p],B=[_("建好房屋，等伙伴回家休息。","Build a home and wait for a resident to rest."),_("留一朵盛开的花，等伙伴来访。","Leave a flower in bloom for a visitor."),_("摆放装饰，等两位伙伴相聚。","Place a decoration and let two friends meet.")];ce.textContent=re?re.actors.map(vt).join(" × ")+" · "+_(Ae[0],Ae[1])+" — "+_(Ae[2],Ae[3])+" +"+Qi(Ae[4]):"◇ "+B[p];return}const Se=u.plots[y][p];function Ue(re,Ae,B){return T(d,Ae,()=>we(qe=>Sa(qe,y,p,re),B),re)}if(Se)if(y===1){ce.id="growing";const re=Ui(Se);ce.textContent=ye(Se.id)+" · "+(re?_("盛开","In bloom"):Math.ceil((Se.due-Date.now())/1e3)+" s")+(Se.tended?_(" · 伙伴照料 −15 秒"," · Tended −15 s"):"");const Ae="+"+Qi(Se.id==="lily"?[0,3,1]:[2,1,1]);re?Ue("harvest",_("收获 ","Harvest ")+Ae,Ae):Ue("water",Se.water?_("已浇水","Watered"):_("浇水 −30 秒","Water −30 s"),_("嫩芽舒展开了。","The leaves unfurl.")).disabled=!!Se.water}else{const re=Qi(ir[Se.id][3]);if(ce.textContent=ye(Se.id)+" · "+_("拖动或点空地移动","Drag or tap empty ground"),Ie(),y===0&&T(d,_("进屋","Enter"),()=>Y(p),"enter"),(ge=Se.room)!=null&&ge.some(Boolean)){ce.textContent+=_(" · 拆除前请收起家具"," · Remove furniture before reclaiming");return}Ue("store",_("拆回材料 ","Reclaim ")+re,"+"+re)}else{ce.textContent=D;for(const[re,[Ae,,,B]]of Object.entries(ir)){if(Ae!==y)continue;const qe=Ue(re,ye(re)+" · "+Qi(B),ye(re)+" ✧ "+_("已放置","Placed"));qe.disabled=B.some((Ge,Oe)=>u.bag[Oe]<Ge)}}}function le(){var Ie;if(o(E),E.clear(),w>=0){const Se=u.plots[0][w],Ue=new Ft;E.add(Ue),wf(Ue,Se.id==="cottage"?"room":"tower");for(const Fe of[-2,2])r(Ue,16758384,1.7,1.68,.74).position.set(Fe,1.68,-2.72);(Ie=Se.room)==null||Ie.forEach((Fe,ge)=>{if(!Fe)return;const re=new Ft;if(E.add(re),re.position.set(Fe.pos[0],0,Fe.pos[1]),re.rotation.y=(Fe.angle||0)*Math.PI/4,re.userData.handle=[0,ge],wf(re,Fe.id),Fe.id==="light"&&r(re,16764800,1.6,1.2,.76),ge===p){const Ae=new pt(new Rt(qn[Fe.id][2],.025,6,32),new Nt({color:7929855}));Ae.rotation.x=Math.PI/2,Ae.position.y=.065,re.add(Ae)}});return}let q,$=null;const Me=Se=>(Se.userData.plot=$,q?(Se.position.sub(q.position),q.add(Se)):E.add(Se),Se),Ee=(...Se)=>Me(s(...Se)),De=(Se,Ue,Fe,ge,re,Ae)=>Me(n(new kt(ge,ge*1.15,re,10),Ae,Se,Ue,Fe)),ce=16763765;u.plots.forEach((Se,Ue)=>Se.forEach((Fe,ge)=>{const[re,Ae]=lo(u,Ue,ge);q=new Ft,E.add(q),q.position.set(re,0,Ae),q.rotation.y=((Fe==null?void 0:Fe.angle)||0)*Math.PI/4,Fe&&(q.userData.handle=[Ue,ge]),$=[Ue,ge];const B=u.plots[Ue][ge],qe=Ue===y&&ge===p;if((qe||!B&&y===Ue)&&(Me(n(new Rt([.87,.53,.52][Ue],qe?.045:.015,5,32),qe?8454143:ce,re,.09,Ae,!0)).rotation.x=Math.PI/2),!!B)if(Ue===0){const Ge=B.id==="observatory",Oe=Ge?1.82:1.16;De(re,Oe/2,Ae,.64,Oe,Ge?5334686:11693157);for(const at of[.1,Oe])De(re,at,Ae,.71,.085,ce);if(Ge)Ee(.71,3575219,re,Oe,Ae).scale.y=1.03,Me(n(new Rt(.53,.035,6,28),ce,re,Oe+.69,Ae,!0)).rotation.z=.5;else for(let at=0;at<3;at++)Me(n(new An(1-.2*at,.86,10),[4732788,8474777,13137308][at],re,Oe+.39+at*.33,Ae));Ee(.095,ce,re,Oe+1.51,Ae,!0);const Le=Ee(.3,ce,re,.38,Ae+.62,!0);Le.scale.set(.8,1.55,.4),r(Le,ce,1.9,0,.8);for(const at of[-.46,.46])Ee(.11,ce,re+at,Oe-.29,Ae+.46,!0)}else if(Ue===1){De(re,.08,Ae,.44,.17,9918068);const Ge=Ui(B),Oe=B.id==="lily",Le=Ge?.77:B.water?.52:.33;De(re,Le/2,Ae,.04,Le,6344864);for(const je of[-1,1])Ee(.19,5952660,re+je*.15,.28,Ae).scale.set(1,.4,.52);const at=Oe?16756191:8584683;if(Ge)for(let je=0;je<6;je++){const U=je*Math.PI/3,R=Ee(.138,at,re+Math.cos(U)*.21,Le+Math.sin(U)*.19,Ae,!0);R.scale.set(Oe?1.45:1,Oe?.72:1.55,.8),R.rotation.z=U}const $e=Ee(.14,Ge?ce:at,re,Le,Ae+.06,!0);Ge&&r($e,at,1.7,0,.8)}else{const Ge=B.id==="crystal";if(De(re,.54,Ae,.045,1.08,ce),Ee(.08,16764531,re,.64,Ae+.16,!0).scale.set(.6,1.25,1.65),B.id==="chime"){De(re,1.16,Ae,.39,.09,ce);for(let Le=-1;Le<=1;Le++)De(re+Le*.23,.85,Ae,.034,.65-.17*Math.abs(Le),8519679)}else{const Le=Ge?7728895:ce,at=Me(n(Ge?new yt(.37):new $t(.253,12,8),Le,re,1.13,Ae,!0));at.scale.y=1.37,r(at,Le,2.25,0,.94)}}})),q=null,$=null;for(const Se of u.events)if(Se.which===2&&(Me(n(new Rt(.72,.032,6,40),ce,0,1.19,0,!0)).rotation.x=1.2),Se.which===1)for(let Ue=0;Ue<9;Ue++)Ee(.044,16449400,Math.sin(Ue*2.4)*1.94,.6+.54*Math.sin(Ue),1.6+.5*Math.cos(Ue),!0);M=u.plots[1].map(Se=>+Ui(Se)).join("")}ie(),le();const Te=performance.now();function Q(q){var De;const $=q.intersectObjects(E.children,!0).find(ce=>{var Ie;return((Ie=ce.object.parent)==null?void 0:Ie.userData.handle)||ce.object.userData.plot});if(!$){if(!v()||!(w>=0?(De=u.plots[0][w].room)==null?void 0:De[p]:u.plots[y][p]))return;const Ie=q.ray.intersectPlane(new In(new Z(0,1,0),0),new Z);if(!Ie)return;const Se=[Ie.x,Ie.z];if(!vo(u,y,p,Se,w)){I(_("这里没有足够的空间","Not enough space here"));return}we(Ue=>{var ge;const Fe=w>=0?(ge=Ue.plots[0][w].room)==null?void 0:ge[p]:Ue.plots[y][p];return!Fe||!vo(Ue,y,p,Se,w)?!1:(Fe.pos=Se,!0)},_("已移动","Moved"));return}const[Me,Ee]=$.object.parent.userData.handle||$.object.userData.plot;if(b&&Me===0)return Y(Ee);b=!1,y=Me,p=Ee,ie(),le()}function j(){const q=new Date().toDateString();if(!u.plots[0].some(Boolean)||u.daily===q||!c().length)return;const $=c()[0].name,Me=Jt(Ee=>Ee.daily===q||!Ee.plots[0].some(Boolean)?!1:(Ee.daily=q,Ee.bag[1]++,Ee.bag[2]++,!0));Me?(u=Me,ie(),I(vt($)+_("分享星果，送来今日礼物 · 月露 +1 · 星砂 +1"," shared star fruit. Daily gift · Dew +1 · Dust +1"))):Me===!1&&I(A)}function J(q,$){const Me=Math.floor(Math.max(0,q-Te)/6e3)%4;if(Me===3)return;const Ee=u.plots[Me],De=Ee.flatMap((Fe,ge)=>Fe?[ge]:[]);if(!De.length)return;const ce=De[(Me===2?Math.floor($/2):$)%De.length],[Ie,Se]=lo(u,Me,ce),Ue=(Ee[ce].angle||0)*Math.PI/4;return Me===0?[Ie+Math.sin(Ue)*1.1+($%2?1:-1)*.42,.6,Se+Math.cos(Ue)*1.1]:[Ie+($%2?1:-1)*(.47+.2*Math.floor($/2)),Me===0?.62:1.3,Se+(Me===0?1.03:.35)]}function ve(q,$){if(X.active||w>=0)return;const Me=Math.floor(q/1e3);if(Me===S)return;S=Me;const Ee=Math.max(0,q-Te),De=c().map(Ue=>Ue.name),ce=Math.floor(Ee/6e3)%4;if(!$&&De.length&&Ee%6e3>1900&&ce<3){const Ue=u.plots[1].findIndex(Fe=>Fe&&!Fe.tended&&!Ui(Fe));if(ce===1&&Ue>=0&&we(Fe=>Sa(Fe,1,Ue,"tend"),vt(De[0])+_("帮花圃浇了水。"," watered the garden.")),!(ce===0&&Ee<24e3&&_o(u)===1)&&!u.events.some(Fe=>Fe.which===ce)&&u.plots[ce].some(Fe=>Fe&&(ce!==1||Ui(Fe)))&&(ce!==2||De.length>=2)){const Fe=Bo[ce];we(ge=>Tf(ge,ce,De),"✧ "+_(Fe[0],Fe[1])+" · "+_(Fe[2],Fe[3])+" +"+Qi(Fe[4]))}}M!==u.plots[1].map(Ue=>+Ui(Ue)).join("")&&(le(),ie());const Ie=d.querySelector("#growing"),Se=u.plots[1][p];Ie&&Se&&!Ui(Se)&&(Ie.textContent=Ie.textContent.replace(/\d+ s/,Math.ceil((Se.due-Date.now())/1e3)+" s"))}return{target:J,update:ve,tap:Q,feast:j,drag:X,move(q){X.move(q,u)},refresh(q){u=q,ie()},get editing(){return v()},get inside(){return w},get walking(){return b},get radius(){return qu(u)},get plots(){return u.plots},get cabin(){return u.plots[0][w]},walk(){b=!b,y=-1,ie(),le()},blocked(q,$){return u.plots[0].some((Me,Ee)=>{if(!Me)return!1;const[De,ce]=lo(u,0,Ee);return Math.hypot(q-De,$-ce)<.88})}}}function rv(i,e,t,n,s,r,o,a,c,l,f){const h=new Ar,m=new dn(42,1,.1,80);h.background=new it(1381440),h.fog=new Os(3154003,.036),h.add(new Rr(16772863,8939770,2));const d=new Is(16772016,2.3);d.position.set(-4,7,4),h.add(d);const x=(J,ve,q,$,Me,Ee=!1)=>{const De=new pt(J,Ee?new Nt({color:ve}):new gn({color:ve}));return De.position.set(q,$,Me),h.add(De),De},y=(J,ve,q)=>x(new kt(J,J*.92,.22,64),q,0,ve,0),p=(J,ve,q,$,Me,Ee)=>x(new $t(J,20,12),ve,q,$,Me,Ee),u=16766615;y(4.4,-.32,5720451),y(4.3,-.15,3372407);for(const J of[1.05,4.29])x(new Rt(J,.035,6,80),u,0,.01,0,!0).rotation.x=Math.PI/2;const g=[h.children[2],h.children[3],h.children[5]];y(1,.01,3775424);const S=p(1.12,16770748,0,3,-5,!0);t(S,u,7,0,.88);for(const J of[1.45,1.58])x(new Rt(J,.014,6,80),u,0,3,-5,!0);for(const J of h.children.slice(h.children.indexOf(S)))J.userData.celestial=!0;const M=n(h,950,9,8,16769195,.08);for(let J=0;J<13;J++){const ve=J*.31-.3,q=Math.cos(ve)*3.82,$=-Math.sin(ve)*3.82,Me=.6+J*7%5*.19;x(new kt(.045,.11,Me),7753847,q,Me/2,$),p(.55,J%2?9788065:3438978,q,Me,$).scale.y=1.3,p(.34,14323112,q-.28,Me+.32,$+.15)}const w=h.children.slice(h.children.indexOf(M)+1),b=p(.15,16756067,0,.65,0,!0);t(b,u,1.7,0,.95);for(let J=0;J<8;J++){const ve=J*Math.PI/4,q=p(.15,16754887,.38*Math.sin(ve),.29,.38*Math.cos(ve));q.scale.set(.85,.45,1.85),q.rotation.order="YXZ",q.rotation.y=ve,q.rotation.x=-.28}const v=new Zi(new yt(.065),new Nt,160);h.add(v);for(let J=0;J<v.count;J++){const ve=3.15+.88*Math.abs(Math.sin(J*7));v.setMatrixAt(J,new Ct().makeTranslation(ve*Math.cos(J*2.4),.1+.09*Math.sin(J),ve*Math.sin(J*2.4))),v.setColorAt(J,new it([16756703,16769689,9108462][J%3]))}const E=h.children.slice(2);g.push(v);const D=document.createElement("div");D.id="haven",D.innerHTML='<h2>✧　月湾家园　✧</h2><div></div><section style="position:static;transform:none"><p aria-live="polite"></p><button>召集</button><button>星契组队</button><button>下一组</button><button>回馆</button></section>',i.append(D);const[A,I,T,C]=D.querySelectorAll("button"),z=D.querySelector("p"),k=ws(),F=Er(k),V=[...new Set([...F,...Object.keys(k.friends).filter(J=>pn(J,k).unlocked)])];let X=0,P=[],Y=0;const de=J=>J.traverse(ve=>{var q,$;ve.isInstancedMesh&&ve.dispose(),(q=ve.geometry)==null||q.dispose(),($=ve.material)==null||$.dispose()});function ye(){for(const ve of P)h.remove(ve),de(ve);P=V.slice(X,X+6).map(ve=>{const q=Us(ve,h,null,t,pn(ve,k));return q.name=ve,q.scale.setScalar(2.3),q});const J=ba(F,k);D.querySelector("div").textContent=V.length+" 位居民　"+(J?F.join(" × ")+" · "+J.rank:"轻触星灵，听听它的心事"),z.textContent=P.length?P.map(ve=>ve.name).join("　"):"在两场梦里结识同一位伙伴，积累 5 ♥ 后入住",T.hidden=V.length<=6,A.hidden=!P.length,co(D)}ye();const we=sv({ui:D,note:z,world:h,make:x,orb:p,glow:t,dispose:de,ping:r,pets:()=>P,routeWeek:f}),ie=nv({world:h,cam:m,ui:D,room:i,keys:a,joy:c,reset:l,garden:we,sun:d,stars:M,still:s,terrain:E,rim:g,woods:w,moon:S,make:x,note:z}),le=tv({ui:D,garden:we,world:h,names:V,ping:r,reset:l,still:s,note:z});T.onclick=()=>{X=X+6>=V.length?0:X+6,ye()},A.onclick=()=>{Y=performance.now()+6500,r(784),z.textContent=P.map(J=>J.name).join("、")+"围在月泉边分享星果。",co(z),we.feast()},I.onclick=()=>{o(),Zu()},C.onclick=o;const Te=new $l,Q=new Z;function j(J){return Te.setFromCamera(new Xe(J.clientX/innerWidth*2-1,1-J.clientY/innerHeight*2),m),Te}return{start(J){var ve;we.walking||(ve=we.drag)==null||ve.start(j(J),we.inside)},move(J,ve,q,$){var Me;we.walking?ie.look(ve,q):$>=6&&((Me=we.move)==null||Me.call(we,j(J)))},finish(J){var ve;(ve=we.drag)==null||ve.finish(J)},tap(J){if(Te.setFromCamera(new Xe(J.clientX/innerWidth*2-1,1-J.clientY/innerHeight*2),m),we.editing&&we.inside<0)return we.tap(Te);const ve=Te.intersectObjects(P,!0)[0];if(!ve)return le.tap(Te)||we.tap(Te);let q=ve.object;for(;q.parent!==h;)q=q.parent;q.userData.happy=performance.now()+2e3,r(660);const $=P.find(Ee=>Ee!==q),Me=$&&ba([q.name,$.name],k);z.textContent=Me!=null&&Me.count?q.name+"「和"+$.name+"一起走过 "+Me.count+" 场梦了。下次去"+Me.site+"吧！」":q.name+"「"+pn(q.name,k).voice+"」",co(z),(we.inside>=0||we.walking)&&(z.textContent=vt(q.name)+" · "+ie.activity(P.indexOf(q),performance.now())),$&&($.userData.happy=performance.now()+1500)},frame(J){le.update(),le.active||we.update(J,J<Y),ie.frame(J);const ve=s?0:J*.001;b.position.y=.64+.08*Math.sin(ve*2),b.scale.setScalar(J<Y?1.8:1),M.rotation.y=ve*.035,P.forEach((q,$)=>{const Me=J<Y&&we.inside<0,Ee=J<q.userData.happy,De=$*6.283/P.length+1.57+ve*.36,ce=(ve+$*.28)%24,Ie=ce>18&&!Me,Se=ce>11&&!Ie&&!Me,Ue=Ie?($%2?2:-2)+(Math.floor($/2)-1)*.55:Se?$%2?.57:-.57:Math.sin(De)*(Me?1.28:2.32),Fe=Ie?-.72+Math.floor($/2)*.44:Se?1.7-Math.floor($/2)*1.48:Math.cos(De)*(Me?1.28:2),ge=(Ie?.42:1.02)+(Ee?.65:0)+Math.sin(ve*(Se?6:2)+$)*.12,re=!Me&&(le.target(q.name,J)||ie.routine($,J)||we.target(J,$));q.scale.setScalar(we.inside>=0?1.57:2.3),re&&we.inside>=0&&(re[0]=Cs.clamp(re[0],-2.6,2.6),re[2]=Cs.clamp(re[2],-2.6,2.6)),q.position.lerp(re?Q.set(re[0],re[1]+(Ee?.65:0)+Math.sin(ve*2)*.08,re[2]):Q.set(Ue,ge,Fe),s||!q.userData.ready?1:.055),q.userData.ready=!0,q.rotation.y=Se||Me?-Math.sign(Ue)*1.12:Math.sin(De)*.36,re&&(q.rotation.y=$%2?-1:1),q.rotation.z=(re?re[1]<1:Ie)?1.02:Math.sin(ve*3+$)*.13}),e.render(h,m)},dispose(){le.dispose(),ie.dispose(),de(h),D.remove()}}}function ov(i,e,t,n){const s=document.createElement("div");s.id="quest",s.innerHTML='<div class="chapter"></div><button id="journey"></button><div id="choice" hidden><button>Keep</button><button>Release</button></div><div id="reply" role="status"></div>',i.append(s);const[r,o,a,c]=s.children,l=document.createElement("div");l.id="seal";const f=document.createElement("div");l.append(f);for(const p of e.symbols){const u=document.createElement("button");u.textContent=p,u.onclick=()=>{e.rune(p,t),y()},l.append(u)}const h=document.createElement("button");h.id="cast",h.onclick=()=>{n(),e.cast(t),y()},c.before(l,h);const m=(p,u)=>{u=vt(u),p.textContent!==u&&(p.textContent=u)},d=document.createElement("div");d.id="conversation",d.setAttribute("role","dialog"),i.append(d),d.hidden=!0;let x=null;const y=()=>{var S,M,w;const p=e.talk.current;if(p!==x&&(x=p,d.hidden=!p,i.classList.toggle("talking",!!p),d.replaceChildren(),p)){n(),e.stop();const b=document.createElement("strong"),v=document.createElement("p");b.textContent="✧　"+p.name+(p.rank?"　"+p.rank:""),v.textContent=p.line,d.append(b,v),p.options.forEach(([E],D)=>{const A=document.createElement("button");A.textContent=E,A.onclick=()=>{e.talk.current===p&&(t(620+D*100),e.talk.choose(D),y())},d.append(A)}),co(d),d.scrollTop=0,d.querySelector("button").focus({preventScroll:!0})}if(p)return;const u=e.step;m(r,"✧ "+e.title+"　"+Math.min(e.index+1,e.steps.length)+" / "+e.steps.length);const g=e.talk.partner;if(h.hidden=!g||!u||e.nearby&&!e.locked||!e.locked&&e.guide,h.hidden||m(h,e.talk.pair?"♢ "+e.talk.pair.names.join(" × ")+" · "+(e.talk.pair.count>=3?"三术合一":e.talk.pair.name):"✧ "+e.talk.visitor+" · "+(e.locked?((S=g.form)==null?void 0:S.id)==="moon"?"月读解印":"点亮一纹":((M=g.form)==null?void 0:M.id)==="wind"?"乘风追踪":((w=g.form)==null?void 0:w.id)==="bloom"?"花域寻踪":"星术引路")),l.hidden=!e.locked,e.locked&&m(f,"Tap in order　"+e.code.map((b,v)=>v<e.progress?"✓":b).join("  ")),o.hidden=!u||e.locked,a.hidden=!!u||!!e.answer,u){const b=u.prompt;m(o,e.nearby?"✦ "+b+" · Act":e.guide?"Stop · "+b:"Go to "+u.label+"　"+e.distance),o.classList.toggle("ready",e.nearby)}m(c,e.message||(!u&&!e.answer?"Where should the starlight go?":"")),s.hidden=!!e.answer&&!e.message};return o.onclick=()=>{n(),e.act(t),y()},a.children[0].onclick=()=>{e.finish("keep",t),y()},a.children[1].onclick=()=>{e.finish("release",t),y()},{update:y,activate:()=>{o.hidden||o.click()}}}const av=/小魔女|魔法师|巫师|女巫|星术师|王子|公主|女王|国王|小精灵|精灵|旅人|探险家|水手|妈妈|爸爸|奶奶|爷爷|朋友|同学|姐姐|妹妹|哥哥|弟弟|陌生人|小女孩|小男孩|老师|外婆|外公|伙伴|小孩|孩子/g,lv=/[黑白橙橘金灰]?(?:色的?|小)?(?:狐狸|猫咪|猫(?!头鹰)|狗狗|狗|兔子|兔)/g,cv=/猫头鹰|夜枭|白鹿|小鹿|梅花鹿|鹿|鲸鱼|鲸|海豚/g,fv=/跳舞|起舞|旋转|挥手|招手|奔跑|跑步|追赶|追逐|逃跑|跳跃|蹦跳|跳起来|鞠躬|低头|哭泣|哭了|睡着|睡觉|打盹|躲藏|带路|跟随|点头|唱歌|飞翔|飞舞|飞行|飞起来/g,uv=/(?:没有|并没有|并未|并不|不会|没|别|不再|从未|不是|不想|不敢|无法|不能|不)(?:一只|一个|在|再|任何|看到|看见|正在|了|地)*$/,yl=i=>{var e;return((e=i.match(/猫头鹰|狐狸|猫|狗|兔|鹿|鲸|海豚/))==null?void 0:e[0])||i};function hv(i){var y,p;const e=i.replace(/(?:没有|没|并无|不存在|未曾)(?:看见|看到|遇到|遇见|出现)?(?:一只|一个|任何|了)?(?:猫头鹰|白鹿|小鹿|鹿|白狐狸|狐狸|小猫|猫|狗|兔子|鲸鱼|灯塔|城堡|木屋|神社|下雨|下雪|妈妈|爸爸|妹妹|哥哥)/g,""),t=[...new Set(e.match(av)||[])].slice(0,4),n=[...new Set(e.match(lv)||[])].slice(0,3),s=[...t,...n,...e.match(cv)||[]].sort((u,g)=>g.length-u.length),r=new RegExp([...s,"我们","我","她","他","它"].join("|"),"g"),o=new Map;let a=[],c,l;for(const u of e.split(/[，。！？、；,!?\n]|然后|接着|后来|最后|随后/)){const g=[...u.matchAll(r),...u.matchAll(fv)].sort((M,w)=>M.index-w.index);let S=-1;for(const M of g){const w=M[0],b=u.slice(0,M.index);if(!uv.test(b))if(s.includes(w)||/^(我|我们|他|她|它)$/.test(w)){let v=w;if(w==="它"&&(v=l),(w==="他"||w==="她")&&(v=c),t.includes(v)?c=v:s.includes(v)&&(l=v),w==="我们"){a=t;continue}if(!v)continue;a=S>=0&&/^(和|与|跟|还有)$/.test(u.slice(S,M.index))?[...a,v]:[v],S=M.index+w.length}else for(const v of a){if(v==="我")continue;const E=yl(v);o.has(E)||o.set(E,[]),o.get(E).push(w)}}}const f=/丢失|遗失|弄丢|丢了|找不到|寻找|找回|搜寻|藏着|藏起/.test(e),h=/迷路|受伤|走散|被困|害怕|哭泣|救出|救了|救下/.test(e),m=(y=e.match(/钥匙|项链|花束|戒指|贝壳|羽毛|信封|[一封]信(?!号)|宝石|星星|月亮|灯笼|提灯|愿灯|水晶|铃铛|蝴蝶|花瓣/))==null?void 0:y[0],d=m!=null&&m.endsWith("信")?"信笺":m||(h?"暖光":"星砂"),x=(p=e.match(/(?:交给|还给|送给|递给|送到|给了)(?:了)?([^，。！？]{1,12})/))==null?void 0:p[1];return{text:e,people:t,animals:n,actions:o,action:u=>{var g;return((g=o.get(yl(u)))==null?void 0:g.join(" "))||""},lost:f,rescue:h,item:d,gift:m,recipient:x}}const Ma={星角鹿:/白鹿|小鹿|鹿/,月光猫头鹰:/猫头鹰|夜枭/,星鲸:/鲸鱼|鲸|海豚|鱼/,朱砂鸟居:/神社|鸟居|古寺|寺庙|樱花/,引航灯塔:/灯塔|海岸|海边|海岛|航海/,松林小屋:/木屋|雪夜|雪村|小屋|山村|风车/,星塔:/城堡|宫殿|塔楼|城市|小镇/,愿灯:/提灯|灯笼|愿灯|一盏/,星瓶:/星瓶|花瓶|魔法瓶/};function dv(i,e,t){var y,p;const{text:n,item:s,lost:r,rescue:o,recipient:a}=i,c=[],l=[],f=new Set;for(const u of e){const{name:g}=u;if(f.has(g))continue;f.add(g);const S=n.search(Ma[g]||g);if(S<0)continue;const M=/鸟居|灯塔|小屋|星塔|愿灯|星瓶/.test(g),w=g==="松林小屋"?((y=n.match(/小屋|木屋|风车/))==null?void 0:y[0])||"木屋":g==="引航灯塔"?"灯塔":g==="朱砂鸟居"?n.includes("神社")?"神社":"鸟居":Ma[g]?n.match(Ma[g])[0]:g,b=i.action(g),v=M?/灯|塔/.test(g)?"点亮":w==="风车"?"转动":/小屋/.test(g)?"敲门":"唤醒":o?"安抚":/睡/.test(b)?"轻唤":/跳舞|起舞/.test(b)?"共舞":/挥手|招手/.test(b)?"挥手":"结伴",E={at:S,target:u,label:w,verb:v,kind:M?"place":"meet"};(M?l:c).push(E)}c.sort((u,g)=>u.at-g.at),l.sort((u,g)=>u.at-g.at);const h=a&&c.find(u=>a.includes(u.label)||a.includes(yl(u.label))),m=c.filter(u=>u!==h).slice(0,2),d={kind:"collect",label:s,verb:r?"找回":"拾取",at:i.gift?n.indexOf(i.gift):1/0};if(m.push(d),l.length&&m.push(...l.slice(0,2)),m.sort((u,g)=>u.at-g.at),o&&l.length&&c.length&&!h){const u=l[l.length-1],g=m.indexOf(u);g>=0&&m.splice(g,1),m.push({...u,verb:"护送至"})}h?m.push({...h,kind:"give",verb:"交给"}):r&&c.length&&!o&&m.push({...c[0],kind:"give",verb:"归还"}),(m.length===1||s==="钥匙"||t||/穿过|追逐|带路|跟着|逃离/.test(n))&&m.splice(m.at(-1).kind==="give"?m.length-1:m.length,0,{kind:"cross",label:t?"云上星环":"回声之门",verb:s==="钥匙"?"解锁":"穿过"});const x=h?s+"的归途":o?"迷途相遇":r?"失落的"+s:t?"逐风之旅":l.length?l[0].label+"之约":c.length?c[0].label+"的邀请":"拾光之旅";for(const u of m){const{verb:g,label:S}=u;u.prompt={归还:"把"+s+"还给"+S,共舞:"与"+S+"共舞",结伴:"邀请"+S+"同行",挥手:"向"+S+"挥手",敲门:"敲响"+S+"的门",护送至:"护送"+((p=c[0])==null?void 0:p.label)+"到"+S}[g]||g+S}return{title:x,steps:m}}function pv(i,e,t){var V,X;const{text:n,item:s}=e,o=((V=t.find(P=>P.kind==="place"))==null?void 0:V.label)||(/海|鲸/.test(n)?"潮汐深处":/森林|树/.test(n)?"林间":"夜空"),[a,c,l]=/雪|冬/.test(n)?["雪中火种","积雪下面，有一团火一直没有熄灭。","❄"]:/海|船|鲸/.test(n)?["潮汐贝壳","退潮的时候，有只贝壳叫了你的名字。","≈"]:/花|神社|鹿/.test(n)?["月下花种","有一颗种子只在月光下发芽。","❀"]:["迷途星核","有颗星星一直找不到回家的路。","✦"],f=((X=t.find(P=>P.kind==="meet"||P.kind==="give"))==null?void 0:X.label)||"守梦人";function h(P){return/狐/.test(P)?"嘘，听听我尾巴上的铃声。":/鹿/.test(P)?"我角上的光，能照见藏起来的路。":/猫头鹰/.test(P)?"咕，我在树梢看见了另一条路。":/猫/.test(P)?"喵，月亮把秘密藏在了爪印里。":/狗/.test(P)?"汪！我闻到一条熟悉的小路。":/兔/.test(P)?"我的耳朵听见了地下的回声。":/鲸/.test(P)?"跟着我的歌声，别怕深水。":/奶奶|外婆|妈妈/.test(P)?"慢些走，我还记得你小时候的愿望。":/妹妹|弟弟/.test(P)?"你终于来了！我想给你看个秘密。":"我在"+o+"等你很久了。"}const m=e.rescue?"我一路走到这里，却找不到回去的路。":e.lost?"我知道"+s+"掉在哪里了。":/伤心|难过|孤独|哭/.test(n)?"你不用一个人走完这段路。":"你也听见那阵回声了吗？",d=t.find(P=>["meet","give"].includes(P.kind))||t[0],x=[],y=new Set,p=Ju(i),u=p?ba(Er()):null,g=t.filter(P=>P.kind==="meet"||P.kind==="give").map(P=>P.label).find(P=>{var Y;return(Y=ko(i,P))==null?void 0:Y.memories.some(de=>de.id!==i.id)}),S=p||g,M=S&&ko(i,S),w=M==null?void 0:M.memories.find(P=>P.id!==i.id),b=p?M??pn(p):null,v=b==null?void 0:b.form,E=p&&w;function D(P,Y){const de=ko(i,P);return de?de.line+" "+Y:Y}let A="direct",I=null;function T(P,Y,de){const ye=pn(P);I={name:P,line:Y,options:de,rank:i.id==="SKY"||P==="守梦人"?"":ye.rank+" ♥ "+ye.score}}function C(P,Y){const de=P.label;if(P===d)T(f,D(f,h(f)+m),[["一起继续走",Y],["问起另一条路",()=>{T(f,c+" 如果绕道去找它，你愿意吗？",[["去找"+a,()=>{A="detour",t.splice(t.indexOf(P)+1,0,{kind:"secret",label:a,verb:"探查",prompt:"探查"+a}),Y()}],["先完成约定",Y]])}]]),w&&I.options.push([E?"✦ 与"+S+"缔结星契":"✧ 追寻"+S+"的旧梦",()=>{T(S,M.line+" 那场梦留下了一盏灯。我们把它带来吧。",[["接起两场梦",()=>{A=E?"pact":"memory",t.splice(t.indexOf(P)+1,0,{kind:"beacon",label:"旧梦之灯",prompt:"唤回《"+w.title+"》",memory:!0}),Y()}],["留在此刻",Y]])}]),v&&I.options.push(["✦ "+S+" · "+v.site,()=>{t.splice(t.indexOf(P)+1,0,{kind:"beacon",trial:!0,label:v.site,prompt:"与"+S+"探查"+v.site}),Y()}]),u!=null&&u.count&&I.options.push(["♢ 双人秘境 · "+u.site,()=>{t.splice(t.indexOf(P)+1,0,{kind:"beacon",duo:!0,label:u.site,prompt:u.action}),Y()}]);else if(P.duo)T(p,u.line,[["听听"+u.names[1]+"的想法",()=>T(u.names[1],u.reply,[[u.action,()=>{A="duet",Y()}],["留待下次",Y]])]]);else if(P.trial){const ye=()=>T(S,b.voice+" 《"+w.title+"》的光落在这里。"+v.story,[[v.answers[0],()=>{A="trial",Y()}],[v.answers[1],()=>T(S,"光慢慢暗了下去。要不要再试一次？",[["再试一次",ye],["让它安睡",Y]])]]);ye()}else if(P.memory)T(S,(w.gift?"你送的"+w.gift:"那束星光")+"还在。要把它带到下一场梦吗？",[["一起守护它",Y],["把光送回过去",()=>{A=E?"homecoming":"echo",Y()}]]);else if(P.kind==="secret")T(f,"它在你手心里发亮。你想把这点光留给谁？",[["送给"+f,()=>{A="bond",ar(i,f,"gift",a),Y()}],["让它照亮"+o,()=>{A="beacon",t.splice(t.indexOf(P)+1,0,{kind:"beacon",label:"许愿台",prompt:"在许愿台点灯"}),Y()}]]);else if(P.kind==="meet"||P.kind==="give"){const ye=P.kind==="give";T(de,ye?"这是给我的"+s+"吗？我还以为再也见不到它了。":h(de)+"要我陪你走一段吗？",[[ye?"把它交给你":"请跟我来",Y],["说起"+f,()=>T(de,(A==="bond"?"我认得那束光。":"原来你们遇见了。")+"我会在这里留一盏灯。",[["点亮约定之灯",()=>{t.splice(t.indexOf(P)+1,0,{kind:"beacon",label:"约定之灯",prompt:"点亮约定之灯"}),Y()}]])]])}else Y()}function z(P,Y){I||T(P,D(P,h(P)),[["下一步去哪儿？",()=>T(P,Y?"去找"+Y.label+"吧。青色星芒会指路。":"你的故事已经走到尽头，下次也许会不同。",[["谢谢你",()=>{}]])],["晚点见",()=>{}]])}function k(P){const Y=I==null?void 0:I.options[P];if(!Y)return;const de=Qu(I.name);ar(i,de,"choice",Y[0]),I.main&&y.add(de),I.main&&x.push(I.name+" · "+Y[0]),I=null,Y[1]()}function F(P){if(A==="duet")return{named:u.ends[P?0:1],ending:u.names.join("和")+"在"+u.site+"一同"+u.action+"。"+(P?"你把这段回忆带回了伙伴家园。":"它化作星光，为后来的人指路。"),choices:x.slice()};if(A==="trial")return{named:(b.master?"星耀 · ":"")+v.ending[P?0:1],ending:S+"与你唤醒了"+v.site+"。"+v.result[P?0:1]+(b.master?" 从此，两场梦之间多了一扇只有你们能打开的星门。":""),choices:x.slice()};if(w&&["memory","pact","homecoming","echo"].includes(A))return{named:{memory:["昨日来信","隔梦相望"],echo:["回声邮局","逆流的星"],pact:["双梦守望者","并翼星河"],homecoming:["归途灯塔","穿梦信使"]}[A][P?0:1],ending:S+(["homecoming","echo"].includes(A)?"把灯送回了《"+w.title+"》。":"把《"+w.title+"》的灯带到了这里。")+(P?"两场梦在瓶中相连。":"天上多了一道星桥。"),choices:x.slice(),source:w.id};const Y=A==="bond"?P?"掌心的约定":"两颗同行星":A==="beacon"?P?"不灭的灯":"星河归途":P?"瓶底留光":"夜空来信",de=A==="bond"?f+"收下了"+a+"，"+(P?"把一半光藏进了你的口袋。":"你们的影子化作并肩的双星。"):A==="beacon"?o+(P?"从此有了一盏永不熄灭的灯。":"亮起了一条通向银河的小路。"):f+(P?"在瓶底留下一枚印记。":"抬头看着光点飞回星空。");return{named:Y,ending:de,choices:x.slice()}}return{visitor:p,pair:u,partner:b,complete(P){var de;const Y=[];if(p&&y.add(p),u){y.add(u.names[1]);const ye=$u(u,i);Y.push(ye?"双人同行 "+ye+" 场 · "+u.site:"小队羁绊未保存")}for(const ye of y){if(ye==="守梦人"||i.id==="SKY")continue;if(!ar(i,ye,"finish",P.named)){Y.push("羁绊未保存");continue}const we=pn(ye);Y.push(ye+" ♥ "+we.score+(we.unlocked?ye===p||ye===(u==null?void 0:u.names[1])?" · "+we.stage+(((de=we.form)==null?void 0:de.name)||""):" · 可邀请同行":""))}return Y.join("　")},get current(){return I},get branch(){return A},sign:l,begin(P,Y){C(P,Y),I&&P!==d&&["give","meet"].includes(P.kind)&&(I.line=D(I.name,I.line)),I&&(I.main=!0)},chat:z,choose(P){const Y=I==null?void 0:I.main;k(P),Y&&I&&(I.main=!0)},ending:F}}const nr=Math.PI*2;function mv({d:i,story:e,art:t,scene:n,group:s,put:r,shape:o,glow:a,sparks:c,heights:l,flying:f,gold:h,white:m,burst:d}){const{title:x,steps:y}=dv(e,t.targets,f),p=pv(i,e,y),u=p.visitor?Us(p.visitor,n,t,a,p.partner):null,g=p.pair,S=g==null?void 0:g.names[1],M=S&&pn(S),w=S&&Us(S,n,t,a,M),b=(te,fe)=>{var G,H,W;return((H=(G=p.partner)==null?void 0:G.form)==null?void 0:H.id)===te||((W=M==null?void 0:M.form)==null?void 0:W.id)===te||(g==null?void 0:g.index)===fe||(g==null?void 0:g.count)>=3},v=b("wind",0),E=b("moon",1),D=b("bloom",2);let A=null;function I(te){if(!(!u||!B()||p.current)){if(A=B(),ar(i,p.visitor,"skill",!0),S&&ar(i,S,"skill",!0),te(880),Le){const fe=E?Ge.length:1;for(let G=0;G<fe&&Le;G++)$e(Ge[Oe],te);return}ge=!De,Ie=g?g.names.join(" × ")+" · "+g.name+" · "+(g.count>=3?"三术合一":g.power):p.visitor+"「"+p.partner.voice+"」",Se=Ue+2300}}const T=new Nt({color:8911615}),C=s(n),z=s(n),k=s(n),F=(te,fe,G,H)=>r(te,new pt(new Rt(fe,G,6,40),H)),V=new yt(1),X=new cn,{item:P}=e;if(P==="钥匙"){F(C,.16,.037,h).position.y=.2,o(C,X,h,0,-.16,0,.052,.46,.052);for(const te of[-.34,-.21])o(C,X,h,.078,te,0,.15,.044,.052);C.rotation.z=-.54}else if(/信/.test(P)){o(C,X,m,0,0,0,.65,.4,.06);for(const te of[-1,1])o(C,X,h,te*.152,.082,.04,.364,.019,.014).rotation.z=te*.58;o(C,V,T,0,0,.06,.091)}else if(/星|光|砂/.test(P))for(let te=0;te<5;te++){const fe=nr*te/5;o(C,V,h,.149*Math.sin(fe),.149*Math.cos(fe),0,.14,.24,.116).rotation.z=-fe}else if(/花|蝶|贝壳|羽毛/.test(P)){const te=new Nt({color:16759271});for(let fe=0;fe<7;fe++){const G=nr*fe/7;o(C,V,te,.15*Math.sin(G),.15*Math.cos(G),0,.109,.192,.074).rotation.z=-G}o(C,V,h,0,0,.07,.133)}else F(C,.31,.019,h),o(C,V,T,0,0,0,.18,.28,.18);a(C,5372666,1.83,0,.94),F(z,1.46,.037,T),F(z,1.56,.018,h);for(let te=0;te<10;te++){const fe=nr*te/10;o(z,V,m,Math.sin(fe)*1.51,Math.cos(fe)*1.51,0,.064,.143,.064).rotation.z=-fe}const Y=o(k,V,T,0,.35,0,.12,.24,.12);a(k,6160375,1.4,.35,.91),F(k,.42,.017,T).rotation.x=Math.PI/2;let de=123;for(const te of i.id+i.text)de=Math.imul(de,31)+te.codePointAt(0)>>>0;const ye=()=>(de=Math.imul(de,1664525)+1013904223>>>0)/4294967296,we=c(n,165,2.25,4.5,10027007,.14,ye);we.visible=!1;const ie=ye()>.5?1:-1;C.position.set(ie*(1.1+ye()*1.45),0,-3-ye()*5),z.position.set(-ie*(1.3+ye()*1.3),0,-8-ye()*4),z.rotation.y=ie*.22;const le=(te,fe)=>f?fe:l(te.x,te.z)+1.42,Te=le(C.position,6+ye()*3);z.position.y=le(z.position,8+ye()*4);const Q=s(n),j=s(Q),J=new Nt({color:16750543});for(let te=0;te<8;te++){const fe=te*nr/8;o(j,V,te%2?J:h,.27*Math.sin(fe),.27*Math.cos(fe),0,.125,.29,.093).rotation.z=-fe}a(j,16751324,2.5,0,.89);const ve=s(Q);F(ve,.39,.024,h),o(ve,V,m,0,0,0,.22,.46,.22),a(ve,16764528,3,0,.93);const q=new Z,$=new Z,Me=new Z;let Ee=0,De=!1,ce="",Ie="",Se=0,Ue=0,Fe,ge=!1,re=0;const Ae=new Z,B=()=>y[Ee],qe=["☾","✦","❀"],Ge=Array.from({length:3},()=>qe[Math.floor(ye()*3)]);let Oe=0,Le=!1;const at=s(z);F(at,.62,.043,h),o(at,new $t(.174,20,12),h,0,.12,0,1),o(at,X,h,0,-.11,0,.16,.41,.13),at.visible=P==="钥匙";function $e(te,fe){if(!(!Le||!De)){if(te!==Ge[Oe]){if(D&&A===B()){Ie="花冠护住了已点亮的星纹",Se=Ue+1800,fe(440);return}Oe=0,Ie="星纹熄灭了，按顺序再试一次",Se=Ue+1600,fe(262);return}Oe++,fe(540+Oe*112),Ie="",Se=0,Oe===Ge.length&&(Le=!1,at.visible=!1,je(fe))}}function je(te){const fe=B();if(!(!fe||p.current)){if(!De){ge=!ge;return}if(ge=!1,fe.kind==="cross"&&P==="钥匙"&&Oe<Ge.length){Le=!0,Ie="",Se=0;return}p.begin(fe,()=>U(fe,te))}}function U(te,fe){const G=te.target;G&&(G.reaction=Ue+2250),te.kind==="meet"?(Fe&&Fe!==G&&(Fe.arrived=Ae.clone()),Fe=G,Ae.copy(G.p.position),Ie=te.verb==="安抚"?te.label+"放松下来，跟上了你":te.label+"回应了你，与你同行"):te.kind==="secret"?(Ie=p.branch==="bond"?"伙伴接住了光，身边亮起一圈星尘。":"远处浮现了一座许愿台。",Fe&&p.branch==="bond"&&a(Fe.p,16751057,2.8,1,.85)):te.kind==="beacon"?(Ie="暖光穿过了整片夜空。",a(n,16758872,8,0,.9).position.copy(q)):te.kind==="give"?(Ie=te.label+"接过了"+P+"，向你点头",Fe===G&&(Fe=null)):te.kind==="collect"?Ie="你拾起了"+P:te.kind==="cross"?Ie="门后传来你自己的回声":(Ie=te.verb==="护送至"?"暖光照亮了归途，伙伴平安到家了":te.label+"亮起了引路的光",te.verb==="护送至"&&Fe&&(Fe.arrived=q.clone(),Fe.arrived.z+=1.45,Fe=null)),d(q,Ue),fe(550+Ee*82),Se=Ue+2100,De=!1,Ee++,Q.visible=k.visible=C.visible=z.visible=!1}function R(te,fe){if(ce||B())return;ce=te==="keep"?"收藏":"放飞";const G={title:x,answer:ce,...p.ending(te==="keep"),route:y.map(he=>he.prompt)},{ending:H}=G;function W(he){const N=he.endings||[he.adventure].filter(Boolean);he.endings=[G,...N.filter(se=>(se.named||se.answer)!==G.named)],he.adventure=G}W(i);let K=!1;try{const he="dream.v1."+i.id,N=localStorage.getItem(he);if(N){const se=JSON.parse(N);se.text===i.text&&(W(se),i.endings=se.endings,localStorage.setItem(he,JSON.stringify(se)),K=!0)}}catch{}Ie=[wa(i,"end"),H+(K?" 已写入档案 ":"")+p.complete(G)].filter(Boolean).join("　"),Se=Ue+6500,re=Ue,fe(1174),we.position.copy($),we.position.y-=1.3,we.visible=!0}function oe(te,fe,G,H){Ue=G,w==null||w(fe,H,te,!!B()&&A===B(),q,-1),u==null||u(fe,H,te,!!B()&&A===B(),q),$.copy(fe);const W=B();for(const ee of t.targets)if(ee.arrived){const{x:xe,z:Re}=ee.arrived;ee.p.position.set(xe,l(xe,Re),Re),ee.p.rotation.y=.12*Math.sin(te)}if(Fe&&(W==null?void 0:W.kind)==="give"&&W.target===Fe&&(Fe.arrived=Ae.clone(),Fe=null),Fe){const ee=innerWidth<600,xe=ee?.75:1.1,Re=ee?3.6:2.4,Be=Me.set(fe.x-xe*Math.cos(H)-Re*Math.sin(H),0,fe.z+xe*Math.sin(H)-Re*Math.cos(H)),ue=te>0,ke=ue?Math.min(1,(G-(Fe.last||G))*.004):1;Fe.last=G,Ae.lerp(Be,ke);const ze=Fe.p,Ne=/鲸|猫头鹰/.test(Fe.name);ze.position.set(Ae.x,(f?fe.y-(Ne?-.32:1.08):l(Ae.x,Ae.z)+(Ne?2.24:0))+(ue?.08*Math.abs(Math.sin(te*6)):0),Ae.z),ze.rotation.y=H+.34*Math.sin(te*2),Ne&&/鲸/.test(Fe.name)&&ze.scale.setScalar(.37)}if(we.visible){const ee=(G-re)/4400;we.rotation.y=te*.85,we.material.opacity=Math.max(0,1-ee),ce==="放飞"&&te?we.position.y=$.y-1.3+5*ee:we.scale.setScalar(1-.68*Math.min(ee,1)),ee>=1&&(we.visible=!1)}if(k.visible=!!W,C.visible=(W==null?void 0:W.kind)==="collect",z.visible=(W==null?void 0:W.kind)==="cross",Q.visible=(W==null?void 0:W.kind)==="secret"||(W==null?void 0:W.kind)==="beacon",!W)return;if(Q.visible){const ee=W.kind==="secret";j.visible=ee,ve.visible=!ee,Q.position.set(ee?-ie*4:ie*5,0,ee?6:-5),Q.position.y=le(Q.position,ee?7:5)+.13*Math.sin(te*2),Q.rotation.y=Math.atan2(fe.x-Q.position.x,fe.z-Q.position.z),j.rotation.z=te*.55,q.copy(Q.position)}else if(C.visible)C.position.y=Te+.15*Math.sin(te*1.8),C.rotation.y=.76*Math.sin(te),q.copy(C.position);else if(z.visible)q.copy(z.position);else{const ee=W.target;q.copy(ee.p.position),W.kind==="place"?(q.y=le(q,4.8),/星塔|灯塔|小屋/.test(ee.name)&&(q.z+=2.3)):/鲸|猫头鹰/.test(ee.name)||(q.y+=1.25)}k.position.copy(q),k.position.y+=W.kind==="cross"?1.86:C.visible?.66:.95,Y.position.y=.35+.11*Math.sin(te*3),k.rotation.y=te;const K=q.x-fe.x,he=q.z-fe.z,N=Math.hypot(K,he,f?q.y-fe.y:0);De=N<Ce.stopDistance+.46,z.visible&&P==="钥匙"&&(z.rotation.y=Math.atan2(-K,-he)),De?ge=!1:Le=!1;const se=Math.atan2(K,-he)+H,O="↑↗→↘↓↙←↖"[(Math.round(se*8/nr)%8+8)%8];Ce.distance=O+" "+Math.ceil(N)+" m"}const Ce={talk:p,frameSpeaker(te){var he,N;k.visible=!1;const fe=(he=p.current)==null?void 0:he.name,G=t.targets.find(se=>se.name===fe)||((N=y.find(se=>se.label===fe))==null?void 0:N.target);if(!G)return;const H=G.p.position.clone();H.y+=G.spirit||/猫头鹰|鲸/.test(G.name)?0:/鹿/.test(G.name)?1.35:/猫|狗|兔|狐/.test(G.name)?1.05:1.35;const W=G.spirit?1.15:/鲸/.test(G.name)?6:te.aspect<.7?2.9:2.45,K=/鲸/.test(G.name)?new Z().subVectors(te.position,H):new Z(0,0,1).applyQuaternion(G.p.quaternion);K.y=0,K.lengthSq()<.001&&(K.z=1),K.setLength(W),te.position.copy(H).add(K),te.position.y+=.24,H.y-=W*.13,te.lookAt(H)},cast:I,get boost(){return ge&&A===B()?v?(g==null?void 0:g.index)===0||(g==null?void 0:g.count)>=3?3:2:1.35:1},get stopDistance(){var te,fe;return D&&A===B()&&((te=B())==null?void 0:te.kind)!=="cross"?4:((fe=B())==null?void 0:fe.kind)==="cross"?P==="钥匙"?3.65:.65:2},title:x,steps:y,code:Ge,symbols:qe,rune:$e,get locked(){return Le},get progress(){return Oe},update:oe,act:je,finish:R,get destination(){return ge?q:null},get guide(){return ge},stop(){ge=!1},get nearby(){return De},get step(){return B()},get index(){return Ee},get answer(){return ce},get message(){return Ue<Se?Ie:""}};return Ce}const ya=Math.PI*2;function gv({scene:i,group:e,shape:t,ball:n,box:s,cone:r,ink:o,gold:a,white:c,heights:l,material:f,lit:h,glow:m,moving:d,rng:x,text:y,art:p,compact:u,batch:g,flying:S}){const M=C=>C.test(y),w=f(8009282),b=f(12987942),v=f(16772561),E=f(2184310),D=(C,z)=>e(i,C,l(C,z),z),A=(C,z,k,F,V,X,P,Y)=>t(C,s,z,k,F,V,X,P,Y),I=(C,z,k,F,V)=>{const X=new Z(...k),P=new Z(...F),Y=P.clone().sub(X),de=X.lerp(P,.5);t(C,new kt(.64,1,1,7),z,de.x,de.y,de.z,V,Y.length(),V).quaternion.setFromUnitVectors(new Z(0,1,0),Y.normalize())},T=M(/狐狸|猫咪|小狗|兔子/)?1.65:0;if(M(/鹿/)){const C=D(T,-1.45),z=p.register(C,"星角鹿"),k=f(M(/白鹿|雪鹿/)?16773858:13138759);t(C,n,k,0,.88,0,.34,.38,.61),t(C,n,k,0,1.19,.33,.235,.47,.233).rotation.x=.27;const F=e(C,0,1.57,.46);t(F,n,k,0,0,0,.33,.32,.34),t(F,n,v,0,-.108,.235,.207,.154,.183),t(F,n,o,0,-.066,.402,.076,.048,.04);for(const V of[-1,1]){t(F,n,k,V*.353,.154,0,.091,.205,.081).rotation.z=-V*.86,t(F,n,o,V*.168,.024,.282,.047,.067,.035),t(F,n,c,V*.16,.045,.31,.014);for(const Y of[-.33,.31])I(C,k,[.16*V,.07,Y],[.196*V,.88,Y],.069),t(C,n,o,V*.16,.066,Y,.075,.071,.09);for(let Y=0;Y<5;Y++)t(C,n,c,V*(.25+.056*Math.sin(Y*.79)),1+Y%2*.081,Y*.122-.26,.03);const X=[[V*.13,.2,0],[V*.23,.51,-.06],[V*.45,.68,-.1],[V*.52,.88,-.08]];for(let Y=1;Y<X.length;Y++)I(F,a,X[Y-1],X[Y],.046-Y*.006);I(F,a,X[1],[V*.17,.76,-.1],.023),I(F,a,X[2],[V*.36,.93,-.08],.021);const P=t(F,new yt(.048),a,...X[3],1,1.53,1);m(P,16761975,.61,0,.83)}d.push(V=>{C.rotation.y=-.42+.18*Math.sin(V),F.rotation.x=Math.sin(V*.82)*.11+z.energy*.48,F.rotation.z=.09*Math.sin(V*1.44),S&&(C.position.y=4+.2*Math.sin(V))})}if(M(/猫头鹰|夜枭/)){const C=e(i),z=p.register(C,"月光猫头鹰");t(C,n,w,0,0,0,.34,.435,.28),t(C,n,v,0,-.12,.1,.26,.29,.22);for(const k of[-1,1]){t(C,r,w,k*.205,.374,0,.139,.228,.13).rotation.z=-k*.33;for(const[V,X,P]of[[v,.194,.184],[a,.312,.109],[o,.365,.084],[c,.44,.019]])t(C,n,V,k*.14,.119,X,P);const F=e(C,k*.263,.022,0);for(let V=0;V<4;V++)t(F,n,V%2?E:w,k*(.21+V*.037),.04-V*.064,0,.288,.076,.08);d.push(V=>F.rotation.z=k*Math.sin(V*5)*.54)}t(C,r,a,0,.005,.366,.057,.152,.058).rotation.x=-2.93,d.push(k=>C.position.set(1+.58*Math.sin(k*.73),(S?5.6:2.14)+.21*Math.cos(k*1.5)+z.energy,-1.36))}if(M(/神社|鸟居|古寺|寺庙|樱花/)){const C=D(0,-6.8),z=p.register(C,"朱砂鸟居");for(const F of[-1,1]){A(C,b,2*F,2,0,.34,4.9,.35),A(C,o,2*F,.3,0,.44,1,.46),A(C,a,2*F,.82,0,.45,.075,.47),A(C,o,2*F,4.06,0,.69,.18,.6);for(let V=0;V<3;V++){const X=F*(1.34-V*.388);A(C,w,X,3.23,0,.023,.55,.023);const P=t(C,n,b,X,2.92,0,.165,.203,.165);t(C,n,a,X,2.731,0,.096,.041,.096),m(P,16750135,5,0,.89)}}A(C,b,0,3.55,0,5.64,.24,.22),A(C,b,0,4.33,0,6.16,.27,.48),A(C,o,0,4.53,0,6.7,.22,.71),A(C,w,0,3.97,.16,.58,.84,.13),t(C,new yt(.16),a,0,3.96,.26,1,1.55,.5);for(const F of[-1,1])A(C,o,F*3.39,4.62,0,.86,.21,.71).rotation.z=F*.24;const k=m(C,16756313,4,3.25,.25);d.push(F=>k.material.opacity=.19+.07*Math.sin(F)+z.energy*.62)}if(M(/灯塔|海岸|海边|海岛|航海/)){const C=D(4,-9),z=p.register(C,"引航灯塔");t(C,new wr(1),o,0,-.25,0,3,1.12,2.7);for(let X=0;X<6;X++)t(C,new kt(1-(X+1)*.065,1-X*.065,1,16),X%2?v:b,0,X+1,0,1);t(C,new kt(1,1,.2,16),E,0,6.55,0,1),t(C,new kt(.58,.58,1,12),a,0,7.1,0,1),t(C,r,b,0,8,0,1,.95,1);for(let X=0;X<6;X++)A(C,o,.58*Math.sin(X*ya/6),7.1,.58*Math.cos(X*ya/6),.08,1.16,.08);const k=m(C,16767626,6,7,.9),F=e(C,0,7,0),V=t(F,r,new Nt({color:16772513,transparent:!0,opacity:.09,depthWrite:!1,blending:As}),0,0,6,1.5,12,1.5);V.rotation.x=-Math.PI/2,d.push(X=>{F.rotation.y=X*.59,k.material.opacity=.59+.32*Math.cos(X*.59)+z.energy})}if(M(/木屋|雪夜|雪村|小屋|山村|风车/)){const C=D(2.5,-6),z=p.register(C,"松林小屋");A(C,w,0,1,0,3.6,2.55,3);for(const F of[-1,1])A(C,M(/雪/)?v:E,F,2.75,0,2.7,.25,3.65).rotation.z=-F*.62,A(C,a,F*1.08,1.3,1.51,.72,.83,.06),A(C,w,F*1.08,1.3,1.56,.07,.85,.056),A(C,w,F*1.08,1.3,1.56,.74,.07,.056);t(C,new An(2.53,1.39,4),w,0,2.78,0,1,1,.83).rotation.y=Math.PI/4,A(C,o,0,.74,1.536,.83,1.73,.09),A(C,w,1,3.31,0,.52,1.7,.62);const k=m(C,16758097,3,1.27,.62);if(k.position.z=1.64,d.push(F=>k.material.opacity=.46+.06*Math.sin(F*3)+z.energy),M(/风车/)){const F=e(C,0,3.03,1.96);for(let V=0;V<4;V++){const X=e(F);X.rotation.z=V*ya/4,A(X,w,0,1.31,0,.105,2.62,.1),A(X,v,.25,1.71,0,.44,1.65,.07)}t(F,n,a,0,0,.1,.23),d.push(V=>F.rotation.z=V*.48)}}if(M(/樱花|桃花|枫叶|秋天|落叶/)){const C=M(/枫叶|秋天|落叶/),z=h(C?16750139:16759519),k=Array.from({length:u?120:260},()=>[x()*22-11,x()*9,x()*22-11]),F=g(new Jn(.052),z,k.length,(X,P)=>{X.position.set(...k[P]),X.scale.set(.82,1.44,.32),X.rotation.set(0,P*.23,P)}),V=new en;d.push(X=>{for(let P=0;P<F.count;P++){const[Y,de,ye]=k[P];V.position.set(Y+.58*Math.sin(X+P),(de+9-X*.57%9)%9,ye+.39*Math.cos(P+X)),V.rotation.set(X+P,P,X*.83+P),V.scale.set(.82,1.44,.32),V.updateMatrix(),F.setMatrixAt(P,V.matrix)}F.instanceMatrix.needsUpdate=!0})}}const xv=[{kind:"人物",name:"紫色星月礼裙，宽裙摆收腰",radii:[9,7,5,3,5,4],color:"紫",detail:"星月",finish:"绒毛"},{kind:"人物",name:"青色羽翼斗篷",radii:[8,1,3,6,4,2],color:"青",detail:"羽翼",finish:"金属"},{kind:"人物",name:"粉色荷花裙",radii:[9,7,5,3,5,4],color:"粉",detail:"花瓣",finish:"水晶"},{kind:"人物",name:"银色收腰长袍",radii:[9,7,5,3,5,4],color:"银",detail:"花瓣",finish:"金属"},{kind:"动物",name:"橙色狐狸，圆肚细颈",radii:[9,7,5,3,5,4],color:"橙",detail:"花瓣",finish:"金属"},{kind:"动物",name:"白色猫咪",radii:[9,7,5,3,5,4],color:"白",detail:"花瓣",finish:"金属"},{kind:"动物",name:"金色小狗",radii:[9,7,5,3,5,4],color:"金",detail:"花瓣",finish:"金属"},{kind:"动物",name:"银灰兔子",radii:[9,7,5,3,5,4],color:"银",detail:"花瓣",finish:"绒毛"},{kind:"建筑",name:"蓝色流线尖塔",radii:[9,6,4,3,2,1],color:"蓝",detail:"流苏",finish:"金属"},{kind:"建筑",name:"紫色洋葱圆顶",radii:[9,6,4,3,2,1],color:"紫",detail:"花瓣",finish:"金属"},{kind:"建筑",name:"青色宝塔飞檐",radii:[9,6,4,3,2,1],color:"青",detail:"花瓣",finish:"金属"},{kind:"建筑",name:"红色锥形钟楼",radii:[9,6,4,3,2,1],color:"红",detail:"花瓣",finish:"金属"},{kind:"物件",name:"金色流苏提灯",radii:[9,6,4,3,2,1],color:"金",detail:"流苏",finish:"金属"},{kind:"物件",name:"蓝水晶花瓶",radii:[9,7,5,3,5,4],color:"蓝",detail:"花瓣",finish:"水晶"},{kind:"物件",name:"粉色莲花灯",radii:[4,7,8,7,5,3],color:"粉",detail:"花瓣",finish:"金属"},{kind:"物件",name:"银色魔法瓶",radii:[9,7,5,3,5,4],color:"银",detail:"花瓣",finish:"金属"}];function _v(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Ht;c.morphTargetsRelative=a;let l=0;for(let f=0;f<i.length;++f){const h=i[f];let m=0,d=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const x in h.attributes){if(!n.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+x+'" attribute exists among all geometries, or in none of them.'),null;r[x]===void 0&&(r[x]=[]),r[x].push(h.attributes[x]),m++}if(m!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const x in h.morphAttributes){if(!s.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[x].length!==i[0].morphAttributes[x].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have the same number of morph targets for the "'+x+'" morph attribute.'),null;o[x]===void 0&&(o[x]=[]),o[x].push(h.morphAttributes[x]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of morph attributes."),null;if(e){let x;if(t)x=h.index.count;else if(h.attributes.position!==void 0)x=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,x,f),l+=x}}if(t){let f=0;const h=[];for(let m=0;m<i.length;++m){const d=i[m].index;for(let x=0;x<d.count;++x)h.push(d.getX(x)+f);f+=i[m].attributes.position.count}c.setIndex(h)}for(const f in r){const h=Ef(r[f]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;c.setAttribute(f,h)}for(const f in o){const h=o[f][0].length;if(h!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[f]=[];for(let m=0;m<h;++m){const d=[];for(let y=0;y<o[f].length;++y)d.push(o[f][y][m]);const x=Ef(d);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;c.morphAttributes[f].push(x)}}}return c}function Ef(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){const f=i[l];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=f.itemSize),t!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=f.normalized),n!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;const h=f.isInterleavedBufferAttribute?Sn:f.gpuType;if(s===-1&&(s=h),s!==h)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*t}const o=new e(r),a=new kn(o,t,n);let c=0;for(let l=0;l<i.length;++l){const f=i[l];if(f.isInterleavedBufferAttribute){const h=c/t;for(let m=0,d=f.count;m<d;m++)for(let x=0;x<t;x++){const y=f.getComponent(m,x);a.setComponent(m+h,x,y)}}else o.set(f.array,c);c+=f.count*t}return s!==void 0&&(a.gpuType=s),a}const vv=new Float64Array(1);new Int32Array(vv.buffer);const vs=Math.PI*2,Mv={金:16759368,银:11782911,白:16774370,蓝:3565252,青:1617071,绿:5815156,紫:10247900,粉:15892648,红:12598352,橙:15429937,黑:2498617,棕:8737331};function xs(i,e,t,n,s,r=0,o=!1){const a=new Vl(i.map((d,x)=>new Xe(d,e*x/(i.length-1)))),c=[],l=[],f=o?32:64,h=o?14:32;a.getPoints(h).forEach(({x:d,y:x},y)=>{for(let p=0;p<f;p++){const u=vs*p/f,g=t*d*(1+s*Math.cos(n*u+r*y/h));c.push(Math.cos(u)*g,x,Math.sin(u)*g);const S=y*f+p,M=y*f+(p+1)%f;y&&l.push(S-f,S,M,M,M-f,S-f)}});const m=new Ht;return m.setAttribute("position",new St(c,3)),m.setIndex(l),m.computeVertexNormals(),m}function yv({scene:i,group:e,shape:t,put:n,ball:s,ink:r,white:o,gold:a,glow:c,moving:l,rng:f,text:h,heights:m,flying:d,compact:x}){const y=[],p=new gn({color:16762999,metalness:.52,roughness:.23,emissive:5580808}),u=(A,I=.44)=>new gn({color:A,roughness:I,side:Nn});function g(A,I=null){const T=xv.filter(k=>k.kind===A),C=T[I??Math.floor(f()*T.length)],z=new it(Mv[C.color]).offsetHSL((f()-.5)*.045,0,0);return{...C,color:z,fold:6+Math.floor(f()*8),curve:C.radii.map(k=>k/9*(.91+f()*.18))}}const S=(A,I,T,C=p,z=.012)=>{const k=n(A,new pt(new Rt(I,z,8,44),C),0,T);return k.rotation.x=Math.PI/2,k};function M(A,I,T,C){const z=new du(I.map(k=>new Z(...k)));return n(A,new pt(new ql(z,18,T,7),C))}function w(A,I){const T={p:A,name:I,energy:0};return y.push(T),T}function b(A,I){const T=/紫色|紫裙/.test(h)?0:/粉色/.test(h)?2:null,C=g("人物",T),{color:z,curve:k,fold:F}=C,V=/魔女|魔法师|巫师|女巫|星术师/.test(I),X=/公主|王子|国王|女王/.test(I),P=/探险家|旅人|水手/.test(I),Y=/精灵/.test(I);V&&z.set(5719725),X&&z.set(12337516),P&&z.set(3437690),Y&&z.set(4832412);const de=u(z,C.finish==="金属"?.3:.56),ye=u(/奶奶|爷爷|老人/.test(I)?13222869:3482423),we=u(16762777),ie=u(16157831),le=e(A,0,1.5,0),Te=w(A,I);if(V){t(le,s,de,0,.263,-.04,.52,.052,.46),n(le,new pt(xs([1,.85,.57,.43,.2,.012],.67,.316,8,.04),de),0,.245,-.04).rotation.z=.19,S(le,.29,.348,p,.027),t(le,new yt(.071),a,-.13,.916,-.04,1,1.62,1);const q=e(A,.58,.15,.18);t(q,new kt(.025,.034,1.59,7),p,0,.72,0,1);const $=t(q,new yt(.13),a,0,1.64,0,1,1.55,1);c($,9559807,1.13,0,.82),l.push(Me=>{$.rotation.y=Me,q.position.y=.19+.06*Math.sin(Me*2)})}else if(X){S(le,.235,.286,p,.039);for(let q=0;q<9;q++){const $=q*vs/9;t(le,new An(.076,.202,5),p,Math.sin($)*.23,.38,Math.cos($)*.23,1,q%3?1:1.47,1)}t(le,new yt(.063),a,0,.352,.281,1,1.44,1)}else if(P)t(le,s,de,0,.222,0,.42,.044,.39),t(le,s,de,0,.281,0,.291,.164,.284),S(le,.288,.301,p,.021),t(A,s,ye,0,.881,-.235,.308,.331,.183);else if(Y){for(const q of[-1,1])t(le,s,we,.294*q,.01,0,.064,.174,.064).rotation.z=-q*.95,t(le,s,p,.357*q,.1,0,.022);S(le,.24,.433,a,.012)}const Q=[.44,.37,.275,.172,.196,.15].map((q,$)=>q*(.75+.32*k[$])),j=.34+f()*.13;n(A,new pt(xs(Q,1.22-j,1,F,.076,1.8),de),0,j),S(A,Q[0],j+.01,p,.019),S(A,Q[3]+.012,j+(1.22-j)*.6,p,.029),t(A,s,we,0,1.236,0,.093,.13,.092),t(le,s,we,0,0,0,.26,.274,.246),t(le,s,ye,0,.066,-.068,.302,.285,.265);for(let q=-4;q<=4;q++){const $=q*.285;t(le,s,ye,.232*Math.sin($),.184+.027*Math.sin(q),.218*Math.cos($),.077,.108+.03*Math.cos(q),.06).rotation.z=.39}const J=[],ve=[];for(const q of[-1,1]){const $=q;t(le,s,ye,$*.245,.01,.04,.062,.193,.11),t(le,s,ye,$*.237,.221,-.086,.118,.118,.118),t(le,s,p,$*.25,-.14,.106,.025,.047,.025),ve.push(t(le,s,r,$*.103,.001,.226,.035,.05,.023)),t(le,s,o,$*.095,.019,.246,.011),t(le,s,ie,$*.147,-.062,.196,.042,.019,.013),M(le,[[.065*$,.079,.233],[.108*$,.091,.218],[.144*$,.078,.199]],.009,ye);const Me=e(A,$*.173,1.158,0);t(Me,s,de,0,-.061,0,.107,.125,.107),t(Me,s,we,0,-.279,0,.055,.185,.056),S(Me,.058,-.39,p,.011),t(Me,s,we,0,-.47,0,.06,.083,.053),t(Me,s,we,.044,-.455,.029,.03,.048,.026);const Ee=e(A,$*.102,.57,0);t(Ee,s,o,0,-.26,0,.075,.275,.077),t(Ee,s,de,0,-.504,.034,.094,.072,.139),t(Ee,s,p,0,-.48,.144,.043,.027,.025),J.push({arm:Me,leg:Ee,sign:q});for(let De=0;De<5;De++){const ce=De*vs/5;t(le,s,De%2?a:de,$*.217+Math.cos(ce)*.042,.178+.043*Math.sin(ce),.186,.034,.032,.027)}}M(le,[[-.039,-.084,.231],[0,-.097,.232],[.039,-.084,.231]],.007,u(11289675)),S(A,.171,1.202),t(A,new yt(.054),a,0,1.12,.202,1,1.4,1);for(let q=0;q<F;q++){const $=vs*q/F;t(A,new yt(.028),a,Math.sin($)*Q[0],j-.024,Math.cos($)*Q[0],1,1.55,1)}if(Y||d||C.detail==="羽翼")for(const q of[-1,1])for(let $=0;$<6;$++){const Me=t(A,s,u($%2?16768957:16774655),q*(.38+$*.029),.83+$*.07,-.21,.085,.34+$*.036,.046);Me.rotation.z=q*(-1.99+$*.23)}return l.push(q=>{le.rotation.z=.05*Math.sin(q*1.5)+Te.energy*.26,le.rotation.y=.12*Math.sin(q*.9),ve.forEach($=>$.scale.y=.05*(Math.cos(q*2+1.3)>.996?.14:1))}),{limbs:J,state:Te}}function v(A,I,T){const C=/狐/.test(A),z=/兔/.test(A),k=/狗|犬/.test(A),F=g("动物",C?0:k?2:z?3:1),V=u(/白/.test(A)?16774107:/黑/.test(A)?3156288:/橘|橙/.test(A)?14846526:F.color,.86),X=u(16773849),P=u(16160662),Y=[0,1.62,-.75][I],de=[-1,-2.35,-3.76][I],ye=/睡|打盹/.test(T),we=/跳|蹦/.test(T),ie=/跑|追/.test(T),le=e(i,Y,0,de),Te=e(le,0,1.07,.05),Q=w(le,A);n(le,new pt(xs(F.curve.map((J,ve)=>[.24,.35,.37,.315,.24,.175][ve]*(.74+.42*J)),.87,1,F.fold,.018),V),0,.06),t(le,s,X,0,.49,.256,.196,.314,.117),t(Te,s,V,0,0,0,.468,.389,.394);for(const J of[-1,1]){const ve=e(Te,.305*J,.235,0);ve.rotation.z=J*(k?-2.78:-.26);const q=z?.75:k?.43:C?.405:.295;for(const $ of[!1,!0]){const Me=xs(k?[.65,1,.89,.03]:z?[.55,1,.79,.01]:[1,.81,.48,.01],q*($?.7:1),$?.091:.15,6,.016),Ee=n(ve,new pt(Me,$?P:V),0,.012,$?.082:0);Ee.scale.z=.63}if(t(Te,s,X,J*.092,-.092,.344,.147,.104,.091),t(Te,s,r,J*.17,.019,.366,.068,.089,.04),t(Te,s,o,J*.154,.05,.402,.019),t(Te,s,P,J*.277,-.075,.313,.058,.026,.022),t(le,s,X,J*.19,.12,.29,.145,.105,.164),!k&&!z)for(let $=0;$<3;$++)M(Te,[[J*.148,-.1,.424],[J*.33,-.098+$*.026,.419],[J*.54,-.141+$*.06,.394]],.004,o)}t(Te,s,r,0,-.058,.446,.05,.035,.034);const j=e(le,.227,.16,-.16);M(j,[[0,0,0],[.31,.14,.01],[.49,.53,.01],[.37,.78,0]],C?.173:.083,V),t(j,s,X,.37,.78,0,C?.169:.086),S(le,.265,.743,p,.03),t(le,s,a,0,.67,.298,.064),l.push(J=>{le.position.x=Y+(ie?Math.sin(J*1.8)*1.2:0),le.position.z=de+(ie?Math.cos(J*1.8)*.66:0),le.position.y=(we||ie?Math.abs(Math.sin(J*4))*(we?.54:.14):0)+(d?4.24+.14*Math.sin(J):m(le.position.x,le.position.z))+Q.energy*.4,Te.rotation.z=.091*Math.sin(J*1.44)+Q.energy*.36;const ve=ye?1-Q.energy:0;Te.rotation.x=ve*.56+Q.energy*.21,le.scale.y=1-ve*.41+Math.sin(J*2)*.015,j.rotation.z=Math.sin(J*(k?6:2)+Q.energy*3)*(.24+.52*Q.energy),le.rotation.y=.19*Math.sin(J)})}function E(A,I,T,C){const z=e(i,A,m(A,I)-.24,I),k=g("建筑",C%4),F=.78+f()*.61,V=C%2?8:12,X=u(new it(6574474).lerp(k.color,.2)),P=u(k.color.clone().multiplyScalar(.6)),Y=new kt(F,F*1.1,T,V);n(z,new pt(Y,X),0,T/2);const de=k.curve.map((Q,j)=>Q*[1,.95,.72,.6,.44,.2][j]+(C%4===1?Math.sin(j*.63)*.35:0)),ye=T+F*2.14;n(z,new pt(xs(de,F*2.14,F*1.26,V,.056,0,x),P),0,T),t(z,new yt(.12),a,0,ye,0,1,2.8,1);const we=[],ie=[];for(let Q=0;Q<Math.floor(T);Q++)for(let j=0;j<8;j++){const J=vs*(j+.5)/8,ve=new Gl(.105,.32,x?1:3,x?4:6);ve.translate(Math.sin(J)*F*(1.075-Q*.1/T),Q+.6,Math.cos(J)*F*(1.075-Q*.1/T)),ie.push(ve)}for(const Q of[.36,T-.25,T,T+.12])we.push(new Rt(F*(Q<1?1.1:1.055),.041,x?4:6,x?18:32).rotateX(Math.PI/2).translate(0,Q,0));for(const[Q,j]of[[we,p],[ie,a]])n(z,new pt(_v(Q),j)),Q.forEach(J=>J.dispose());const le=w(z,"星塔"),Te=c(z,16759648,2.9,ye,.46);l.push(Q=>Te.material.opacity=.38+.14*Math.sin(Q+C)+le.energy)}function D(){const A=g("物件",/灯/.test(h)?0:/花瓶/.test(h)?1:3),I=e(i,1.66,d?5.12:1.43,-.32),T=w(I,/灯/.test(h)?"愿灯":"星瓶"),C=new op({color:A.color,emissive:A.color,emissiveIntensity:.42,roughness:.15,clearcoat:1,transparent:!0,opacity:.65,side:Nn});n(I,new pt(xs(A.curve,.62,.31,A.fold,.145,2),C),0,-.31);for(const k of[-1,1])S(I,.31*A.curve[k<0?0:5],.31*k,p,.022);t(I,new yt(.119),a,0,0,0,1,1.65,1);const z=c(I,A.color,1.96,0,.65);M(I,[[-.14,.29,0],[-.17,.47,0],[0,.59,0],[.17,.47,0],[.14,.29,0]],.015,p);for(let k=0;k<6;k++){const F=vs*k/6,V=.3*A.curve[0];t(I,new yt(.04),p,V*Math.sin(F),-.38,V*Math.cos(F),1,2.5,1)}l.push(k=>{I.rotation.y=k*.63+T.energy*3,I.position.y=(d?5.1:1.42)+.095*Math.sin(k),z.material.opacity=.58+.21*Math.sin(k*2)+T.energy})}return{person:b,animal:v,tower:E,relic:D,register:w,targets:y}}const Gi=Math.PI*2;function Sv(i,e,t,n,s=!1){const r=new Ar,o=hv(i.text+ju(i.text)),a=o.text,c=i.plan,l=eh(a,c),f=c?[...c.places,...c.objects,...c.events,c.mood,c.action,a].join(" "):a,h=G=>G.test(f),m=h(/樱花|桃花|秋天|枫叶|落叶/),d=h(/灯塔|海|鲸|船|潜水|游泳|沙滩|湖|水面|河流|水下|大水/),x=m||h(/鹿|神社|木屋|树|森|林|花|草|山|公园|猫|狗|兔|狐狸/),y=h(/雪|冰川|冬天/),p=h(/城|宫殿|塔楼|学校|街|楼|家|房|村|车站|小镇|教室/),u=l||h(/飞|云端|天空|宇宙|星空|太空/),g=h(/雨|风暴/),S=h(/落日|夕阳|晚霞|黄昏|日出|火焰/),M=h(/黑暗|害怕|逃|追赶|恐怖|噩梦|焦虑|紧张|恐惧|不安/),w=new it(m?"#ff97c9":S?"#ff9969":y?"#a6e9ff":M?"#da5985":i.hue),b=new it(m?"#ffaccb":S?"#ff9261":M?"#8e477e":x?"#81d8cb":d?"#68bfff":"#c28aff").lerp(w,.22),v=e()*30;r.fog=new Os(b,.032);const E=G=>new gn({color:G,roughness:.62}),D=G=>new Nt({color:G});function A(G,H,W=0,K=0,he=0){return H.position.set(W,K,he),G.add(H),H}const I=(...G)=>A(G[0],new Ft,...G.slice(1)),T=new cn,C=new $t(1,s?14:24,s?10:16),z=new wr(1),k=new An(1,1,9);function F(G,H,W,K,he,N,se,O=se,ee=se){const xe=A(G,new pt(H,W),K,he,N);return xe.scale.set(se,O,ee),xe}const V=D(16770976),X=D(16775137),P=E(1381938),Y=E(4405873),de=E(y?13171455:2583668);r.add(new Rr(16772863,10060478,1.22));const ye=A(r,new Is(16768693,2.35),-8,14,6);ye.castShadow=!0,Object.assign(ye.shadow.camera,{left:-16,right:16,bottom:-16,top:16,near:.3,far:45}),ye.shadow.camera.updateProjectionMatrix(),ye.shadow.mapSize.set(1024,1024),ye.shadow.normalBias=.026,ye.shadow.bias=-35e-5,A(r,new Is(w,2.25),4,4,-7);const we=A(r,new _u(16759399,0,5),0,0,0),ie={value:0},le=new zn({side:mn,depthWrite:!1,uniforms:{clock:ie,base:{value:b},light:{value:w},seed:{value:v}},vertexShader:`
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
 }`}),Te=F(r,new $t(1,64,32),le,0,0,0,54),Q=n(r,4800,42,32,16775935,.14,e),j=F(r,C,X,-5,8,-25,3.15);t(j,w,4.8,0,.85);const J=(G,H)=>d?0:Math.sin(G*.33+v)*Math.cos(H*.41)*.53+.25*Math.sin(H*.68+G*.15),ve=new Ai(86,86,s?80:148,s?80:148);ve.rotateX(-Math.PI/2);const q=ve.attributes.position;for(let G=0;G<q.count;G++)q.setY(G,J(q.getX(G),q.getZ(G)));ve.computeVertexNormals();const $=E(y?11131642:x?1393746:4206693),Me=new zn({uniforms:{clock:ie,base:{value:b}},vertexShader:`
 varying vec3 v;uniform float clock;void main(){v=position;v.y=.06*sin(v.x*1.7+clock)+.07*cos(v.z*2.-clock);gl_Position=projectionMatrix*modelViewMatrix*vec4(v,1.);}`,fragmentShader:`
 varying vec3 v;uniform float clock;uniform vec3 base;
 void main(){vec3 n=normalize(cameraPosition-v);float d=length(cameraPosition-v);
 float wave=sin(16.*v.z+clock+2.*sin(v.x*2.+clock+v.z)+sin(8.*v.x+v.z*9.)+sin(v.x*14.-v.z*17.+clock));
 float b=pow(max(dot(normalize(-n.xz),normalize(vec2(-5.,-25.)+vec2(wave*3.,0.))),0.),75.);
 vec3 col=mix(vec3(.006,.028,.115),base,.08+.042*wave+.56*exp(-.26*d)+smoothstep(4.,45.,d)*.9);
 col+=vec3(1.,.78,.55)*b*smoothstep(.25,1.,wave)*smoothstep(2.,12.,d);
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 }`});A(r,new pt(ve,d?Me:$)).receiveShadow=!0;const Ee=new en;function De(G,H,W,K){const he=A(r,new Zi(G,H,s?Math.ceil(W*(W>800?.38:W>=120?.73:1)):W));for(let N=0;N<W;N++)K(Ee,N),Ee.updateMatrix(),N<he.count&&he.setMatrixAt(N,Ee.matrix);return he}De(k,Y,64,(G,H)=>{const W=H*Gi/64,K=26+e()*10,he=4+e()*12;G.position.set(Math.cos(W)*K,-1,Math.sin(W)*K),G.scale.set(4+e()*5,he*2,6)});const ce=[];if(x||y||!d&&!p&&!u){for(let G=0;G<245;G++){const H=e()*46-23,W=e()*46-23;if(Math.abs(H)<3||Math.hypot(H,W-4)<5)continue;const K=1+e()*4;m&&Math.abs(H)<3.2+.65*K&&W>-12&&W<7||h(/木屋|风车|雪夜/)&&Math.hypot(H-2.5,W+6)<5||ce.push([H,J(H,W)-.2,W,K])}De(T,P,ce.length,(G,H)=>{const[W,K,he,N]=ce[H];G.position.set(W,K+N*.26,he),G.scale.set(.16,N*.9,.16)}),De(m?new wr(1):k,m?E(h(/枫叶|秋天|落叶/)?15297323:16753103):y?E(13493758):de,ce.length*3,(G,H)=>{const[W,K,he,N]=ce[Math.floor(H/3)],se=H%3;G.position.set(W,K+N*(.46+.22*se),he),G.scale.setScalar(N*(.28-se*.045)),G.scale.y=N*.56,m&&(G.position.x+=Math.sin(H*3.7)*.38*N,G.position.y=K+N*(.67+se*.13),G.scale.set(.37*N,.26*N,.34*N))})}const Ie=[],Se=[];let Ue=0;const Fe=h(/快乐|开心|温馨|温暖|喜悦|幸福|兴奋|愉悦/),ge=h(/平静|宁静|安详|思念|想念|怀念/);Fe&&b.lerp(new it("#ffc584"),.42),ge&&w.lerp(new it("#9fdfff"),.36);const re=[...o.people,...(c==null?void 0:c.people)||[]],Ae=yv({scene:r,group:I,shape:F,put:A,ball:C,ink:P,white:X,gold:V,glow:t,moving:Ie,rng:e,text:a,heights:J,flying:l,compact:s});h(/灯笼|提灯|灯盏|魔法瓶|花瓶|水晶瓶|愿灯|一盏|神灯/)&&Ae.relic(),gv({scene:r,group:I,shape:F,ball:C,box:T,cone:k,ink:P,gold:V,white:X,heights:J,material:E,lit:D,glow:t,moving:Ie,rng:e,text:a,art:Ae,compact:s,batch:De,flying:l});for(const[G,H]of[...new Set(re)].filter(W=>W&&!/^(无|自己|我|没有|未知)$/.test(W)).slice(0,4).entries()){const W=o.action(H),K=/追逐|奔跑|跑步|追赶|逃跑/.test(W),he=/跳舞|起舞|旋转/.test(W),N=/跳跃|蹦跳|跳起来/.test(W),se=/低头|鞠躬|哭|点头/.test(W),O=I(r),{limbs:ee,state:xe}=Ae.person(O,H);/小孩|孩子|小朋友/.test(H)&&O.scale.setScalar(.73);const Re=(G%2?1:-1)*((s?1.14:1.65)+Math.floor(G/2)*1.4),Be=-1-G*.8;Ie.push(ue=>{const ke=Math.sin(ue*(K?7:2)+G),ze=Re+(K?1.5*Math.sin(ue):0);O.position.set(ze,l?4.15+.32*Math.sin(ue+G):J(ze,Be),Be),(N||he)&&(O.position.y+=Math.abs(Math.sin(ue*3.1))*(N?.46:.15)),O.rotation.x=se?.27+.22*Math.sin(ue*2.5):0,O.rotation.z=he?.12*Math.sin(ue*3):0,O.rotation.y=he?ue*1.5:-Re*.23;for(const{arm:Ne,leg:tt,sign:ot}of ee)Ne.rotation.z=ot===1&&(/挥手|招手/.test(W)||xe.energy>.08)?2.54+.42*Math.sin(ue*5):ot*(l?1.42:he?1.8+ke*.55:.27),Ne.rotation.x=ot*ke*(K?.78:.1),tt.rotation.x=-ot*ke*(K?.76:.09)}),t(O,16768407,1.3,1.25,.22)}if(l){for(let K=0;K<7;K++){const he=K*Gi/7,N=I(r,Math.sin(he)*12,5+Math.sin(he*.5)*6,-Math.cos(he)*12);N.rotation.y=-he,Se.push(N);for(const se of[1.86,2.01])A(N,new pt(new Rt(se,.022,8,80),se<2?V:X));for(let se=0;se<12;se++){const O=Gi*se/12,ee=F(N,new yt(.08),X,Math.sin(O)*1.935,Math.cos(O)*1.935,0,1,se%3?1:2.8,1);ee.rotation.z=-O,(!s||se%3===0)&&t(ee,w,.93,0,.63)}Ie.push(se=>N.rotation.z=se*.16+K)}const G=D(16772863);G.transparent=!0,G.opacity=.062,G.depthWrite=!1;const H=Array.from({length:24},()=>[e()*44-22,1+e()*10,e()*44-22]);De(new $t(1,9,6),G,120,(K,he)=>{const[N,se,O]=H[Math.floor(he/5)];K.position.set(N+he%5-2,se+e()*.6,O+e()),K.scale.set(1.3+e(),.5+e()*.48,1.2)});const W=I(r);for(let K=0;K<9;K++){const he=I(W,e()*11-5,6+e()*2,-7-e()*6);for(const N of[-1,1]){const se=I(he);F(se,C,X,N*.21,0,0,.245,.025,.091),Ie.push(O=>se.rotation.z=N*(.26+.7*Math.sin(O*4+K)))}}Ie.push(K=>{W.rotation.y=K*.12,W.position.y=Math.sin(K*.6)*1.4})}if(h(/灯|思念|心愿|愿望|怀念|庙|古镇|节日|烟火|烟花/))for(let G=0;G<24;G++){const H=I(r,e()*26-13,0,e()*26-13),W=e()*7+2;F(H,new kt(.17,.11,.39,8),V,0,0,0,1),F(H,T,P,0,-.2,0,.21,.022,.21),t(H,16750402,2.4,0,.7),Ie.push(K=>H.position.y=W+Math.sin(K*.54+G)*.64)}if(h(/火车|列车|地铁|车厢|铁轨/)){const G=I(r);for(let H=0;H<5;H++){const W=I(G,(H-2)*3,0,0);F(W,T,E(8926030),0,.91,0,2.92,1.35,1.4),F(W,T,P,0,1.6,0,3.01,.14,1.53);for(const K of[-.95,0,.95])F(W,T,V,K,1.12,0,.57,.48,1.42);for(const K of[-.91,.91])F(W,C,P,K,.27,0,.29,.29,.77)}Ie.push(H=>G.position.set((H*2+25)%50-25,l?5:.4,-6))}function B(G,H,W,K){if(l&&Math.hypot(G,W-4)<6)return;const he=I(r,G,H,W);F(he,k,Y,0,-K*.54,0,K,K*1.3,K).rotation.z=Math.PI,F(he,z,de,0,0,0,K*1.06,K*.23,K*1.06),Ie.push(N=>he.position.y=H+.25*Math.sin(N*.5+G))}if(u||!x&&!p&&!d)for(let G=0;G<14;G++)B((e()-.5)*38,4+e()*8,(e()-.5)*36,.65+e()*1.8);if(p)for(let G=0;G<15;G++)Ae.tower((G%2?1:-1)*(4+e()*5),12-G*1.9,2+e()*6,G);if(h(/城堡|宫殿|古堡/)){Ae.tower(0,-15,9,0);for(const G of[-1,1])Ae.tower(G*2.1,-14,6,1)}if(h(/鲸|鱼|海豚/)){const G=I(r),H=Ae.register(G,"星鲸"),W=new gn({color:8709887,emissive:3579903,emissiveIntensity:.8});for(let O=0;O<54;O++){const ee=e()*3.45-1.75,xe=e()*2.4+.23,Re=Math.sqrt(1-(ee/2.35)**2);F(G,C,W,ee,.89*Re*Math.sin(xe),.939*Re*Math.cos(xe),.012+e()*.021)}const K=n(G,200,1.62,.84,10087167,.091,e);K.position.y=.26;const he=E(3701428),N=E(12774906);F(G,C,he,0,0,0,2.35,.88,.93),F(G,C,N,-.25,-.31,0,1.94,.61,.84),F(G,C,he,1.95,.14,0,1.54,.42,.44).rotation.z=.23;const se=I(G,3.25,.49,0);for(const O of[-1,1])F(se,C,he,.15,0,O*.66,.55,.12,1).rotation.y=O*.5,F(G,C,he,.1,-.37,O*.99,.53,.14,.94).rotation.z=-.37,F(G,C,P,-1.34,-.08,O*.764,.089),F(G,C,X,-1.37,-.06,O*.84,.024);for(let O=0;O<16;O++)F(G,C,X,e()*2-1,.87,e()*.13-.065,.023);Ie.push(O=>{G.position.set(Math.sin(O*.23)*5,(l?5.4:2.48)+H.energy+Math.sin(O*.65)*.68,-4+Math.cos(O*.23)),G.rotation.set(.27,O*.23+.35,.1*Math.cos(O)),se.rotation.z=.36*Math.sin(2*O)})}if(o.animals.forEach((G,H)=>Ae.animal(G,H,o.action(G))),h(/船|帆/)){const G=I(r,-3.5,0,-4);F(G,z,Y,0,.1,0,1.4,.42,.64),F(G,T,P,0,1.24,0,.07,2.5,.07),F(G,k,X,.35,1.48,0,.74,1.88,.1),Ie.push(H=>G.rotation.z=.09*Math.sin(H))}if(!d&&!y&&(x||h(/花|草|花园/))){let H=function(){return new gn({color:16757983,emissive:7481687})};const G=Array.from({length:840},()=>{const W=e()*32-16,K=e()*32-16;return[W,J(W,K),K,.14+e()*.29]});De(new An(.014,1,4),de,G.length,(W,K)=>{const[he,N,se,O]=G[K];W.position.set(he,N+O*.48,se),W.scale.set(1,O,1)}),De(new Jn(1),H(),G.length*5,(W,K)=>{const[he,N,se,O]=G[Math.floor(K/5)],ee=K*Gi/5;W.position.set(he+Math.sin(ee)*.048,N+O,se+Math.cos(ee)*.048),W.scale.set(.036,.038,.064),W.rotation.set(-.38,ee,0,"YXZ")}),De(z,V,G.length,(W,K)=>{const[he,N,se,O]=G[K];W.position.set(he,N+O+.026,se),W.rotation.set(0,0,0),W.scale.setScalar(.032)}),De(new An(1,1,3),de,6200,W=>{const K=e()*32-16,he=e()*32-16,N=.06+e()*.23;W.position.set(K,J(K,he)+N*.4,he),W.rotation.set(0,e()*Gi,.3),W.scale.set(.025,N,.024)})}const qe=n(r,1700,26,13,g?11787519:16770202,y?.17:.092,e);(g||y)&&Ie.push(G=>{const H=qe.geometry.attributes.position;for(let W=0;W<H.count;W++)H.setY(W,(W*1.618+13-G*(g?4:.67)%13)%13);H.needsUpdate=!0});const Ge=i.text.split(/[，。！？、；,!?\n]+/).map(G=>G.trim()).filter(Boolean).flatMap(G=>G.match(/.{1,26}/gu)||[]).slice(0,8);Ge.length||Ge.push(i.title);function Oe(G){const H=A(G,new pt(new Rt(.25,.009,8,36),V));H.rotation.x=.56}let Le=null;const at=Ge.map((G,H)=>{const W=H*Gi/Ge.length+.2,K=6+H%3*2,he=Math.sin(W)*K,N=4-Math.cos(W)*K,se=l?5+H%4*2.3:J(he,N)+1.35,O=F(r,new yt(.14),V,he,se,N);return O.scale.set(1,1.75,1),t(O,16760160,1.25,0,1),Oe(O),Ie.push(ee=>{O.rotation.y=ee,O.position.y=se+.15*Math.sin(ee+H)}),O});if(r.traverse(G=>{!s&&G.isMesh&&G.material.isMeshStandardMaterial&&(G.castShadow=!0,G.receiveShadow=!0)}),s&&!d&&!l){const G=new zn({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 p;void main(){p=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 p;void main(){gl_FragColor=vec4(.015,.009,.065,.49*(1.-smoothstep(.0,.49,length(p))));}"}),H=new Ai(1.5,1.2);for(const W of Ae.targets){if(/星鲸|夜枭|猫头鹰|星塔|灯塔|小屋|鸟居|星瓶|愿灯/.test(W.name))continue;const K=A(r,new pt(H,G));K.rotation.x=-Math.PI/2,Ie.push(()=>{const{x:he,z:N}=W.p.position;K.position.set(he,J(he,N)+.045,N),K.rotation.order="YXZ",K.rotation.x=-Math.PI/2-Math.atan(J(he,N+.5)-J(he,N-.5)),K.rotation.y=Math.atan(J(he+.5,N)-J(he-.5,N))})}}const $e=n(r,172,1,1,16768135,.16,e);$e.visible=!1;let je=-1/0,U=null;function R(G,H){je=H,$e.position.copy(G),we.position.copy(G),we.position.y+=.44}const oe=mv({d:i,story:o,art:Ae,scene:r,group:I,put:A,shape:F,glow:t,sparks:n,heights:J,flying:l,gold:V,white:X,burst:R}),Ce=new Set;let te="",fe=0;return{scene:r,flying:l,quest:oe,touch(G,H,W){var N;const K=G.intersectObjects(Ae.targets.map(se=>se.p),!0).find(se=>se.object.isMesh);if(!K)return;let he=K.object;for(;he&&he.parent!==r;)he=he.parent;if(U=Ae.targets.find(se=>se.p===he),!!U){if(oe.nearby&&((N=oe.step)==null?void 0:N.target)===U){oe.act(W);return}!/塔|小屋|鸟居|灯|星瓶/.test(U.name)&&!oe.locked&&oe.talk.chat(U.name,oe.step),te="✧ "+vt(U.name)+" · Spark activated",fe=H+1900,R(K.point,H),W(920)}},get passed(){return Ue},get nearest(){return Le},update(G,H,W,K,he=0){ie.value=G,Te.position.copy(H),Q.rotation.y=G*.009;const N=Math.max(0,(W-je)/1350),se=Math.max(0,1-N);for(const ue of Ae.targets)ue.energy=Math.max(ue===U?se:0,Math.min(1,Math.max(0,((ue.reaction||0)-W)/1800)));$e.visible=N<1,$e.visible&&($e.scale.setScalar(.12+N*1.7),$e.material.opacity=se,$e.rotation.y=N*2),we.intensity=se*3,!g&&!y&&(qe.rotation.y=G*.026,qe.position.y=.31*Math.sin(G*.64)),Ie.forEach(ue=>ue(G));const O=H.y;H.y=0,H.clampLength(0,20);const ee=J(H.x,H.z)+1.6;H.y=l?Cs.clamp(O,ee,16):ee,oe.update(G,H,W,he);for(const ue of Se){if(!ue.visible)continue;const ke=ue.worldToLocal(H.clone());if(Math.abs(ke.z)<.46&&Math.hypot(ke.x,ke.y)<1.86){ue.visible=!1,R(ue.position,W),Ue++,K(550+60*Ue),te=Ue===7?"All seven gates lit":"Star gates · "+Ue+" / 7";const ze=wa(i,"gate"+Se.indexOf(ue));ze&&(te+=" · "+ze),fe=W+1800}}let xe=1/0;Le=null,at.forEach((ue,ke)=>{if(Ce.has(ke))return;const ze=H.distanceTo(ue.position);ze<1.85?(R(ue.position,W),Ce.add(ke),ue.visible=!1,te=[Ge[ke],wa(i,"piece"+ke)].filter(Boolean).join(" · "),fe=W+5500,K(680+ke*50)):ze<xe&&(xe=ze,Le=ue.position)});const Re=Le?Math.atan2(Le.x-H.x,H.z-Le.z)+he:0,Be="↑↗→↘↓↙←↖"[(Math.round(Re*8/Gi)%8+8)%8];return[W<fe?"「"+te+"」":Ce.size===Ge.length?"All fragments found":Be+"  Find a spark · "+Math.ceil(xe)+" m",Ce.size+" / "+Ge.length]},dispose(){r.traverse(G=>{var H,W;(H=G.geometry)==null||H.dispose(),(W=G.material)==null||W.dispose(),G.isInstancedMesh&&G.dispose()}),ye.shadow.dispose(),$.dispose(),Me.dispose()}}}const bv=""+new URL("atlas-small-1HOPauSb.webp",import.meta.url).href,wv=""+new URL("atlas-CKfR4c88.webp",import.meta.url).href,ii=Math.PI*2,zt=i=>document.querySelector(i);function Af(i){let e=17;for(const t of i)e=Math.imul(e,31)+t.charCodeAt(0)>>>0;return()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296}function Av(i,e,t,n,s,r,o){const a=new p_({canvas:i,antialias:!0}),c=new Ar,l=new dn(68,1,.04,65);c.background=new it(1381440),c.fog=new Os(2170960,.055);const f=l.position;f.set(0,1.56,e.length?-1:2);let h=(t==null?void 0:t.yaw)||0,m=(t==null?void 0:t.pitch)??(e.length?0:.28),d=(t==null?void 0:t.idx)||0,x=null;t&&f.copy(t.pos);const y=new AbortController,p=(O,ee,xe)=>O.addEventListener(ee,xe,{signal:y.signal}),u=matchMedia("(pointer:coarse), (max-width:700px)").matches;let g=u?1.25:1.6;function S(){a.setPixelRatio(Math.min(devicePixelRatio,g)),a.setSize(innerWidth,innerHeight),l.aspect=innerWidth/innerHeight,l.updateProjectionMatrix()}S(),p(window,"resize",S);function M(O,ee,xe,Re=0,Be=0,ue=0){const ke=new pt(ee,xe);return O.add(ke),ke.position.set(Re,Be,ue),ke}const w=O=>new Nt(O),b=new gn({color:16761964,metalness:.48,roughness:.25}),v=new gn({color:2433086});c.add(new Rr(16772607,11638271,1.6));const E=new Is(16768687,2.6);E.position.set(3,5,3),c.add(E);function D(O,ee,xe,Re=.015,Be=b){const ue=M(O,new Rt(ee,Re,8,80),Be,0,xe);return ue.rotation.x=Math.PI/2,ue}const A=new dp().load(u?bv:wv,()=>{I[1].needsUpdate=!0}),I=[0,1].map(O=>{const ee=O?A.clone():A;return ee.colorSpace=Mn,ee.repeat.x=.497,ee.offset.x=O*.5+.001,ee.anisotropy=4,ee}),T=new Ai(4.31,8.58),C=new kt(.14,.19,8.6,12);for(let O=0;O<12;O++){const ee=new Ft;c.add(ee),ee.rotation.y=ii*O/12;const xe=I[+(O%3===0)];M(ee,T,w({map:xe,color:13024746}),0,4.29,-8),M(ee,T,w({map:xe,color:8879817}),0,-4.29,-8).scale.y=-1,M(ee,C,v,2.14,4.3,-7.89);for(const Re of[.22,7.98,8.4])M(ee,new kt(.25,.26,.12,12),b,2.14,Re,-7.89)}M(c,new Ls(8.5,100),w({color:593193,transparent:!0,opacity:.77}),0,0).rotation.x=-Math.PI/2;for(const O of[1.2,1.32,3.21,3.28,4.75,4.83,7.5])D(c,O,.012,.01);for(let O=0;O<48;O++){const ee=ii*O/48,xe=M(c,new yt(.08),b,Math.sin(ee)*3.06,.018,Math.cos(ee)*3.06);xe.rotation.y=ee,xe.scale.set(.48,.12,O%4?1:3)}for(const O of[5.8,6.1,8.48])D(c,O===8.48?8:2.7,O,.045);const z=document.createElement("canvas");z.width=z.height=128;const k=z.getContext("2d"),F=k.createRadialGradient(64,64,0,64,64,64);F.addColorStop(0,"white"),F.addColorStop(.28,"#ffffff60"),F.addColorStop(1,"#ffffff00"),k.fillStyle=F,k.fillRect(0,0,128,128);const V=new zd(z);function X(O,ee,xe,Re,Be){const ue=new Fd(new ru({map:V,color:ee,transparent:!0,opacity:Be,blending:As,depthWrite:!1}));return ue.scale.setScalar(xe),ue.position.y=Re,O.add(ue),ue}function P(O,ee,xe,Re,Be,ue,ke=Math.random){const ze=[];for(let ot=0;ot<ee;ot++){const Pt=ke()*ii,_t=Math.sqrt(ke())*xe;ze.push(Math.sin(Pt)*_t,ke()*Re,Math.cos(Pt)*_t)}const Ne=new Ht;Ne.setAttribute("position",new St(ze,3));const tt=new lu(Ne,new zl({color:Be,size:ue,map:V,transparent:!0,depthWrite:!1,blending:As}));return O.add(tt),tt}const Y=P(c,2600,8,11,16768415,.073);P(c,2600,14,3,11656703,.12).position.y=8.5;const de=[];for(let O=0;O<3;O++)D(c,1.25+O*.28,4.8,.019).rotation.set(.55+O*.9,O*1.7,.4);const ye=M(c,new $t(.44,36,24),w({color:16772541}),0,4.8);X(ye,16759912,4,0,.83);for(let O=0;O<12;O++){const ee=O*ii/12,xe=M(c,new yt(.1),w({color:16766090}),Math.sin(ee)*2.7,5.94,Math.cos(ee)*2.7);xe.scale.y=1.7}function we(O,ee){const xe=Af(O.id+O.text),Re=ee*ii/12,Be=new Ft;c.add(Be),Be.position.set(Math.sin(Re)*4,0,-Math.cos(Re)*4);const ue=new it(O.hue).offsetHSL((xe()-.5)*.12,0,-.09);for(const[Bt,Dt,wt,Tn,$n]of[[.47,.56,.08,.16,v],[.22,.37,.48,.68,v],[.44,.22,.87,.17,b],[.46,.46,.98,.09,v]])M(Be,new kt(Bt,Dt,Tn,32),$n,0,wt);for(const[Bt,Dt]of[[.55,.065],[.47,.16],[.32,.4],[.245,.74],[.46,1.025]])D(Be,Bt,Dt);D(Be,.34,1.03,.012,w({color:ue}));const ke=new Ft;Be.add(ke),ke.position.y=1.56;const ze=.24+xe()*.105,Ne=.85+xe()*.42,tt=xe()*.13,ot=[[0,-.31],[.16,-.3],[ze,-.21],[ze+.028,-tt],[ze,.08],[.12,.24],[.085,.29],[.09,.39]],Pt=new Vl(ot.map(([Bt,Dt])=>new Xe(Bt,Dt*Ne))),_t=new Wl(Pt.getPoints(44),48),Yt=new zn({transparent:!0,depthWrite:!1,uniforms:{tint:{value:ue}},vertexShader:`
 varying vec3 N,V;
 void main(){vec4 p=modelViewMatrix*vec4(position,1.);N=normalMatrix*normal;V=-p.xyz;gl_Position=projectionMatrix*p;}`,fragmentShader:`
 varying vec3 N,V;uniform vec3 tint;
 void main(){vec3 n=normalize(N),v=normalize(V);float f=pow(1.-abs(dot(n,v)),2.);
 float s=pow(max(0.,dot(reflect(-v,n),normalize(vec3(-.6,.7,.3)))),28.);
 gl_FragColor=vec4(tint*(.52+f)+vec3(f*.85+s),.23+.73*f+.68*s);
 #include <colorspace_fragment>
 }`});M(ke,_t,Yt);const on=M(ke,new Jn(.084+xe()*.04,0),new ap({color:ue,emissive:ue,emissiveIntensity:.65,flatShading:!0})),Wt=D(ke,.177,0,.005);Wt.rotation.z=xe()*3,Wt.rotation.x=xe()*2,P(ke,85,ze*.74,.34,16777215,.026,xe).position.y=-.18,X(ke,ue,1.6,0,.48),X(ke,ue,.68,0,.95);const Kt=.39*Ne;for(const Bt of[Kt,Kt-.085])D(ke,.104,Bt,.019);M(ke,new kt(.083,.07,.112,20),b,0,Kt+.052),M(ke,new yt(.058),w({color:ue}),0,Kt+.15),D(ke,.161,-.298*Ne,.014);const ft=M(ke,new $t(.43,12,8),w({visible:!1}));ft.userData.i=ee,de.push({base:Be,body:ke,core:on,hit:ft,phase:xe()*ii})}const ie=Math.floor(d/12)*12;e.slice(ie,ie+12).forEach(we);const le=new Ft;c.add(le);for(let O=0;O<36;O++){const ee=ii*O/36,xe=2.5+Math.sin(7*ee)*1.3,Re=M(le,new yt(.06),w({color:O%2?16768161:10091263}),Math.sin(ee)*xe,3.4+Math.cos(ee*5)*.64,Math.cos(ee)*xe);Re.scale.y=1.8,X(Re,Re.material.color,.78,0,.7)}const Te=zt("#help"),Q=zt("#focusDream"),j=zt("#stick"),J=new Set,ve=new Xe,q=new $l,$=getComputedStyle(j).display!=="none";function Me(O){if(d=(O+e.length)%e.length,Math.floor(d/12)*12!==ie){o({idx:d,pos:new Z(0,1.56,0),yaw:-d%12*ii/12,pitch:0});return}x=de[d-ie].base.position.clone().multiplyScalar(.51),x.y=1.56,s(460+d%12*24)}let Ee=!1,De,ce=null,Ie=null,Se,Ue=0;const Fe=zt("#room"),ge=zt("#back");let re=null;const Ae=document.createElement("button");Ae.id="gate",Ae.textContent=vt("✧ 伙伴家园");const B=Q_(Fe,Ae,e.length>0),qe=Hu(zt("#tourBar"),at),Ge=q_(zt("#tourBar"),e,O=>{const ee=O%12*ii/12;o({idx:O,yaw:-ee,pitch:0,pos:new Z(Math.sin(ee)*2,1.56,-Math.cos(ee)*2),direct:!0})}),Oe=document.createElement("button");Oe.id="sail",Oe.textContent=_("✧ 每周探险","✧ Weekly quest"),zt("#tourBar").append(Oe),Oe.onclick=()=>{re||ce||Ie||(Ce(),B.close(),Fe.classList.add("visiting"),Le(!1))};function Le(O,ee=0,xe=!1){re==null||re.dispose(),Ce(),re=(O?V_:H_)({reset:Ce,joy:ve,chart:()=>Le(!O,ee,xe),id:ee,hard:xe,swap:(Re,Be=xe)=>Le(!1,Re,Be),room:Fe,renderer:a,glow:X,sparks:P,keys:J,exit:$e,still:n,ping:s})}function at(O,ee){var Be;if(["home","plant","wish","decor"].includes(O)&&B.invite()){re&&$e();return}if(O==="dream"){re&&$e(),B.close(),Q.click();return}re||Ae.click();const xe=zt("#haven");if(!xe)return;const Re={expand:"expand",plant:"tab1",decor:"tab2",home:"tab0"}[O];Re&&!(O==="home"&&xe.querySelector("#starterTask:not([hidden])"))&&((Be=xe.querySelector('[data-action="'+Re+'"]'))==null||Be.click()),(O==="gather"||O==="wish")&&(xe.querySelector('[data-life="open"]').click(),O==="wish"&&zt("#islandLife [data-life=tab4]").click()),xe.querySelector("section p").textContent=ee}function $e(){try{qe(bn()),Ge()}catch{}Ce(),re==null||re.dispose(),re=null,Fe.classList.remove("visiting")}Ae.onclick=()=>{ce||re||Ie||(Ce(),B.close(),Fe.classList.add("visiting"),re=rv(Fe,a,X,P,n,s,$e,J,ve,Ce,at))};function je(O){B.close();const ee=e[O],xe=de[O-ie];W_(ee),Se={idx:O,pos:f.clone(),yaw:h,pitch:m},x=null,Ce(),fe=null,a.shadowMap.enabled=!u,a.shadowMap.type=cr,ce=Sv(ee,Af(ee.id+ee.text),X,P,u),De=ov(Fe,ce.quest,s,()=>Ee=!1);const Re=xe.body.getWorldPosition(new Z),Be=new dn(68,l.aspect,.04,80);if(Be.position.set(0,ce.flying?5:1.6,l.aspect<.6?5.35:4),ce.flying){const Ne=document.createElement("div");Ne.id="flight",Ne.innerHTML='<button aria-label="Up">↑</button><button aria-label="Down">↓</button>',Fe.append(Ne);for(const[tt,ot]of[...Ne.children].entries()){const Pt=tt?"lower":"raise";ot.onpointerdown=_t=>{ot.setPointerCapture(_t.pointerId),J.add(Pt)},ot.onlostpointercapture=()=>J.delete(Pt)}}const ue=new Bn(u?384:640,u?384:640),ke=M(c,new Ls(1,64),w({map:ue.texture,transparent:!0,depthTest:!1,fog:!1}));ke.renderOrder=100,ke.position.copy(Re),Ie={begin:performance.now(),center:Re,view:Be,rt:ue,portal:ke,from:l.quaternion.clone(),to:null};const ze=l.clone();ze.lookAt(Re),Ie.to=ze.quaternion,Fe.className="entering",ge.textContent="‹ Museum",ge.onclick=()=>o(Se),zt("#add").textContent="Journal",zt("#add").onclick=()=>r(ee,Se),zt(".heading").firstChild.textContent="✧　"+vt(ee.title)+"　✧",zt(".heading div").textContent="",Q.textContent="Follow light",Q.onclick=()=>{if(ee.id==="SKY"&&(ce.passed>=7||!ce.nearest))return o(Se);ce.quest.stop(),Ee=!Ee},i.setAttribute("aria-label","Dream world")}function U(){if(!Ie)return;const{rt:O,portal:ee}=Ie;c.remove(ee),ee.geometry.dispose(),ee.material.dispose(),O.dispose(),Ie=null}function R(O){const{begin:ee,center:xe,view:Re,rt:Be,portal:ue,from:ke,to:ze}=Ie,Ne=n?1:Math.min(1,Math.max(0,(O-ee)/2700)),tt=Ne*Ne*(3-2*Ne);f.lerpVectors(Se.pos,xe,tt*.982),l.quaternion.slerpQuaternions(ke,ze,Math.min(1,tt*3)),ue.quaternion.copy(l.quaternion),ue.scale.setScalar(.105+.32*tt),ue.material.opacity=Math.min(1,Ne*4);const ot=l.aspect;Re.aspect=ot,Re.updateProjectionMatrix();const Pt=2*f.distanceTo(xe)*Math.tan(l.fov*Math.PI/360),_t=ue.scale.x*2/Pt;Be.texture.repeat.set(_t/ot,_t),Be.texture.offset.set(.5-_t/ot/2,.5-_t/2),ce.update(n?0:Ne,Re.position,O,s),a.setRenderTarget(Be),a.render(ce.scene,Re),a.setRenderTarget(null),a.render(c,l),(_t>Math.hypot(1,ot)||Ne===1)&&(U(),h=m=0,f.copy(Re.position),Ue=n?0:Ne,Fe.className="dreaming",Ce(),s(1046))}function oe(O){if(ce)return;const ee=de[O-ie];if(Math.hypot(f.x-ee.base.position.x,f.z-ee.base.position.z)>2.65){Me(O);return}s(880),je(O)}zt("#prev").onclick=()=>Me(d-1),zt("#next").onclick=()=>Me(d+1),Q.onclick=()=>e.length?oe(d):zt("#add").click();for(const O of["#prev","#next"])zt(O).hidden=e.length<2;p(window,"keydown",O=>{if(!document.querySelector("#friends,#islandLife[open],#weekBook[open],#album[open]")){if(re){O.code==="Escape"?$e():J.add(O.code);return}if(O.code==="KeyE"&&e.length&&!O.repeat){ce&&!Ie?De.activate():oe(d);return}if(ce&&O.code==="Escape"){o(Se);return}ce!=null&&ce.flying&&O.code==="Space"&&O.preventDefault(),J.add(O.code)}}),p(window,"keyup",O=>J.delete(O.code));function Ce(){J.clear(),ve.set(0,0),j.firstChild.style.transform=""}p(window,"blur",Ce);function te(O){const ee=j.getBoundingClientRect();ve.set(O.clientX-ee.left-48,O.clientY-ee.top-48).clampLength(0,34),j.firstChild.style.transform="translate("+ve.x+"px,"+ve.y+"px)",ve.divideScalar(34)}j.onpointerdown=O=>{j.setPointerCapture(O.pointerId),te(O)},j.onpointermove=O=>{j.hasPointerCapture(O.pointerId)&&te(O)},j.onlostpointercapture=()=>{ve.set(0,0),j.firstChild.style.transform=""};let fe;i.onpointerdown=O=>{fe||(i.setPointerCapture(O.pointerId),re==null||re.start(O),fe={x:O.clientX,y:O.clientY,id:O.pointerId,total:0})},i.onpointermove=O=>{if((fe==null?void 0:fe.id)!==O.pointerId)return;const ee=O.clientX-fe.x,xe=O.clientY-fe.y;if(fe.total+=Math.hypot(ee,xe),fe.x=O.clientX,fe.y=O.clientY,re)return re.move(O,ee,xe,fe.total);fe.total>5&&(x=null,h-=ee*.005,m=Cs.clamp(m-xe*.004,-1.18,1.4))},i.onpointercancel=O=>{O.pointerId===(fe==null?void 0:fe.id)&&(re==null||re.finish(!0),fe=null)},i.onpointerup=O=>{if((fe==null?void 0:fe.id)!==O.pointerId)return;const ee=fe.total<6;if(fe=null,re==null||re.finish(ee),!ee||Ie)return;if(re)return re.tap(O);if(q.setFromCamera(new Xe(2*O.clientX/innerWidth-1,1-2*O.clientY/innerHeight),l),ce){ce.touch(q,performance.now(),s);return}const xe=q.intersectObjects(de.map(Re=>Re.hit),!1)[0];xe&&oe(ie+xe.object.userData.i)};let G=performance.now();const H=new Z,W=new Z,K=new Z(0,1,0);let he=0,N=0;function se(O){var Pt;const ee=Math.min(.075,(O-G)/1e3);if(G=O,re)return re.frame(O);if(Ie){R(O);return}if(u&&!document.hidden&&(he++,N+=ee,he===60)){const _t=N>2.25?Math.max(.85,g-.2):N<1.25?Math.min(1.25,g+.1):g;_t!==g&&(g=_t,S()),he=N=0}const xe=n?0:O*.001;Y.rotation.y=xe*.018,le.rotation.y=xe*.038;const Re=_t=>Number(J.has(_t)),Be=Re("ArrowLeft")-Re("ArrowRight");if(h+=Be*ee*1.8,H.set(Re("KeyD")-Re("KeyA")+ve.x,0,Re("KeyS")-Re("KeyW")+Re("ArrowDown")-Re("ArrowUp")+ve.y).clampLength(0,1),ce!=null&&ce.quest.talk.current){Ee=!1,Ce(),De.update();const _t=f.clone(),Yt=l.quaternion.clone();ce.quest.frameSpeaker(l),a.render(ce.scene,l),f.copy(_t),l.quaternion.copy(Yt);return}if(ce){const _t=ce.flying?Math.sign(Re("Space")+Re("raise")-Re("ShiftLeft")-Re("ShiftRight")-Re("lower")):0;(H.lengthSq()||Be||fe||_t)&&(Ee=!1,ce.quest.stop());const Yt=ce.quest.destination||(Ee?ce.nearest:null);if(Yt){H.subVectors(Yt,f),ce.flying||(H.y=0);const Dt=Math.atan2(-H.x,-H.z)-h;h+=Math.atan2(Math.sin(Dt),Math.cos(Dt))*(n?1:1-Math.exp(-ee*5)),m*=Math.exp(-ee*5);const wt=H.length(),Tn=ce.quest.destination?ce.quest.stopDistance:.6;f.addScaledVector(H.normalize(),n?Math.max(0,wt-Tn):Math.min(wt,ee*4.4*ce.quest.boost))}else ce.flying&&(H.applyAxisAngle(new Z(1,0,0),m),_t&&(H.y=_t)),f.addScaledVector(H.applyAxisAngle(K,h),ee*(ce.flying?6.4:4.2));l.rotation.set(m,h,0,"YXZ"),Ue+=n?0:ee;const[on,Wt]=ce.update(Ue,f,O,s,h);De.update(),(on.startsWith("「")||!ce.nearest)&&(Ee=!1);const Kt=((Pt=e[d])==null?void 0:Pt.id)==="SKY"&&(ce.passed>=7||!ce.nearest);Q.hidden=!Kt&&(!ce.nearest||on.startsWith("「"));const ft=Kt?"✧ My museum":Ee?"Stop":"Follow light";Q.textContent!==ft&&(Q.textContent=ft),Te.textContent!==on&&(Te.textContent=on);const Bt=ce.flying?($?"Hold ↑ ↓ to fly":"Space up · Shift down")+"　"+f.y.toFixed(1)+" m　✦ "+Wt+"　◎ "+ce.passed+"/7":"Fragments　"+Wt;zt(".heading div").textContent!==Bt&&(zt(".heading div").textContent=Bt),a.render(ce.scene,l);return}if((H.lengthSq()||Be)&&(x=null),x){const _t=n?1:1-Math.exp(-ee*5);f.lerp(x,_t);const Yt=Math.atan2(-x.x,-x.z)-h;h+=Math.atan2(Math.sin(Yt),Math.cos(Yt))*_t,m*=1-_t,f.distanceTo(x)<.01&&Math.cos(Yt)>.999&&(x=null)}else f.addScaledVector(H.applyAxisAngle(K,h),ee*2.9);f.y=0,f.clampLength(0,7.35);for(const _t of de)H.subVectors(f,_t.base.position),H.length()<.83&&f.copy(_t.base.position).add(H.setLength(.83));f.y=1.56,l.rotation.set(m,h,0,"YXZ"),l.getWorldDirection(W);let ue=.86;de.forEach(({body:_t,base:Yt,core:on,phase:Wt},Kt)=>{_t.position.y=1.56+.053*Math.sin(xe*1.45+Wt),_t.rotation.y=xe*.47+Wt,on.rotation.x=xe+Wt,H.subVectors(Yt.position,f),H.y=0;const ft=H.normalize().dot(W);!x&&ft>ue&&(ue=ft,d=ie+Kt)});const ke=de[d-ie],ze=ke&&Math.hypot(f.x-ke.base.position.x,f.z-ke.base.position.z)<=2.65,Ne=ke?(ze?"Visit":"Approach")+" · "+vt(e[d].title):"Write a dream",tt=e[d],ot=tt?(e.length>12?"Room "+(ie/12+1)+" · ":"")+tt.date+"　·　"+tt.symbols.split(" · ")[0]+"　·　"+(d+1)+" / "+e.length:"Write a dream to light a bottle";zt(".heading div").textContent!==ot&&(zt(".heading div").textContent=ot),Q.textContent!==Ne&&(Q.textContent=Ne,Te.textContent=$?"Move with joystick · Drag to look · Tap a bottle":"WASD to move · Drag to look · Press E"),a.render(c,l)}return t!=null&&t.direct&&(l.rotation.set(m,h,0,"YXZ"),je(d)),t!=null&&t.direct||B.start(),a.setAnimationLoop(se),()=>{U(),$e(),ce==null||ce.dispose(),y.abort(),a.setAnimationLoop(null),c.traverse(O=>{var ee,xe;(ee=O.geometry)==null||ee.dispose(),(xe=O.material)==null||xe.dispose()}),I.forEach(O=>O.dispose()),V.dispose(),a.dispose(),a.forceContextLoss()}}export{Av as explore};
