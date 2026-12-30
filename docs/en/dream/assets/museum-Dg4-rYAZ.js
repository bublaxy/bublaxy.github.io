import{s as y,c as Jt,t as Mt,l as _n,j as xs,a as pr,p as cn,f as Wn,i as Ys,b as ga,d as vf,e as jr,g as uo,r as Uu,h as Lo,k as Fu,m as Xi,n as Ai,o as Ou,q as Bu,u as Ql,v as ku,w as eo,x as zu,y as xa,z as Gu,A as Do,B as Hu,C as Js,D as Vu,E as _a,F as Wu,G as Xu}from"./index-DbHdvcrM.js";const ni={fish:["银鳞鱼","Silverscale",4,2],ore:["星矿","Star ore",5,3],wood:["星木","Wood",4,2],dew:["月露","Dew",3,1],dust:["星砂","Dust",6,3],stew:["月露鱼汤","Moon soup",0,8],grill:["星火烤鱼","Star roast",0,12],tank:["星海鱼缸","Star aquarium",0,17],clock:["潮汐钟","Tide clock",0,21],spring:["樱花灯","Bloom lantern"],summer:["珊瑚灯","Coral lantern"],fall:["枫叶灯","Maple lantern"],winter:["冰晶灯","Frost lantern"],coin:["月币","Coins"]},va={stew:{fish:1,dew:1},grill:{fish:2,dust:1},tank:{fish:1,ore:2,wood:1},clock:{ore:3,wood:2,dust:1}},qu=[["winter","冰湖星祭","Frozen Lake Festival",{ore:3,stew:1}],["spring","花朝集会","Blossom Fair",{wood:2,fish:2}],["summer","潮汐夜市","Summer Tides",{fish:3,dew:1}],["fall","丰收晚宴","Harvest Feast",{grill:1,wood:2}]],Sn=i=>y(...ni[i]),Fi=(i,e)=>{var n;const t=["wood","dew","dust"].indexOf(e);return t>=0?i.bag[t]:((n=i.life)==null?void 0:n.stock[e])||0},Ma=(i,e)=>Object.entries(e).every(([t,n])=>Fi(i,t)>=n);function Pt(i,e,t){if(["tank","clock","spring","summer","fall","winter"].includes(e)&&(t>0||Fi(i,e)>0)){const s=i.keepsakes??(i.keepsakes=[]);s.includes(e)||s.push(e)}const n=["wood","dew","dust"].indexOf(e);n>=0?i.bag[n]+=t:i.life.stock[e]=Fi(i,e)+t}function oi(i){const e=new Date(i),t=e.getMonth(),n=e.getFullYear(),s=Math.floor(Date.UTC(n,t,e.getDate())/864e5),r=qu[Math.floor((t+1)%12/3)];return{serial:s,season:r,festival:r[0]+(n+(t===11?1:0)),tasks:["fish","ore",["cook","sell","craft"][s%3]]}}function $t(i,e){const t=i.life??(i.life={stock:{coin:10},jobs:{},festivals:[],thanks:{},boost:0}),{serial:n}=oi(e);return(!t.day||t.day.serial!==n)&&(t.day={serial:n,progress:{},claimed:[],wishes:[]}),t}function Mf(i){return Array.from(i).reduce((e,t)=>e+t.codePointAt(0),0)}const Sf=(i,e)=>["fish","ore","stew","grill"][(Mf(i)+e)%4],$s=(i,e)=>["fish","ore","wood"][(Mf(i)+e)%3];function Yu(i,e,t){var r;const n=$t(i,t),s=[];for(const o of e){const a=(r=n.jobs)[o]??(r[o]={since:t}),l=Math.max(0,Math.floor((t-a.since)/9e4));if(!l)continue;const c=$s(o,oi(a.since).serial),f=Math.min(l,6)*(1+Math.min(2,Math.floor((n.thanks[o]||0)/3)));Pt(i,c,f),s.push({who:o,id:c,n:f}),a.since+=l*9e4}return s}function Ku(i,e,t,n=[],s=Date.now()){var h,g;const r=$t(i,s),o=r.day,{festival:a,season:l,tasks:c}=oi(s);let f={},u={},d=e;if(e==="catch"&&["fish","ore"].includes(t)){i.gathers=Math.min(2,(i.gathers||0)+1);const v=n.some(m=>$s(m,o.serial)===t);u[t]=1+Number(v)+ +(r.boost>0),r.boost&&r.boost--,d=t}else if(e==="make"&&Object.hasOwn(va,t))f=va[t],u[t]=1,d=["stew","grill"].includes(t)?"cook":"craft";else if(e==="eat"&&["stew","grill"].includes(t)){if(r.boost||!Fi(i,t))return;f[t]=1,r.boost=t==="stew"?3:5}else if(e==="buy"&&((h=ni[t])!=null&&h[2]))f.coin=ni[t][2],u[t]=1;else if(e==="sell"&&((g=ni[t])!=null&&g[3]))f[t]=1,u.coin=ni[t][3];else if(e==="wish"&&n.includes(t)){if(o.wishes.includes(t))return;f[Sf(t,o.serial)]=1,u={coin:12,dust:1}}else if(e==="daily"&&c.includes(t)){if(o.claimed.includes(t)||!o.progress[t])return;u={coin:6,wood:1}}else if(e==="season"&&t===a){if(r.festivals.includes(a))return;f=l[3],u={[l[0]]:1,coin:15}}else return;if(Ma(i,f)){e==="wish"&&(o.wishes.push(t),r.thanks[t]=(r.thanks[t]||0)+1),e==="daily"&&o.claimed.push(t),e==="season"&&r.festivals.push(a),o.progress[d]=(o.progress[d]||0)+1;for(const[v,m]of Object.entries(f))Pt(i,v,-m);for(const[v,m]of Object.entries(u))Pt(i,v,m);return u}}const Sa=[["风羽","Wind feather","狮鹫说，第五座岛从海图上消失的那天，风里只剩半句歌。","The griffin heard half a song the day a fifth island vanished from the chart."],["潮珠","Tide pearl","水母从鲸歌里捞出后半句：有人替我们守着被遗忘的梦。","The medusa finds the missing verse in a whale song. Someone still guards our forgotten dreams."],["月种","Moon seed","古树根下埋着守梦人的信：我快忘了自己的名字。","A letter lies beneath the roots. “I guard your dreams, but my own name is fading.”"],["霜钥","Frost key","冰镜浮现一个名字：织夜。四枚信物能唤醒它，谁来接过它的长夜？","A name appears in the ice. Nightweaver. Four seals can wake it, but who will take its watch?"]];function rr(i){const e=i.voyage;return Sa.map((t,n)=>{var s,r,o,a,l,c,f;return!!((r=(s=i.saga)==null?void 0:s.tokens)!=null&&r.includes(n)||(a=(o=i.album)==null?void 0:o.chapters)!=null&&a.includes(n)||(c=n?(l=e==null?void 0:e.islands)==null?void 0:l[n]:e==null?void 0:e.ruins)!=null&&c.won||!n&&((f=i.album)!=null&&f.lore)&&!i.album.chapters)})}function yf(i){var t,n;const e=rr(i).flatMap((s,r)=>s?[r]:[]);return!e.length||e.length===((n=(t=i.saga)==null?void 0:t.tokens)==null?void 0:n.length)?!1:((i.saga??(i.saga={})).tokens=e,!0)}const Zu=[["长夜的灯","Lamp of night","你接过灯，织夜第一次入睡。天亮时，窗边多了一封它写给你的梦。","You take the lamp. Nightweaver sleeps for the first time and leaves a dream on your sill."],["流星归海","Starfall","你打开星门，旧梦化作流星。织夜跟着最后一颗星，走进了你的家园。","You open the gate. Dreams fall like stars. Nightweaver follows the last one to your home."],["轮值星河","Shared watch","伙伴把灯分成四盏。四岛从此轮流守夜，你和织夜终于能一起做梦。","Your companions split the lamp in four. The islands take turns keeping watch. You and Nightweaver dream together."],["第五个黎明","The fifth dawn","伙伴唤出织夜的名字。梦群循声归来，在你们脚下织出永不消失的第五岛。","Your friends call Nightweaver by name. Returning dreams weave a fifth island that will never fade."]];function Ju(i,e,t){var o;if(!((o=i.saga)!=null&&o.victory)||!rr(i).every(Boolean)||![0,1].includes(e))return!1;const n=i.saga,s=e+(t>=5?2:0);n.last=s;const r=n.endings??(n.endings=[]);if(r.includes(s)||($t(i,Date.now()),Pt(i,"dust",10),r.push(s)),!n.reward){const a=i.visitors??(i.visitors=[]);a.includes("织夜")||a.push("织夜"),Pt(i,"coin",300),n.reward=!0}return!0}const gl=[["霜晶湾","Frost Bay","霜铃兔","Frost Hare","霜羽","Frost plume",10481663,4678030,"❄"],["樱雾岛","Bloom Isle","樱羽雀","Bloom Finch","花羽","Bloom plume",16755928,5600377,"✿"],["珊瑚礁","Coral Reef","潮汐鲸","Tide Whale","海羽","Tide plume",5832676,2124160,"≈"],["琥珀林","Amber Grove","枫灯狐","Maple Fox","枫羽","Maple plume",16759396,8409690,"❖"]];function _s(i=Date.now()){const{serial:e}=oi(i),t=Math.floor((e+3)/7),n=t*7-3,s=Math.floor((new Date(n*864e5).getUTCMonth()+1)%12/3);let r=t;function o(){return r=Math.imul(r,1664525)+1013904223>>>0,r/4294967296}function a(d){for(let h=d.length-1;h>0;h--){const g=Math.floor(o()*(h+1));[d[h],d[g]]=[d[g],d[h]]}return d}const l=a([0,1,2,3]),c=a([0,1,2,3]),f=a([0,1,2,3]).concat(t%4),u=new Date((n+7)*864e5);return{week:t,season:s,order:l,layout:c,echo:f,pattern:t%4,end:u.getUTCMonth()+1+"/"+u.getUTCDate(),angle:(o()-.5)*.55}}const Ao=(i,e)=>{var t;return((t=i.voyage)==null?void 0:t.week)===e?i.voyage:{week:e,lit:0,petals:[],chest:!1,echo:0}};function $u(i,e,t,n=Date.now()){var o,a;const s=_s(n);if(e!==s.week||((o=i.voyage)==null?void 0:o.week)>e)return!1;const r=Ao(i,e);if(t==="chest"){if(r.chest||r.lit!==4)return!1;r.chest=!0;const l=i.beacons??(i.beacons=[]);l.includes(s.season)||l.push(s.season),$t(i,n),Pt(i,"beacon"+s.season,1),Pt(i,"coin",20)}else if(Number.isInteger(t)&&t>=4&&t<=6){if(r.petals.includes(t))return!1;if(r.petals.push(t),r.petals.length===3){const l=i.visitors??(i.visitors=[]),c=gl[s.season][2];l.includes(c)||l.push(c),$t(i,n),Pt(i,"dust",3)}}else if(Number.isInteger(t)&&t>=0&&t<4)if(r.chest){if(r.echo>=5)return!1;if(r.echo=s.echo[r.echo]===t?r.echo+1:0,r.echo===5){const l=(a=i.album??(i.album={})).plumes??(a.plumes=[]);l.includes(s.season)||l.push(s.season),$t(i,n),Pt(i,"coin",35)}}else{if(r.lit===4)return!1;r.lit=s.order[r.lit]===t?r.lit+1:0}else return!1;return i.voyage=r,!0}const Zt=6,ds=32,Qu=[3,7,14,12],xi=i=>/鹿|鲸|狗/.test(i)?"ward":/狐|猫(?!头鹰)/.test(i)?"track":/鸟|雀|猫头鹰/.test(i)?"insight":"swift";function ho(i){let e=i*1987;const t=h=>(e=Math.imul(e,1664525)+1013904223>>>0,Math.floor(e/4294967296*h)),n=Array.from({length:Zt*Zt},()=>[]),s=[ds],r=new Set(s);for(;s.length;){const h=s.at(-1),g=[h-1,h+1,h-Zt,h+Zt].filter(m=>m>=0&&m<Zt*Zt&&!r.has(m)&&(Math.abs(h-m)===Zt||Math.floor(h/Zt)===Math.floor(m/Zt)));if(!g.length){s.pop();continue}const v=g[t(g.length)];n[h].push(v),n[v].push(h),r.add(v),s.push(v)}function o(h,g){const v=[h],m=new Map([[h,null]]);for(const _ of v)for(const w of n[_])m.has(w)||(m.set(w,_),v.push(w));const p=[];for(let _=g;_!=null&&_!==h;_=m.get(_))p.unshift(_);return p}const a=n.map((h,g)=>g).sort((h,g)=>o(ds,h).length-o(ds,g).length),l=a.at(-1),c=[a[9+t(5)],a[21+t(6)]],f=a.filter(h=>h!==l&&h!==ds&&!c.includes(h)&&n[h].length===1).at(-1)??a[18],u=c.map(()=>1+t(13)),d=[t(3),t(3),t(3),t(3)];return{links:n,guardian:l,locks:c,secret:f,path:o,lamps:u,strikes:d}}function ya(i,e,t=0){var s;const n=Ao(i,e);return(t?(s=n.islands)==null?void 0:s[t]:n.ruins)||{lit:[],chest:!1,won:!1}}function ju(i,e,t,n=Date.now(),s=0){var a;if(!Number.isInteger(s)||s<0||s>4||s===4&&!rr(i).every(Boolean)||_s(n).week!==e||((a=i.voyage)==null?void 0:a.week)>e)return!1;const r=Ao(i,e),o=ya(i,e,s);if(t===0||t===1){if(o.lit.includes(t))return!1;o.lit.push(t)}else if(t==="chest"){if(o.chest)return!1;o.chest=!0,$t(i,n),Pt(i,"relic",1),Pt(i,"dust",5)}else if(t==="won"){if(o.won||o.lit.length!==2)return!1;o.won=!0,$t(i,n),Pt(i,"coin",60),(i.album??(i.album={})).aegis=!0}else return!1;return o.chest&&o.won&&bf(i,s,n),s?(r.islands??(r.islands={}))[s]=o:r.ruins=o,i.voyage=r,yf(i),s===4&&o.won&&(i.saga.victory=!0),!0}function bf(i,e,t){const n=i.album??(i.album={});n.lore=!0;const s=n.chapters??(n.chapters=[]);return s.includes(e)?!1:(s.push(e),$t(i,t),Pt(i,"totem"+e,1),!0)}function eh(i){var e;return!((e=i.album)!=null&&e.lore)||i.album.chapters?!1:bf(i,0,Date.now())}const Io=[["普通","Common"],["稀有","Rare"],["史诗","Epic"],["传说","Legendary"]],wf=[["星刃","Blade"],["斗篷","Cloak"],["神器","Artifact"]],th=[["每层护盾","Shield / floor"],["每战预知","Reveals / fight"],["击敌星屑","Shards / mob"],["通关月币","Coins / clear"]],po=[["晨曦","Dawn","两件 · 护盾 +1，守护伙伴或星盾再 +1","Pair · +1 shield, +1 with Ward or defender"],["夜幕","Dusk","两件 · 首领少一轮，织夜或破阵再少一轮","Pair · −1 boss round, −1 more with Nightweaver or Breach"],["流星","Comet","两件 · 击敌获得 1 星屑，寻宝伙伴或炼金再得 2","Pair · +1 shard per mob, +2 with Scout or Alchemy"]],to=[["吞日之牙","Solar fang","首领少一轮","−1 boss round"],["虚空纺锤","Void spindle","每战预知 +1","+1 reveal per fight"],["万镜之心","Mirror heart","每层护盾 +1","+1 shield per floor"],["霜铃","Frost bell","每层护盾 +1","+1 shield per floor"],["花神冠","Bloom crown","击败精英回复 1 心","Heal 1 per elite"],["潮汐螺","Tide shell","每战预知 +1","+1 reveal per fight"],["枫火灯","Maple lamp","首领少一轮","−1 boss round"]],Ef=["winter","spring","summer","fall"],Tf=i=>(i.roll+i.q+i.lv)*(i.stat===3?5:1),xl=()=>({rev:0,seq:0,items:[],seen:[],worn:[],ore:0});function no(i,e,t=-1){const n=i.armory??(i.armory=xl());let s=(e.seed^Math.imul(e.floor,2654435761)^Math.imul(t+2,2246822519))>>>0;function r(l){return s=Math.imul(s,1664525)+1013904223>>>0,Math.floor(s/4294967296*l)}const o=r(100),a={id:++n.seq,slot:t>=0?2:r(2),set:r(3),stat:r(4),roll:1+r(2),q:t>=3?3:t>=0?2+ +(o<40):o<5?3:o<25?2:o<65?1:0,lv:0,relic:t};return t>=0&&!n.seen.includes(t)&&n.seen.push(t),n.items.unshift(a),n.ore+=t>=0?5:2,n.rev++,(e.loot??(e.loot=[])).push(a.id),a}function Af(i,e){return i.items.filter(t=>t.id!==e.id&&t.q===e.q&&t.slot!==2&&!t.lv&&!i.worn.includes(t.id))}function nh(i,e,t,n,s){const r=i.armory;if(!r||r.rev!==e)return!1;const o=r.items.find(a=>a.id===t);if(!o)return!1;if(n==="wear")r.worn[o.slot]=r.worn[o.slot]===t?null:t;else if(n==="upgrade"){const a=2*(o.lv+1);if(o.lv>=3||r.ore<a)return!1;r.ore-=a,o.lv++}else if(n==="fuse"){if(o.q>=3||!Af(r,o).some(a=>a.id===s))return!1;r.items=r.items.filter(a=>a.id!==s),o.q++}else if(n==="salvage"){if(r.worn.includes(t)||o.relic>=3||o.slot===2&&!r.items.some(a=>a.id!==t&&a.relic===o.relic))return!1;r.items=r.items.filter(a=>a.id!==t),r.ore+=o.q+1}else return!1;return r.rev++,!0}function Rf(i){var s,r;const e=i.armory||xl(),t=e.worn.map(o=>e.items.find(a=>a.id===o)).filter(Boolean),n=[0,0,0,0];for(const o of t)n[o.stat]+=Tf(o);return{bonus:n,set:po.findIndex((o,a)=>t.filter(l=>l.set===a).length>=2),relic:((s=t.find(o=>o.slot===2))==null?void 0:s.relic)??-1,trio:t.length===3&&t.every(o=>o.set===t[0].set),talent:((r=i.training)==null?void 0:r.levels.some(o=>o>0))||!1}}function Vn(i){const{bonus:e,set:t,relic:n,trio:s,talent:r}=i.gear||{bonus:[0,0,0,0],set:-1,relic:-1},o=i.party.map(xi);return{shield:e[0]+Number([2,3].includes(n))+(t===0?1+Number(o.includes("ward")||i.skills[0]>0):0)+Number(s&&r),reveal:e[1]+Number([1,5].includes(n)),shards:e[2]+(t===2?1+2*Number(o.includes("track")||i.skills[5]>0):0),coins:e[3],heal:+(n===4),cut:Number([0,6].includes(n))+(t===1?1+Number(i.party.includes("织夜")||i.skills[3]>0):0)}}function ih(i){var t;if(!i.run||!i.training||i.training.clears<10)return!1;const e=Ef.findIndex(n=>{var s;return(s=i.training.season)==null?void 0:s.startsWith(n)});return e<0||(t=i.armory)!=null&&t.seen.includes(e+3)?!1:(no(i,i.run,e+3),!0)}function Ui(i){return y(...po[i.set])+" · "+y(...to[i.relic]||wf[i.slot])+" +"+i.lv}const No=i=>y(...th[i.stat])+" +"+Tf(i),sh=["#d8efff","#79e3ff","#e6a7ff","#ffcc72"];function rh({archive:i,title:e,hint:t,button:n,go:s,state:r}){const o=i.armory||xl();function a(d="list"){r.view=d,s("armory")}const l=o.items.find(d=>d.id===r.id);function c(d,h){const g=Jt(v=>nh(v,o.rev,l.id,d,h));if(!g){t.textContent=y("存档已变化，请重新进入。","Save changed. Reopen your armory.");return}i.armory=g.armory,a(d==="salvage"?"list":"detail")}function f(d,h){const g=Math.max(1,Math.ceil(d.length/4));r.page=Math.min(r.page,g-1);for(const v of d.slice(r.page*4,r.page*4+4)){const m=n("gear"+v.id,(o.worn.includes(v.id)?"✓ ":"")+Ui(v)+" · "+y(...Io[v.q]),()=>h(v));Uo(m,v.relic>=0?v.relic:v.slot+7),m.className="gearRow",m.style.setProperty("--rarity",sh[v.q])}g>1&&(n("prev","‹ "+(r.page+1)+"/"+g,()=>{r.page=(r.page+g-1)%g,a(r.view)}),n("more",y("下页 ›","More ›"),()=>{r.page=(r.page+1)%g,a(r.view)}))}const u=y("三件同套 + 任一天赋，每层再加 1 盾。","Three matching pieces + any talent grant 1 extra shield per floor.");if(r.view==="book"){e.textContent=y("神器图鉴 ","Artifact atlas ")+o.seen.length+"/7";const d=r.index??0,[h,g,v,m]=to[d];t.textContent=y(h,g)+" · "+y(v,m)+" · "+(d<3?y("第 "+(d+1)*10+" 层起，每 30 层掉落","Every 30 floors from F"+(d+1)*10):y(["冬","春","夏","秋"][d-3]+"季累计通关 10 层","Clear 10 floors in "+["winter","spring","summer","fall"][d-3])),to.forEach(([p,_],w)=>{const M=n("artifact"+w,(o.seen.includes(w)?"✦ ":"◇ ")+y(p,_),()=>{r.index=w,a("book")});Uo(M,w),M.setAttribute("aria-pressed",w===d)}),n("pack",y("装备库","Armory"),()=>a())}else if(r.view==="fuse"&&l){e.textContent=y("合成 · 选择素材","Fuse · Choose material"),t.textContent=y("消耗一件同品质、未穿戴、未强化的武器或斗篷。保留主件属性并提升一档品质。","Consume one unworn, unenhanced non-artifact of equal rarity. Promote the base item one tier.");const d=Af(o,l);d.length||(t.textContent+=y(" 暂无可用素材。"," No eligible materials.")),f(d,h=>{r.other=h.id,a("confirm")}),n("cancel",y("取消","Cancel"),()=>a("detail"))}else if((r.view==="confirm"||r.view==="scrap")&&l){const d=r.view==="confirm",h=d?o.items.find(g=>g.id===r.other):l;e.textContent=d?Ui(l)+" → "+y(...Io[l.q+1]):y("分解获得 ","Salvage for ")+(l.q+1)+" ◆",t.textContent=y("将永久消耗 ","Permanently consume ")+Ui(h)+" · "+No(h)+" #"+h.id,n("cancel",y("取消","Cancel"),()=>a("detail")),n("confirm",y("确认消耗","Confirm"),()=>c(d?"fuse":"salvage",h.id))}else if(r.view==="detail"&&l){const d=o.worn.includes(l.id),h=2*(l.lv+1),g=o.items.find(v=>v.id===o.worn[l.slot]);e.textContent=Ui(l)+" · "+y(...Io[l.q]),Uo(e,l.relic>=0?l.relic:l.slot+7),t.textContent=No(l)+(l.relic>=0?" · "+y(...to[l.relic].slice(2)):"")+`
`+y(...po[l.set].slice(2))+`
`+u+(g&&!d?`
`+y("替换 ","Replace ")+Ui(g)+" · "+No(g):"")+`
◆ `+o.ore+y(" 锻晶 · 下一层生效"," crystals · Applies next floor"),n("wear",d?y("卸下","Remove"):y("穿戴","Equip"),()=>c("wear")),n("upgrade",l.lv===3?"MAX":y("强化 ","Enhance ")+h+" ◆",()=>c("upgrade")).disabled=l.lv===3||h>o.ore,l.q<3&&n("fuse",y("合成","Fuse"),()=>{r.page=0,a("fuse")}),!d&&(l.slot!==2||l.relic<3&&o.items.some(v=>v.id!==l.id&&v.relic===l.relic))&&n("scrap",y("分解","Salvage"),()=>a("scrap")),n("pack",y("装备库","Armory"),()=>{r.page=0,a()})}else{const d=Rf(i);e.textContent=y("装备库","Armory")+" · "+o.items.length+"　◆ "+o.ore,t.textContent=d.set>=0?y(...po[d.set].slice(2))+(d.trio?" "+u:""):y("精英掉落装备与锻晶，每十层首领掉落神器。同套两件激活效果，下一层或新局生效。","Elites drop gear and crystals. Every tenth boss drops an artifact. Match two pieces. Changes apply next floor or run."),n("book",y("神器图鉴 ","Atlas ")+o.seen.length+"/7",()=>a("book")),[y("全部","All"),...wf.map(h=>y(...h))].forEach((h,g)=>n("slot"+g,h,()=>{r.slot=g,r.page=0,a()}).setAttribute("aria-pressed",r.slot===g)),f(o.items.filter(h=>!r.slot||r.slot===h.slot+1),h=>{r.id=h.id,a("detail")}),n("backGear",y("返回","Back"),()=>s(r.back))}}const oh=["M5 3Q24 3 8 22Q13 11 5 3ZM4 7L19 4M15 12L18 14","M6 4L18 20M18 4L6 20M4 4H20M4 20H20M5 12L12 6L19 12L12 18Z","M12 21L3 10L6 4L12 7L18 4L21 10ZM3 10H21M12 7V21","M3 18Q6 15 6 10A6 6 0 0 1 18 10Q18 15 21 18ZM10 21H14M12 2V6M9 11H15M12 8V14","M3 7L8 12L12 4L16 12L21 7L18 19H6ZM6 16H18M12 11V14","M5 18Q-1 3 13 3C24 3 24 17 14 17C5 17 7 7 13 8C18 9 15 14 12 12M5 18L16 21L14 17","M5 7H19L17 18H7ZM12 2L5 7M12 2L19 7M12 18V22M12 10L14 13L12 15L10 13Z","M3 21L8 16M5 12L12 19M7 14L17 4L21 3L20 8L10 17Z","M8 4Q12 1 16 4L15 8L21 20Q12 17 3 20L9 8ZM9 8H15M12 8L10 15"];function Uo(i,e){const t="http://www.w3.org/2000/svg",n=document.createElementNS(t,"svg"),s=document.createElementNS(t,"path");n.setAttribute("viewBox","0 0 24 24"),n.setAttribute("aria-hidden","true"),s.setAttribute("d",oh[e]),n.append(s),i.prepend(n)}const ba={winter:["雪夜星环","Snow halo"],spring:["花雨星环","Petal halo"],summer:["潮光星环","Surf halo"],fall:["焰枫星环","Maple halo"]},ah=[["吞日龙","Sun eater"],["虚空织者","Void weaver"],["万镜女王","Mirror queen"]],lh=[["星井倒映出两个月亮。带走哪一枚？","Two moons in a well. Which will you take?",["满月 · 生命 +2","Full · +2 HP"],["弯月 · 星屑 +4","Crescent · +4 shards"]],["流浪铁匠愿意替你重铸一件装备。","A wandering smith offers a new tool.",["锻盾 · 护盾 +2","Shield · +2 blocks"],["铸钥 · 星钥 +1","Key · +1 skip"]],["迷路的星鲸背上藏着两份礼物。","A lost whale carries two gifts.",["鲸歌 · 洞察 +1","Song · +1 Sight"],["星贝 · 星屑 +5","Shell · +5 shards"]]],Cf=[["心露 +2","Heal 2",3],["护盾 +2","Block 2",4],["星钥 +1","Key +1",5],["洞察 +1","Sight +1",6]],Pf=[["初始生命","Starting HP"],["每层护盾","Floor shield"],["初始星屑","Starting shards"]];function ch(i,e){const t=i.training;return!t||!Pf[e]||t.levels[e]>=3||t.points<=t.levels[e]?!1:(t.points-=t.levels[e]+1,t.levels[e]++,!0)}function vs(i){const e=i.party.map(xi),t=n=>e.includes(n);return[t("ward")&&i.skills[0]>0,t("track")&&i.skills[5]>0,t("swift")&&i.skills[3]>0,t("insight")&&i.skills[2]>0,i.party.includes("织夜")&&t("ward")]}const fh=[["反震 · 击败精英回复 1 心","Rebound · Heal 1 on elite wins"],["寻金 · 击败梦魇多得 2 星屑","Prospect · +2 shards per mob"],["突袭 · 梦魇少一轮","Ambush · One less mob round"],["明镜 · 预知翻倍","Mirror · Double Sight"],["双星 · 每层多一盾","Twin stars · +1 shield per floor"]];function vi(i){const e=Math.imul(i.seed,2654435761)+Math.imul(i.floor,2246822519)>>>0;return{event:e%3,elite:i.floor%2===0?(e>>>5)%2:-1,legend:i.floor%10===0?(Math.floor(i.floor/10)-1)%3:-1,sale:(e>>>9)%4}}function uh(i,e){const{event:t,sale:n}=vi(i);if(e==="gift0"||e==="gift1"){if(i.gift)return!1;i.gift=e;const s=e==="gift1";t===0&&(s?i.shards+=4:i.hp+=2),t===1&&(s?i.skills[4]++:i.shield+=2),t===2&&(s?i.shards+=5:i.skills[2]++)}else if(/^buy[0-3]$/.test(e)){const s=Number(e.at(-1)),r=Cf[s][2]-+(s===n);if(i.shards<r||i.bought.includes(s))return!1;i.bought.push(s),i.shards-=r,s===0&&(i.hp+=2),s===1&&(i.shield+=2),s===2&&i.skills[4]++,s===3&&i.skills[2]++}else if(e==="vault"){if(!i.chest||i.vault)return!1;i.vault=!0,i.shards+=4,i.shield++}else return!1;return!0}function hh(i,e,t){var a;const{season:n,festival:s}=oi(t),r=i.training??(i.training={points:0,levels:[0,0,0]}),o=vi(e).legend>=0;if(r.points+=o?3:1,o&&(Pt(i,"relic",1),Pt(i,"coin",120)),r.season!==s&&(r.season=s,r.clears=0),r.clears++,r.clears===10){const l=(a=i.album??(i.album={})).mantles??(a.mantles=[]);l.includes(n[0])||l.push(n[0]),e.prize=n[0]}}const jl=[["星盾 · 每层多挡一次","Ward · Block one more hit per floor"],["复苏 · 恢复 3 心","Bloom · Heal 3 hearts"],["洞察 · 每战多预知一次","Sight · One more reveal per battle"],["破阵 · 守护者少一轮","Breach · One less boss round"],["星钥 · 跳过一道机关","Key · Skip one puzzle"],["炼金 · 每层多得 15 月币","Alchemy · 15 extra coins per floor"]],dh=[["焰尾蝠","Ember bat"],["棘刺灵","Thorn wisp"],["冰晶蛾","Frost moth"],["潮汐眼","Tide eye"]];function wa(i){let e=i.seed+Math.imul(i.floor,2654435761)>>>0;function t(h){return e=Math.imul(e,1664525)+1013904223>>>0,Math.floor(e/4294967296*h)}const n=ho(e),s=t(5),r=t(5),o=[t(4),t(4)],a=[t(5),t(5)];o[1]===o[0]&&(o[1]=(o[1]+1)%4);const l=[0,1,2,3,4,5].filter(h=>![0,3].includes(h)||i.skills[h]<4),c=Array.from({length:3},()=>l.splice(t(l.length),1)[0]),f=[...o,r].map((h,g)=>Array.from({length:g===2?Math.max(3,Math.min(16,4+Math.floor(i.floor/2))-Math.min(4,i.skills[3])-Vn(i).cut):Math.min(6,1+Math.ceil(i.floor/4))},(v,m)=>[t(3),(h+m+t(3))%3])),{elite:u,legend:d}=vi(i);if(u>=0&&f[u].push([t(3),1],[t(3),2]),vs(i)[2])for(const h of f.slice(0,2))h.pop();if(d>=0)for(let h=0;h<6;h++)f[2].push([t(3),(d+h)%3]);return{map:n,theme:s,boss:r,enemies:o,locks:a,draft:c,battles:f}}function Lf(i,e){i.gear=Rf(e),i.loot=[],Object.assign(i,{lit:[],defeated:[],won:!1,chest:!1,gift:null,bought:[],vault:!1,prize:null,picked:!1,shield:(i.armor||0)+Vn(i).shield+Number(vs(i)[4])+Math.min(4,i.skills[0])+Number(i.party.some(t=>xi(t)==="ward"))})}function ph(i,e,t){var s,r,o,a;if(!((s=i.saga)!=null&&s.reward)||!e.length||e.length>2||new Set(e).size!==e.length||!e.every(l=>t.includes(l)))return!1;const n={seed:Math.floor(Math.random()*2**32),floor:1,hp:5+(((r=i.training)==null?void 0:r.levels[0])||0),armor:((o=i.training)==null?void 0:o.levels[1])||0,shards:3+2*(((a=i.training)==null?void 0:a.levels[2])||0),party:e,skills:[0,0,0,0,0,0],rev:0};return Lf(n,i),i.run=n,!0}function mh(i,e,t){const n=i.run;if(!n||n.seed!==e.seed||n.rev!==e.rev||!n.hp)return!1;if(n.bought??(n.bought=[]),n.shards??(n.shards=3),n.won){if(t!=="next")return!1;n.floor++,Lf(n,i)}else if(n.picked){if(t==="hit")n.shield?n.shield--:n.hp--;else if(t==="chest"){if(n.chest)return!1;n.chest=!0,n.hp++,$t(i,Date.now()),Pt(i,"dust",5)}else if(t==="mob0"||t==="mob1"){const s=Number(t.at(-1));if(n.defeated.includes(s))return!1;n.defeated.push(s);const r=vi(n).elite===s;r&&(no(i,n),n.hp+=Vn(n).heal),n.shards+=Vn(n).shards+(r?5:2)+(vs(n)[1]?2:0),r&&vs(n)[0]&&n.hp++}else if([0,1,"skip0","skip1"].includes(t)){const s=Number(String(t).at(-1));if(!n.defeated.includes(s)||n.lit.includes(s))return!1;if(typeof t=="string"){if(!n.skills[4])return!1;n.skills[4]--}n.lit.push(s)}else if(t==="won"){if(n.lit.length!==2)return!1;n.won=!0,$t(i,Date.now()),hh(i,n,Date.now());const s=vi(n).legend;s>=0&&no(i,n,s),n.prize&&no(i,n,3+Ef.indexOf(n.prize)),Pt(i,"coin",30+Vn(n).coins+15*n.skills[5]),Pt(i,"dust",5),n.floor%3===0&&Pt(i,"relic",1),i.depth=Math.max(i.depth||0,n.floor),i.depth>=3&&((i.album??(i.album={})).eclipse=!0),i.depth>=5&&(i.saga.ascended=!0)}else if(!uh(n,t))return!1}else{if(!wa(n).draft.includes(t))return!1;const s=Vn(n).shield;n.skills[t]++,n.shield+=Vn(n).shield-s,n.picked=!0,t===1&&(n.hp+=3),t===0&&n.shield++}return n.rev++,!0}function gh({title:i,hint:e,button:t,mode:n,archive:s,roster:r,selected:o,go:a,swap:l,save:c,r:f,plan:u}){const d=s.run,h=()=>l(0,!1),g=()=>l(0,"endless"),v=y("最高通关 ","Best clear ")+(s.depth||0),{season:m,festival:p}=oi(Date.now()),_=s.training||{points:0,levels:[0,0,0]},w=_.season===p?_.clears:0,M=y(m[1],m[2])+" · "+Math.min(w,10)+"/10 "+y(...ba[m[0]]);if(n==="talents")i.textContent=y("永久天赋 · ","Talents · ")+_.points+y(" 点"," points"),e.textContent=y("新挑战生效。每级消耗 1 / 2 / 3 点。赛季累计通关 10 层得外观和限定神器。","Applies to new runs. Levels cost 1 / 2 / 3 points. Clear 10 floors this season for a look and artifact. ")+M,Pf.forEach(([b,S],x)=>t("train"+x,y(b,S)+" +"+_.levels[x]*(x===2?2:1)+" → "+(_.levels[x]===3?y("已满","MAX"):(x===2?2:1)*(_.levels[x]+1)),()=>{const T=Jt(D=>ch(D,x));T&&(s.training=T.training,a("talents"))}).disabled=_.levels[x]>=3||_.points<=_.levels[x]),t("tower",y("返回","Back"),()=>a("tower"));else if(n==="fortune"){const[b,S,...x]=lh[vi(f).event];i.textContent=y("星途奇遇","Crossroads"),e.textContent=y(b,S),x.forEach((T,D)=>t("gift"+D,y(...T),()=>{c("gift"+D)&&a("")}))}else if(n==="vault")i.textContent=y("隐室 · 星砂宝库","Hidden vault"),e.textContent=f.vault?y("宝库已开启。","Vault claimed."):y("星门背后藏着古老的防护符。","An ancient ward glows behind the gate."),f.vault||t("claimVault",y("领取 4 星屑和 1 盾","Take 4 shards + 1 shield"),()=>{c("vault")&&a("vault")}),t("shop",y("神秘商店","Mystery shop"),()=>a("shop"));else if(n==="shop")i.textContent=y("神秘商店 · 星屑 ","Mystery shop · Shards ")+(f.shards??3),e.textContent=y("每种商品每层限购一次。★ 本层特价","One of each per floor. ★ Floor deal"),Cf.forEach(([b,S,x],T)=>{var U;const D=T===vi(f).sale,E=x-Number(D),N=(U=f.bought)==null?void 0:U.includes(T);t("buy"+T,(D?"★ ":"")+y(b,S)+" · "+(N?y("售罄","Sold"):E+" ✦"),()=>{c("buy"+T)&&a("shop")}).disabled=N||(f.shards??3)<E});else if(n==="tower")i.textContent=y("无尽梦境","Endless dreams")+" · "+v,e.textContent=y("两名伙伴同行。每层击退两只梦魇、解机关、挑战守护者。第三层解锁蚀月羽冠，第五层织夜进化。","Bring up to two friends. Defeat two nightmares, solve seals and face a keeper. Floor 3 grants the Eclipse crest. Nightweaver evolves on floor 5."),e.textContent+=" "+M,t("talents",y("永久天赋 ","Talents ")+_.points,()=>a("talents")),d!=null&&d.hp&&t("resumeRun",y("续玩 · 第 ","Resume · F")+d.floor+" ♥"+d.hp,g),t("party",y("新挑战","New run"),()=>a("party"));else if(n==="party"){i.textContent=y("选择伙伴 ","Choose party ")+o.length+"/2",e.textContent=d!=null&&d.hp?y("开始新挑战会替换当前挑战进度，保留纪录与奖励。","Starting replaces this run. Records and rewards stay."):y("选择一至两名伙伴。每层选一次强化。","Select one or two friends. Draft one perk per floor."),e.textContent+=y(" 鹿配星盾、狐配炼金、疾行配破阵、洞察伙伴配洞察。织夜与守护伙伴每层多一盾。"," Pair Ward with deer, Alchemy with foxes, Breach with Dash and Sight with Insight. Nightweaver + a defender adds a shield.");for(const[b,S]of r.entries())t("ally"+b,(o.includes(S)?"✓ ":"")+Mt(S),()=>{const x=o.indexOf(S);x>=0?o.splice(x,1):(o.length===2&&o.shift(),o.push(S)),a("party")});t("startRun",y("开始挑战","Begin run"),()=>{Jt(b=>ph(b,o,r))?g():e.textContent=y("存档失败，请重试","Could not save. Retry.")}).disabled=!o.length}else if(n==="draft"){i.textContent=y("第 ","Floor ")+f.floor+y(" 层 · 选择强化"," · Pick a perk")+" ♥"+f.hp,e.textContent=y("本局持续生效。护盾强化上限 4，破阵上限 4。","Run perks persist. Ward and Breach cap at 4.");for(const b of u.draft)t("perk"+b,y(...jl[b]),()=>{c(b)&&a("fortune")})}else if(n==="lost")i.textContent=y("梦醒 · 第 ","Awake · Floor ")+f.floor+" · "+v,e.textContent=y("本局结束，已获得的奖励保留。","Run over. Your earned rewards are safe."),t("retry",y("重新组队","New party"),()=>a("party")),t("leaveRun",y("返回主线","Back to saga"),h);else if(n==="cleared"){i.textContent=y("通关 · 第 ","Cleared · Floor ")+f.floor+" · "+v,e.textContent="✦ "+(30+Vn(f).coins+15*f.skills[5])+y(" 月币 · 5 星砂"," coins · 5 dust")+(f.floor%3===0?y(" · 古钥匙"," · Ancient key"):"")+(f.floor===3?y(" · 蚀月羽冠已解锁，前往收藏册穿戴。"," · Eclipse crest unlocked in Companions."):"")+(f.floor===5?y(" · 织夜进化为星翼形态，每战额外预知一次。"," · Nightweaver evolved into Starwing. One extra reveal per fight."):""),e.textContent+=(f.floor%10===0?y(" · 传说奖励 +120 月币、古钥匙、3 天赋点"," · Legendary bonus +120 coins, key, 3 talent points"):y(" · 天赋点 +1"," · Talent +1"))+" · "+(f.prize?y("解锁 ","Unlocked ")+y(...ba[f.prize]):M);const b=(f.loot||[]).map(S=>{var x;return(x=s.armory)==null?void 0:x.items.find(T=>T.id===S)}).filter(Boolean);b.length&&(e.textContent+=y(" · 本层掉落 "," · Loot ")+b.map(Ui).join(" / ")),t("nextFloor",y("下一层","Next floor"),()=>{c("next")&&g()}),t("leaveRun",y("稍后继续","Save & exit"),h)}else{i.textContent=f.party.map(x=>Mt(x)).join(" × ")+" · "+v,e.textContent="♥ "+f.hp+" · ♢ "+f.shield+`
`+f.skills.map((x,T)=>x?y(...jl[T]).split(" · ")[0]+" ×"+x:"").filter(Boolean).join(" · "),e.textContent+=" · "+vs(f).map((x,T)=>x?y(...fh[T]):"").filter(Boolean).join(" · ");const b=Vn(f),S=[["护盾","Shield",b.shield],["预知","Sight",b.reveal],["星屑","Shards",b.shards],["月币","Coins",b.coins],["首领减轮","Rounds off",b.cut],["精英回复","Elite heal",b.heal]].filter(x=>x[2]).map(([x,T,D])=>y(x,T)+" +"+D);S.length&&(e.textContent+=y(" · 本层装备 "," · Active gear ")+S.join(" / ")),t("shop",y("神秘商店","Mystery shop"),()=>a("shop")),f.gift||t("fortune",y("奇遇","Encounter"),()=>a("fortune")),t("leaveRun",y("保存并返回","Save & exit"),h)}}const Df=i=>[0,1,2,3].every(e=>{var t;return(t=i==null?void 0:i.endings)==null?void 0:t.includes(e)}),Ni=i=>{var e,t;return((t=(e=i.saga)==null?void 0:e.night)==null?void 0:t.rooms.filter(n=>n.won).length)||0};function xh(i){const e=i.saga;if(!(e!=null&&e.reward)||e.night)return!1;const t=[0,1,2,3,4];for(let n=4;n>0;n--){const s=Math.floor(Math.random()*(n+1));[t[n],t[s]]=[t[s],t[n]]}return e.night={seed:Math.floor(Math.random()*1e8),rooms:t.map(n=>({event:n,lit:[],won:!1,chest:!1}))},!0}function _h(i,e){const t=ho(i+e*3571);return t.strikes.push(...ho(i+e*3571+1).strikes.slice(0,e===4?4:2)),t}const vh=(i,e)=>(i.event+e+(e%2?1:0)+Math.floor(e/3))%3;function Mh(i,e,t){var s,r;const n=(r=(s=i.saga)==null?void 0:s.night)==null?void 0:r.rooms[e];if(!n||e>Ni(i))return!1;if(t===0||t===1){if(n.lit.includes(t))return!1;n.lit.push(t)}else if(t==="chest"){if(n.chest)return!1;n.chest=!0,$t(i,Date.now()),Pt(i,"dust",15)}else if(t==="listen"||t==="guard"){if(n.choice||n.lit.length!==2)return!1;n.choice=t}else if(t==="won"){if(!n.choice||n.won||n.lit.length!==2)return!1;n.won=!0,$t(i,Date.now()),Pt(i,"coin",100),e===4&&Pt(i,"totem5",1)}else return!1;return!0}function Sh(i){var e;return!((e=i.saga)!=null&&e.victory)||!Df(i.saga)||i.saga.dawn?!1:($t(i,Date.now()),Pt(i,"totem6",1),i.saga.dawn=!0,!0)}const yh=[["无声的钟","Silent bell","钟摆停在你出生前一刻。","The pendulum stopped just before your birth.","钟里藏着你第一次笑的声音。","Inside the bell you hear your very first laugh."],["逆流来信","Letter upstream","一封湿透的信逆流而上，收件人是织夜。","A sodden letter floats upstream to Nightweaver.","信上只有一行：这次，换我等你回家。","One line remains. “My turn to wait for you at home.”"],["睡着的树","Sleeping tree","树在梦里轻声喊你的名字。","A tree whispers your name in its sleep.","树根缠着一枚旧路标，箭头指向你的枕边。","Roots cradle a signpost pointing to your pillow."],["雪中足迹","Snow prints","身后的脚印比你们多一双。","An extra trail of footsteps follows you.","是年幼的织夜。它一直害怕独自醒来。","A younger Nightweaver was afraid to wake alone."],["掉色的星","Fading star","星星的光从织夜指尖漏下。","Starlight slips through Nightweaver’s fingers.","每一束光都是一个醒来后仍记得它的人。","Each ray belongs to someone who remembered it after waking."]];/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const _l="188",bh=0,ec=1,wh=2,Qs=1,Eh=2,Ks=3,Oi=0,fn=1,Pn=2,ps=0,js=1,or=2,tc=3,nc=4,Th=5,us=100,Ah=101,Rh=102,Ch=103,Ph=104,Lh=200,Dh=201,Ih=202,Nh=203,If=204,Nf=205,Uh=206,Fh=207,Oh=208,Bh=209,kh=210,zh=211,Gh=212,Hh=213,Vh=214,Ea=0,Ta=1,Aa=2,ar=3,Ra=4,Ca=5,Pa=6,La=7,vl=0,Wh=1,Xh=2,si=0,Uf=1,Ff=2,Of=3,Bf=4,kf=5,zf=6,Gf=7,Hf=300,Mi=301,Bi=302,io=303,so=304,Da=1e3,ii=1001,Ia=1002,Ft=1003,Fo=1004,ic=1005,hn=1006,qh=1007,Ms=1008,gn=1009,Vf=1010,Wf=1011,lr=1012,Ml=1013,qn=1014,xn=1015,Yn=1016,Sl=1017,yl=1018,Ss=1020,Xf=35902,qf=35899,Yf=1021,Kf=1022,Xn=1023,ai=1026,ei=1027,bl=1028,wl=1029,ki=1030,El=1031,Tl=1033,ro=33776,oo=33777,ao=33778,lo=33779,Na=35840,Ua=35841,Fa=35842,Oa=35843,Ba=36196,ka=37492,za=37496,Ga=37488,Ha=37489,mo=37490,Va=37491,Wa=37808,Xa=37809,qa=37810,Ya=37811,Ka=37812,Za=37813,Ja=37814,$a=37815,Qa=37816,ja=37817,el=37818,tl=37819,nl=37820,il=37821,sl=36492,rl=36494,ol=36495,al=36283,ll=36284,go=36285,cl=36286,Yh=3200,xo=0,Kh=1,_i="",mn="srgb",_o="srgb-linear",vo="linear",Rt="srgb",Oo=7680,Zh=519,Jh=512,$h=513,Qh=514,Zf=515,jh=516,ed=517,Jf=518,$f=519,Qf=35044,sc="300 es",Ln=2e3,cr=2001;function td(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function fr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function nd(){const i=fr("canvas");return i.style.display="block",i}const rc={};function Mo(...i){const e="THREE."+i.shift();console.log(e,...i)}function jf(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function lt(...i){i=jf(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function wt(...i){i=jf(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Dn(...i){const e=i.join(" ");e in rc||(rc[e]=!0,lt(...i))}function id(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const sd={[Ea]:Ea,[Aa]:Pa,[Ra]:Ra,[ar]:Ca,[Ta]:Ta,[Pa]:Aa,[La]:La,[Ca]:ar};class zi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let oc=1234567;const er=Math.PI/180,ur=180/Math.PI;function yi(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]+"-"+tn[e&255]+tn[e>>8&255]+"-"+tn[e>>16&15|64]+tn[e>>24&255]+"-"+tn[t&63|128]+tn[t>>8&255]+"-"+tn[t>>16&255]+tn[t>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function dt(i,e,t){return Math.max(e,Math.min(t,i))}function Al(i,e){return(i%e+e)%e}function rd(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function od(i,e,t){return i!==e?(t-i)/(e-i):0}function tr(i,e,t){return(1-t)*i+t*e}function ad(i,e,t,n){return tr(i,e,1-Math.exp(-t*n))}function ld(i,e=1){return e-Math.abs(Al(i,e*2)-e)}function cd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function fd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function ud(i,e){return i+Math.floor(Math.random()*(e-i+1))}function hd(i,e){return i+Math.random()*(e-i)}function dd(i){return i*(.5-Math.random())}function pd(i){i!==void 0&&(oc=i);let e=oc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function md(i){return i*er}function gd(i){return i*ur}function xd(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function _d(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function So(i){return Math.pow(2,Math.floor(Math.log2(i)))}function vd(i,e,t,n,s){const r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),f=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),h=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*f,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*f,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*f,a*c);break;case"XZX":i.set(a*f,l*g,l*h,a*c);break;case"YXY":i.set(l*h,a*f,l*g,a*c);break;case"ZYZ":i.set(l*g,l*h,a*f,a*c);break;default:lt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ro(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Rl(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;const t=Ro(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Cl(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;const t=Ro(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const ys={DEG2RAD:er,RAD2DEG:ur,generateUUID:yi,clamp:dt,euclideanModulo:Al,mapLinear:rd,inverseLerp:od,lerp:tr,damp:ad,pingpong:ld,smoothstep:cd,smootherstep:fd,randInt:ud,randFloat:hd,randFloatSpread:dd,seededRandom:pd,degToRad:md,radToDeg:gd,isPowerOfTwo:xd,ceilPowerOfTwo:_d,floorPowerOfTwo:So,setQuaternionFromProperEuler:vd,normalize:Cl,denormalize:Rl},Yl=class Yl{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Yl.prototype.isVector2=!0;let Ve=Yl;class Cs{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],f=n[s+2],u=n[s+3],d=r[o+0],h=r[o+1],g=r[o+2],v=r[o+3];if(u!==v||l!==d||c!==h||f!==g){let m=l*d+c*h+f*g+u*v;m<0&&(d=-d,h=-h,g=-g,v=-v,m=-m);let p=1-a;if(m<.9995){const _=Math.acos(m),w=Math.sin(_);p=Math.sin(p*_)/w,a=Math.sin(a*_)/w,l=l*p+d*a,c=c*p+h*a,f=f*p+g*a,u=u*p+v*a}else{l=l*p+d*a,c=c*p+h*a,f=f*p+g*a,u=u*p+v*a;const _=1/Math.sqrt(l*l+c*c+f*f+u*u);l*=_,c*=_,f*=_,u*=_}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],f=n[s+3],u=r[o],d=r[o+1],h=r[o+2],g=r[o+3];return e[t]=a*g+f*u+l*h-c*d,e[t+1]=l*g+f*d+c*u-a*h,e[t+2]=c*g+f*h+a*d-l*u,e[t+3]=f*g-a*u-l*d-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),f=a(s/2),u=a(r/2),d=l(n/2),h=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*f*u+c*h*g,this._y=c*h*u-d*f*g,this._z=c*f*g+d*h*u,this._w=c*f*u-d*h*g;break;case"YXZ":this._x=d*f*u+c*h*g,this._y=c*h*u-d*f*g,this._z=c*f*g-d*h*u,this._w=c*f*u+d*h*g;break;case"ZXY":this._x=d*f*u-c*h*g,this._y=c*h*u+d*f*g,this._z=c*f*g+d*h*u,this._w=c*f*u-d*h*g;break;case"ZYX":this._x=d*f*u-c*h*g,this._y=c*h*u+d*f*g,this._z=c*f*g-d*h*u,this._w=c*f*u+d*h*g;break;case"YZX":this._x=d*f*u+c*h*g,this._y=c*h*u+d*f*g,this._z=c*f*g-d*h*u,this._w=c*f*u-d*h*g;break;case"XZY":this._x=d*f*u-c*h*g,this._y=c*h*u-d*f*g,this._z=c*f*g+d*h*u,this._w=c*f*u+d*h*g;break;default:lt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],f=t[6],u=t[10],d=n+a+u;if(d>0){const h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(f-l)*h,this._y=(r-c)*h,this._z=(o-s)*h}else if(n>a&&n>u){const h=2*Math.sqrt(1+n-a-u);this._w=(f-l)/h,this._x=.25*h,this._y=(s+o)/h,this._z=(r+c)/h}else if(a>u){const h=2*Math.sqrt(1+a-n-u);this._w=(r-c)/h,this._x=(s+o)/h,this._y=.25*h,this._z=(l+f)/h}else{const h=2*Math.sqrt(1+u-n-a);this._w=(o-s)/h,this._x=(r+c)/h,this._y=(l+f)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,f=t._w;return this._x=n*f+o*a+s*c-r*l,this._y=s*f+o*l+r*a-n*c,this._z=r*f+o*c+n*l-s*a,this._w=o*f-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){const c=Math.acos(a),f=Math.sin(c);l=Math.sin(l*c)/f,t=Math.sin(t*c)/f,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Kl=class Kl{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ac.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ac.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),f=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*f,this.y=n+l*f+a*c-r*u,this.z=s+l*u+r*f-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Bo.copy(this).projectOnVector(e),this.sub(Bo)}reflect(e){return this.sub(Bo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Kl.prototype.isVector3=!0;let Z=Kl;const Bo=new Z,ac=new Cs,Zl=class Zl{constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){const f=this.elements;return f[0]=e,f[1]=s,f[2]=a,f[3]=t,f[4]=r,f[5]=l,f[6]=n,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],f=n[4],u=n[7],d=n[2],h=n[5],g=n[8],v=s[0],m=s[3],p=s[6],_=s[1],w=s[4],M=s[7],b=s[2],S=s[5],x=s[8];return r[0]=o*v+a*_+l*b,r[3]=o*m+a*w+l*S,r[6]=o*p+a*M+l*x,r[1]=c*v+f*_+u*b,r[4]=c*m+f*w+u*S,r[7]=c*p+f*M+u*x,r[2]=d*v+h*_+g*b,r[5]=d*m+h*w+g*S,r[8]=d*p+h*M+g*x,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8];return t*o*f-t*a*c-n*r*f+n*a*l+s*r*c-s*o*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],u=f*o-a*c,d=a*l-f*r,h=c*r-o*l,g=t*u+n*d+s*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=u*v,e[1]=(s*c-f*n)*v,e[2]=(a*n-s*o)*v,e[3]=d*v,e[4]=(f*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=h*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Dn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ko.makeScale(e,t)),this}rotate(e){return Dn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ko.makeRotation(-e)),this}translate(e,t){return Dn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ko.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Zl.prototype.isMatrix3=!0;let ut=Zl;const ko=new ut,lc=new ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cc=new ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Md(){const i={enabled:!0,workingColorSpace:_o,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Rt&&(s.r=ri(s.r),s.g=ri(s.g),s.b=ri(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Rt&&(s.r=ms(s.r),s.g=ms(s.g),s.b=ms(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_i?vo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[_o]:{primaries:e,whitePoint:n,transfer:vo,toXYZ:lc,fromXYZ:cc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:mn},outputColorSpaceConfig:{drawingBufferColorSpace:mn}},[mn]:{primaries:e,whitePoint:n,transfer:Rt,toXYZ:lc,fromXYZ:cc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:mn}}}),i}const St=Md();function ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ms(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let qi;class Sd{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{qi===void 0&&(qi=fr("canvas")),qi.width=e.width,qi.height=e.height;const s=qi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=qi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=fr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ri(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ri(t[n]/255)*255):t[n]=ri(t[n]);return{data:t,width:e.width,height:e.height}}else return lt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let yd=0;class Pl{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=yi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(zo(s[o].image)):r.push(zo(s[o]))}else r=zo(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function zo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Sd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(lt("Texture: Unable to serialize Texture."),{})}let bd=0;const Go=new Z;class Qt extends zi{constructor(e=Qt.DEFAULT_IMAGE,t=Qt.DEFAULT_MAPPING,n=ii,s=ii,r=hn,o=Ms,a=Xn,l=gn,c=Qt.DEFAULT_ANISOTROPY,f=_i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=yi(),this.name="",this.source=new Pl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ve(0,0),this.repeat=new Ve(1,1),this.center=new Ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ut,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Go).x}get height(){return this.source.getSize(Go).y}get depth(){return this.source.getSize(Go).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){lt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){lt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Hf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Da:e.x=e.x-Math.floor(e.x);break;case ii:e.x=e.x<0?0:1;break;case Ia:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Da:e.y=e.y-Math.floor(e.y);break;case ii:e.y=e.y<0?0:1;break;case Ia:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Qt.DEFAULT_IMAGE=null;Qt.DEFAULT_MAPPING=Hf;Qt.DEFAULT_ANISOTROPY=1;const Jl=class Jl{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=dt(e.w,-1,1);this.w=2*Math.acos(t);const n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],f=l[4],u=l[8],d=l[1],h=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(f-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(f+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+h+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const w=(c+1)/2,M=(h+1)/2,b=(p+1)/2,S=(f+d)/4,x=(u+v)/4,T=(g+m)/4;return w>M&&w>b?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=S/n,r=x/n):M>b?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=S/s,r=T/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=x/r,s=T/r),this.set(n,s,r,t),this}let _=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-f)*(d-f));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-v)/_,this.z=(d-f)/_,this.w=Math.acos((c+h+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Jl.prototype.isVector4=!0;let Dt=Jl;class wd extends zi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Dt(0,0,e,t),this.scissorTest=!1,this.viewport=new Dt(0,0,e,t),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Qt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:hn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){const a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Pl(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class In extends wd{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class eu extends Qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ed extends Qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const To=class To{constructor(e,t,n,s,r,o,a,l,c,f,u,d,h,g,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,f,u,d,h,g,v,m)}set(e,t,n,s,r,o,a,l,c,f,u,d,h,g,v,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=f,p[10]=u,p[14]=d,p[3]=h,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new To().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/Yi.setFromMatrixColumn(e,0).length(),r=1/Yi.setFromMatrixColumn(e,1).length(),o=1/Yi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const d=o*f,h=o*u,g=a*f,v=a*u;t[0]=l*f,t[4]=-l*u,t[8]=c,t[1]=h+g*c,t[5]=d-v*c,t[9]=-a*l,t[2]=v-d*c,t[6]=g+h*c,t[10]=o*l}else if(e.order==="YXZ"){const d=l*f,h=l*u,g=c*f,v=c*u;t[0]=d+v*a,t[4]=g*a-h,t[8]=o*c,t[1]=o*u,t[5]=o*f,t[9]=-a,t[2]=h*a-g,t[6]=v+d*a,t[10]=o*l}else if(e.order==="ZXY"){const d=l*f,h=l*u,g=c*f,v=c*u;t[0]=d-v*a,t[4]=-o*u,t[8]=g+h*a,t[1]=h+g*a,t[5]=o*f,t[9]=v-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const d=o*f,h=o*u,g=a*f,v=a*u;t[0]=l*f,t[4]=g*c-h,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=h*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const d=o*l,h=o*c,g=a*l,v=a*c;t[0]=l*f,t[4]=v-d*u,t[8]=g*u+h,t[1]=u,t[5]=o*f,t[9]=-a*f,t[2]=-c*f,t[6]=h*u+g,t[10]=d-v*u}else if(e.order==="XZY"){const d=o*l,h=o*c,g=a*l,v=a*c;t[0]=l*f,t[4]=-u,t[8]=c*f,t[1]=d*u+v,t[5]=o*f,t[9]=h*u-g,t[2]=g*u-h,t[6]=a*f,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Td,e,Ad)}lookAt(e,t,n){const s=this.elements;return dn.subVectors(e,t),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),di.crossVectors(n,dn),di.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),di.crossVectors(n,dn)),di.normalize(),Mr.crossVectors(dn,di),s[0]=di.x,s[4]=Mr.x,s[8]=dn.x,s[1]=di.y,s[5]=Mr.y,s[9]=dn.y,s[2]=di.z,s[6]=Mr.z,s[10]=dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],f=n[1],u=n[5],d=n[9],h=n[13],g=n[2],v=n[6],m=n[10],p=n[14],_=n[3],w=n[7],M=n[11],b=n[15],S=s[0],x=s[4],T=s[8],D=s[12],E=s[1],N=s[5],U=s[9],R=s[13],H=s[2],G=s[6],k=s[10],O=s[14],W=s[3],P=s[7],$=s[11],de=s[15];return r[0]=o*S+a*E+l*H+c*W,r[4]=o*x+a*N+l*G+c*P,r[8]=o*T+a*U+l*k+c*$,r[12]=o*D+a*R+l*O+c*de,r[1]=f*S+u*E+d*H+h*W,r[5]=f*x+u*N+d*G+h*P,r[9]=f*T+u*U+d*k+h*$,r[13]=f*D+u*R+d*O+h*de,r[2]=g*S+v*E+m*H+p*W,r[6]=g*x+v*N+m*G+p*P,r[10]=g*T+v*U+m*k+p*$,r[14]=g*D+v*R+m*O+p*de,r[3]=_*S+w*E+M*H+b*W,r[7]=_*x+w*N+M*G+b*P,r[11]=_*T+w*U+M*k+b*$,r[15]=_*D+w*R+M*O+b*de,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],f=e[2],u=e[6],d=e[10],h=e[14],g=e[3],v=e[7],m=e[11],p=e[15],_=l*h-c*d,w=a*h-c*u,M=a*d-l*u,b=o*h-c*f,S=o*d-l*f,x=o*u-a*f;return t*(v*_-m*w+p*M)-n*(g*_-m*b+p*S)+s*(g*w-v*b+p*x)-r*(g*M-v*S+m*x)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],f=e[10];return t*(o*f-a*c)-n*(r*f-a*l)+s*(r*c-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],u=e[9],d=e[10],h=e[11],g=e[12],v=e[13],m=e[14],p=e[15],_=t*a-n*o,w=t*l-s*o,M=t*c-r*o,b=n*l-s*a,S=n*c-r*a,x=s*c-r*l,T=f*v-u*g,D=f*m-d*g,E=f*p-h*g,N=u*m-d*v,U=u*p-h*v,R=d*p-h*m,H=_*R-w*U+M*N+b*E-S*D+x*T;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const G=1/H;return e[0]=(a*R-l*U+c*N)*G,e[1]=(s*U-n*R-r*N)*G,e[2]=(v*x-m*S+p*b)*G,e[3]=(d*S-u*x-h*b)*G,e[4]=(l*E-o*R-c*D)*G,e[5]=(t*R-s*E+r*D)*G,e[6]=(m*M-g*x-p*w)*G,e[7]=(f*x-d*M+h*w)*G,e[8]=(o*U-a*E+c*T)*G,e[9]=(n*E-t*U-r*T)*G,e[10]=(g*S-v*M+p*_)*G,e[11]=(u*M-f*S-h*_)*G,e[12]=(a*D-o*N-l*T)*G,e[13]=(t*N-n*D+s*T)*G,e[14]=(v*w-g*b-m*_)*G,e[15]=(f*b-u*w+d*_)*G,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,f=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,f*a+n,f*l-s*o,0,c*l-s*a,f*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,f=o+o,u=a+a,d=r*c,h=r*f,g=r*u,v=o*f,m=o*u,p=a*u,_=l*c,w=l*f,M=l*u,b=n.x,S=n.y,x=n.z;return s[0]=(1-(v+p))*b,s[1]=(h+M)*b,s[2]=(g-w)*b,s[3]=0,s[4]=(h-M)*S,s[5]=(1-(d+p))*S,s[6]=(m+_)*S,s[7]=0,s[8]=(g+w)*x,s[9]=(m-_)*x,s[10]=(1-(d+v))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Yi.set(s[0],s[1],s[2]).length();const a=Yi.set(s[4],s[5],s[6]).length(),l=Yi.set(s[8],s[9],s[10]).length();r<0&&(o=-o),En.copy(this);const c=1/o,f=1/a,u=1/l;return En.elements[0]*=c,En.elements[1]*=c,En.elements[2]*=c,En.elements[4]*=f,En.elements[5]*=f,En.elements[6]*=f,En.elements[8]*=u,En.elements[9]*=u,En.elements[10]*=u,t.setFromRotationMatrix(En),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=Ln,l=!1){const c=this.elements,f=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),h=(n+s)/(n-s);let g,v;if(l)g=r/(o-r),v=o*r/(o-r);else if(a===Ln)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===cr)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Ln,l=!1){const c=this.elements,f=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),h=-(n+s)/(n-s);let g,v;if(l)g=1/(o-r),v=o/(o-r);else if(a===Ln)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===cr)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};To.prototype.isMatrix4=!0;let Et=To;const Yi=new Z,En=new Et,Td=new Z(0,0,0),Ad=new Z(1,1,1),di=new Z,Mr=new Z,dn=new Z,fc=new Et,uc=new Cs;class li{constructor(e=0,t=0,n=0,s=li.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],f=s[9],u=s[2],d=s[6],h=s[10];switch(t){case"XYZ":this._y=Math.asin(dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,h),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(dt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,h),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-dt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,h),this._y=0);break;default:lt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return fc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return uc.setFromEuler(this),this.setFromQuaternion(uc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}li.DEFAULT_ORDER="XYZ";class Ll{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Rd=0;const hc=new Z,Ki=new Cs,Kn=new Et,Sr=new Z,Us=new Z,Cd=new Z,Pd=new Cs,dc=new Z(1,0,0),pc=new Z(0,1,0),mc=new Z(0,0,1),gc={type:"added"},Ld={type:"removed"},Zi={type:"childadded",child:null},Ho={type:"childremoved",child:null};let Vo=!0,Wo=!0;class jt extends zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=jt.DEFAULT_UP.clone();const e=new Z,t=new li,n=new Cs,s=new Z(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Et},normalMatrix:{value:new ut}}),this.matrix=new Et,this.matrixWorld=new Et,this.matrixAutoUpdate=Vo,this.matrixWorldAutoUpdate=Wo,this.matrixWorldNeedsUpdate=!1,this.layers=new Ll,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ki.setFromAxisAngle(e,t),this.quaternion.multiply(Ki),this}rotateOnWorldAxis(e,t){return Ki.setFromAxisAngle(e,t),this.quaternion.premultiply(Ki),this}rotateX(e){return this.rotateOnAxis(dc,e)}rotateY(e){return this.rotateOnAxis(pc,e)}rotateZ(e){return this.rotateOnAxis(mc,e)}translateOnAxis(e,t){return hc.copy(e).applyQuaternion(this.quaternion),this.position.add(hc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(dc,e)}translateY(e){return this.translateOnAxis(pc,e)}translateZ(e){return this.translateOnAxis(mc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Kn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Sr.copy(e):Sr.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Kn.lookAt(Us,Sr,this.up):Kn.lookAt(Sr,Us,this.up),this.quaternion.setFromRotationMatrix(Kn),s&&(Kn.extractRotation(s.matrixWorld),Ki.setFromRotationMatrix(Kn),this.quaternion.premultiply(Ki.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(wt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gc),Zi.child=e,this.dispatchEvent(Zi),Zi.child=null):wt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ld),Ho.child=e,this.dispatchEvent(Ho),Ho.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Kn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Kn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Kn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gc),Zi.child=e,this.dispatchEvent(Zi),Zi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,e,Cd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,Pd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),f=o(e.images),u=o(e.shapes),d=o(e.skeletons),h=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),h.length>0&&(n.animations=h),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const l=[];for(const c in a){const f=a[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Dn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Vo}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Dn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Vo=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Dn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Wo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Dn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Wo=e}}jt.DEFAULT_UP=new Z(0,1,0);class It extends jt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Dd={type:"move"};class Xo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new It,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new It,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new It,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const f=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=f.position.distanceTo(u.position),h=.02,g=.005;c.inputState.pinching&&d>h+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=h-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Dd)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new It;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const tu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Tn={h:0,s:0,l:0},Ri={h:0,s:0,l:0};function qo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class nt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,St.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=St.workingColorSpace){return this.r=e,this.g=t,this.b=n,St.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=St.workingColorSpace){if(e=Al(e,1),t=dt(t,0,1),n=dt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=qo(o,r,e+1/3),this.g=qo(o,r,e),this.b=qo(o,r,e-1/3)}return St.colorSpaceToWorking(this,s),this}setStyle(e,t=mn){function n(r){r!==void 0&&parseFloat(r)<1&&lt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:lt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);lt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mn){const n=tu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):lt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ri(e.r),this.g=ri(e.g),this.b=ri(e.b),this}copyLinearToSRGB(e){return this.r=ms(e.r),this.g=ms(e.g),this.b=ms(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mn){return St.workingToColorSpace(nn.copy(this),e),Math.round(dt(nn.r*255,0,255))*65536+Math.round(dt(nn.g*255,0,255))*256+Math.round(dt(nn.b*255,0,255))}getHexString(e=mn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=St.workingColorSpace){St.workingToColorSpace(nn.copy(this),t);const n=nn.r,s=nn.g,r=nn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const f=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=f<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=St.workingColorSpace){return St.workingToColorSpace(nn.copy(this),t),e.r=nn.r,e.g=nn.g,e.b=nn.b,e}getStyle(e=mn){St.workingToColorSpace(nn.copy(this),e);const t=nn.r,n=nn.g,s=nn.b;return e!==mn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Tn),this.setHSL(Tn.h+e,Tn.s+t,Tn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Tn),e.getHSL(Ri),Tn.s===0&&(Tn.h=Ri.h),Ri.s===0&&(Ri.h=Tn.h);const n=tr(Tn.h,Ri.h,t),s=tr(Tn.s,Ri.s,t),r=tr(Tn.l,Ri.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const nn=new nt;nt.NAMES=tu;class Ps{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new nt(e),this.density=t}clone(){return new Ps(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class mr extends jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new li,this.environmentIntensity=1,this.environmentRotation=new li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const An=new Z,Zn=new Z,Yo=new Z,Jn=new Z,Ji=new Z,$i=new Z,xc=new Z,Ko=new Z,Zo=new Z,Jo=new Z,$o=new Dt,Qo=new Dt,jo=new Dt;class ti{constructor(e=new Z,t=new Z,n=new Z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),An.subVectors(e,t),s.cross(An);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){An.subVectors(s,t),Zn.subVectors(n,t),Yo.subVectors(e,t);const o=An.dot(An),a=An.dot(Zn),l=An.dot(Yo),c=Zn.dot(Zn),f=Zn.dot(Yo),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,h=(c*l-a*f)*d,g=(o*f-a*l)*d;return r.set(1-h-g,g,h)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Jn)===null?!1:Jn.x>=0&&Jn.y>=0&&Jn.x+Jn.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Jn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Jn.x),l.addScaledVector(o,Jn.y),l.addScaledVector(a,Jn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return $o.setScalar(0),Qo.setScalar(0),jo.setScalar(0),$o.fromBufferAttribute(e,t),Qo.fromBufferAttribute(e,n),jo.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector($o,r.x),o.addScaledVector(Qo,r.y),o.addScaledVector(jo,r.z),o}static isFrontFacing(e,t,n,s){return An.subVectors(n,t),Zn.subVectors(e,t),An.cross(Zn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return An.subVectors(this.c,this.b),Zn.subVectors(this.a,this.b),An.cross(Zn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ti.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ti.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return ti.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return ti.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ti.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let o,a;Ji.subVectors(s,n),$i.subVectors(r,n),Ko.subVectors(e,n);const l=Ji.dot(Ko),c=$i.dot(Ko);if(l<=0&&c<=0)return t.copy(n);Zo.subVectors(e,s);const f=Ji.dot(Zo),u=$i.dot(Zo);if(f>=0&&u<=f)return t.copy(s);const d=l*u-f*c;if(d<=0&&l>=0&&f<=0&&l-f>0)return o=l/(l-f),t.copy(n).addScaledVector(Ji,o);Jo.subVectors(e,r);const h=Ji.dot(Jo),g=$i.dot(Jo);if(g>=0&&h<=g)return t.copy(r);const v=h*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector($i,a);const m=f*g-h*u;if(m<=0&&u-f>=0&&h-g>=0)return xc.subVectors(r,s),a=(u-f)/(u-f+(h-g)),t.copy(s).addScaledVector(xc,a);const p=1/(m+v+d);return o=v*p,a=d*p,t.copy(n).addScaledVector(Ji,o).addScaledVector($i,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Gi{constructor(e=new Z(1/0,1/0,1/0),t=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Rn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Rn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Rn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Rn):Rn.fromBufferAttribute(r,o),Rn.applyMatrix4(e.matrixWorld),this.expandByPoint(Rn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),yr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),yr.copy(n.boundingBox)),yr.applyMatrix4(e.matrixWorld),this.union(yr)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Rn),Rn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Fs),br.subVectors(this.max,Fs),Qi.subVectors(e.a,Fs),ji.subVectors(e.b,Fs),es.subVectors(e.c,Fs),!ea(Id,Qi,ji,es,br)))return!1;pi.subVectors(ji,Qi),mi.subVectors(es,ji),Ci.subVectors(Qi,es);let t=[0,-pi.z,pi.y,0,-mi.z,mi.y,0,-Ci.z,Ci.y,pi.z,0,-pi.x,mi.z,0,-mi.x,Ci.z,0,-Ci.x,-pi.y,pi.x,0,-mi.y,mi.x,0,-Ci.y,Ci.x,0];return ea(t,Qi,ji,es,br)?(wr.crossVectors(pi,mi),t=[wr.x,wr.y,wr.z],ea(t,Qi,ji,es,br)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Rn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Rn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($n),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const $n=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],Rn=new Z,yr=new Gi,Qi=new Z,ji=new Z,es=new Z,pi=new Z,mi=new Z,Ci=new Z,Fs=new Z,br=new Z,wr=new Z,Pi=new Z,Id=[1,0,0,0,1,0,0,0,1];function ea(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Pi.fromArray(i,r);const a=s.x*Math.abs(Pi.x)+s.y*Math.abs(Pi.y)+s.z*Math.abs(Pi.z),l=e.dot(Pi),c=t.dot(Pi),f=n.dot(Pi);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}const zt=new Z,Er=new Ve;let Nd=0;class Nn extends zi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Nd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Qf,this.updateRanges=[],this.gpuType=xn,this.version=0,this._normalizationScale=e!==void 0?Ro(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Er.fromBufferAttribute(this,t),Er.applyMatrix3(e),this.setXY(t,Er.x,Er.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Rl(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Cl(e,this.array)}}class nu extends Nn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class iu extends Nn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class xt extends Nn{constructor(e,t,n){super(new Float32Array(e),t,n)}}const Ud=new Gi,Os=new Z,ta=new Z;class Ls{constructor(e=new Z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Ud.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Os.subVectors(e,this.center);const t=Os.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Os,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ta.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Os.copy(e.center).add(ta)),this.expandByPoint(Os.copy(e.center).sub(ta))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Fd=0;const Mn=new Et,na=new jt,ts=new Z,pn=new Gi,Bs=new Gi,Bn=new Z,Tr=new Z,Ar=new Z;class Ot extends zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=yi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(td(e)?iu:nu)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ut().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Mn.makeRotationFromQuaternion(e),this.applyMatrix4(Mn),this}rotateX(e){return Mn.makeRotationX(e),this.applyMatrix4(Mn),this}rotateY(e){return Mn.makeRotationY(e),this.applyMatrix4(Mn),this}rotateZ(e){return Mn.makeRotationZ(e),this.applyMatrix4(Mn),this}translate(e,t,n){return Mn.makeTranslation(e,t,n),this.applyMatrix4(Mn),this}scale(e,t,n){return Mn.makeScale(e,t,n),this.applyMatrix4(Mn),this}lookAt(e){return na.lookAt(e),na.updateMatrix(),this.applyMatrix4(na.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ts).negate(),this.translate(ts.x,ts.y,ts.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new xt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&lt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){wt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Tr.addVectors(this.boundingBox.min,pn.min),Ar.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(Tr),this.boundingBox.expandByPoint(Ar)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&wt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ls);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){wt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(e){const n=this.boundingSphere.center;if(pn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Bs.setFromBufferAttribute(a),this.morphTargetsRelative?(Tr.addVectors(pn.min,Bs.min),Ar.addVectors(pn.max,Bs.max),pn.expandByPoint(Tr),pn.expandByPoint(Ar)):(pn.expandByPoint(Bs.min),pn.expandByPoint(Bs.max))}pn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Bn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Bn));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)Bn.fromBufferAttribute(a,c),l&&(ts.fromBufferAttribute(e,c),Bn.add(ts)),s=Math.max(s,n.distanceToSquared(Bn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&wt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){wt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Nn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));const a=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)a[D]=new Z,l[D]=new Z;const f=new Z,u=new Z,d=new Z,h=new Ve,g=new Ve,v=new Ve,m=new Z,p=new Z;function _(D,E,N){c[D]=c[E]=c[N]=1,f.fromBufferAttribute(n,D),u.fromBufferAttribute(n,E),d.fromBufferAttribute(n,N),h.fromBufferAttribute(r,D),g.fromBufferAttribute(r,E),v.fromBufferAttribute(r,N),u.sub(f),d.sub(f),g.sub(h),v.sub(h);const U=1/(g.x*v.y-v.x*g.y);isFinite(U)&&(m.copy(u).multiplyScalar(v.y).addScaledVector(d,-g.y).multiplyScalar(U),p.copy(d).multiplyScalar(g.x).addScaledVector(u,-v.x).multiplyScalar(U),a[D].add(m),a[E].add(m),a[N].add(m),l[D].add(p),l[E].add(p),l[N].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let D=0,E=w.length;D<E;++D){const N=w[D],U=N.start,R=N.count;for(let H=U,G=Math.min(e.count,U+R);H<G;H+=3)_(e.getX(H+0),e.getX(H+1),e.getX(H+2))}const M=new Z,b=new Z,S=new Z,x=new Z;function T(D){S.fromBufferAttribute(s,D),x.copy(S);const E=a[D];M.copy(E),M.sub(S.multiplyScalar(S.dot(E))).normalize(),M.lengthSq()===0&&(Math.abs(x.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(x,M).normalize()),b.crossVectors(x,E);const U=b.dot(l[D])<0?-1:1;o.setXYZW(D,M.x,M.y,M.z,U)}for(let D=0,E=n.count;D<E;++D)c[D]&&T(D);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Nn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,h=n.count;d<h;d++)n.setXYZ(d,0,0,0);const s=new Z,r=new Z,o=new Z,a=new Z,l=new Z,c=new Z,f=new Z,u=new Z;if(e)for(let d=0,h=e.count;d<h;d+=3){const g=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),f.subVectors(o,r),u.subVectors(s,r),f.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(f),l.add(f),c.add(f),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,h=t.count;d<h;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),f.subVectors(o,r),u.subVectors(s,r),f.cross(u),n.setXYZ(d+0,f.x,f.y,f.z),n.setXYZ(d+1,f.x,f.y,f.z),n.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Bn.fromBufferAttribute(e,t),Bn.normalize(),e.setXYZ(t,Bn.x,Bn.y,Bn.z)}toNonIndexed(){function e(a,l){const c=a.array,f=a.itemSize,u=a.normalized,d=new c.constructor(l.length*f);let h=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?h=l[v]*a.data.stride+a.offset:h=l[v]*f;for(let p=0;p<f;p++)d[g++]=c[h++]}return new Nn(d,f,u)}if(this.index===null)return lt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ot,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=e(l,n);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let f=0,u=c.length;f<u;f++){const d=c[f],h=e(d,n);l.push(h)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],f=[];for(let u=0,d=c.length;u<d;u++){const h=c[u];f.push(h.toJSON(e.data))}f.length>0&&(s[l]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const f=s[c];this.setAttribute(c,f.clone(t))}const r=e.morphAttributes;for(const c in r){const f=[],u=r[c];for(let d=0,h=u.length;d<h;d++)f.push(u[d].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,f=o.length;c<f;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Od{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Qf,this.updateRanges=[],this.version=0,this.uuid=yi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=_c(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=_c(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function _c(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=yi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const on=new Z;class yo{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Ro(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Mo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Nn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new yo(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Mo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Rl(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Cl(e,this.data.array)}}const ia=new Z,Bd=new Z,kd=new ut;class Cn{constructor(e=new Z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=ia.subVectors(n,t).cross(Bd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(ia),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||kd.getNormalMatrix(e),s=this.coplanarPoint(ia).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let zd=0;class bi extends zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=yi(),this.name="",this.type="Material",this.blending=js,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=If,this.blendDst=Nf,this.blendEquation=us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new nt(0,0,0),this.blendAlpha=0,this.depthFunc=ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oo,this.stencilZFail=Oo,this.stencilZPass=Oo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){lt(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){lt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new nt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Cn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ve().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ve().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class su extends bi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new nt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let ns;const ks=new Z,is=new Z,ss=new Z,rs=new Ve,zs=new Ve,ru=new Et,Rr=new Z,Gs=new Z,Cr=new Z,vc=new Ve,sa=new Ve,Mc=new Ve;class Gd extends jt{constructor(e=new su){if(super(),this.isSprite=!0,this.type="Sprite",ns===void 0){ns=new Ot;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Od(t,5);ns.setIndex([0,1,2,0,2,3]),ns.setAttribute("position",new yo(n,3,0,!1)),ns.setAttribute("uv",new yo(n,2,3,!1))}this.geometry=ns,this.material=e,this.center=new Ve(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&wt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),is.setFromMatrixScale(this.matrixWorld),ru.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ss.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&is.multiplyScalar(-ss.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;Pr(Rr.set(-.5,-.5,0),ss,o,is,s,r),Pr(Gs.set(.5,-.5,0),ss,o,is,s,r),Pr(Cr.set(.5,.5,0),ss,o,is,s,r),vc.set(0,0),sa.set(1,0),Mc.set(1,1);let a=e.ray.intersectTriangle(Rr,Gs,Cr,!1,ks);if(a===null&&(Pr(Gs.set(-.5,.5,0),ss,o,is,s,r),sa.set(0,1),a=e.ray.intersectTriangle(Rr,Cr,Gs,!1,ks),a===null))return;const l=e.ray.origin.distanceTo(ks);l<e.near||l>e.far||t.push({distance:l,point:ks.clone(),uv:ti.getInterpolation(ks,Rr,Gs,Cr,vc,sa,Mc,new Ve),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}}function Pr(i,e,t,n,s,r){rs.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(zs.x=r*rs.x-s*rs.y,zs.y=s*rs.x+r*rs.y):zs.copy(rs),i.copy(e),i.x+=zs.x,i.y+=zs.y,i.applyMatrix4(ru)}const Qn=new Z,ra=new Z,Lr=new Z,Dr=new Z;class Dl{constructor(e=new Z,t=new Z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Qn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Qn.copy(this.origin).addScaledVector(this.direction,t),Qn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ra.copy(e).add(t).multiplyScalar(.5),Lr.copy(t).sub(e).normalize(),Dr.copy(this.origin).sub(ra);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Lr),a=Dr.dot(this.direction),l=-Dr.dot(Lr),c=Dr.lengthSq(),f=Math.abs(1-o*o);let u,d,h,g;if(f>0)if(u=o*l-a,d=o*a-l,g=r*f,u>=0)if(d>=-g)if(d<=g){const v=1/f;u*=v,d*=v,h=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),h=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),h=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),h=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),h=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),h=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),h=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ra).addScaledVector(Lr,d),h}intersectSphere(e,t){if(e.radius<0)return null;Qn.subVectors(e.center,this.origin);const n=Qn.dot(this.direction),s=Qn.dot(Qn)-n*n,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l;const c=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),f>=0?(r=(e.min.y-d.y)*f,o=(e.max.y-d.y)*f):(r=(e.max.y-d.y)*f,o=(e.min.y-d.y)*f),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Qn)!==null}intersectTriangle(e,t,n,s,r){const o=this.origin,a=this.direction,l=a.x,c=a.y,f=a.z,u=e.x-o.x,d=e.y-o.y,h=e.z-o.z,g=t.x-o.x,v=t.y-o.y,m=t.z-o.z,p=n.x-o.x,_=n.y-o.y,w=n.z-o.z,M=Math.abs(l),b=Math.abs(c),S=Math.abs(f);let x,T,D,E,N,U,R,H,G,k,O,W;if(M>=b&&M>=S?(D=l,U=u,G=g,W=p,l>=0?(x=c,T=f,E=d,N=h,R=v,H=m,k=_,O=w):(x=f,T=c,E=h,N=d,R=m,H=v,k=w,O=_)):b>=S?(D=c,U=d,G=v,W=_,c>=0?(x=f,T=l,E=h,N=u,R=m,H=g,k=w,O=p):(x=l,T=f,E=u,N=h,R=g,H=m,k=p,O=w)):(D=f,U=h,G=m,W=w,f>=0?(x=l,T=c,E=u,N=d,R=g,H=v,k=p,O=_):(x=c,T=l,E=d,N=u,R=v,H=g,k=_,O=p)),D===0)return null;const P=x/D,$=T/D,de=1/D,ve=E-P*U,Te=N-$*U,ne=R-P*G,ue=H-$*G,me=k-P*W,j=O-$*W,oe=me*ue-j*ne,J=ve*j-Te*me,_e=ne*Te-ue*ve;if(s){if(oe<0||J<0||_e<0)return null}else if((oe<0||J<0||_e<0)&&(oe>0||J>0||_e>0))return null;const K=oe+J+_e;if(K===0)return null;const Q=de*(oe*U+J*G+_e*W);return(K>0?Q<0:Q>0)?null:this.at(Q/K,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ct extends bi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.combine=vl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Sc=new Et,Li=new Dl,Ir=new Ls,yc=new Z,Nr=new Z,Ur=new Z,Fr=new Z,bc=new Z,wc=new Z,Ec=new Z,Or=new Ve,Br=new Ve,kr=new Ve,oa=new Dt,zr=new Dt,Tc=new Z,Gr=new Z;class ht extends jt{constructor(e=new Ot,t=new Ct){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){const s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);const l=this.morphTargetInfluences;if(o&&l){zr.setScalar(0);for(let c=0,f=o.length;c<f;c++){const u=l[c];u!==0&&(oa.fromBufferAttribute(o[c],t),a?zr.addScaledVector(oa,u):zr.addScaledVector(oa.sub(n),u))}n.add(zr)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ir.copy(n.boundingSphere),Ir.applyMatrix4(r),Li.copy(e.ray).recast(e.near),!(Ir.containsPoint(Li.origin)===!1&&(Li.intersectSphere(Ir,yc)===null||Li.origin.distanceToSquared(yc)>(e.far-e.near)**2))&&(Sc.copy(r).invert(),Li.copy(e.ray).applyMatrix4(Sc),!(n.boundingBox!==null&&Li.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Li)))}_computeIntersections(e,t,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,u=r.attributes.normal,d=r.groups,h=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=o[m.materialIndex],_=Math.max(m.start,h.start),w=Math.min(a.count,Math.min(m.start+m.count,h.start+h.count));for(let M=_,b=w;M<b;M+=3){const S=a.getX(M),x=a.getX(M+1),T=a.getX(M+2);s=Hr(this,p,e,n,c,f,u,S,x,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,h.start),v=Math.min(a.count,h.start+h.count);for(let m=g,p=v;m<p;m+=3){const _=a.getX(m),w=a.getX(m+1),M=a.getX(m+2);s=Hr(this,o,e,n,c,f,u,_,w,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=o[m.materialIndex],_=Math.max(m.start,h.start),w=Math.min(l.count,Math.min(m.start+m.count,h.start+h.count));for(let M=_,b=w;M<b;M+=3){const S=M,x=M+1,T=M+2;s=Hr(this,p,e,n,c,f,u,S,x,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,h.start),v=Math.min(l.count,h.start+h.count);for(let m=g,p=v;m<p;m+=3){const _=m,w=m+1,M=m+2;s=Hr(this,o,e,n,c,f,u,_,w,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function Hd(i,e,t,n,s,r,o,a){let l;if(e.side===fn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Oi,a),l===null)return null;Gr.copy(a),Gr.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Gr);return c<t.near||c>t.far?null:{distance:c,point:Gr.clone(),object:i}}function Hr(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Nr),i.getVertexAttribute("position",l,Ur),i.getVertexAttribute("position",c,Fr);const f=Hd(i,e,t,n,Nr,Ur,Fr,Tc);if(f){const u=new Z;ti.getBarycoord(Tc,Nr,Ur,Fr,u),s&&(i.getVertexAttribute("uv",a,Or),i.getVertexAttribute("uv",l,Br),i.getVertexAttribute("uv",c,kr),f.uv=new Ve().addScaledVector(Or,u.x).addScaledVector(Br,u.y).addScaledVector(kr,u.z)),r&&(i.getVertexAttribute("uv1",a,Or),i.getVertexAttribute("uv1",l,Br),i.getVertexAttribute("uv1",c,kr),f.uv1=new Ve().addScaledVector(Or,u.x).addScaledVector(Br,u.y).addScaledVector(kr,u.z)),o&&(i.getVertexAttribute("normal",a,bc),i.getVertexAttribute("normal",l,wc),i.getVertexAttribute("normal",c,Ec),f.normal=new Z().addScaledVector(bc,u.x).addScaledVector(wc,u.y).addScaledVector(Ec,u.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new Z,materialIndex:0};ti.getNormal(Nr,Ur,Fr,d.normal),f.face=d,f.barycoord=u}return f}class ou extends Qt{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Ft,f=Ft,u,d){super(null,o,a,l,c,f,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ac extends Nn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const os=new Et,Rc=new Et,Vr=[],Cc=new Gi,Vd=new Et,Hs=new ht,Vs=new Ls;class bs extends ht{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ac(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Vd)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Gi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,os),Cc.copy(e.boundingBox).applyMatrix4(os),this.boundingBox.union(Cc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ls),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,os),Vs.copy(e.boundingSphere).applyMatrix4(os),this.boundingSphere.union(Vs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Hs.geometry=this.geometry,Hs.material=this.material,Hs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vs.copy(this.boundingSphere),Vs.applyMatrix4(n),e.ray.intersectsSphere(Vs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,os),Rc.multiplyMatrices(n,os),Hs.matrixWorld=Rc,Hs.raycast(e,Vr);for(let o=0,a=Vr.length;o<a;o++){const l=Vr[o];l.instanceId=r,l.object=this,t.push(l)}Vr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ac(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ou(new Float32Array(s*this.count),s,this.count,bl,xn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const Di=new Ls,Wd=new Ve(.5,.5),Wr=new Z;class hr{constructor(e=new Cn,t=new Cn,n=new Cn,s=new Cn,r=new Cn,o=new Cn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ln,n=!1){const s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],f=r[4],u=r[5],d=r[6],h=r[7],g=r[8],v=r[9],m=r[10],p=r[11],_=r[12],w=r[13],M=r[14],b=r[15];if(s[0].setComponents(c-o,h-f,p-g,b-_).normalize(),s[1].setComponents(c+o,h+f,p+g,b+_).normalize(),s[2].setComponents(c+a,h+u,p+v,b+w).normalize(),s[3].setComponents(c-a,h-u,p-v,b-w).normalize(),n)s[4].setComponents(l,d,m,M).normalize(),s[5].setComponents(c-l,h-d,p-m,b-M).normalize();else if(s[4].setComponents(c-l,h-d,p-m,b-M).normalize(),t===Ln)s[5].setComponents(c+l,h+d,p+m,b+M).normalize();else if(t===cr)s[5].setComponents(l,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Di.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Di.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Di)}intersectsSprite(e){Di.center.set(0,0,0);const t=Wd.distanceTo(e.center);return Di.radius=.7071067811865476+t,Di.applyMatrix4(e.matrixWorld),this.intersectsSphere(Di)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Wr.x=s.normal.x>0?e.max.x:e.min.x,Wr.y=s.normal.y>0?e.max.y:e.min.y,Wr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Wr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Pc=new Et;class Il{constructor(){this.coordinateSystem=Ln,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];Pc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new hr),n[s].setFromProjectionMatrix(Pc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new hr),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new Il().copy(this)}}class Nl extends bi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Lc=new Et,fl=new Dl,Xr=new Ls,qr=new Z;class au extends jt{constructor(e=new Ot,t=new Nl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xr.copy(n.boundingSphere),Xr.applyMatrix4(s),Xr.radius+=r,e.ray.intersectsSphere(Xr)===!1)return;Lc.copy(s).invert(),fl.copy(e.ray).applyMatrix4(Lc);const a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),h=Math.min(c.count,o.start+o.count);for(let g=d,v=h;g<v;g++){const m=c.getX(g);qr.fromBufferAttribute(u,m),Dc(qr,m,l,s,e,t,this)}}else{const d=Math.max(0,o.start),h=Math.min(u.count,o.start+o.count);for(let g=d,v=h;g<v;g++)qr.fromBufferAttribute(u,g),Dc(qr,g,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Dc(i,e,t,n,s,r,o){const a=fl.distanceSqToPoint(i);if(a<t){const l=new Z;fl.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class lu extends Qt{constructor(e=[],t=Mi,n,s,r,o,a,l,c,f){super(e,t,n,s,r,o,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Xd extends Qt{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ws extends Qt{constructor(e,t,n=qn,s,r,o,a=Ft,l=Ft,c,f=ai,u=1){if(f!==ai&&f!==ei)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:u};super(d,s,r,o,a,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Pl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class cu extends ws{constructor(e,t=qn,n=Mi,s,r,o=Ft,a=Ft,l,c=ai){const f={width:e,height:e,depth:1},u=[f,f,f,f,f,f];super(e,e,t,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class fu extends Qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class sn extends Ot{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],f=[],u=[];let d=0,h=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new xt(c,3)),this.setAttribute("normal",new xt(f,3)),this.setAttribute("uv",new xt(u,2));function g(v,m,p,_,w,M,b,S,x,T,D){const E=M/x,N=b/T,U=M/2,R=b/2,H=S/2,G=x+1,k=T+1;let O=0,W=0;const P=new Z;for(let $=0;$<k;$++){const de=$*N-R;for(let ve=0;ve<G;ve++){const Te=ve*E-U;P[v]=Te*_,P[m]=de*w,P[p]=H,c.push(P.x,P.y,P.z),P[v]=0,P[m]=0,P[p]=S>0?1:-1,f.push(P.x,P.y,P.z),u.push(ve/x),u.push(1-$/T),O+=1}}for(let $=0;$<T;$++)for(let de=0;de<x;de++){const ve=d+de+G*$,Te=d+de+G*($+1),ne=d+(de+1)+G*($+1),ue=d+(de+1)+G*$;l.push(ve,Te,ue),l.push(Te,ne,ue),W+=6}a.addGroup(h,W,D),h+=W,d+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Ul extends Ot{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const o=[],a=[],l=[],c=[],f=t/2,u=Math.PI/2*e,d=t,h=2*u+d,g=n*2+r,v=s+1,m=new Z,p=new Z;for(let _=0;_<=g;_++){let w=0,M=0,b=0,S=0;if(_<=n){const D=_/n,E=D*Math.PI/2;M=-f-e*Math.cos(E),b=e*Math.sin(E),S=-e*Math.cos(E),w=D*u}else if(_<=n+r){const D=(_-n)/r;M=-f+D*t,b=e,S=0,w=u+D*d}else{const D=(_-n-r)/n,E=D*Math.PI/2;M=f+e*Math.sin(E),b=e*Math.cos(E),S=e*Math.sin(E),w=u+d+D*u}const x=Math.max(0,Math.min(1,w/h));let T=0;_===0?T=-.5/s:_===g&&(T=.5/s);for(let D=0;D<=s;D++){const E=D/s,N=E*Math.PI*2,U=Math.sin(N),R=Math.cos(N);p.x=-b*R,p.y=M,p.z=b*U,a.push(p.x,p.y,p.z),m.set(-b*R,S,b*U),m.normalize(),l.push(m.x,m.y,m.z),c.push(E+T,x)}if(_>0){const D=(_-1)*v;for(let E=0;E<s;E++){const N=D+E,U=D+E+1,R=_*v+E,H=_*v+E+1;o.push(N,U,R),o.push(U,H,R)}}}this.setIndex(o),this.setAttribute("position",new xt(a,3)),this.setAttribute("normal",new xt(l,3)),this.setAttribute("uv",new xt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ul(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Es extends Ot{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],o=[],a=[],l=[],c=new Z,f=new Ve;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){const h=n+u/t*s;c.x=e*Math.cos(h),c.y=e*Math.sin(h),o.push(c.x,c.y,c.z),a.push(0,0,1),f.x=(o[d]/e+1)/2,f.y=(o[d+1]/e+1)/2,l.push(f.x,f.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new xt(o,3)),this.setAttribute("normal",new xt(a,3)),this.setAttribute("uv",new xt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Es(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Nt extends Ot{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const f=[],u=[],d=[],h=[];let g=0;const v=[],m=n/2;let p=0;_(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(f),this.setAttribute("position",new xt(u,3)),this.setAttribute("normal",new xt(d,3)),this.setAttribute("uv",new xt(h,2));function _(){const M=new Z,b=new Z;let S=0;const x=(t-e)/n;for(let T=0;T<=r;T++){const D=[],E=T/r,N=E*(t-e)+e;for(let U=0;U<=s;U++){const R=U/s,H=R*l+a,G=Math.sin(H),k=Math.cos(H);b.x=N*G,b.y=-E*n+m,b.z=N*k,u.push(b.x,b.y,b.z),M.set(G,x,k).normalize(),d.push(M.x,M.y,M.z),h.push(R,1-E),D.push(g++)}v.push(D)}for(let T=0;T<s;T++)for(let D=0;D<r;D++){const E=v[D][T],N=v[D+1][T],U=v[D+1][T+1],R=v[D][T+1];(e>0||D!==0)&&(f.push(E,N,R),S+=3),(t>0||D!==r-1)&&(f.push(N,U,R),S+=3)}c.addGroup(p,S,0),p+=S}function w(M){const b=g,S=new Ve,x=new Z;let T=0;const D=M===!0?e:t,E=M===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,m*E,0),d.push(0,E,0),h.push(.5,.5),g++;const N=g;for(let U=0;U<=s;U++){const H=U/s*l+a,G=Math.cos(H),k=Math.sin(H);x.x=D*k,x.y=m*E,x.z=D*G,u.push(x.x,x.y,x.z),d.push(0,E,0),S.x=G*.5+.5,S.y=k*.5*E+.5,h.push(S.x,S.y),g++}for(let U=0;U<s;U++){const R=b+U,H=N+U;M===!0?f.push(H,H+1,R):f.push(H+1,H,R),T+=3}c.addGroup(p,T,M===!0?1:2),p+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class yn extends Nt{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new yn(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class gr extends Ot{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],o=[];a(s),c(n),f(),this.setAttribute("position",new xt(r,3)),this.setAttribute("normal",new xt(r.slice(),3)),this.setAttribute("uv",new xt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){const w=new Z,M=new Z,b=new Z;for(let S=0;S<t.length;S+=3)h(t[S+0],w),h(t[S+1],M),h(t[S+2],b),l(w,M,b,_)}function l(_,w,M,b){const S=b+1,x=[];for(let T=0;T<=S;T++){x[T]=[];const D=_.clone().lerp(M,T/S),E=w.clone().lerp(M,T/S),N=S-T;for(let U=0;U<=N;U++)U===0&&T===S?x[T][U]=D:x[T][U]=D.clone().lerp(E,U/N)}for(let T=0;T<S;T++)for(let D=0;D<2*(S-T)-1;D++){const E=Math.floor(D/2);D%2===0?(d(x[T][E+1]),d(x[T+1][E]),d(x[T][E])):(d(x[T][E+1]),d(x[T+1][E+1]),d(x[T+1][E]))}}function c(_){const w=new Z;for(let M=0;M<r.length;M+=3)w.x=r[M+0],w.y=r[M+1],w.z=r[M+2],w.normalize().multiplyScalar(_),r[M+0]=w.x,r[M+1]=w.y,r[M+2]=w.z}function f(){const _=new Z;for(let w=0;w<r.length;w+=3){_.x=r[w+0],_.y=r[w+1],_.z=r[w+2];const M=m(_)/2/Math.PI+.5,b=p(_)/Math.PI+.5;o.push(M,1-b)}g(),u()}function u(){for(let _=0;_<o.length;_+=6){const w=o[_+0],M=o[_+2],b=o[_+4],S=Math.max(w,M,b),x=Math.min(w,M,b);S>.9&&x<.1&&(w<.2&&(o[_+0]+=1),M<.2&&(o[_+2]+=1),b<.2&&(o[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function h(_,w){const M=_*3;w.x=e[M+0],w.y=e[M+1],w.z=e[M+2]}function g(){const _=new Z,w=new Z,M=new Z,b=new Z,S=new Ve,x=new Ve,T=new Ve;for(let D=0,E=0;D<r.length;D+=9,E+=6){_.set(r[D+0],r[D+1],r[D+2]),w.set(r[D+3],r[D+4],r[D+5]),M.set(r[D+6],r[D+7],r[D+8]),S.set(o[E+0],o[E+1]),x.set(o[E+2],o[E+3]),T.set(o[E+4],o[E+5]),b.copy(_).add(w).add(M).divideScalar(3);const N=m(b);v(S,E+0,_,N),v(x,E+2,w,N),v(T,E+4,M,N)}}function v(_,w,M,b){b<0&&_.x===1&&(o[w]=_.x-1),M.x===0&&M.z===0&&(o[w]=b/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gr(e.vertices,e.indices,e.radius,e.detail)}}class dr extends gr{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new dr(e.radius,e.detail)}}class ci{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){lt("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const f=n[s],d=n[s+1]-f,h=(o-f)/d;return(s+h)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Ve:new Z);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new Z,s=[],r=[],o=[],a=new Z,l=new Et;for(let h=0;h<=e;h++){const g=h/e;s[h]=this.getTangentAt(g,new Z)}r[0]=new Z,o[0]=new Z;let c=Number.MAX_VALUE;const f=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);f<=c&&(c=f,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let h=1;h<=e;h++){if(r[h]=r[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(s[h-1],s[h]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(dt(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(l.makeRotationAxis(a,g))}o[h].crossVectors(s[h],r[h])}if(t===!0){let h=Math.acos(dt(r[0].dot(r[e]),-1,1));h/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(h=-h);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],h*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class uu extends ci{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Ve){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const f=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,h=c-this.aY;l=d*f-h*u+this.aX,c=d*u+h*f+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class qd extends uu{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Fl(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,f,u){let d=(o-r)/c-(a-r)/(c+f)+(a-o)/f,h=(a-o)/f-(l-o)/(f+u)+(l-a)/u;d*=f,h*=f,s(o,a,d,h)},calc:function(r){const o=r*r,a=o*r;return i+e*r+t*o+n*a}}}const Ic=new Z,Nc=new Z,aa=new Fl,la=new Fl,ca=new Fl;class hu extends ci{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new Z){const n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,f;this.closed||a>0?c=s[(a-1)%r]:(Nc.subVectors(s[0],s[1]).add(s[0]),c=Nc);const u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?f=s[(a+2)%r]:(Ic.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=Ic),this.curveType==="centripetal"||this.curveType==="chordal"){const h=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),h),v=Math.pow(u.distanceToSquared(d),h),m=Math.pow(d.distanceToSquared(f),h);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),aa.initNonuniformCatmullRom(c.x,u.x,d.x,f.x,g,v,m),la.initNonuniformCatmullRom(c.y,u.y,d.y,f.y,g,v,m),ca.initNonuniformCatmullRom(c.z,u.z,d.z,f.z,g,v,m)}else this.curveType==="catmullrom"&&(aa.initCatmullRom(c.x,u.x,d.x,f.x,this.tension),la.initCatmullRom(c.y,u.y,d.y,f.y,this.tension),ca.initCatmullRom(c.z,u.z,d.z,f.z,this.tension));return n.set(aa.calc(l),la.calc(l),ca.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new Z().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Uc(i,e,t,n,s){const r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Yd(i,e){const t=1-i;return t*t*e}function Kd(i,e){return 2*(1-i)*i*e}function Zd(i,e){return i*i*e}function nr(i,e,t,n){return Yd(i,e)+Kd(i,t)+Zd(i,n)}function Jd(i,e){const t=1-i;return t*t*t*e}function $d(i,e){const t=1-i;return 3*t*t*i*e}function Qd(i,e){return 3*(1-i)*i*i*e}function jd(i,e){return i*i*i*e}function ir(i,e,t,n,s){return Jd(i,e)+$d(i,t)+Qd(i,n)+jd(i,s)}class ep extends ci{constructor(e=new Ve,t=new Ve,n=new Ve,s=new Ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ve){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ir(e,s.x,r.x,o.x,a.x),ir(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class tp extends ci{constructor(e=new Z,t=new Z,n=new Z,s=new Z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Z){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ir(e,s.x,r.x,o.x,a.x),ir(e,s.y,r.y,o.y,a.y),ir(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class np extends ci{constructor(e=new Ve,t=new Ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ve){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ip extends ci{constructor(e=new Z,t=new Z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new Z){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class sp extends ci{constructor(e=new Ve,t=new Ve,n=new Ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ve){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(nr(e,s.x,r.x,o.x),nr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class du extends ci{constructor(e=new Z,t=new Z,n=new Z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Z){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(nr(e,s.x,r.x,o.x),nr(e,s.y,r.y,o.y),nr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ol extends ci{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ve){const n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],f=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Uc(a,l.x,c.x,f.x,u.x),Uc(a,l.y,c.y,f.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new Ve().fromArray(s))}return this}}var rp=Object.freeze({__proto__:null,ArcCurve:qd,CatmullRomCurve3:hu,CubicBezierCurve:ep,CubicBezierCurve3:tp,EllipseCurve:uu,LineCurve:np,LineCurve3:ip,QuadraticBezierCurve:sp,QuadraticBezierCurve3:du,SplineCurve:Ol});class fi extends gr{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new fi(e.radius,e.detail)}}class Bl extends Ot{constructor(e=[new Ve(0,-.5),new Ve(.5,0),new Ve(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=dt(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],f=1/t,u=new Z,d=new Ve,h=new Z,g=new Z,v=new Z;let m=0,p=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,h.x=p*1,h.y=-m,h.z=p*0,v.copy(h),h.normalize(),l.push(h.x,h.y,h.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,h.x=p*1,h.y=-m,h.z=p*0,g.copy(h),h.x+=v.x,h.y+=v.y,h.z+=v.z,h.normalize(),l.push(h.x,h.y,h.z),v.copy(g)}for(let _=0;_<=t;_++){const w=n+_*f*s,M=Math.sin(w),b=Math.cos(w);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*M,u.y=e[S].y,u.z=e[S].x*b,o.push(u.x,u.y,u.z),d.x=_/t,d.y=S/(e.length-1),a.push(d.x,d.y);const x=l[3*S+0]*M,T=l[3*S+1],D=l[3*S+0]*b;c.push(x,T,D)}}for(let _=0;_<t;_++)for(let w=0;w<e.length-1;w++){const M=w+_*e.length,b=M,S=M+e.length,x=M+e.length+1,T=M+1;r.push(b,S,T),r.push(x,T,S)}this.setIndex(r),this.setAttribute("position",new xt(o,3)),this.setAttribute("uv",new xt(a,2)),this.setAttribute("normal",new xt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bl(e.points,e.segments,e.phiStart,e.phiLength)}}class vt extends gr{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new vt(e.radius,e.detail)}}class Si extends Ot{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,f=l+1,u=e/a,d=t/l,h=[],g=[],v=[],m=[];for(let p=0;p<f;p++){const _=p*d-o;for(let w=0;w<c;w++){const M=w*u-r;g.push(M,-_,0),v.push(0,0,1),m.push(w/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<a;_++){const w=_+c*p,M=_+c*(p+1),b=_+1+c*(p+1),S=_+1+c*p;h.push(w,M,S),h.push(M,b,S)}this.setIndex(h),this.setAttribute("position",new xt(g,3)),this.setAttribute("normal",new xt(v,3)),this.setAttribute("uv",new xt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Si(e.width,e.height,e.widthSegments,e.heightSegments)}}class kl extends Ot{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],l=[],c=[],f=[];let u=e;const d=(t-e)/s,h=new Z,g=new Ve;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){const p=r+m/n*o;h.x=u*Math.cos(p),h.y=u*Math.sin(p),l.push(h.x,h.y,h.z),c.push(0,0,1),g.x=(h.x/t+1)/2,g.y=(h.y/t+1)/2,f.push(g.x,g.y)}u+=d}for(let v=0;v<s;v++){const m=v*(n+1);for(let p=0;p<n;p++){const _=p+m,w=_,M=_+n+1,b=_+n+2,S=_+1;a.push(w,M,S),a.push(M,b,S)}}this.setIndex(a),this.setAttribute("position",new xt(l,3)),this.setAttribute("normal",new xt(c,3)),this.setAttribute("uv",new xt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kl(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Ht extends Ot{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const f=[],u=new Z,d=new Z,h=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const _=[],w=p/n,M=o+w*a,b=e*Math.cos(M),S=Math.sqrt(e*e-b*b);let x=0;p===0&&o===0?x=.5/t:p===n&&l===Math.PI&&(x=-.5/t);for(let T=0;T<=t;T++){const D=T/t,E=s+D*r;u.x=-S*Math.cos(E),u.y=b,u.z=S*Math.sin(E),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(D+x,1-w),_.push(c++)}f.push(_)}for(let p=0;p<n;p++)for(let _=0;_<t;_++){const w=f[p][_+1],M=f[p][_],b=f[p+1][_],S=f[p+1][_+1];(p!==0||o>0)&&h.push(w,M,S),(p!==n-1||l<Math.PI)&&h.push(M,b,S)}this.setIndex(h),this.setAttribute("position",new xt(g,3)),this.setAttribute("normal",new xt(v,3)),this.setAttribute("uv",new xt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ht(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class At extends Ot{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],f=[],u=[],d=new Z,h=new Z,g=new Z;for(let v=0;v<=n;v++){const m=o+v/n*a;for(let p=0;p<=s;p++){const _=p/s*r;h.x=(e+t*Math.cos(m))*Math.cos(_),h.y=(e+t*Math.cos(m))*Math.sin(_),h.z=t*Math.sin(m),c.push(h.x,h.y,h.z),d.x=e*Math.cos(_),d.y=e*Math.sin(_),g.subVectors(h,d).normalize(),f.push(g.x,g.y,g.z),u.push(p/s),u.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){const p=(s+1)*v+m-1,_=(s+1)*(v-1)+m-1,w=(s+1)*(v-1)+m,M=(s+1)*v+m;l.push(p,_,M),l.push(_,w,M)}this.setIndex(l),this.setAttribute("position",new xt(c,3)),this.setAttribute("normal",new xt(f,3)),this.setAttribute("uv",new xt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new At(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class zl extends Ot{constructor(e=new du(new Z(-1,-1,0),new Z(-1,1,0),new Z(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new Z,l=new Z,c=new Ve;let f=new Z;const u=[],d=[],h=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new xt(u,3)),this.setAttribute("normal",new xt(d,3)),this.setAttribute("uv",new xt(h,2));function v(){for(let w=0;w<t;w++)m(w);m(r===!1?t:0),_(),p()}function m(w){f=e.getPointAt(w/t,f);const M=o.normals[w],b=o.binormals[w];for(let S=0;S<=s;S++){const x=S/s*Math.PI*2,T=Math.sin(x),D=-Math.cos(x);l.x=D*M.x+T*b.x,l.y=D*M.y+T*b.y,l.z=D*M.z+T*b.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=f.x+n*l.x,a.y=f.y+n*l.y,a.z=f.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let w=1;w<=t;w++)for(let M=1;M<=s;M++){const b=(s+1)*(w-1)+(M-1),S=(s+1)*w+(M-1),x=(s+1)*w+M,T=(s+1)*(w-1)+M;g.push(b,S,T),g.push(S,x,T)}}function _(){for(let w=0;w<=t;w++)for(let M=0;M<=s;M++)c.x=w/t,c.y=M/s,h.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new zl(new rp[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function Ts(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(Fc(s))s.isRenderTargetTexture?(lt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Fc(s[0])){const r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function an(i){const e={};for(let t=0;t<i.length;t++){const n=Ts(i[t]);for(const s in n)e[s]=n[s]}return e}function Fc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function op(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function pu(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:St.workingColorSpace}const ap={clone:Ts,merge:an};var lp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Un extends bi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lp,this.fragmentShader=cp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ts(e.uniforms),this.uniformsGroups=op(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new nt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ve().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Dt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ut().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Et().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class fp extends Un{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class un extends bi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xo,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class up extends un{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ve(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new nt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new nt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new nt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return dt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Dn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Dn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class hp extends bi{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new nt(16777215),this.specular=new nt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xo,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.combine=vl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class dp extends bi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class pp extends bi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const fa={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Oc(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Oc(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Oc(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class mp{constructor(e,t,n){const s=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,u){return c.push(f,u),this},this.removeHandler=function(f){const u=c.indexOf(f);return u!==-1&&c.splice(u,2),this},this.getHandler=function(f){for(let u=0,d=c.length;u<d;u+=2){const h=c[u],g=c[u+1];if(h.global&&(h.lastIndex=0),h.test(f))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const gp=new mp;class Gl{constructor(e){this.manager=e!==void 0?e:gp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Gl.DEFAULT_MATERIAL_NAME="__DEFAULT";const as=new WeakMap;class xp extends Gl{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=fa.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=as.get(o);u===void 0&&(u=[],as.set(o,u)),u.push({onLoad:t,onError:s})}return o}const a=fr("img");function l(){f(),t&&t(this);const u=as.get(this)||[];for(let d=0;d<u.length;d++){const h=u[d];h.onLoad&&h.onLoad(this)}as.delete(this),r.manager.itemEnd(e)}function c(u){f(),s&&s(u),fa.remove(`image:${e}`);const d=as.get(this)||[];for(let h=0;h<d.length;h++){const g=d[h];g.onError&&g.onError(u)}as.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function f(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),fa.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}}class _p extends Gl{constructor(e){super(e)}load(e,t,n,s){const r=new Qt,o=new xp(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class Hl extends jt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new nt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class xr extends Hl{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new nt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const ua=new Et,Bc=new Z,kc=new Z;class mu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ve(512,512),this.mapType=gn,this.map=null,this.mapPass=null,this.matrix=new Et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hr,this._frameExtents=new Ve(1,1),this._viewportCount=1,this._viewports=[new Dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Bc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bc),kc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(kc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){ua.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ua,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===cr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(ua)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Yr=new Z,Kr=new Cs,kn=new Z;class gu extends jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Et,this.projectionMatrix=new Et,this.projectionMatrixInverse=new Et,this.coordinateSystem=Ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Yr,Kr,kn),kn.x===1&&kn.y===1&&kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yr,Kr,kn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){const s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Yr,Kr,kn),kn.x===1&&kn.y===1&&kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yr,Kr,kn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const gi=new Z,zc=new Ve,Gc=new Ve;class ln extends gu{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ur*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(er*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ur*2*Math.atan(Math.tan(er*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(gi.x,gi.y).multiplyScalar(-e/gi.z),gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gi.x,gi.y).multiplyScalar(-e/gi.z)}getViewSize(e,t){return this.getViewBounds(e,zc,Gc),t.subVectors(Gc,zc)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(er*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class vp extends mu{constructor(){super(new ln(90,1,.5,500)),this.isPointLightShadow=!0}}class xu extends Hl{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new vp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Vl extends gu{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Mp extends mu{constructor(){super(new Vl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class As extends Hl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.target=new jt,this.shadow=new Mp}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const ls=-90,cs=1;class Wl extends jt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new ln(ls,cs,e,t);s.layers=this.layers,this.add(s);const r=new ln(ls,cs,e,t);r.layers=this.layers,this.add(r);const o=new ln(ls,cs,e,t);o.layers=this.layers,this.add(o);const a=new ln(ls,cs,e,t);a.layers=this.layers,this.add(a);const l=new ln(ls,cs,e,t);l.layers=this.layers,this.add(l);const c=new ln(ls,cs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(const c of t)this.remove(c);if(e===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===cr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,f]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(u,d,h),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Sp extends ln{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const Hc=new Et;class Xl{constructor(e,t,n=0,s=1/0){this.ray=new Dl(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Ll,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):wt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Hc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Hc),this}intersectObject(e,t=!0,n=[]){return ul(e,this,n,t),n.sort(Vc),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)ul(e[s],this,n,t);return n.sort(Vc),n}}function Vc(i,e){return i.distance-e.distance}function ul(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)ul(r[o],e,t,!0)}}function Wc(i,e,t,n){const s=yp(n);switch(t){case Yf:return i*e;case bl:return i*e/s.components*s.byteLength;case wl:return i*e/s.components*s.byteLength;case ki:return i*e*2/s.components*s.byteLength;case El:return i*e*2/s.components*s.byteLength;case Kf:return i*e*3/s.components*s.byteLength;case Xn:return i*e*4/s.components*s.byteLength;case Tl:return i*e*4/s.components*s.byteLength;case ro:case oo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ao:case lo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ua:case Oa:return Math.max(i,16)*Math.max(e,8)/4;case Na:case Fa:return Math.max(i,8)*Math.max(e,8)/2;case Ba:case ka:case Ga:case Ha:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case za:case mo:case Va:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xa:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case qa:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ya:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ka:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Za:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ja:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case $a:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Qa:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ja:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case el:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case tl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case nl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case il:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case sl:case rl:case ol:return Math.ceil(i/4)*Math.ceil(e/4)*16;case al:case ll:return Math.ceil(i/4)*Math.ceil(e/4)*8;case go:case cl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function yp(i){switch(i){case gn:case Vf:return{byteLength:1,components:1};case lr:case Wf:case Yn:return{byteLength:2,components:1};case Sl:case yl:return{byteLength:2,components:4};case qn:case Ml:case xn:return{byteLength:4,components:1};case Xf:case qf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:_l}}));typeof window<"u"&&(window.__THREE__?lt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=_l);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function _u(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function bp(i){const e=new WeakMap;function t(l,c){const f=l.array,u=l.usage,d=f.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,f,u),l.onUploadCallback();let g;if(f instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)g=i.HALF_FLOAT;else if(f instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)g=i.SHORT;else if(f instanceof Uint32Array)g=i.UNSIGNED_INT;else if(f instanceof Int32Array)g=i.INT;else if(f instanceof Int8Array)g=i.BYTE;else if(f instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:h,type:g,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,f){const u=c.array,d=c.updateRanges;if(i.bindBuffer(f,l),d.length===0)i.bufferSubData(f,0,u);else{d.sort(s);let h=0;for(let g=1;g<d.length;g++){const v=d[h],m=d[g];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++h,d[h]=m)}d.length=h+1;for(let g=0,v=d.length;g<v;g++){const m=d[g];i.bufferSubData(f,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const f=e.get(l);if(f===void 0)e.set(l,t(l,c));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,l,c),f.version=l.version}}return{get:r,remove:o,update:a}}var wp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ep=`#ifdef USE_ALPHAHASH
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
#endif`,Tp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ap=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pp=`#ifdef USE_AOMAP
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
#endif`,Lp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dp=`#ifdef USE_BATCHING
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
#endif`,Ip=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Np=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Up=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Op=`#ifdef USE_IRIDESCENCE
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
#endif`,Bp=`#ifdef USE_BUMPMAP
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
#endif`,kp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Wp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Xp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,qp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Yp=`#define PI 3.141592653589793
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
} // validated`,Kp=`vec3 transformedNormal = objectNormal;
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
#endif`,Zp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$p=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jp="gl_FragColor = linearToOutputTexel( gl_FragColor );",e0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,t0=`#ifdef USE_ENVMAP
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
#endif`,n0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,i0=`#ifdef USE_ENVMAP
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
#endif`,s0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,r0=`#ifdef USE_ENVMAP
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
#endif`,o0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,a0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,l0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,c0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,f0=`#ifdef USE_GRADIENTMAP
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
}`,u0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,h0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,d0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,p0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,m0=`#ifdef USE_ANISOTROPY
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
#endif`,g0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,x0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,v0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,M0=`PhysicalMaterial material;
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
#endif`,S0=`uniform sampler2D dfgLUT;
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
}`,y0=`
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
#endif`,b0=`#if defined( RE_IndirectDiffuse )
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
#endif`,w0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,E0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,T0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,A0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,R0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,C0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,P0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,L0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,D0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,I0=`#if defined( USE_POINTS_UV )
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
#endif`,N0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,U0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,F0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,O0=`#if defined( USE_MORPHCOLORS )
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
#endif`,B0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,k0=`#ifdef USE_MORPHTARGETS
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
#endif`,z0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,G0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,H0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,V0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,W0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,X0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,q0=`#ifdef USE_NORMALMAP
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
#endif`,Y0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,K0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Z0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,J0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Q0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,j0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,em=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,nm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,im=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,om=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,am=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lm=`float getShadowMask() {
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
}`,cm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fm=`#ifdef USE_SKINNING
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
#endif`,um=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hm=`#ifdef USE_SKINNING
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
#endif`,dm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xm=`#ifdef USE_TRANSMISSION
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
#endif`,_m=`#ifdef USE_TRANSMISSION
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
#endif`,vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ym=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const bm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wm=`uniform sampler2D t2D;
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
}`,Em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tm=`uniform float backgroundBlurriness;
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
}`,Am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cm=`#include <common>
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
}`,Pm=`#if DEPTH_PACKING == 3200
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
}`,Lm=`#define DISTANCE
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
}`,Dm=`#define DISTANCE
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
}`,Im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Nm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Um=`uniform float scale;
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
}`,Fm=`uniform vec3 diffuse;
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
}`,Om=`#include <common>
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
}`,Bm=`uniform vec3 diffuse;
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
}`,km=`#define LAMBERT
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
}`,zm=`#define LAMBERT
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
}`,Gm=`#define MATCAP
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
}`,Hm=`#define MATCAP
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
}`,Vm=`#define NORMAL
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
}`,Wm=`#define NORMAL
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
}`,Xm=`#define PHONG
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
}`,qm=`#define PHONG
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
}`,Ym=`#define STANDARD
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
}`,Km=`#define STANDARD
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
}`,Zm=`#define TOON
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
}`,Jm=`#define TOON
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
}`,$m=`uniform float size;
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
}`,Qm=`uniform vec3 diffuse;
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
}`,jm=`#include <common>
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
}`,eg=`uniform vec3 color;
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
}`,tg=`uniform float rotation;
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
}`,ng=`uniform vec3 diffuse;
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
}`,pt={alphahash_fragment:wp,alphahash_pars_fragment:Ep,alphamap_fragment:Tp,alphamap_pars_fragment:Ap,alphatest_fragment:Rp,alphatest_pars_fragment:Cp,aomap_fragment:Pp,aomap_pars_fragment:Lp,batching_pars_vertex:Dp,batching_vertex:Ip,begin_vertex:Np,beginnormal_vertex:Up,bsdfs:Fp,iridescence_fragment:Op,bumpmap_pars_fragment:Bp,clipping_planes_fragment:kp,clipping_planes_pars_fragment:zp,clipping_planes_pars_vertex:Gp,clipping_planes_vertex:Hp,color_fragment:Vp,color_pars_fragment:Wp,color_pars_vertex:Xp,color_vertex:qp,common:Yp,defaultnormal_vertex:Kp,displacementmap_pars_vertex:Zp,displacementmap_vertex:Jp,emissivemap_fragment:$p,emissivemap_pars_fragment:Qp,colorspace_fragment:jp,colorspace_pars_fragment:e0,envmap_fragment:t0,envmap_common_pars_fragment:n0,envmap_pars_fragment:i0,envmap_pars_vertex:s0,envmap_physical_pars_fragment:m0,envmap_vertex:r0,fog_vertex:o0,fog_pars_vertex:a0,fog_fragment:l0,fog_pars_fragment:c0,gradientmap_pars_fragment:f0,lightmap_pars_fragment:u0,lights_lambert_fragment:h0,lights_lambert_pars_fragment:d0,lights_pars_begin:p0,lights_toon_fragment:g0,lights_toon_pars_fragment:x0,lights_phong_fragment:_0,lights_phong_pars_fragment:v0,lights_physical_fragment:M0,lights_physical_pars_fragment:S0,lights_fragment_begin:y0,lights_fragment_maps:b0,lights_fragment_end:w0,lightprobes_pars_fragment:E0,logdepthbuf_fragment:T0,logdepthbuf_pars_fragment:A0,logdepthbuf_pars_vertex:R0,logdepthbuf_vertex:C0,map_fragment:P0,map_pars_fragment:L0,map_particle_fragment:D0,map_particle_pars_fragment:I0,metalnessmap_fragment:N0,metalnessmap_pars_fragment:U0,morphinstance_vertex:F0,morphcolor_vertex:O0,morphnormal_vertex:B0,morphtarget_pars_vertex:k0,morphtarget_vertex:z0,normal_fragment_begin:G0,normal_fragment_maps:H0,normal_pars_fragment:V0,normal_pars_vertex:W0,normal_vertex:X0,normalmap_pars_fragment:q0,clearcoat_normal_fragment_begin:Y0,clearcoat_normal_fragment_maps:K0,clearcoat_pars_fragment:Z0,iridescence_pars_fragment:J0,opaque_fragment:$0,packing:Q0,premultiplied_alpha_fragment:j0,project_vertex:em,dithering_fragment:tm,dithering_pars_fragment:nm,roughnessmap_fragment:im,roughnessmap_pars_fragment:sm,shadowmap_pars_fragment:rm,shadowmap_pars_vertex:om,shadowmap_vertex:am,shadowmask_pars_fragment:lm,skinbase_vertex:cm,skinning_pars_vertex:fm,skinning_vertex:um,skinnormal_vertex:hm,specularmap_fragment:dm,specularmap_pars_fragment:pm,tonemapping_fragment:mm,tonemapping_pars_fragment:gm,transmission_fragment:xm,transmission_pars_fragment:_m,uv_pars_fragment:vm,uv_pars_vertex:Mm,uv_vertex:Sm,worldpos_vertex:ym,background_vert:bm,background_frag:wm,backgroundCube_vert:Em,backgroundCube_frag:Tm,cube_vert:Am,cube_frag:Rm,depth_vert:Cm,depth_frag:Pm,distance_vert:Lm,distance_frag:Dm,equirect_vert:Im,equirect_frag:Nm,linedashed_vert:Um,linedashed_frag:Fm,meshbasic_vert:Om,meshbasic_frag:Bm,meshlambert_vert:km,meshlambert_frag:zm,meshmatcap_vert:Gm,meshmatcap_frag:Hm,meshnormal_vert:Vm,meshnormal_frag:Wm,meshphong_vert:Xm,meshphong_frag:qm,meshphysical_vert:Ym,meshphysical_frag:Km,meshtoon_vert:Zm,meshtoon_frag:Jm,points_vert:$m,points_frag:Qm,shadow_vert:jm,shadow_frag:eg,sprite_vert:tg,sprite_frag:ng};class ql extends In{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new lu(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new sn(5,5,5),r=new Un({name:"CubemapFromEquirect",uniforms:Ts(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:fn,blending:ps});r.uniforms.tEquirect.value=t;const o=new ht(s,r),a=t.minFilter;return t.minFilter===Ms&&(t.minFilter=hn),new Wl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}}class vu{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Wl(1,10,null),this._boxMesh=new ht(new sn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Mi||e.mapping===Bi?(this._cubemapMaterial===null&&(this._cubemapMaterial=qc(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Xc(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qc(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xc(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function bo(i,e,t){return new ql(i,{minFilter:Ms,generateMipmaps:e,type:Yn,colorSpace:_o,depthBuffer:t})}function Ds(i,e,t){return new Un({name:i,uniforms:e,vertexShader:pt.cube_vert,fragmentShader:t,side:fn,blending:ps,depthTest:!1,depthWrite:!1})}function Xc(i){return Ds(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function qc(i){return Ds(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const ig=256,Yc=256,sg=512;class rg{constructor(e){this._cubeMapGenerator=new vu(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){const s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(So(6/r),16),ig),a=Math.min(2*o,Yc),l=2/a,c=2/o,f=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=bo(o,!1,!1),n.texture.minFilter=hn);const u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=og());const d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(f*f),d.level.value=Math.log2(u.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,s=e.mapping===Mi||e.mapping===Bi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(So(s),Yc),sg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=bo(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function og(){return Ds("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const Ke={common:{diffuse:{value:new nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ut}},envmap:{envMap:{value:null},envMapRotation:{value:new ut},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ut},normalScale:{value:new Ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new nt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0},uvTransform:{value:new ut}},sprite:{diffuse:{value:new nt(16777215)},opacity:{value:1},center:{value:new Ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}}},Hn={basic:{uniforms:an([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:an([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,Ke.lights,{emissive:{value:new nt(0)},envMapIntensity:{value:1}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:an([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,Ke.lights,{emissive:{value:new nt(0)},specular:{value:new nt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:an([Ke.common,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.roughnessmap,Ke.metalnessmap,Ke.fog,Ke.lights,{emissive:{value:new nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:an([Ke.common,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.gradientmap,Ke.fog,Ke.lights,{emissive:{value:new nt(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:an([Ke.common,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:an([Ke.points,Ke.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:an([Ke.common,Ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:an([Ke.common,Ke.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:an([Ke.common,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:an([Ke.sprite,Ke.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ut}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distance:{uniforms:an([Ke.common,Ke.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distance_vert,fragmentShader:pt.distance_frag},shadow:{uniforms:an([Ke.lights,Ke.fog,{color:{value:new nt(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};Hn.physical={uniforms:an([Hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ut},clearcoatNormalScale:{value:new Ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ut},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ut},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ut},sheen:{value:0},sheenColor:{value:new nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ut},transmissionSamplerSize:{value:new Ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ut},attenuationDistance:{value:0},attenuationColor:{value:new nt(0)},specularColor:{value:new nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ut},anisotropyVector:{value:new Ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ut}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};const Zr={r:0,b:0,g:0},ag=new Et,Mu=new ut;Mu.set(-1,0,0,0,1,0,0,0,1);function lg(i,e,t,n,s,r){const o=new nt(0);let a=s===!0?0:1,l,c,f=null,u=0,d=null,h=new WeakMap,g=null;function v(b){let S=b.isScene===!0?b.background:null;if(S&&S.isTexture){const x=S.mapping;(x===Mi||x===Bi||x===io||x===so)&&b.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(b):S=e.get(S)}return S}function m(b){const S=b.background;let x=h.get(b);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},h.set(b,x));const T=b.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==T){const D=S.image;if(!(D&&(S.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;g===null&&(g=new rg(i)),x.renderTarget=g.fromTexture(S,T,x.renderTarget),x.texture!==S&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),S.addEventListener("dispose",x.onTextureDispose),x.texture=S),x.version=S.pmremVersion,x.blurriness=T}return x.renderTarget.texture}function p(b){let S=!1;const x=v(b);x===null?w(o,a):x&&x.isColor&&(w(x,1),S=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(b,S){const x=v(S);x&&x.isCubeTexture?(c===void 0&&(c=new ht(new sn(1,1,1),new Un({name:"BackgroundCubeMaterial",uniforms:Ts(Hn.backgroundCube.uniforms),vertexShader:Hn.backgroundCube.vertexShader,fragmentShader:Hn.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,D,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ag.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Mu),c.material.toneMapped=St.getTransfer(x.colorSpace)!==Rt,(f!==x||u!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=x,u=x.version,d=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new ht(new Si(2,2),new Un({name:"BackgroundMaterial",uniforms:Ts(Hn.background.uniforms),vertexShader:Hn.background.vertexShader,fragmentShader:Hn.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=St.getTransfer(x.colorSpace)!==Rt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(f!==x||u!==x.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,f=x,u=x.version,d=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function w(b,S){b.getRGB(Zr,pu(i)),t.buffers.color.setClear(Zr.r,Zr.g,Zr.b,S,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),h=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(b,S=1){o.set(b),a=S,w(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,w(o,a)},render:p,addToRenderList:_,dispose:M}}function cg(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,o=!1;function a(N,U,R,H,G){let k=!1;const O=u(N,H,R,U);r!==O&&(r=O,c(r.object)),k=h(N,H,R,G),k&&g(N,H,R,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,M(N,U,R,H),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function f(N){return i.deleteVertexArray(N)}function u(N,U,R,H){const G=H.wireframe===!0;let k=n[U.id];k===void 0&&(k={},n[U.id]=k);const O=N.isInstancedMesh===!0?N.id:0;let W=k[O];W===void 0&&(W={},k[O]=W);let P=W[R.id];P===void 0&&(P={},W[R.id]=P);let $=P[G];return $===void 0&&($=d(l()),P[G]=$),$}function d(N){const U=[],R=[],H=[];for(let G=0;G<t;G++)U[G]=0,R[G]=0,H[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:R,attributeDivisors:H,object:N,attributes:{},index:null}}function h(N,U,R,H){const G=r.attributes,k=U.attributes;let O=0;const W=R.getAttributes();for(const P in W)if(W[P].location>=0){const de=G[P];let ve=k[P];if(ve===void 0&&(P==="instanceMatrix"&&N.instanceMatrix&&(ve=N.instanceMatrix),P==="instanceColor"&&N.instanceColor&&(ve=N.instanceColor)),de===void 0||de.attribute!==ve||ve&&de.data!==ve.data)return!0;O++}return r.attributesNum!==O||r.index!==H}function g(N,U,R,H){const G={},k=U.attributes;let O=0;const W=R.getAttributes();for(const P in W)if(W[P].location>=0){let de=k[P];de===void 0&&(P==="instanceMatrix"&&N.instanceMatrix&&(de=N.instanceMatrix),P==="instanceColor"&&N.instanceColor&&(de=N.instanceColor));const ve={};ve.attribute=de,de&&de.data&&(ve.data=de.data),G[P]=ve,O++}r.attributes=G,r.attributesNum=O,r.index=H}function v(){const N=r.newAttributes;for(let U=0,R=N.length;U<R;U++)N[U]=0}function m(N){p(N,0)}function p(N,U){const R=r.newAttributes,H=r.enabledAttributes,G=r.attributeDivisors;R[N]=1,H[N]===0&&(i.enableVertexAttribArray(N),H[N]=1),G[N]!==U&&(i.vertexAttribDivisor(N,U),G[N]=U)}function _(){const N=r.newAttributes,U=r.enabledAttributes;for(let R=0,H=U.length;R<H;R++)U[R]!==N[R]&&(i.disableVertexAttribArray(R),U[R]=0)}function w(N,U,R,H,G,k,O){O===!0?i.vertexAttribIPointer(N,U,R,G,k):i.vertexAttribPointer(N,U,R,H,G,k)}function M(N,U,R,H){v();const G=H.attributes,k=R.getAttributes(),O=U.defaultAttributeValues;for(const W in k){const P=k[W];if(P.location>=0){let $=G[W];if($===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&($=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&($=N.instanceColor)),$!==void 0){const de=$.normalized,ve=$.itemSize,Te=e.get($);if(Te===void 0)continue;const ne=Te.buffer,ue=Te.type,me=Te.bytesPerElement,j=ue===i.INT||ue===i.UNSIGNED_INT||$.gpuType===Ml;if($.isInterleavedBufferAttribute){const oe=$.data,J=oe.isInterleavedBuffer===!0?oe.stride:oe.itemSize,_e=$.offset;if(oe.isInstancedInterleavedBuffer||oe.isInstancedBufferAttribute){for(let K=0;K<P.locationSize;K++)p(P.location+K,oe.meshPerAttribute);N.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let K=0;K<P.locationSize;K++)m(P.location+K);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let K=0;K<P.locationSize;K++)w(P.location+K,ve/P.locationSize,ue,de,J*me,(_e+ve/P.locationSize*K)*me,j)}else{if($.isInstancedBufferAttribute){for(let oe=0;oe<P.locationSize;oe++)p(P.location+oe,$.meshPerAttribute);N.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let oe=0;oe<P.locationSize;oe++)m(P.location+oe);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let oe=0;oe<P.locationSize;oe++)w(P.location+oe,ve/P.locationSize,ue,de,ve*me,ve/P.locationSize*oe*me,j)}}else if(O!==void 0){const de=O[W];if(de!==void 0)switch(de.length){case 2:i.vertexAttrib2fv(P.location,de);break;case 3:i.vertexAttrib3fv(P.location,de);break;case 4:i.vertexAttrib4fv(P.location,de);break;default:i.vertexAttrib1fv(P.location,de)}}}}_()}function b(){D();for(const N in n){const U=n[N];for(const R in U){const H=U[R];for(const G in H){const k=H[G];for(const O in k)f(k[O].object),delete k[O];delete H[G]}}delete n[N]}}function S(N){if(n[N.id]===void 0)return;const U=n[N.id];for(const R in U){const H=U[R];for(const G in H){const k=H[G];for(const O in k)f(k[O].object),delete k[O];delete H[G]}}delete n[N.id]}function x(N){for(const U in n){const R=n[U];for(const H in R){const G=R[H];if(G[N.id]===void 0)continue;const k=G[N.id];for(const O in k)f(k[O].object),delete k[O];delete G[N.id]}}}function T(N){for(const U in n){const R=n[U],H=N.isInstancedMesh===!0?N.id:0,G=R[H];if(G!==void 0){for(const k in G){const O=G[k];for(const W in O)f(O[W].object),delete O[W];delete G[k]}delete R[H],Object.keys(R).length===0&&delete n[U]}}}function D(){E(),o=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:E,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfObject:T,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function fg(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,f){f!==0&&(i.drawArraysInstanced(n,l,c,f),t.update(c,n,f))}function a(l,c,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,f);let d=0;for(let h=0;h<f;h++)d+=c[h];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function ug(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Xn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){const T=x===Yn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==gn&&x!==xn&&!T&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const f=l(c);f!==c&&(lt("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);const u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&lt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&lt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:h,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:w,maxFragmentUniforms:M,maxSamples:b,samples:S}}function hg(i){const e=this;let t=null,n=0,s=!1,r=!1;const o=new Cn,a=new ut,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const h=u.length!==0||d||n!==0||s;return s=d,n=u.length,h},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=f(u,d,0)},this.setState=function(u,d,h){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?f(null):c();else{const _=r?0:n,w=_*4;let M=p.clippingState||null;l.value=M,M=f(g,d,w,h);for(let b=0;b!==w;++b)M[b]=t[b];p.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(u,d,h,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=h+v*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let w=0,M=h;w!==v;++w,M+=4)o.copy(u[w]).applyMatrix4(_,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}const Kc=256,dg=3,pg=20,Su=256,yu=16,mg=3,gg=new Z,xg=new nt;class wo{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new vu(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:o=256,position:a=gg}=r,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,d=l.autoClearColor,h=l.autoClearDepth,g=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(xg));const m=new Wl(n,s,f);return m.position.copy(a),m.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=h,l.autoClearStencil=g,e.background=v,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Kc,So(e))}_fromTexture(e,t){e.mapping===Mi||e.mapping===Bi?this._setSize(e.image.length===0?Kc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=bo(e,!1,!1),n=Math.log2(e)-dg;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=bo(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=_g(),this._integrationMaterial=vg());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/yu);for(let o=0;o<=n;o++){const a=wo.lodToRoughness(o,n);if(o>n-mg)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/(Su*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Mg());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}}function _g(){return Ds("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function vg(){return Ds("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:yu}},`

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
	`)}function Mg(){return Ds("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${pg}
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
	`)}function Sg(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,h=!1){return d==null?null:h?o(d):r(d)}function r(d){if(d&&d.isTexture){const h=d.mapping;if(h===io||h===so)if(e.has(d)){const g=e.get(d).texture;return a(g,d.mapping)}else{const g=d.image;if(g&&g.height>0){const v=new ql(g.height);return v.fromEquirectangularTexture(i,d),e.set(d,v),d.addEventListener("dispose",c),a(v.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const h=d.mapping,g=h===io||h===so,v=h===Mi||h===Bi;if(g||v){let m=t.get(d);const p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new wo(i)),m=g?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{const _=d.image;return g&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new wo(i)),m=g?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",f),m.texture):null}}}return d}function a(d,h){return h===io?d.mapping=Mi:h===so&&(d.mapping=Bi),d}function l(d){let h=0;const g=6;for(let v=0;v<g;v++)d[v]!==void 0&&h++;return h===g}function c(d){const h=d.target;h.removeEventListener("dispose",c);const g=e.get(h);g!==void 0&&(e.delete(h),g.dispose())}function f(d){const h=d.target;h.removeEventListener("dispose",f);const g=t.get(h);g!==void 0&&(t.delete(h),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function yg(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Dn("WebGLRenderer: "+n+" extension not supported."),s}}}function bg(i,e,t,n){const s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(const m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);const v=r.get(g);v&&(e.remove(v),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function f(g){const v=g.attributes;for(const m in v)e.update(v[m],i.ARRAY_BUFFER)}function u(g){const v=g.index,m=g.attributes.position;let p=0;if(m===void 0)return;const _=v!==null?v.count:m.count-1,w=m.count>=65535?iu:nu,M=new w(Math.ceil(_/3)*6,1),b=M.array;if(v!==null){const x=v.array;p=v.version;for(let T=0,D=0;T<_;T+=3){const E=x[T+0],N=x[T+1],U=x[T+2];b[D++]=E,b[D++]=N,b[D++]=N,b[D++]=U,b[D++]=U,b[D++]=E}}else{p=m.version;for(let x=0,T=0;x<_;x+=3){const D=x+0,E=x+1,N=x+2;b[T++]=D,b[T++]=E,b[T++]=E,b[T++]=N,b[T++]=N,b[T++]=D}}M.version=p;const S=r.get(g);S&&e.remove(S),r.set(g,M)}function d(g){const v=r.get(g);if(v){const m=g.index;m!==null&&v.version<m.version&&u(g)}else u(g);return r.get(g)}function h(){for(const g in s){const v=s[g].deref();v!==void 0&&l(v)}}return{get:c,update:f,getWireframeAttribute:d,dispose:h}}function wg(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*o),t.update(d,n,1)}function c(u,d,h){h!==0&&(i.drawElementsInstanced(n,d,r,u*o,h),t.update(d,n,h))}function f(u,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,h);let v=0;for(let m=0;m<h;m++)v+=d[m];t.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function Eg(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:wt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Tg(i,e,t){const n=new WeakMap,s=new Dt;function r(o,a,l){const c=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=f!==void 0?f.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let D=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",D)};d!==void 0&&d.texture.dispose();const h=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let w=0;h===!0&&(w=1),g===!0&&(w=2),v===!0&&(w=3);let M=a.attributes.position.count*w,b=1;M>e.maxTextureSize&&(b=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const S=new Float32Array(M*b*4*u),x=new eu(S,M,b,u);x.type=xn,x.needsUpdate=!0;const T=w*4;for(let E=0;E<u;E++){const N=m[E],U=p[E],R=_[E],H=M*b*4*E;for(let G=0;G<N.count;G++){const k=G*T;h===!0&&(s.fromBufferAttribute(N,G),S[H+k+0]=s.x,S[H+k+1]=s.y,S[H+k+2]=s.z,S[H+k+3]=0),g===!0&&(s.fromBufferAttribute(U,G),S[H+k+4]=s.x,S[H+k+5]=s.y,S[H+k+6]=s.z,S[H+k+7]=0),v===!0&&(s.fromBufferAttribute(R,G),S[H+k+8]=s.x,S[H+k+9]=s.y,S[H+k+10]=s.z,S[H+k+11]=R.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new Ve(M,b)},n.set(a,d),a.addEventListener("dispose",D)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let h=0;for(let v=0;v<c.length;v++)h+=c[v];const g=a.morphTargetsRelative?1:1-h;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Ag(i,e,t,n,s){let r=new WeakMap;function o(c){const f=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==f&&(e.update(d),r.set(d,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){const h=c.skeleton;r.get(h)!==f&&(h.update(),r.set(h,f))}return d}function a(){r=new WeakMap}function l(c){const f=c.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:o,dispose:a}}const Rg={[Uf]:"LINEAR_TONE_MAPPING",[Ff]:"REINHARD_TONE_MAPPING",[Of]:"CINEON_TONE_MAPPING",[Bf]:"ACES_FILMIC_TONE_MAPPING",[zf]:"AGX_TONE_MAPPING",[Gf]:"NEUTRAL_TONE_MAPPING",[kf]:"CUSTOM_TONE_MAPPING"};function Cg(i,e,t,n,s,r){const o=new In(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const f=new Ot;f.setAttribute("position",new xt([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new xt([0,2,0,0,2,0],2));const u=new fp({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ht(f,u),h=new Vl(-1,1,1,-1,0,1);let g=null,v=null,m=!1,p,_=null,w=[],M=!1,b=performance.now();this.setSize=function(S,x){o.setSize(S,x),a!==null&&a.setSize(S,x),l!==null&&l.setSize(S,x);for(let T=0;T<w.length;T++){const D=w[T];D.setSize&&D.setSize(S,x)}},this.setEffects=function(S){w=S,M=w.length>0&&w[0].isRenderPass===!0;const x=o.width,T=o.height;w.length>0&&a===null&&(a=new In(x,T,{type:Yn,depthBuffer:!1,stencilBuffer:!1}),l=new In(x,T,{type:Yn,depthBuffer:!1,stencilBuffer:!1}));const D=s===!0&&w.some(E=>E.needsDepthTexture===!0);D!==(o.depthTexture!==null)&&(D===!0&&c===null&&(c=new ws(x,T),r===!0&&(c.format=ei,c.type=Ss)),o.dispose(),o.depthTexture=D?c:null,o.resolveDepthBuffer=D,o.storeMultisampledDepthBuffer=D);for(let E=0;E<w.length;E++){const N=w[E];N.setSize&&N.setSize(x,T),D&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(S,x){if(m||S.toneMapping===si&&w.length===0)return!1;if(_=x,x!==null){const T=x.width,D=x.height;(o.width!==T||o.height!==D)&&this.setSize(T,D)}return M===!1&&S.setRenderTarget(o),p=S.toneMapping,S.toneMapping=si,!0},this.hasRenderPass=function(){return M},this.end=function(S){S.toneMapping=p,m=!0;const x=performance.now(),T=(x-b)/1e3;b=x;let D=o,E=a;for(let N=0;N<w.length;N++){const U=w[N];U.enabled!==!1&&(U.render(S,E,D,T),U.needsSwap!==!1&&(D=E,E=E===a?l:a))}if(g!==S.outputColorSpace||v!==S.toneMapping){g=S.outputColorSpace,v=S.toneMapping,u.defines={},St.getTransfer(g)===Rt&&(u.defines.SRGB_TRANSFER="");const N=Rg[v];N&&(u.defines[N]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=D.texture,S.setRenderTarget(_),S.render(d,h),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),f.dispose(),u.dispose()}}const bu=new Qt,wu=new ws(1,1),Eu=new cu(1),Tu=new eu,Au=new Ed,Ru=new lu,Zc=[],Jc=[],$c=new Float32Array(16),Qc=new Float32Array(9),jc=new Float32Array(4);function Is(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Zc[s];if(r===void 0&&(r=new Float32Array(s),Zc[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Vt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Wt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Co(i,e){let t=Jc[e];t===void 0&&(t=new Int32Array(e),Jc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Pg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Lg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2fv(this.addr,e),Wt(t,e)}}function Dg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vt(t,e))return;i.uniform3fv(this.addr,e),Wt(t,e)}}function Ig(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4fv(this.addr,e),Wt(t,e)}}function Ng(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,n))return;jc.set(n),i.uniformMatrix2fv(this.addr,!1,jc),Wt(t,n)}}function Ug(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,n))return;Qc.set(n),i.uniformMatrix3fv(this.addr,!1,Qc),Wt(t,n)}}function Fg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,n))return;$c.set(n),i.uniformMatrix4fv(this.addr,!1,$c),Wt(t,n)}}function Og(i,e){const t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Bg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2iv(this.addr,e),Wt(t,e)}}function kg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3iv(this.addr,e),Wt(t,e)}}function zg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4iv(this.addr,e),Wt(t,e)}}function Gg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Hg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2uiv(this.addr,e),Wt(t,e)}}function Vg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3uiv(this.addr,e),Wt(t,e)}}function Wg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4uiv(this.addr,e),Wt(t,e)}}function Po(i){return i.version===0&&(i.compareFunction=$f,i.needsUpdate=!0),i}function Xg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Po(wu):r=bu,t.setTexture2D(e||r,s)}function qg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Au,s)}function Yg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Po(Eu):r=Ru,t.setTextureCube(e||r,s)}function Kg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Tu,s)}function Zg(i){switch(i){case 5126:return Pg;case 35664:return Lg;case 35665:return Dg;case 35666:return Ig;case 35674:return Ng;case 35675:return Ug;case 35676:return Fg;case 5124:case 35670:return Og;case 35667:case 35671:return Bg;case 35668:case 35672:return kg;case 35669:case 35673:return zg;case 5125:return Gg;case 36294:return Hg;case 36295:return Vg;case 36296:return Wg;case 35678:case 36198:case 36298:case 36306:case 35682:return Xg;case 35679:case 36299:case 36307:return qg;case 35680:case 36300:case 36308:case 36293:return Yg;case 36289:case 36303:case 36311:case 36292:return Kg}}function Jg(i,e){i.uniform1fv(this.addr,e)}function $g(i,e){const t=Is(e,this.size,2);i.uniform2fv(this.addr,t)}function Qg(i,e){const t=Is(e,this.size,3);i.uniform3fv(this.addr,t)}function jg(i,e){const t=Is(e,this.size,4);i.uniform4fv(this.addr,t)}function ex(i,e){const t=Is(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function tx(i,e){const t=Is(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function nx(i,e){const t=Is(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ix(i,e){i.uniform1iv(this.addr,e)}function sx(i,e){i.uniform2iv(this.addr,e)}function rx(i,e){i.uniform3iv(this.addr,e)}function ox(i,e){i.uniform4iv(this.addr,e)}function ax(i,e){i.uniform1uiv(this.addr,e)}function lx(i,e){i.uniform2uiv(this.addr,e)}function cx(i,e){i.uniform3uiv(this.addr,e)}function fx(i,e){i.uniform4uiv(this.addr,e)}function ux(i,e,t){const n=this.cache,s=e.length,r=Co(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Po(wu):o=bu;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function hx(i,e,t){const n=this.cache,s=e.length,r=Co(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Au,r[o])}function dx(i,e,t){const n=this.cache,s=e.length,r=Co(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Po(Eu):o=Ru;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function px(i,e,t){const n=this.cache,s=e.length,r=Co(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Tu,r[o])}function mx(i){switch(i){case 5126:return Jg;case 35664:return $g;case 35665:return Qg;case 35666:return jg;case 35674:return ex;case 35675:return tx;case 35676:return nx;case 5124:case 35670:return ix;case 35667:case 35671:return sx;case 35668:case 35672:return rx;case 35669:case 35673:return ox;case 5125:return ax;case 36294:return lx;case 36295:return cx;case 36296:return fx;case 35678:case 36198:case 36298:case 36306:case 35682:return ux;case 35679:case 36299:case 36307:return hx;case 35680:case 36300:case 36308:case 36293:return dx;case 36289:case 36303:case 36311:case 36292:return px}}class gx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Zg(t.type)}}class xx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=mx(t.type)}}class _x{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],n)}}}const ha=/(\w+)(\])?(\[|\.)?/g;function ef(i,e){i.seq.push(e),i.map[e.id]=e}function vx(i,e,t){const n=i.name,s=n.length;for(ha.lastIndex=0;;){const r=ha.exec(n),o=ha.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){ef(t,c===void 0?new gx(a,i,e):new xx(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new _x(a),ef(t,u)),t=u}}}class co{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);vx(a,l,this)}const s=[],r=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function tf(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Mx=37297;let Sx=0;function yx(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const nf=new ut;function bx(i){St._getMatrix(nf,St.workingColorSpace,i);const e=`mat3( ${nf.elements.map(t=>t.toFixed(4))} )`;switch(St.getTransfer(i)){case vo:return[e,"LinearTransferOETF"];case Rt:return[e,"sRGBTransferOETF"];default:return lt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function sf(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+yx(i.getShaderSource(e),a)}else return r}function wx(i,e){const t=bx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Ex={[Uf]:"Linear",[Ff]:"Reinhard",[Of]:"Cineon",[Bf]:"ACESFilmic",[zf]:"AgX",[Gf]:"Neutral",[kf]:"Custom"};function Tx(i,e){const t=Ex[e];return t===void 0?(lt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Jr=new Z;function Ax(){St.getLuminanceCoefficients(Jr);const i=Jr.x.toFixed(4),e=Jr.y.toFixed(4),t=Jr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Rx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zs).join(`
`)}function Cx(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Px(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Zs(i){return i!==""}function rf(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function of(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Lx=/^[ \t]*#include +<([\w\d./]+)>/gm;function hl(i){return i.replace(Lx,Dx)}function Dx(i,e){const t=pt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return hl(t)}const Ix=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function af(i){return i.replace(Ix,Nx)}function Nx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function lf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const Ux={[Qs]:"SHADOWMAP_TYPE_PCF",[Ks]:"SHADOWMAP_TYPE_VSM"};function Fx(i){return Ux[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Ox={[Bi]:"ENVMAP_MODE_REFRACTION"};function Bx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Ox[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const kx={[vl]:"ENVMAP_BLENDING_MULTIPLY",[Wh]:"ENVMAP_BLENDING_MIX",[Xh]:"ENVMAP_BLENDING_ADD"};function zx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":kx[i.combine]||"ENVMAP_BLENDING_NONE"}function Gx(i,e,t,n){const s=i.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=Fx(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=Bx(t),u=zx(t),d=Rx(t),h=Cx(r),g=s.createProgram();let v,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(Zs).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(Zs).join(`
`),m.length>0&&(m+=`
`)):(v=[lf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zs).join(`
`),m=[lf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==si?"#define TONE_MAPPING":"",t.toneMapping!==si?pt.tonemapping_pars_fragment:"",t.toneMapping!==si?Tx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,wx("linearToOutputTexel",t.outputColorSpace),Ax(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Zs).join(`
`)),o=hl(o),o=rf(o,t),o=of(o,t),a=hl(a),a=rf(a,t),a=of(a,t),o=af(o),a=af(a),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===sc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===sc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const _=p+v+o,w=p+m+a,M=tf(s,s.VERTEX_SHADER,_),b=tf(s,s.FRAGMENT_SHADER,w);s.attachShader(g,M),s.attachShader(g,b),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function S(E){if(i.debug.checkShaderErrors){const N=s.getProgramInfoLog(g)||"",U=s.getShaderInfoLog(M)||"",R=s.getShaderInfoLog(b)||"",H=N.trim(),G=U.trim(),k=R.trim();let O=!0,W=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,M,b);else{const P=sf(s,M,"vertex"),$=sf(s,b,"fragment");wt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+H+`
`+P+`
`+$)}else H!==""?lt("WebGLProgram: Program Info Log:",H):(G===""||k==="")&&(W=!1);W&&(E.diagnostics={runnable:O,programLog:H,vertexShader:{log:G,prefix:v},fragmentShader:{log:k,prefix:m}})}s.deleteShader(M),s.deleteShader(b),x=new co(s,g),T=Px(s,g)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let T;this.getAttributes=function(){return T===void 0&&S(this),T};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(g,Mx)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Sx++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=b,this}let Hx=0;class Vx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Wx(e),t.set(e,n)),n}}class Wx{constructor(e){this.id=Hx++,this.code=e,this.usedTimes=0}}function Xx(i){return i===ki||i===mo||i===go}function qx(i,e,t,n,s,r){const o=new Ll,a=new Vx,l=new Set,c=[],f=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,T,D,E,N,U){const R=E.fog,H=N.geometry,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?E.environment:null,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,O=e.get(x.envMap||G,k),W=d[x.type];let P=n.precision;x.precision!==null&&(P=n.getMaxPrecision(x.precision),P!==x.precision&&lt("WebGLProgram.getParameters:",x.precision,"not supported, using",P,"instead."));const $=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,de=$!==void 0?$.length:0;let ve=0;H.morphAttributes.position!==void 0&&(ve=1),H.morphAttributes.normal!==void 0&&(ve=2),H.morphAttributes.color!==void 0&&(ve=3);let Te,ne,ue,me;if(W){const Ne=Hn[W];Te=Ne.vertexShader,ne=Ne.fragmentShader}else{Te=x.vertexShader,ne=x.fragmentShader;const Ne=a.getVertexShaderStage(x),Qe=a.getFragmentShaderStage(x);a.update(x,Ne,Qe),ue=Ne.id,me=Qe.id}const j=i.getRenderTarget(),oe=i.state.buffers.depth.getReversed(),J=N.isInstancedMesh===!0,_e=N.isBatchedMesh===!0,K=!!x.map,Q=!!x.matcap,Se=!!O,be=Se&&O.isPMREMTexture===!0,Re=!!x.aoMap,ae=!!x.lightMap,Oe=!!x.bumpMap&&x.wireframe===!1,Ce=!!x.normalMap,De=!!x.displacementMap,Ie=!!x.emissiveMap,ge=!!x.metalnessMap,re=!!x.roughnessMap,Ae=x.anisotropy>0,B=x.clearcoat>0,Xe=x.diffuseRoughness>0,ze=x.dispersion>0,He=x.retroreflectivity>0,Pe=x.iridescence>0,Je=x.sheen>0,Ze=x.transmission>0,je=Ae&&!!x.anisotropyMap,I=B&&!!x.clearcoatMap,A=B&&!!x.clearcoatNormalMap,le=B&&!!x.clearcoatRoughnessMap,ce=Xe&&!!x.diffuseRoughnessMap,te=Pe&&!!x.iridescenceMap,he=Pe&&!!x.iridescenceThicknessMap,X=Je&&!!x.sheenColorMap,q=Je&&!!x.sheenRoughnessMap,Y=!!x.specularMap,fe=!!x.specularColorMap,ye=!!x.specularIntensityMap,L=Ze&&!!x.transmissionMap,se=Ze&&!!x.thicknessMap,F=!!x.gradientMap,ee=!!x.alphaMap,xe=x.alphaTest>0,Ee=!!x.alphaHash,Be=!!x.extensions;let pe=si;x.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(pe=i.toneMapping);const ke=be?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Ge={shaderID:W,shaderType:x.type,shaderName:x.name,vertexShader:Te,fragmentShader:ne,defines:x.defines,customVertexShaderID:ue,customFragmentShaderID:me,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:P,batching:_e,batchingColor:_e&&N._colorsTexture!==null,instancing:J,instancingColor:J&&N.instanceColor!==null,instancingMorph:J&&N.morphTexture!==null,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:St.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:K,matcap:Q,envMap:Se,envMapMode:Se&&O.mapping,envMapPMREM:be,envMapMaxLod:be?ke.length-1:null,envMapSize:be?ke[0].width:null,aoMap:Re,lightMap:ae,bumpMap:Oe,normalMap:Ce,displacementMap:De,emissiveMap:Ie,normalMapObjectSpace:Ce&&x.normalMapType===Kh,normalMapTangentSpace:Ce&&x.normalMapType===xo,packedNormalMap:Ce&&x.normalMapType===xo&&Xx(x.normalMap.format),metalnessMap:ge,roughnessMap:re,anisotropy:Ae,anisotropyMap:je,clearcoat:B,clearcoatMap:I,clearcoatNormalMap:A,clearcoatRoughnessMap:le,diffuseRoughness:Xe,diffuseRoughnessMap:ce,dispersion:ze,retroreflection:He,iridescence:Pe,iridescenceMap:te,iridescenceThicknessMap:he,sheen:Je,sheenColorMap:X,sheenRoughnessMap:q,specularMap:Y,specularColorMap:fe,specularIntensityMap:ye,transmission:Ze,transmissionMap:L,thicknessMap:se,gradientMap:F,opaque:x.transparent===!1&&x.blending===js&&x.alphaToCoverage===!1,alphaMap:ee,alphaTest:xe,alphaHash:Ee,combine:x.combine,mapUv:K&&h(x.map.channel),aoMapUv:Re&&h(x.aoMap.channel),lightMapUv:ae&&h(x.lightMap.channel),bumpMapUv:Oe&&h(x.bumpMap.channel),normalMapUv:Ce&&h(x.normalMap.channel),displacementMapUv:De&&h(x.displacementMap.channel),emissiveMapUv:Ie&&h(x.emissiveMap.channel),metalnessMapUv:ge&&h(x.metalnessMap.channel),roughnessMapUv:re&&h(x.roughnessMap.channel),anisotropyMapUv:je&&h(x.anisotropyMap.channel),clearcoatMapUv:I&&h(x.clearcoatMap.channel),clearcoatNormalMapUv:A&&h(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:le&&h(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&h(x.diffuseRoughnessMap.channel),iridescenceMapUv:te&&h(x.iridescenceMap.channel),iridescenceThicknessMapUv:he&&h(x.iridescenceThicknessMap.channel),sheenColorMapUv:X&&h(x.sheenColorMap.channel),sheenRoughnessMapUv:q&&h(x.sheenRoughnessMap.channel),specularMapUv:Y&&h(x.specularMap.channel),specularColorMapUv:fe&&h(x.specularColorMap.channel),specularIntensityMapUv:ye&&h(x.specularIntensityMap.channel),transmissionMapUv:L&&h(x.transmissionMap.channel),thicknessMapUv:se&&h(x.thicknessMap.channel),alphaMapUv:ee&&h(x.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Ce||Ae),vertexNormals:!!H.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!H.attributes.uv&&(K||ee),fog:!!R,useFog:x.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||H.attributes.normal===void 0&&Ce===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:oe,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:ve,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(Ne=>Ne.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:pe,decodeVideoTexture:K&&x.map.isVideoTexture===!0&&St.getTransfer(x.map.colorSpace)===Rt,decodeVideoTextureEmissive:Ie&&x.emissiveMap.isVideoTexture===!0&&St.getTransfer(x.emissiveMap.colorSpace)===Rt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Pn,flipSided:x.side===fn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Be&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&x.extensions.multiDraw===!0||_e)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ge.vertexUv1s=l.has(1),Ge.vertexUv2s=l.has(2),Ge.vertexUv3s=l.has(3),l.clear(),Ge}function v(x){const T=[];if(x.shaderID?T.push(x.shaderID):(T.push(x.customVertexShaderID),T.push(x.customFragmentShaderID)),x.defines!==void 0)for(const D in x.defines)T.push(D),T.push(x.defines[D]);return x.isRawShaderMaterial===!1&&(m(T,x),p(T,x)),T.push(x.customProgramCacheKey),T.join()}function m(x,T){x.push(T.precision),x.push(T.outputColorSpace),x.push(T.envMapMode),x.push(T.envMapPMREM),x.push(T.envMapMaxLod),x.push(T.envMapSize),x.push(T.mapUv),x.push(T.alphaMapUv),x.push(T.lightMapUv),x.push(T.aoMapUv),x.push(T.bumpMapUv),x.push(T.normalMapUv),x.push(T.displacementMapUv),x.push(T.emissiveMapUv),x.push(T.metalnessMapUv),x.push(T.roughnessMapUv),x.push(T.anisotropyMapUv),x.push(T.clearcoatMapUv),x.push(T.clearcoatNormalMapUv),x.push(T.clearcoatRoughnessMapUv),x.push(T.diffuseRoughnessMapUv),x.push(T.iridescenceMapUv),x.push(T.iridescenceThicknessMapUv),x.push(T.sheenColorMapUv),x.push(T.sheenRoughnessMapUv),x.push(T.specularMapUv),x.push(T.specularColorMapUv),x.push(T.specularIntensityMapUv),x.push(T.transmissionMapUv),x.push(T.thicknessMapUv),x.push(T.combine),x.push(T.fogExp2),x.push(T.sizeAttenuation),x.push(T.morphTargetsCount),x.push(T.numSunLights),x.push(T.numDirLights),x.push(T.numPointLights),x.push(T.numSpotLights),x.push(T.numSpotLightMaps),x.push(T.numHemiLights),x.push(T.numRectAreaLights),x.push(T.numSunLightShadows),x.push(T.numDirLightShadows),x.push(T.numPointLightShadows),x.push(T.numSpotLightShadows),x.push(T.numSpotLightShadowsWithMaps),x.push(T.numLightProbeGrids),x.push(T.shadowMapType),x.push(T.toneMapping),x.push(T.numClippingPlanes),x.push(T.numClipIntersection),x.push(T.depthPacking)}function p(x,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function _(x){const T=d[x.type];let D;if(T){const E=Hn[T];D=ap.clone(E.uniforms)}else D=x.uniforms;return D}function w(x,T){let D=f.get(T);return D!==void 0?++D.usedTimes:(D=new Gx(i,T,x,s),c.push(D),f.set(T,D)),D}function M(x){if(--x.usedTimes===0){const T=c.indexOf(x);c[T]=c[c.length-1],c.pop(),f.delete(x.cacheKey),x.destroy()}}function b(x){a.remove(x)}function S(){a.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:_,acquireProgram:w,releaseProgram:M,releaseShaderCache:b,programs:c,dispose:S}}function Yx(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Kx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function cf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ff(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d){let h=0;return d.isInstancedMesh&&(h+=2),d.isSkinnedMesh&&(h+=1),h}function a(d,h,g,v,m,p){let _=i[e];return _===void 0?(_={id:d.id,object:d,geometry:h,material:g,materialVariant:o(d),groupOrder:v,renderOrder:d.renderOrder,z:m,group:p},i[e]=_):(_.id=d.id,_.object=d,_.geometry=h,_.material=g,_.materialVariant=o(d),_.groupOrder=v,_.renderOrder=d.renderOrder,_.z=m,_.group=p),e++,_}function l(d,h,g,v,m,p,_){_.reversedDepth===!0&&(m=-m);const w=a(d,h,g,v,m,p);g.transmission>0?n.push(w):g.transparent===!0?s.push(w):t.push(w)}function c(d,h,g,v,m,p){const _=a(d,h,g,v,m,p);g.transmission>0?n.unshift(_):g.transparent===!0?s.unshift(_):t.unshift(_)}function f(d,h){t.length>1&&t.sort(d||Kx),n.length>1&&n.sort(h||cf),s.length>1&&s.sort(h||cf)}function u(){for(let d=e,h=i.length;d<h;d++){const g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:f}}function Zx(){let i=new WeakMap;function e(n,s){const r=i.get(n);let o;return r===void 0?(o=new ff,i.set(n,[o])):s>=r.length?(o=new ff,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Jx(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new Z,color:new nt};break;case"SpotLight":t={position:new Z,direction:new Z,color:new nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Z,color:new nt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Z,skyColor:new nt,groundColor:new nt};break;case"RectAreaLight":t={color:new nt,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return i[e.id]=t,t}}}function $x(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Qx=0;function jx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function e_(i){const e=new Jx,t=$x(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new Z,r=new Et,o=new Et;function a(c){let f=0,u=0,d=0,h=0,g=0,v=0,m=0,p=0,_=0,w=0,M=0,b=0,S=0,x=0,T=0,D=0;c.sort(jx);for(let N=0,U=c.length;N<U;N++){const R=c[N],H=R.color,G=R.intensity,k=R.distance;let O=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===ki?O=R.shadow.map.texture:O=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)f+=H.r*G,u+=H.g*G,d+=H.b*G;else if(R.isSunLight){const W=e.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const P=R.shadow,$=t.get(R);$.shadowIntensity=P.intensity,$.shadowBias=P.bias,$.shadowNormalBias=P.normalBias,$.shadowRadius=P.radius,$.shadowMapSize.copy(P.mapSize).multiply(P.getFrameExtents()),n.sunShadow[g]=$,n.sunShadowMap[g]=O;const de=P.getViewportCount();for(let ve=0;ve<de;ve++)n.sunShadowMatrix[v+ve]=P.getMatrix(ve),n.sunShadowCascade[v+ve]=P._cascadeData[ve];v+=de,g++}n.sun[h]=W,h++}else if(R.isDirectionalLight){const W=e.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const P=R.shadow,$=t.get(R);$.shadowIntensity=P.intensity,$.shadowBias=P.bias,$.shadowNormalBias=P.normalBias,$.shadowRadius=P.radius,$.shadowMapSize=P.mapSize,n.directionalShadow[m]=$,n.directionalShadowMap[m]=O,n.directionalShadowMatrix[m]=R.shadow.matrix,b++}n.directional[m]=W,m++}else if(R.isSpotLight){const W=e.get(R);W.position.setFromMatrixPosition(R.matrixWorld),W.color.copy(H).multiplyScalar(G),W.distance=k,W.coneCos=Math.cos(R.angle),W.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),W.decay=R.decay,n.spot[_]=W;const P=R.shadow;if(R.map&&(n.spotLightMap[T]=R.map,T++,P.updateMatrices(R),R.castShadow&&D++),n.spotLightMatrix[_]=P.matrix,R.castShadow){const $=t.get(R);$.shadowIntensity=P.intensity,$.shadowBias=P.bias,$.shadowNormalBias=P.normalBias,$.shadowRadius=P.radius,$.shadowMapSize=P.mapSize,n.spotShadow[_]=$,n.spotShadowMap[_]=O,x++}_++}else if(R.isRectAreaLight){const W=e.get(R);W.color.copy(H).multiplyScalar(G),W.halfWidth.set(R.width*.5,0,0),W.halfHeight.set(0,R.height*.5,0),n.rectArea[w]=W,w++}else if(R.isPointLight){const W=e.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),W.distance=R.distance,W.decay=R.decay,R.castShadow){const P=R.shadow,$=t.get(R);$.shadowIntensity=P.intensity,$.shadowBias=P.bias,$.shadowNormalBias=P.normalBias,$.shadowRadius=P.radius,$.shadowMapSize=P.mapSize,$.shadowCameraNear=P.camera.near,$.shadowCameraFar=P.camera.far,n.pointShadow[p]=$,n.pointShadowMap[p]=O,n.pointShadowMatrix[p]=R.shadow.matrix,S++}n.point[p]=W,p++}else if(R.isHemisphereLight){const W=e.get(R);W.skyColor.copy(R.color).multiplyScalar(G),W.groundColor.copy(R.groundColor).multiplyScalar(G),n.hemi[M]=W,M++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ke.LTC_FLOAT_1,n.rectAreaLTC2=Ke.LTC_FLOAT_2):(n.rectAreaLTC1=Ke.LTC_HALF_1,n.rectAreaLTC2=Ke.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=u,n.ambient[2]=d;const E=n.hash;(E.sunLength!==h||E.directionalLength!==m||E.pointLength!==p||E.spotLength!==_||E.rectAreaLength!==w||E.hemiLength!==M||E.numSunShadows!==g||E.numDirectionalShadows!==b||E.numPointShadows!==S||E.numSpotShadows!==x||E.numSpotMaps!==T)&&(n.sun.length=h,n.directional.length=m,n.spot.length=_,n.rectArea.length=w,n.point.length=p,n.hemi.length=M,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+T-D,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=D,E.sunLength=h,E.directionalLength=m,E.pointLength=p,E.spotLength=_,E.rectAreaLength=w,E.hemiLength=M,E.numSunShadows=g,E.numDirectionalShadows=b,E.numPointShadows=S,E.numSpotShadows=x,E.numSpotMaps=T,n.version=Qx++)}function l(c,f){let u=0,d=0,h=0,g=0,v=0,m=0;const p=f.matrixWorldInverse;for(let _=0,w=c.length;_<w;_++){const M=c[_];if(M.isSunLight){const b=n.sun[u];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(p),u++}else if(M.isDirectionalLight){const b=n.directional[d];b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),d++}else if(M.isSpotLight){const b=n.spot[g];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),g++}else if(M.isRectAreaLight){const b=n.rectArea[v];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(p),o.identity(),r.copy(M.matrixWorld),r.premultiply(p),o.extractRotation(r),b.halfWidth.set(M.width*.5,0,0),b.halfHeight.set(0,M.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),v++}else if(M.isPointLight){const b=n.point[h];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(p),h++}else if(M.isHemisphereLight){const b=n.hemi[m];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(p),m++}}}return{setup:a,setupView:l,state:n}}function uf(i){const e=new e_(i),t=[],n=[],s=[];function r(u){f.camera=u,t.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){n.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}const f={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function t_(i){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new uf(i),e.set(s,[a])):r>=o.length?(a=new uf(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const n_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,i_=`uniform sampler2D shadow_pass;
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
}`,s_=[new Z(1,0,0),new Z(-1,0,0),new Z(0,1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1)],r_=[new Z(0,-1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,-1,0),new Z(0,-1,0)],hf=new Et,Ws=new Z,da=new Z;function o_(i,e,t){let n=new hr;const s=new Ve,r=new Ve,o=new Dt,a=new dp,l=new pp,c={},f=t.maxTextureSize,u={[Oi]:fn,[fn]:Oi,[Pn]:Pn},d=new Un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ve},radius:{value:4}},vertexShader:n_,fragmentShader:i_}),h=d.clone();h.defines.HORIZONTAL_PASS=1;const g=new Ot;g.setAttribute("position",new Nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ht(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qs;let p=this.type;this.render=function(S,x,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===Eh&&(lt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Qs);const D=i.getRenderTarget(),E=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),U=i.state;U.setBlending(ps),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const R=p!==this.type;R&&x.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(G=>G.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,G=S.length;H<G;H++){const k=S[H],O=k.shadow;if(O===void 0){lt("WebGLShadowMap:",k,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);const W=O.getFrameExtents();s.multiply(W),r.copy(O.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/W.x),s.x=r.x*W.x,O.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/W.y),s.y=r.y*W.y,O.mapSize.y=r.y));const P=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=P,O.map===null||R===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Ks){if(k.isPointLight){lt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new In(s.x,s.y,{format:ki,type:Yn,minFilter:hn,magFilter:hn,generateMipmaps:!1}),O.map.texture.name=k.name+".shadowMap",O.map.depthTexture=new ws(s.x,s.y,xn),O.map.depthTexture.name=k.name+".shadowMapDepth",O.map.depthTexture.format=ai,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Ft,O.map.depthTexture.magFilter=Ft}else k.isPointLight?(O.map=new ql(s.x),O.map.depthTexture=new cu(s.x,qn)):(O.map=new In(s.x,s.y),O.map.depthTexture=new ws(s.x,s.y,qn)),O.map.depthTexture.name=k.name+".shadowMap",O.map.depthTexture.format=ai,this.type===Qs?(O.map.depthTexture.compareFunction=P?Jf:Zf,O.map.depthTexture.minFilter=hn,O.map.depthTexture.magFilter=hn):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Ft,O.map.depthTexture.magFilter=Ft);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);const $=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();k.isPointLight!==!0&&O.updateMatrices(k,T);const de=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:T.layers;for(let ve=0;ve<$;ve++){const Te=O.getCamera(ve);if(k.isPointLight){const ne=O.camera,ue=O.matrix,me=k.distance||ne.far;me!==ne.far&&(ne.far=me,ne.updateProjectionMatrix()),Ws.setFromMatrixPosition(k.matrixWorld),ne.position.copy(Ws),da.copy(ne.position),da.add(s_[ve]),ne.up.copy(r_[ve]),ne.lookAt(da),ne.updateMatrixWorld(),ue.makeTranslation(-Ws.x,-Ws.y,-Ws.z),hf.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),O._frustum.setFromProjectionMatrix(hf,ne.coordinateSystem,ne.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,ve),i.clear();else{ve===0&&(i.setRenderTarget(O.map),i.clear());const ne=O.getViewport(ve);o.set(r.x*ne.x,r.y*ne.y,r.x*ne.z,r.y*ne.w),U.viewport(o)}n=O.getFrustum(ve),M(x,T,Te,k,de,this.type)}O.isPointLightShadow!==!0&&this.type===Ks&&_(O,T),O.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(D,E,N)};function _(S,x){const T=e.update(v);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,h.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),S.mapPass===null?S.mapPass=new In(s.x,s.y,{format:ki,type:Yn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(x,null,T,d,v,null),h.uniforms.shadow_pass.value=S.mapPass.texture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(x,null,T,h,v,null)}function w(S,x,T,D){let E=null;const N=T.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(N!==void 0)E=N;else if(E=T.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const U=E.uuid,R=x.uuid;let H=c[U];H===void 0&&(H={},c[U]=H);let G=H[R];G===void 0&&(G=E.clone(),H[R]=G,x.addEventListener("dispose",b)),E=G}if(E.visible=x.visible,E.wireframe=x.wireframe,D===Ks?E.side=x.shadowSide!==null?x.shadowSide:x.side:E.side=x.shadowSide!==null?x.shadowSide:u[x.side],E.alphaMap=x.alphaMap,E.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,E.map=x.map,E.clipShadows=x.clipShadows,E.clippingPlanes=x.clippingPlanes,E.clipIntersection=x.clipIntersection,E.displacementMap=x.displacementMap,E.displacementScale=x.displacementScale,E.displacementBias=x.displacementBias,E.wireframeLinewidth=x.wireframeLinewidth,E.linewidth=x.linewidth,T.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const U=i.properties.get(E);U.light=T}return E}function M(S,x,T,D,E,N){if(S.visible===!1)return;if(S.layers.test(E)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&N===Ks)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,S.matrixWorld);const H=e.update(S),G=S.material;if(Array.isArray(G)){const k=H.groups;for(let O=0,W=k.length;O<W;O++){const P=k[O],$=G[P.materialIndex];if($&&$.visible){const de=w(S,$,D,N);S.onBeforeShadow(i,S,x,T,H,de,P),i.renderBufferDirect(T,null,H,de,S,P),S.onAfterShadow(i,S,x,T,H,de,P)}}}else if(G.visible){const k=w(S,G,D,N);S.onBeforeShadow(i,S,x,T,H,k,null),i.renderBufferDirect(T,null,H,k,S,null),S.onAfterShadow(i,S,x,T,H,k,null)}}const R=S.children;for(let H=0,G=R.length;H<G;H++)M(R[H],x,T,D,E,N)}function b(S){S.target.removeEventListener("dispose",b);for(const T in c){const D=c[T],E=S.target.uuid;E in D&&(D[E].dispose(),delete D[E])}}}function a_(i,e){function t(){let L=!1;const se=new Dt;let F=null;const ee=new Dt(0,0,0,0);return{setMask:function(xe){F!==xe&&!L&&(i.colorMask(xe,xe,xe,xe),F=xe)},setLocked:function(xe){L=xe},setClear:function(xe,Ee,Be,pe,ke){ke===!0&&(xe*=pe,Ee*=pe,Be*=pe),se.set(xe,Ee,Be,pe),ee.equals(se)===!1&&(i.clearColor(xe,Ee,Be,pe),ee.copy(se))},reset:function(){L=!1,F=null,ee.set(-1,0,0,0)}}}function n(){let L=!1,se=!1,F=null,ee=null,xe=null;return{setReversed:function(Ee){if(se!==Ee){const Be=e.get("EXT_clip_control");Ee?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),se=Ee;const pe=xe;xe=null,this.setClear(pe)}},getReversed:function(){return se},setTest:function(Ee){Ee?oe(i.DEPTH_TEST):J(i.DEPTH_TEST)},setMask:function(Ee){F!==Ee&&!L&&(i.depthMask(Ee),F=Ee)},setFunc:function(Ee){if(se&&(Ee=sd[Ee]),ee!==Ee){switch(Ee){case Ea:i.depthFunc(i.NEVER);break;case Ta:i.depthFunc(i.ALWAYS);break;case Aa:i.depthFunc(i.LESS);break;case ar:i.depthFunc(i.LEQUAL);break;case Ra:i.depthFunc(i.EQUAL);break;case Ca:i.depthFunc(i.GEQUAL);break;case Pa:i.depthFunc(i.GREATER);break;case La:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ee=Ee}},setLocked:function(Ee){L=Ee},setClear:function(Ee){xe!==Ee&&(xe=Ee,se&&(Ee=1-Ee),i.clearDepth(Ee))},reset:function(){L=!1,F=null,ee=null,xe=null,se=!1}}}function s(){let L=!1,se=null,F=null,ee=null,xe=null,Ee=null,Be=null,pe=null,ke=null;return{setTest:function(Ge){L||(Ge?oe(i.STENCIL_TEST):J(i.STENCIL_TEST))},setMask:function(Ge){se!==Ge&&!L&&(i.stencilMask(Ge),se=Ge)},setFunc:function(Ge,Ne,Qe){(F!==Ge||ee!==Ne||xe!==Qe)&&(i.stencilFunc(Ge,Ne,Qe),F=Ge,ee=Ne,xe=Qe)},setOp:function(Ge,Ne,Qe){(Ee!==Ge||Be!==Ne||pe!==Qe)&&(i.stencilOp(Ge,Ne,Qe),Ee=Ge,Be=Ne,pe=Qe)},setLocked:function(Ge){L=Ge},setClear:function(Ge){ke!==Ge&&(i.clearStencil(Ge),ke=Ge)},reset:function(){L=!1,se=null,F=null,ee=null,xe=null,Ee=null,Be=null,pe=null,ke=null}}}const r=new t,o=new n,a=new s;let l={};const c=new WeakMap;let f={},u={},d={},h=new WeakMap,g=[],v=null,m=!1,p=null,_=null,w=null,M=null,b=null,S=null,x=null,T=new nt(0,0,0),D=0,E=!1,N=null,U=null,R=null,H=null,G=null;const k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,W=0;const P=i.getParameter(i.VERSION);P.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(P)[1]),O=W>=1):P.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),O=W>=2);let $=null,de={};const ve=i.getParameter(i.SCISSOR_BOX),Te=i.getParameter(i.VIEWPORT),ne=new Dt().fromArray(ve),ue=new Dt().fromArray(Te);function me(L,se,F,ee){const xe=new Uint8Array(4),Ee=i.createTexture();i.bindTexture(L,Ee),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Be=0;Be<F;Be++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(se,0,i.RGBA,1,1,ee,0,i.RGBA,i.UNSIGNED_BYTE,xe):i.texImage2D(se+Be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xe);return Ee}const j={};j[i.TEXTURE_2D]=me(i.TEXTURE_2D,i.TEXTURE_2D,1),j[i.TEXTURE_CUBE_MAP]=me(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[i.TEXTURE_2D_ARRAY]=me(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),j[i.TEXTURE_3D]=me(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),oe(i.DEPTH_TEST),o.setFunc(ar),Ce(!1),De(ec),oe(i.CULL_FACE),ae(ps);function oe(L){f[L]!==!0&&(i.enable(L),f[L]=!0)}function J(L){f[L]!==!1&&(i.disable(L),f[L]=!1)}function _e(L,se){return L===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===se&&d[i.READ_FRAMEBUFFER]===se?!1:(i.bindFramebuffer(i.FRAMEBUFFER,se),d[i.DRAW_FRAMEBUFFER]=se,d[i.READ_FRAMEBUFFER]=se,!0):d[L]===se?!1:(i.bindFramebuffer(L,se),d[L]=se,!0)}function K(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),d[L]||null}function Q(L,se){let F=g,ee=!1;if(L){F=h.get(se),F===void 0&&(F=[],h.set(se,F));const xe=L.textures;if(F.length!==xe.length||F[0]!==i.COLOR_ATTACHMENT0){for(let Ee=0,Be=xe.length;Ee<Be;Ee++)F[Ee]=i.COLOR_ATTACHMENT0+Ee;F.length=xe.length,ee=!0}}else F[0]!==i.BACK&&(F[0]=i.BACK,ee=!0);ee&&i.drawBuffers(F)}function Se(L){return v!==L?(i.useProgram(L),v=L,!0):!1}const be={[us]:i.FUNC_ADD,[Ah]:i.FUNC_SUBTRACT,[Rh]:i.FUNC_REVERSE_SUBTRACT};be[Ch]=i.MIN,be[Ph]=i.MAX;const Re={[Lh]:i.ZERO,[Dh]:i.ONE,[Ih]:i.SRC_COLOR,[If]:i.SRC_ALPHA,[kh]:i.SRC_ALPHA_SATURATE,[Oh]:i.DST_COLOR,[Uh]:i.DST_ALPHA,[Nh]:i.ONE_MINUS_SRC_COLOR,[Nf]:i.ONE_MINUS_SRC_ALPHA,[Bh]:i.ONE_MINUS_DST_COLOR,[Fh]:i.ONE_MINUS_DST_ALPHA,[zh]:i.CONSTANT_COLOR,[Gh]:i.ONE_MINUS_CONSTANT_COLOR,[Hh]:i.CONSTANT_ALPHA,[Vh]:i.ONE_MINUS_CONSTANT_ALPHA};function ae(L,se,F,ee,xe,Ee,Be,pe,ke,Ge){if(L===ps){m===!0&&(J(i.BLEND),m=!1);return}if(m===!1&&(oe(i.BLEND),m=!0),L!==Th){if(L!==p||Ge!==E){if((_!==us||b!==us)&&(i.blendEquation(i.FUNC_ADD),_=us,b=us),Ge)switch(L){case js:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case or:i.blendFunc(i.ONE,i.ONE);break;case tc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case nc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:wt("WebGLState: Invalid blending: ",L);break}else switch(L){case js:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case or:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case tc:wt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case nc:wt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:wt("WebGLState: Invalid blending: ",L);break}w=null,M=null,S=null,x=null,T.set(0,0,0),D=0,p=L,E=Ge}return}xe=xe||se,Ee=Ee||F,Be=Be||ee,(se!==_||xe!==b)&&(i.blendEquationSeparate(be[se],be[xe]),_=se,b=xe),(F!==w||ee!==M||Ee!==S||Be!==x)&&(i.blendFuncSeparate(Re[F],Re[ee],Re[Ee],Re[Be]),w=F,M=ee,S=Ee,x=Be),(pe.equals(T)===!1||ke!==D)&&(i.blendColor(pe.r,pe.g,pe.b,ke),T.copy(pe),D=ke),p=L,E=!1}function Oe(L,se){L.side===Pn?J(i.CULL_FACE):oe(i.CULL_FACE);let F=L.side===fn;se&&(F=!F),Ce(F),L.blending===js&&L.transparent===!1?ae(ps):ae(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);const ee=L.stencilWrite;a.setTest(ee),ee&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ge(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?oe(i.SAMPLE_ALPHA_TO_COVERAGE):J(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(L){N!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),N=L)}function De(L){L!==bh?(oe(i.CULL_FACE),L!==U&&(L===ec?i.cullFace(i.BACK):L===wh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):J(i.CULL_FACE),U=L}function Ie(L){L!==R&&(O&&i.lineWidth(L),R=L)}function ge(L,se,F){L?(oe(i.POLYGON_OFFSET_FILL),(H!==se||G!==F)&&(H=se,G=F,o.getReversed()&&(se=-se,F=-F),i.polygonOffset(se,F))):J(i.POLYGON_OFFSET_FILL)}function re(L){L?oe(i.SCISSOR_TEST):J(i.SCISSOR_TEST)}function Ae(L){L===void 0&&(L=i.TEXTURE0+k-1),$!==L&&(i.activeTexture(L),$=L)}function B(L,se,F){F===void 0&&($===null?F=i.TEXTURE0+k-1:F=$);let ee=de[F];ee===void 0&&(ee={type:void 0,texture:void 0},de[F]=ee),(ee.type!==L||ee.texture!==se)&&($!==F&&(i.activeTexture(F),$=F),i.bindTexture(L,se||j[L]),ee.type=L,ee.texture=se)}function Xe(){const L=de[$];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function ze(){try{i.compressedTexImage2D(...arguments)}catch(L){wt("WebGLState:",L)}}function He(){try{i.compressedTexImage3D(...arguments)}catch(L){wt("WebGLState:",L)}}function Pe(){try{i.texSubImage2D(...arguments)}catch(L){wt("WebGLState:",L)}}function Je(){try{i.texSubImage3D(...arguments)}catch(L){wt("WebGLState:",L)}}function Ze(){try{i.compressedTexSubImage2D(...arguments)}catch(L){wt("WebGLState:",L)}}function je(){try{i.compressedTexSubImage3D(...arguments)}catch(L){wt("WebGLState:",L)}}function I(){try{i.texStorage2D(...arguments)}catch(L){wt("WebGLState:",L)}}function A(){try{i.texStorage3D(...arguments)}catch(L){wt("WebGLState:",L)}}function le(){try{i.texImage2D(...arguments)}catch(L){wt("WebGLState:",L)}}function ce(){try{i.texImage3D(...arguments)}catch(L){wt("WebGLState:",L)}}function te(L){return u[L]!==void 0?u[L]:i.getParameter(L)}function he(L,se){u[L]!==se&&(i.pixelStorei(L,se),u[L]=se)}function X(L){ne.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),ne.copy(L))}function q(L){ue.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),ue.copy(L))}function Y(L,se){let F=c.get(se);F===void 0&&(F=new WeakMap,c.set(se,F));let ee=F.get(L);ee===void 0&&(ee=i.getUniformBlockIndex(se,L.name),i.uniformBlockBinding(se,ee,ee),F.set(L,ee))}function fe(L,se,F){const xe=c.get(se).get(L);l[xe]!==F&&(i.bindBufferBase(i.UNIFORM_BUFFER,xe,F),l[xe]=F)}function ye(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},u={},$=null,de={},d={},l={},h=new WeakMap,g=[],v=null,m=!1,p=null,_=null,w=null,M=null,b=null,S=null,x=null,T=new nt(0,0,0),D=0,E=!1,N=null,U=null,R=null,H=null,G=null,ne.set(0,0,i.canvas.width,i.canvas.height),ue.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:oe,disable:J,bindFramebuffer:_e,getBoundFramebuffer:K,drawBuffers:Q,useProgram:Se,setBlending:ae,setMaterial:Oe,setFlipSided:Ce,setCullFace:De,setLineWidth:Ie,setPolygonOffset:ge,setScissorTest:re,activeTexture:Ae,bindTexture:B,unbindTexture:Xe,compressedTexImage2D:ze,compressedTexImage3D:He,texImage2D:le,texImage3D:ce,pixelStorei:he,getParameter:te,updateUBOMapping:Y,uniformBlockBinding:fe,texStorage2D:I,texStorage3D:A,texSubImage2D:Pe,texSubImage3D:Je,compressedTexSubImage2D:Ze,compressedTexSubImage3D:je,scissor:X,viewport:q,reset:ye}}function l_(i,e,t,n,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ve,f=new WeakMap,u=new Set;let d;const h=new WeakMap,g=new Set,v=new FinalizationRegistry(I=>g.delete(I));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(I,A){return m?new OffscreenCanvas(I,A):fr("canvas")}function _(I,A,le){let ce=1;const te=je(I);if((te.width>le||te.height>le)&&(ce=le/Math.max(te.width,te.height)),ce<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const he=Math.floor(ce*te.width),X=Math.floor(ce*te.height);d===void 0&&(d=p(he,X));const q=A?p(he,X):d;return q.width=he,q.height=X,q.getContext("2d").drawImage(I,0,0,he,X),lt("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+he+"x"+X+")."),q}else return"data"in I&&lt("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),I;return I}function w(I){return I.type===xn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function M(I){i.generateMipmap(I)}function b(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(I,A,le,ce,te,he=!1){if(I!==null){if(i[I]!==void 0)return i[I];lt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let X;ce&&(X=e.get("EXT_texture_norm16"),X||lt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=A;if(A===i.RED&&(le===i.FLOAT&&(q=i.R32F),le===i.HALF_FLOAT&&(q=i.R16F),le===i.UNSIGNED_BYTE&&(q=i.R8),le===i.UNSIGNED_SHORT&&X&&(q=X.R16_EXT),le===i.SHORT&&X&&(q=X.R16_SNORM_EXT)),A===i.RED_INTEGER&&(le===i.UNSIGNED_BYTE&&(q=i.R8UI),le===i.UNSIGNED_SHORT&&(q=i.R16UI),le===i.UNSIGNED_INT&&(q=i.R32UI),le===i.BYTE&&(q=i.R8I),le===i.SHORT&&(q=i.R16I),le===i.INT&&(q=i.R32I)),A===i.RG&&(le===i.FLOAT&&(q=i.RG32F),le===i.HALF_FLOAT&&(q=i.RG16F),le===i.UNSIGNED_BYTE&&(q=i.RG8),le===i.UNSIGNED_SHORT&&X&&(q=X.RG16_EXT),le===i.SHORT&&X&&(q=X.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(le===i.UNSIGNED_BYTE&&(q=i.RG8UI),le===i.UNSIGNED_SHORT&&(q=i.RG16UI),le===i.UNSIGNED_INT&&(q=i.RG32UI),le===i.BYTE&&(q=i.RG8I),le===i.SHORT&&(q=i.RG16I),le===i.INT&&(q=i.RG32I)),A===i.RGB_INTEGER&&(le===i.UNSIGNED_BYTE&&(q=i.RGB8UI),le===i.UNSIGNED_SHORT&&(q=i.RGB16UI),le===i.UNSIGNED_INT&&(q=i.RGB32UI),le===i.BYTE&&(q=i.RGB8I),le===i.SHORT&&(q=i.RGB16I),le===i.INT&&(q=i.RGB32I)),A===i.RGBA_INTEGER&&(le===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),le===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),le===i.UNSIGNED_INT&&(q=i.RGBA32UI),le===i.BYTE&&(q=i.RGBA8I),le===i.SHORT&&(q=i.RGBA16I),le===i.INT&&(q=i.RGBA32I)),A===i.RGB&&(le===i.UNSIGNED_SHORT&&X&&(q=X.RGB16_EXT),le===i.SHORT&&X&&(q=X.RGB16_SNORM_EXT),le===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),le===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),A===i.RGBA){const Y=he?vo:St.getTransfer(te);le===i.FLOAT&&(q=i.RGBA32F),le===i.HALF_FLOAT&&(q=i.RGBA16F),le===i.UNSIGNED_BYTE&&(q=Y===Rt?i.SRGB8_ALPHA8:i.RGBA8),le===i.UNSIGNED_SHORT&&X&&(q=X.RGBA16_EXT),le===i.SHORT&&X&&(q=X.RGBA16_SNORM_EXT),le===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),le===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function x(I,A){let le;return I?A===null||A===qn||A===Ss?le=i.DEPTH24_STENCIL8:A===xn?le=i.DEPTH32F_STENCIL8:A===lr&&(le=i.DEPTH24_STENCIL8,lt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===qn||A===Ss?le=i.DEPTH_COMPONENT24:A===xn?le=i.DEPTH_COMPONENT32F:A===lr&&(le=i.DEPTH_COMPONENT16),le}function T(I,A){return w(I)===!0||I.isFramebufferTexture&&I.minFilter!==Ft&&I.minFilter!==hn?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function D(I){const A=new WeakRef(I);n.get(I).__ref=A,g.add(A),v.register(I,A,A)}function E(I){const A=n.get(I).__ref;A!==void 0&&(g.delete(A),v.unregister(A))}function N(I){R(I.target)}function U(I){H(I.target)}function R(I){I.removeEventListener("dispose",N),E(I),k(I),I.isVideoTexture&&f.delete(I),I.isHTMLTexture&&u.delete(I)}function H(I){I.removeEventListener("dispose",U),E(I),W(I)}function G(){for(const I of g){const A=I.deref();A!==void 0&&(A.isRenderTarget===!0?H(A):R(A))}g.clear(),u.clear()}function k(I){const A=n.get(I);if(A.__webglInit===void 0)return;const le=I.source,ce=h.get(le);if(ce){const te=ce[A.__cacheKey];te.usedTimes--,te.usedTimes===0&&O(I),Object.keys(ce).length===0&&h.delete(le)}n.remove(I)}function O(I){const A=n.get(I);i.deleteTexture(A.__webglTexture);const le=I.source,ce=h.get(le);delete ce[A.__cacheKey],o.memory.textures--}function W(I){const A=n.get(I);A.__depthDisposeCallback&&A.__depthDisposeCallback();const le=I.depthTexture;if(le&&le.renderTarget===I&&R(le),I.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(A.__webglFramebuffer[te]))for(let he=0;he<A.__webglFramebuffer[te].length;he++)i.deleteFramebuffer(A.__webglFramebuffer[te][he]);else i.deleteFramebuffer(A.__webglFramebuffer[te]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[te])}else{if(Array.isArray(A.__webglFramebuffer))for(let te=0;te<A.__webglFramebuffer.length;te++)i.deleteFramebuffer(A.__webglFramebuffer[te]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let te=0;te<A.__webglColorRenderbuffer.length;te++)A.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[te]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const ce=I.textures;for(let te=0,he=ce.length;te<he;te++){const X=n.get(ce[te]);X.__webglTexture&&(i.deleteTexture(X.__webglTexture),o.memory.textures--),n.remove(ce[te])}n.remove(I)}let P=0;function $(){P=0}function de(){return P}function ve(I){P=I}function Te(){const I=P;return I>=s.maxTextures&&lt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),P+=1,I}function ne(I){const A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.mipmapsAutoUpdate),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function ue(I,A){const le=n.get(I);if(I.isVideoTexture&&Je(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&le.__version!==I.version){const ce=I.image;if(ce===null)lt("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)lt("WebGLRenderer: Texture marked for update but image is incomplete");else{ae(le,I,A);return}}else I.isExternalTexture&&(le.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,le.__webglTexture,i.TEXTURE0+A)}function me(I,A){const le=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&le.__version!==I.version){ae(le,I,A);return}else I.isExternalTexture&&(le.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,le.__webglTexture,i.TEXTURE0+A)}function j(I,A){const le=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&le.__version!==I.version){ae(le,I,A);return}t.bindTexture(i.TEXTURE_3D,le.__webglTexture,i.TEXTURE0+A)}function oe(I,A){const le=n.get(I);if(I.version>0&&le.__version!==I.version){Oe(le,I,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,le.__webglTexture,i.TEXTURE0+A)}const J={[Da]:i.REPEAT,[ii]:i.CLAMP_TO_EDGE,[Ia]:i.MIRRORED_REPEAT},_e={[Ft]:i.NEAREST,[Fo]:i.NEAREST_MIPMAP_NEAREST,[ic]:i.NEAREST_MIPMAP_LINEAR,[hn]:i.LINEAR,[qh]:i.LINEAR_MIPMAP_NEAREST,[Ms]:i.LINEAR_MIPMAP_LINEAR},K={[Jh]:i.NEVER,[$f]:i.ALWAYS,[$h]:i.LESS,[Zf]:i.LEQUAL,[Qh]:i.EQUAL,[Jf]:i.GEQUAL,[jh]:i.GREATER,[ed]:i.NOTEQUAL};function Q(I,A){let le=A.magFilter,ce=A.minFilter;if(A.type===xn&&A.format!==ai&&A.format!==ei&&e.has("OES_texture_float_linear")===!1&&((le!==Ft||ce!==Ft&&ce!==Fo)&&Dn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),le=Ft,ce=ce!==Ft&&ce!==hn&&A.mipmaps.length>0?Fo:Ft),i.texParameteri(I,i.TEXTURE_WRAP_S,J[A.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,J[A.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,J[A.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,_e[le]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,_e[ce]),A.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,K[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Ft||A.minFilter!==ic&&A.minFilter!==Ms||A.type===xn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){const te=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Se(I,A){let le=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",N),D(A));const ce=A.source;let te=h.get(ce);te===void 0&&(te={},h.set(ce,te));const he=ne(A);if(he!==I.__cacheKey){te[he]===void 0&&(te[he]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,le=!0),te[he].usedTimes++;const X=te[I.__cacheKey];X!==void 0&&(te[I.__cacheKey].usedTimes--,X.usedTimes===0&&O(A)),I.__cacheKey=he,I.__webglTexture=te[he].texture}return le}function be(I,A,le){return Math.floor(Math.floor(I/le)/A)}function Re(I,A,le,ce){const he=I.updateRanges;if(he.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,le,ce,A.data);else{he.sort((ye,L)=>ye.start-L.start);let X=0;for(let ye=1;ye<he.length;ye++){const L=he[X],se=he[ye],F=L.start+L.count,ee=be(se.start,A.width,4),xe=be(L.start,A.width,4);se.start<=F+1&&ee===xe&&be(se.start+se.count-1,A.width,4)===ee?L.count=Math.max(L.count,se.start+se.count-L.start):(++X,he[X]=se)}he.length=X+1;const q=t.getParameter(i.UNPACK_ROW_LENGTH),Y=t.getParameter(i.UNPACK_SKIP_PIXELS),fe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let ye=0,L=he.length;ye<L;ye++){const se=he[ye],F=Math.floor(se.start/4),ee=Math.ceil(se.count/4),xe=F%A.width,Ee=Math.floor(F/A.width),Be=ee,pe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,xe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ee),t.texSubImage2D(i.TEXTURE_2D,0,xe,Ee,Be,pe,le,ce,A.data)}I.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,q),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Y),t.pixelStorei(i.UNPACK_SKIP_ROWS,fe)}}function ae(I,A,le){let ce=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ce=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ce=i.TEXTURE_3D);const te=Se(I,A),he=A.source;t.bindTexture(ce,I.__webglTexture,i.TEXTURE0+le);const X=n.get(he);if(he.version!==X.__version||te===!0){if(t.activeTexture(i.TEXTURE0+le),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){const pe=St.getPrimaries(St.workingColorSpace),ke=A.colorSpace===_i?null:St.getPrimaries(A.colorSpace),Ge=A.colorSpace===_i||pe===ke?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge)}t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let Y=_(A.image,!1,s.maxTextureSize);Y=Ze(A,Y);const fe=r.convert(A.format,A.colorSpace),ye=r.convert(A.type);let L=S(A.internalFormat,fe,ye,A.normalized,A.colorSpace,A.isVideoTexture);Q(ce,A);let se;const F=A.mipmaps,ee=A.isVideoTexture!==!0,xe=X.__version===void 0||te===!0,Ee=he.dataReady,Be=T(A,Y);if(A.isDepthTexture)L=x(A.format===ei,A.type),xe&&(ee?t.texStorage2D(i.TEXTURE_2D,1,L,Y.width,Y.height):t.texImage2D(i.TEXTURE_2D,0,L,Y.width,Y.height,0,fe,ye,null));else if(A.isDataTexture)if(F.length>0){ee&&xe&&t.texStorage2D(i.TEXTURE_2D,Be,L,F[0].width,F[0].height);for(let pe=0,ke=F.length;pe<ke;pe++)se=F[pe],ee?Ee&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,se.width,se.height,fe,ye,se.data):t.texImage2D(i.TEXTURE_2D,pe,L,se.width,se.height,0,fe,ye,se.data);A.generateMipmaps=!1}else ee?(xe&&t.texStorage2D(i.TEXTURE_2D,Be,L,Y.width,Y.height),Ee&&Re(A,Y,fe,ye)):t.texImage2D(i.TEXTURE_2D,0,L,Y.width,Y.height,0,fe,ye,Y.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){ee&&xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Be,L,F[0].width,F[0].height,Y.depth);for(let pe=0,ke=F.length;pe<ke;pe++)if(se=F[pe],A.format!==Xn)if(fe!==null)if(ee){if(Ee)if(A.layerUpdates.size>0){const Ge=Wc(se.width,se.height,A.format,A.type);for(const Ne of A.layerUpdates){const Qe=se.data.subarray(Ne*Ge/se.data.BYTES_PER_ELEMENT,(Ne+1)*Ge/se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,Ne,se.width,se.height,1,fe,Qe)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,se.width,se.height,Y.depth,fe,se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pe,L,se.width,se.height,Y.depth,0,se.data,0,0);else lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ee?Ee&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,se.width,se.height,Y.depth,fe,ye,se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,pe,L,se.width,se.height,Y.depth,0,fe,ye,se.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{ee&&xe&&t.texStorage2D(i.TEXTURE_2D,Be,L,F[0].width,F[0].height);for(let pe=0,ke=F.length;pe<ke;pe++)se=F[pe],A.format!==Xn?fe!==null?ee?Ee&&t.compressedTexSubImage2D(i.TEXTURE_2D,pe,0,0,se.width,se.height,fe,se.data):t.compressedTexImage2D(i.TEXTURE_2D,pe,L,se.width,se.height,0,se.data):lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ee?Ee&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,se.width,se.height,fe,ye,se.data):t.texImage2D(i.TEXTURE_2D,pe,L,se.width,se.height,0,fe,ye,se.data)}else if(A.isDataArrayTexture)if(ee){if(xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Be,L,Y.width,Y.height,Y.depth),Ee)if(A.layerUpdates.size>0){const pe=Wc(Y.width,Y.height,A.format,A.type);for(const ke of A.layerUpdates){const Ge=Y.data.subarray(ke*pe/Y.data.BYTES_PER_ELEMENT,(ke+1)*pe/Y.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ke,Y.width,Y.height,1,fe,ye,Ge)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,fe,ye,Y.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,L,Y.width,Y.height,Y.depth,0,fe,ye,Y.data);else if(A.isData3DTexture)ee?(xe&&t.texStorage3D(i.TEXTURE_3D,Be,L,Y.width,Y.height,Y.depth),Ee&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,fe,ye,Y.data)):t.texImage3D(i.TEXTURE_3D,0,L,Y.width,Y.height,Y.depth,0,fe,ye,Y.data);else if(A.isFramebufferTexture){if(xe)if(ee)t.texStorage2D(i.TEXTURE_2D,Be,L,Y.width,Y.height);else{let pe=Y.width,ke=Y.height;for(let Ge=0;Ge<Be;Ge++)t.texImage2D(i.TEXTURE_2D,Ge,L,pe,ke,0,fe,ye,null),pe>>=1,ke>>=1}}else if(A.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){const pe=i.canvas;if(pe.getAttribute("content")!=="drawable"&&pe.setAttribute("content","drawable"),Y.hasAttribute("drawable")||Y.setAttribute("drawable",""),Y.parentNode!==pe){pe.appendChild(Y),u.add(A),pe.onpaint=Qe=>{const ot=Qe.changedElements;for(const st of u)ot.includes(st.image)&&(st.needsUpdate=!0)},pe.requestPaint();return}let ke;try{ke=pe.getElementImageDefaultSize(Y)}catch(Qe){if(Qe.name!=="InvalidStateError")throw Qe;pe.requestPaint();return}const Ge=Math.ceil(ke.width),Ne=Math.ceil(ke.height);if(Ge===0||Ne===0)return;(xe||I.__width!==Ge||I.__height!==Ne)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ge,Ne,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=Ge,I.__height=Ne),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Y,{width:Ge,height:Ne}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(F.length>0){if(ee&&xe){const pe=je(F[0]);t.texStorage2D(i.TEXTURE_2D,Be,L,pe.width,pe.height)}for(let pe=0,ke=F.length;pe<ke;pe++)se=F[pe],ee?Ee&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,fe,ye,se):t.texImage2D(i.TEXTURE_2D,pe,L,fe,ye,se);A.generateMipmaps=!1}else if(ee){if(xe){const pe=je(Y);t.texStorage2D(i.TEXTURE_2D,Be,L,pe.width,pe.height)}Ee&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,fe,ye,Y)}else t.texImage2D(i.TEXTURE_2D,0,L,fe,ye,Y);w(A)&&A.mipmapsAutoUpdate===!0&&M(ce),X.__version=he.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function Oe(I,A,le){if(A.image.length!==6)return;const ce=Se(I,A),te=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+le);const he=n.get(te);if(te.version!==he.__version||ce===!0){t.activeTexture(i.TEXTURE0+le);const X=St.getPrimaries(St.workingColorSpace),q=A.colorSpace===_i?null:St.getPrimaries(A.colorSpace),Y=A.colorSpace===_i||X===q?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);const fe=A.isCompressedTexture||A.image[0].isCompressedTexture,ye=A.image[0]&&A.image[0].isDataTexture,L=[];for(let Ne=0;Ne<6;Ne++)!fe&&!ye?L[Ne]=_(A.image[Ne],!0,s.maxCubemapSize):L[Ne]=ye?A.image[Ne].image:A.image[Ne],L[Ne]=Ze(A,L[Ne]);const se=L[0],F=r.convert(A.format,A.colorSpace),ee=r.convert(A.type);let xe=S(A.internalFormat,F,ee,A.normalized,A.colorSpace);const Ee=A.isVideoTexture!==!0,Be=he.__version===void 0||ce===!0,pe=te.dataReady;let ke=T(A,se);Q(i.TEXTURE_CUBE_MAP,A);let Ge;if(A.isDepthTexture){if(xe=x(A.format===ei,A.type),Be)if(Ee)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,xe,se.width,se.height);else for(let Ne=0;Ne<6;Ne++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,xe,se.width,se.height,0,F,ee,null)}else if(fe){Ee&&Be&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ke,xe,se.width,se.height);for(let Ne=0;Ne<6;Ne++){Ge=L[Ne].mipmaps;for(let Qe=0;Qe<Ge.length;Qe++){const ot=Ge[Qe];A.format!==Xn?F!==null?Ee?pe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Qe,0,0,ot.width,ot.height,F,ot.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Qe,xe,ot.width,ot.height,0,ot.data):lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ee?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Qe,0,0,ot.width,ot.height,F,ee,ot.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Qe,xe,ot.width,ot.height,0,F,ee,ot.data)}}}else{if(Ge=A.mipmaps,Ee&&Be){Ge.length>0&&ke++;const Ne=je(L[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ke,xe,Ne.width,Ne.height)}for(let Ne=0;Ne<6;Ne++)if(ye){Ee?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,L[Ne].width,L[Ne].height,F,ee,L[Ne].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,xe,L[Ne].width,L[Ne].height,0,F,ee,L[Ne].data);for(let Qe=0;Qe<Ge.length;Qe++){const st=Ge[Qe].image[Ne].image;Ee?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Qe+1,0,0,st.width,st.height,F,ee,st.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Qe+1,xe,st.width,st.height,0,F,ee,st.data)}}else{Ee?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,F,ee,L[Ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,xe,F,ee,L[Ne]);for(let Qe=0;Qe<Ge.length;Qe++){const ot=Ge[Qe];Ee?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Qe+1,0,0,F,ee,ot.image[Ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Qe+1,xe,F,ee,ot.image[Ne])}}}w(A)&&A.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),he.__version=te.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function Ce(I,A,le,ce,te,he){const X=r.convert(le.format,le.colorSpace),q=r.convert(le.type),Y=S(le.internalFormat,X,q,le.normalized,le.colorSpace),fe=n.get(A),ye=n.get(le);if(ye.__renderTarget=A,!fe.__hasExternalTextures){const L=Math.max(1,A.width>>he),se=Math.max(1,A.height>>he);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?t.texImage3D(te,he,Y,L,se,A.depth,0,X,q,null):t.texImage2D(te,he,Y,L,se,0,X,q,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),Pe(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,te,ye.__webglTexture,0,He(A)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ce,te,ye.__webglTexture,he),t.bindFramebuffer(i.FRAMEBUFFER,null)}function De(I,A,le){if(i.bindRenderbuffer(i.RENDERBUFFER,I),A.depthBuffer){const ce=A.depthTexture,te=ce&&ce.isDepthTexture?ce.type:null,he=x(A.stencilBuffer,te),X=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Pe(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,He(A),he,A.width,A.height):le?i.renderbufferStorageMultisample(i.RENDERBUFFER,He(A),he,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,he,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,X,i.RENDERBUFFER,I)}else{const ce=A.textures;for(let te=0;te<ce.length;te++){const he=ce[te],X=r.convert(he.format,he.colorSpace),q=r.convert(he.type),Y=S(he.internalFormat,X,q,he.normalized,he.colorSpace);Pe(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,He(A),Y,A.width,A.height):le?i.renderbufferStorageMultisample(i.RENDERBUFFER,He(A),Y,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Y,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ie(I,A,le){const ce=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const te=n.get(A.depthTexture);te.__renderTarget=A;const he=ce?A.depthTexture.image[0]:A.depthTexture.image;(!te.__webglTexture||he.width!==A.width||he.height!==A.height)&&(he.width=A.width,he.height=A.height,A.depthTexture.needsUpdate=!0),ce?oe(A.depthTexture,0):ue(A.depthTexture,0);const X=te.__webglTexture,q=He(A),Y=ce?i.TEXTURE_CUBE_MAP_POSITIVE_X+le:i.TEXTURE_2D,fe=A.depthTexture.format===ei?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===ai)Pe(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,Y,X,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,fe,Y,X,0);else if(A.depthTexture.format===ei)Pe(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,Y,X,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,fe,Y,X,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ge(I){const A=n.get(I),le=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){const ce=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ce){const te=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ce.removeEventListener("dispose",te)};ce.addEventListener("dispose",te),A.__depthDisposeCallback=te}A.__boundDepthTexture=ce}if(I.depthTexture&&!A.__autoAllocateDepthBuffer)if(le)for(let ce=0;ce<6;ce++)Ie(A.__webglFramebuffer[ce],I,ce);else I.texture.mipmaps.length>0?Ie(A.__webglFramebuffer[0],I,0):Ie(A.__webglFramebuffer,I,0);else if(le){A.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[ce]),A.__webglDepthbuffer[ce]===void 0)A.__webglDepthbuffer[ce]=i.createRenderbuffer(),De(A.__webglDepthbuffer[ce],I,!1);else{const te=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=A.__webglDepthbuffer[ce];i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,he)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),De(A.__webglDepthbuffer,I,!1);else{const te=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,he)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function re(I,A,le){const ce=n.get(I);A!==void 0&&Ce(ce.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),le!==void 0&&ge(I)}function Ae(I){const A=I.texture,le=n.get(I),ce=n.get(A);I.addEventListener("dispose",U),D(I);const te=I.textures,he=I.isWebGLCubeRenderTarget===!0,X=te.length>1;if(X||(ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture()),ce.__version=A.version,o.memory.textures++),he){le.__webglFramebuffer=[];for(let q=0;q<6;q++)if(A.mipmaps.length>0){le.__webglFramebuffer[q]=[];for(let Y=0;Y<A.mipmaps.length;Y++)le.__webglFramebuffer[q][Y]=i.createFramebuffer()}else le.__webglFramebuffer[q]=i.createFramebuffer()}else{if(A.mipmaps.length>0){le.__webglFramebuffer=[];for(let q=0;q<A.mipmaps.length;q++)le.__webglFramebuffer[q]=i.createFramebuffer()}else le.__webglFramebuffer=i.createFramebuffer();if(X)for(let q=0,Y=te.length;q<Y;q++){const fe=n.get(te[q]);fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&Pe(I)===!1){le.__webglMultisampledFramebuffer=i.createFramebuffer(),le.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer);for(let q=0;q<te.length;q++){const Y=te[q];le.__webglColorRenderbuffer[q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,le.__webglColorRenderbuffer[q]);const fe=r.convert(Y.format,Y.colorSpace),ye=r.convert(Y.type),L=S(Y.internalFormat,fe,ye,Y.normalized,Y.colorSpace,I.isXRRenderTarget===!0),se=He(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,se,L,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.RENDERBUFFER,le.__webglColorRenderbuffer[q])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(le.__webglDepthRenderbuffer=i.createRenderbuffer(),De(le.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(he){t.bindTexture(i.TEXTURE_CUBE_MAP,ce.__webglTexture),Q(i.TEXTURE_CUBE_MAP,A);for(let q=0;q<6;q++)if(A.mipmaps.length>0)for(let Y=0;Y<A.mipmaps.length;Y++)Ce(le.__webglFramebuffer[q][Y],I,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,Y);else Ce(le.__webglFramebuffer[q],I,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);w(A)?M(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(X){for(let q=0,Y=te.length;q<Y;q++){const fe=te[q],ye=n.get(fe);let L=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(L=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(L,ye.__webglTexture),Q(L,fe),Ce(le.__webglFramebuffer,I,fe,i.COLOR_ATTACHMENT0+q,L,0),w(fe)&&M(L)}t.unbindTexture()}else{let q=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(q=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(q,ce.__webglTexture),Q(q,A),A.mipmaps.length>0)for(let Y=0;Y<A.mipmaps.length;Y++)Ce(le.__webglFramebuffer[Y],I,A,i.COLOR_ATTACHMENT0,q,Y);else Ce(le.__webglFramebuffer,I,A,i.COLOR_ATTACHMENT0,q,0);w(A)?M(q):A.mipmaps.length>0&&i.texParameteri(q,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&ge(I)}function B(I){const A=I.textures;for(let le=0,ce=A.length;le<ce;le++){const te=A[le];if(w(te)&&te.mipmapsAutoUpdate===!0){const he=b(I),X=n.get(te).__webglTexture;t.bindTexture(he,X),M(he),t.unbindTexture()}}}const Xe=[];function ze(I){if(I.samples>0){if(Pe(I)===!1){const A=I.textures,le=I.width,ce=I.height;let te=i.COLOR_BUFFER_BIT;const he=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=n.get(I),q=A.length>1;if(q)for(let fe=0;fe<A.length;fe++)t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,X.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,X.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,X.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,X.__webglFramebuffer);for(let fe=0;fe<A.length;fe++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,X.__webglColorRenderbuffer[fe]);const ye=n.get(A[fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ye,0)}i.blitFramebuffer(0,0,le,ce,0,0,le,ce,te,i.NEAREST),l===!0&&(Xe.length=0,Xe.push(i.COLOR_ATTACHMENT0+fe),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Xe.push(he),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Xe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),q)for(let fe=0;fe<A.length;fe++){t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,X.__webglColorRenderbuffer[fe]);const ye=n.get(A[fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,X.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,ye,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,X.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){const A=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function He(I){return Math.min(s.maxSamples,I.samples)}function Pe(I){const A=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Je(I){const A=o.render.frame;f.get(I)!==A&&(f.set(I,A),I.update())}function Ze(I,A){const le=I.colorSpace,ce=I.format,te=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||le!==_o&&le!==_i&&(St.getTransfer(le)===Rt?(ce!==Xn||te!==gn)&&lt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):wt("WebGLTextures: Unsupported texture color space:",le)),A}function je(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=Te,this.resetTextureUnits=$,this.getTextureUnits=de,this.setTextureUnits=ve,this.setTexture2D=ue,this.setTexture2DArray=me,this.setTexture3D=j,this.setTextureCube=oe,this.rebindTextures=re,this.setupRenderTarget=Ae,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=ze,this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=Pe,this.dispose=G}function c_(i,e){function t(n,s=_i){let r;const o=St.getTransfer(s);if(n===gn)return i.UNSIGNED_BYTE;if(n===Sl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===yl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Xf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===qf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Vf)return i.BYTE;if(n===Wf)return i.SHORT;if(n===lr)return i.UNSIGNED_SHORT;if(n===Ml)return i.INT;if(n===qn)return i.UNSIGNED_INT;if(n===xn)return i.FLOAT;if(n===Yn)return i.HALF_FLOAT;if(n===Yf)return i.ALPHA;if(n===Kf)return i.RGB;if(n===Xn)return i.RGBA;if(n===ai)return i.DEPTH_COMPONENT;if(n===ei)return i.DEPTH_STENCIL;if(n===bl)return i.RED;if(n===wl)return i.RED_INTEGER;if(n===ki)return i.RG;if(n===El)return i.RG_INTEGER;if(n===Tl)return i.RGBA_INTEGER;if(n===ro||n===oo||n===ao||n===lo)if(o===Rt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ro)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ro)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===oo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ao)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===lo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Na||n===Ua||n===Fa||n===Oa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Na)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ua)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Fa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Oa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ba||n===ka||n===za||n===Ga||n===Ha||n===mo||n===Va)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ba||n===ka)return o===Rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===za)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ga)return r.COMPRESSED_R11_EAC;if(n===Ha)return r.COMPRESSED_SIGNED_R11_EAC;if(n===mo)return r.COMPRESSED_RG11_EAC;if(n===Va)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Wa||n===Xa||n===qa||n===Ya||n===Ka||n===Za||n===Ja||n===$a||n===Qa||n===ja||n===el||n===tl||n===nl||n===il)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Wa)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Xa)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===qa)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ya)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ka)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Za)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ja)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$a)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Qa)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ja)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===el)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===tl)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===nl)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===il)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===sl||n===rl||n===ol)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===sl)return o===Rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===rl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ol)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===al||n===ll||n===go||n===cl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===al)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ll)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===go)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===cl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ss?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const f_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,u_=`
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

}`;class h_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new fu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Un({vertexShader:f_,fragmentShader:u_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ht(new Si(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class d_ extends zi{constructor(e,t){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,f=null,u=null,d=null,h=null,g=null;const v=typeof XRWebGLBinding<"u",m=new h_,p={},_=t.getContextAttributes();let w=null,M=null;const b=[],S=[],x=new Ve;let T=null,D=null;const E=new ln;E.viewport=new Dt;const N=new ln;N.viewport=new Dt;const U=[E,N],R=new Sp;let H=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let ue=b[ne];return ue===void 0&&(ue=new Xo,b[ne]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(ne){let ue=b[ne];return ue===void 0&&(ue=new Xo,b[ne]=ue),ue.getGripSpace()},this.getHand=function(ne){let ue=b[ne];return ue===void 0&&(ue=new Xo,b[ne]=ue),ue.getHandSpace()};function k(ne){const ue=S.indexOf(ne.inputSource);if(ue===-1)return;const me=b[ue];me!==void 0&&(me.update(ne.inputSource,ne.frame,c||o),me.dispatchEvent({type:ne.type,data:ne.inputSource}))}function O(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",W);for(let ne=0;ne<b.length;ne++){const ue=S[ne];ue!==null&&(S[ne]=null,b[ne].disconnect(ue))}H=null,G=null,m.reset();for(const ne in p)delete p[ne];if(e.setRenderTarget(w),h=null,d=null,u=null,s=null,M=null,Te.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(x.width,x.height,!1),D!==null){const ne=D.camera;ne.fov=D.fov,ne.zoom=D.zoom,ne.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){r=ne,n.isPresenting===!0&&lt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){a=ne,n.isPresenting===!0&&lt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ne){c=ne},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ne){if(s=ne,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",O),s.addEventListener("inputsourceschange",W),_.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,j=null,oe=null;_.depth&&(oe=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=_.stencil?ei:ai,j=_.stencil?Ss:qn);const J={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(J),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new In(d.textureWidth,d.textureHeight,{format:Xn,type:gn,depthTexture:new ws(d.textureWidth,d.textureHeight,j,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const me={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,t,me),s.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),M=new In(h.framebufferWidth,h.framebufferHeight,{format:Xn,type:gn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Te.setContext(s),Te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function W(ne){for(let ue=0;ue<ne.removed.length;ue++){const me=ne.removed[ue],j=S.indexOf(me);j>=0&&(S[j]=null,b[j].disconnect(me))}for(let ue=0;ue<ne.added.length;ue++){const me=ne.added[ue];let j=S.indexOf(me);if(j===-1){for(let J=0;J<b.length;J++)if(J>=S.length){S.push(me),j=J;break}else if(S[J]===null){S[J]=me,j=J;break}if(j===-1)break}const oe=b[j];oe&&oe.connect(me)}}function P(ne,ue){ue===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(ue.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(s===null)return;let ue=ne.near,me=ne.far;m.texture!==null&&(m.depthNear>0&&(ue=m.depthNear),m.depthFar>0&&(me=m.depthFar)),R.near=N.near=E.near=ue,R.far=N.far=E.far=me,(H!==R.near||G!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),H=R.near,G=R.far),R.layers.mask=ne.layers.mask|6,E.layers.mask=R.layers.mask&-5,N.layers.mask=R.layers.mask&-3;const j=ne.parent,oe=R.cameras;P(R,j);for(let J=0;J<oe.length;J++)P(oe[J],j);R.projectionMatrix.copy(E.projectionMatrix),R.projectionMatrixInverse.copy(E.projectionMatrixInverse),D===null&&ne.isPerspectiveCamera&&(D={camera:ne,fov:ne.fov,zoom:ne.zoom}),$(ne,R,j)};function $(ne,ue,me){me===null?ne.matrix.copy(ue.matrixWorld):(ne.matrix.copy(me.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(ue.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(ue.projectionMatrix),ne.projectionMatrixInverse.copy(ue.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=ur*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(d===null&&h===null))return l},this.setFoveation=function(ne){l=ne,d!==null&&(d.fixedFoveation=ne),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=ne)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(R)},this.getCameraTexture=function(ne){return p[ne]};let de=null;function ve(ne,ue){if(f=ue.getViewerPose(c||o),g=ue,f!==null){const me=f.views;h!==null&&(e.setRenderTargetFramebuffer(M,h.framebuffer),e.setRenderTarget(M));let j=!1;me.length!==R.cameras.length&&(R.cameras.length=0,j=!0);for(let K=0;K<me.length;K++){const Q=me[K];let Se=null;if(h!==null)Se=h.getViewport(Q);else{const Re=u.getViewSubImage(d,Q);Se=Re.viewport,K===0&&(e.setRenderTargetTextures(M,Re.colorTexture,Re.depthStencilTexture),e.setRenderTarget(M))}let be=U[K];be===void 0&&(be=new ln,be.layers.enable(K),be.viewport=new Dt,U[K]=be),be.matrix.fromArray(Q.transform.matrix),be.matrix.decompose(be.position,be.quaternion,be.scale),be.projectionMatrix.fromArray(Q.projectionMatrix),be.projectionMatrixInverse.copy(be.projectionMatrix).invert(),be.viewport.set(Se.x,Se.y,Se.width,Se.height),K===0&&(R.matrix.copy(be.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),j===!0&&R.cameras.push(be)}const oe=s.enabledFeatures;if(oe&&oe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();const K=u.getDepthInformation(me[0]);K&&K.isValid&&K.texture&&m.init(K,s.renderState)}if(oe&&oe.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let K=0;K<me.length;K++){const Q=me[K].camera;if(Q){let Se=p[Q];Se||(Se=new fu,p[Q]=Se);const be=u.getCameraImage(Q);Se.sourceTexture=be}}}}for(let me=0;me<b.length;me++){const j=S[me],oe=b[me];j!==null&&oe!==void 0&&oe.update(j,ue,c||o)}de&&de(ne,ue),ue.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ue}),g=null}const Te=new _u;Te.setAnimationLoop(ve),this.setAnimationLoop=function(ne){de=ne},this.dispose=function(){}}}const p_=new Et,Cu=new ut;Cu.set(-1,0,0,0,1,0,0,0,1);function m_(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,pu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,_,w,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),f(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&h(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,_,w):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===fn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===fn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const _=e.get(p),w=_.envMap,M=_.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(p_.makeRotationFromEuler(M)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Cu),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,_,w){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=w*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function f(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function h(m,p,_){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===fn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const _=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function g_(i,e,t,n){let s={},r={};function o(_,w){const M=w.program;n.uniformBlockBinding(_,M,s[_.id])}function a(_,w){let M=s[_.id];M===void 0&&(g(_),M=l(_),s[_.id]=M,_.addEventListener("dispose",m));const b=w.program;n.updateUBOMapping(_,b);const S=e.render.frame;r[_.id]!==S&&(c(_),r[_.id]=S)}function l(_){const w=i.createBuffer(),M=_.__size,b=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,M,b),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(_){const w=s[_.id],M=_.uniforms,b=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let S=0,x=M.length;S<x;S++){const T=M[S];if(Array.isArray(T))for(let D=0,E=T.length;D<E;D++)f(T[D],S,D,b);else f(T,S,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(_,w,M,b){if(d(_,w,M,b)===!0){const S=_.__offset,x=_.value;if(Array.isArray(x)){let T=0;for(let D=0;D<x.length;D++){const E=x[D],N=v(E,!0);u(E,_.__data,T),T+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,_.__data)}}function u(_,w,M){typeof _=="number"||typeof _=="boolean"?w[M]=_:_.isMatrix3?(w[M]=_.elements[0],w[M+1]=_.elements[1],w[M+2]=_.elements[2],w[M+3]=0,w[M+4]=_.elements[3],w[M+5]=_.elements[4],w[M+6]=_.elements[5],w[M+7]=0,w[M+8]=_.elements[6],w[M+9]=_.elements[7],w[M+10]=_.elements[8],w[M+11]=0):ArrayBuffer.isView(_)?w.set(_.subarray(0,w.length-M),M):_.toArray(w,M)}function d(_,w,M,b){const S=_.value,x=w+"_"+M;if(Array.isArray(S)){b[x]===void 0&&(b[x]=[]);const T=b[x];let D=!1;for(let E=0;E<S.length;E++)h(S[E],T,E)===!0&&(D=!0);return D}return h(S,b,x)}function h(_,w,M){if(w[M]===void 0)return typeof _=="number"||typeof _=="boolean"?w[M]=_:ArrayBuffer.isView(_)?w[M]=_.slice():w[M]=_.clone(),!0;{const b=w[M];if(typeof _=="number"||typeof _=="boolean"){if(b!==_)return w[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(b.equals(_)===!1)return b.copy(_),!0}}return!1}function g(_){const w=_.uniforms;let M=0;const b=16;for(let x=0,T=w.length;x<T;x++){const D=Array.isArray(w[x])?w[x]:[w[x]];for(let E=0,N=D.length;E<N;E++){const U=D[E],R=Array.isArray(U.value)?U.value:[U.value],H=Array.isArray(w[x])||Array.isArray(U.value);let G=M;for(let O=0,W=R.length;O<W;O++){const P=R[O],$=v(P,H),de=M%b,ve=de%$.boundary,Te=de+ve;M+=ve,Te!==0&&b-Te<$.storage&&(M+=b-Te),O===0&&(G=M),M+=$.storage}const k=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new k((M-G)/Float32Array.BYTES_PER_ELEMENT),U.__offset=G}}const S=M%b;return S>0&&(M+=b-S),_.__size=M,_.__cache={},this}function v(_,w){const M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?lt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):lt("WebGLRenderer: Unsupported uniform value type.",_),w===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(_){const w=_.target;w.removeEventListener("dispose",m),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function p(){for(const _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:p}}const x_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let zn=null;function __(){return zn===null&&(zn=new ou(x_,16,16,ki,Yn),zn.name="DFG_LUT",zn.minFilter=hn,zn.magFilter=hn,zn.wrapS=ii,zn.wrapT=ii,zn.generateMipmaps=!1,zn.needsUpdate=!0),zn}class v_{constructor(e={}){const{canvas:t=nd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:h=gn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;const v=h,m=new Set([Tl,El,wl]),p=new Set([gn,qn,lr,Ss,Sl,yl]),_=new Uint32Array(4),w=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]};let b=null,S=null;const x=[],T=[];let D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const E=this;let N=!1,U=null,R=null,H=null,G=null;this._outputColorSpace=mn;let k=0,O=0,W=null,P=-1,$=null;const de=new Dt,ve=new Dt;let Te=null;const ne=new nt(0);let ue=0,me=t.width,j=t.height,oe=1,J=null,_e=null;const K=new Dt(0,0,me,j),Q=new Dt(0,0,me,j);let Se=!1;const be=new hr,Re=new Il;let ae=!1,Oe=!1;const Ce=new Et,De=new Z,Ie=new Dt,ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let re=!1;function Ae(){return W===null?oe:1}let B=n;function Xe(C,ie){return t.getContext(C,ie)}let ze,He,Pe,Je,Ze,je,I,A,le,ce,te,he,X,q,Y,fe,ye,L,se,F,ee,xe,Ee;try{const C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${_l}`),t.addEventListener("webglcontextlost",ke,!1),t.addEventListener("webglcontextrestored",Ge,!1),t.addEventListener("webglcontextcreationerror",Ne,!1),B===null){const ie="webgl2";if(B=Xe(ie,C),B===null)throw Xe(ie)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Be()}catch(C){throw t.removeEventListener("webglcontextlost",ke,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),wt("WebGLRenderer: "+C.message),C}function Be(){ze=new yg(B),ze.init(),ee=new c_(B,ze),He=new ug(B,ze,e,ee),Pe=new a_(B,ze),He.reversedDepthBuffer&&d&&Pe.buffers.depth.setReversed(!0),R=B.createFramebuffer(),H=B.createFramebuffer(),G=B.createFramebuffer(),Je=new Eg(B),Ze=new Yx,je=new l_(B,ze,Pe,Ze,He,ee,Je),I=new Sg(E),A=new bp(B),xe=new cg(B,A),le=new bg(B,A,Je,xe),ce=new Ag(B,le,A,xe,Je),L=new Tg(B,He,je),Y=new hg(Ze),te=new qx(E,I,ze,He,xe,Y),he=new m_(E,Ze),X=new Zx,q=new t_(ze),ye=new lg(E,I,Pe,ce,g,l),fe=new o_(E,ce,He),Ee=new g_(B,Je,He,Pe),se=new fg(B,ze,Je),F=new wg(B,ze,Je),Je.programs=te.programs,E.capabilities=He,E.extensions=ze,E.properties=Ze,E.renderLists=X,E.shadowMap=fe,E.state=Pe,E.info=Je}v!==gn&&(D=new Cg(v,t.width,t.height,a,s,r));const pe=new d_(E,B);this.xr=pe,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const C=ze.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=ze.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(C){C===void 0||C===oe||(oe=C,this.setSize(me,j,!1))},this.getSize=function(C){return C.set(me,j)},this.setSize=function(C,ie,we=!0){if(pe.isPresenting){lt("WebGLRenderer: Can't change size while VR device is presenting.");return}me=C,j=ie,t.width=Math.floor(C*oe),t.height=Math.floor(ie*oe),we===!0&&(t.style.width=C+"px",t.style.height=ie+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,C,ie)},this.getDrawingBufferSize=function(C){return C.set(me*oe,j*oe).floor()},this.setDrawingBufferSize=function(C,ie,we){me=C,j=ie,oe=we,t.width=Math.floor(C*we),t.height=Math.floor(ie*we),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,C,ie)},this.setEffects=function(C){if(v===gn){wt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let ie=0;ie<C.length;ie++)if(C[ie].isOutputPass===!0){lt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(de)},this.getViewport=function(C){return C.copy(K)},this.setViewport=function(C,ie,we,z){C.isVector4?K.set(C.x,C.y,C.z,C.w):K.set(C,ie,we,z),Pe.viewport(de.copy(K).multiplyScalar(Ae()).round())},this.getScissor=function(C){return C.copy(Q)},this.setScissor=function(C,ie,we,z){C.isVector4?Q.set(C.x,C.y,C.z,C.w):Q.set(C,ie,we,z),Pe.scissor(ve.copy(Q).multiplyScalar(Ae()).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(C){Pe.setScissorTest(Se=C)},this.setOpaqueSort=function(C){J=C},this.setTransparentSort=function(C){_e=C},this.getClearColor=function(C){return C.copy(ye.getClearColor())},this.setClearColor=function(){ye.setClearColor(...arguments)},this.getClearAlpha=function(){return ye.getClearAlpha()},this.setClearAlpha=function(){ye.setClearAlpha(...arguments)},this.clear=function(C=!0,ie=!0,we=!0){let z=0;if(C){let V=!1;if(W!==null){const Me=W.texture.format;V=m.has(Me)}if(V){const Me=W.texture.type,Ue=p.has(Me),Le=ye.getClearColor(),Fe=ye.getClearAlpha(),Ye=Le.r,et=Le.g,at=Le.b;Ue?(_[0]=Ye,_[1]=et,_[2]=at,_[3]=Fe,B.clearBufferuiv(B.COLOR,0,_)):(w[0]=Ye,w[1]=et,w[2]=at,w[3]=Fe,B.clearBufferiv(B.COLOR,0,w))}else z|=B.COLOR_BUFFER_BIT}ie&&(z|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),we&&(z|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&B.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),U=C},this.dispose=function(){t.removeEventListener("webglcontextlost",ke,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),D!==null&&D.dispose(),ye.dispose(),X.dispose(),q.dispose(),je.dispose(),Ze.dispose(),I.dispose(),ce.dispose(),le.dispose(),xe.dispose(),Ee.dispose(),te.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",rn),pe.removeEventListener("sessionend",qt),it.stop()};function ke(C){C.preventDefault(),Mo("WebGLRenderer: Context Lost."),N=!0}function Ge(){Mo("WebGLRenderer: Context Restored."),N=!1;const C=Je.autoReset,ie=fe.enabled,we=fe.autoUpdate,z=fe.needsUpdate,V=fe.type;Be(),Je.autoReset=C,fe.enabled=ie,fe.autoUpdate=we,fe.needsUpdate=z,fe.type=V}function Ne(C){wt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Qe(C){const ie=C.target;ie.removeEventListener("dispose",Qe),ot(ie)}function ot(C){st(C),Ze.remove(C)}function st(C){const ie=Ze.get(C).programs;ie!==void 0&&(ie.forEach(function(we){te.releaseProgram(we)}),(C.isShaderMaterial||C.isNodeMaterial)&&te.releaseShaderCache(C))}this.renderBufferDirect=function(C,ie,we,z,V,Me){ie===null&&(ie=ge);const Ue=V.isMesh&&V.matrixWorld.determinantAffine()<0,Le=mt(C,ie,we,z,V);Pe.setMaterial(z,Ue);let Fe=we.index,Ye=1;if(z.wireframe===!0){if(Fe=le.getWireframeAttribute(we),Fe===void 0)return;Ye=2}const et=we.drawRange,at=we.attributes.position;let $e=et.start*Ye,ft=(et.start+et.count)*Ye;Me!==null&&($e=Math.max($e,Me.start*Ye),ft=Math.min(ft,(Me.start+Me.count)*Ye)),Fe!==null?($e=Math.max($e,0),ft=Math.min(ft,Fe.count)):at!=null&&($e=Math.max($e,0),ft=Math.min(ft,at.count));const qe=ft-$e;if(qe<0||qe===1/0)return;xe.setup(V,z,Le,we,Fe);let tt,rt=se;if(Fe!==null&&(tt=A.get(Fe),rt=F,rt.setIndex(tt)),V.isMesh)z.wireframe===!0?(Pe.setLineWidth(z.wireframeLinewidth*Ae()),rt.setMode(B.LINES)):rt.setMode(B.TRIANGLES);else if(V.isLine){let gt=z.linewidth;gt===void 0&&(gt=1),Pe.setLineWidth(gt*Ae()),V.isLineSegments?rt.setMode(B.LINES):V.isLineLoop?rt.setMode(B.LINE_LOOP):rt.setMode(B.LINE_STRIP)}else V.isPoints?rt.setMode(B.POINTS):V.isSprite&&rt.setMode(B.TRIANGLES);if(V.isBatchedMesh)if(ze.get("WEBGL_multi_draw"))rt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const gt=V._multiDrawStarts,We=V._multiDrawCounts,Bt=V._multiDrawCount,Tt=Fe?A.get(Fe).bytesPerElement:1,Ei=Ze.get(z).currentProgram.getUniforms();for(let en=0;en<Bt;en++)Ei.setValue(B,"_gl_DrawID",en),rt.render(gt[en]/Tt,We[en])}else if(V.isInstancedMesh)rt.renderInstances($e,qe,V.count);else if(we.isInstancedBufferGeometry){const gt=we._maxInstanceCount!==void 0?we._maxInstanceCount:1/0,We=Math.min(we.instanceCount,gt);rt.renderInstances($e,qe,We)}else rt.render($e,qe)};function ct(C,ie,we,z){U!==null&&C.isNodeMaterial&&U.setObject(z,C),ae===!0&&Y.setState(C,we,!1),C.transparent===!0&&C.side===Pn&&C.forceSinglePass===!1?(C.side=fn,C.needsUpdate=!0,vn(C,ie,z),C.side=Oi,C.needsUpdate=!0,vn(C,ie,z),C.side=Pn):vn(C,ie,z)}this.compile=function(C,ie,we=null){we===null&&(we=C),U!==null&&U.renderStart(C,ie,we),S=q.get(we),S.init(ie),T.push(S),we.traverseVisible(function(V){V.isLight&&V.layers.test(ie.layers)&&(S.pushLight(V),V.castShadow&&S.pushShadow(V))}),C!==we&&C.traverseVisible(function(V){V.isLight&&V.layers.test(ie.layers)&&(S.pushLight(V),V.castShadow&&S.pushShadow(V))}),S.setupLights(),U!==null&&U.updateLights(S.state.lightsArray),Oe=this.localClippingEnabled,ae=Y.init(this.clippingPlanes,Oe),ae===!0&&Y.setGlobalState(this.clippingPlanes,ie),U!==null&&fe.render(S.state.shadowsArray,we,ie);const z=new Set;return C.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const Me=V.material;if(Me)if(Array.isArray(Me))for(let Ue=0;Ue<Me.length;Ue++){const Le=Me[Ue];ct(Le,we,ie,V),z.add(Le)}else ct(Me,we,ie,V),z.add(Me)}),S=T.pop(),U!==null&&U.renderEnd(),z},this.compileAsync=function(C,ie,we=null){const z=this.compile(C,ie,we);return new Promise(V=>{function Me(){if(z.forEach(function(Ue){const Fe=Ze.get(Ue).currentProgram;(Fe===void 0||Fe.isReady())&&z.delete(Ue)}),z.size===0){V(C);return}setTimeout(Me,10)}ze.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let yt=null;function _t(C){yt&&yt(C)}function rn(){it.stop()}function qt(){it.start()}const it=new _u;it.setAnimationLoop(_t),typeof self<"u"&&it.setContext(self),this.setAnimationLoop=function(C){yt=C,pe.setAnimationLoop(C),C===null?it.stop():it.start()},pe.addEventListener("sessionstart",rn),pe.addEventListener("sessionend",qt),this.render=function(C,ie){if(ie!==void 0&&ie.isCamera!==!0){wt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;U!==null&&U.renderStart(C,ie);const we=pe.enabled===!0&&pe.isPresenting===!0,z=D!==null&&(W===null||we)&&D.begin(E,W);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),ie.parent===null&&ie.matrixWorldAutoUpdate===!0&&ie.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(ie),ie=pe.getCamera()),C.isScene===!0&&C.onBeforeRender(E,C,ie,W),S=q.get(C,T.length),S.init(ie),S.state.textureUnits=je.getTextureUnits(),T.push(S),Ce.multiplyMatrices(ie.projectionMatrix,ie.matrixWorldInverse),ie.isArrayCamera?Re.setFromArrayCamera(ie):be.setFromProjectionMatrix(Ce,Ln,ie.reversedDepth),Oe=this.localClippingEnabled,ae=Y.init(this.clippingPlanes,Oe),b=X.get(C,x.length),b.init(),x.push(b),this.info.render.frame++,pe.enabled===!0&&pe.isPresenting===!0){const Ue=E.xr.getDepthSensingMesh();Ue!==null&&Yt(Ue,ie,-1/0,E.sortObjects)}Yt(C,ie,0,E.sortObjects),b.finish(),U!==null&&U.updateLights(S.state.lightsArray),E.sortObjects===!0&&b.sort(J,_e),re=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,re&&ye.addToRenderList(b,C),this.info.autoReset===!0&&this.info.reset(),ae===!0&&Y.beginShadows();const V=S.state.shadowsArray;if(fe.render(V,C,ie),ae===!0&&Y.endShadows(),(z&&D.hasRenderPass())===!1){const Ue=b.opaque,Le=b.transmissive;if(S.setupLights(),ie.isArrayCamera){const Fe=ie.cameras;if(Le.length>0)for(let Ye=0,et=Fe.length;Ye<et;Ye++){const at=Fe[Ye];bn(Ue,Le,C,at)}re&&ye.render(C);for(let Ye=0,et=Fe.length;Ye<et;Ye++){const at=Fe[Ye];Kt(b,C,at,at.viewport)}}else Le.length>0&&bn(Ue,Le,C,ie),re&&ye.render(C),Kt(b,C,ie)}W!==null&&O===0&&(je.updateMultisampleRenderTarget(W),je.updateRenderTargetMipmap(W)),z&&D.end(E),C.isScene===!0&&C.onAfterRender(E,C,ie),xe.resetDefaultState(),P=-1,$=null,T.pop(),T.length>0?(S=T[T.length-1],je.setTextureUnits(S.state.textureUnits),ae===!0&&Y.setGlobalState(E.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?b=x[x.length-1]:b=null,U!==null&&U.renderEnd()};function Yt(C,ie,we,z){if(C.visible===!1)return;if(C.layers.test(ie.layers)){if(C.isGroup)we=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(ie);else if(C.isLight)S.pushLight(C),C.castShadow&&S.pushShadow(C);else if(C.isSprite){const Ue=ie.isArrayCamera?Re:be;if(!C.frustumCulled||C.intersectsFrustum(Ue)){z&&Ie.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Ce);const Le=ce.update(C),Fe=C.material;Fe.visible&&b.push(C,Le,Fe,we,Ie.z,null,ie)}}else if(C.isMesh||C.isLine||C.isPoints){const Ue=ie.isArrayCamera?Re:be;if(!C.frustumCulled||C.intersectsFrustum(Ue)){const Le=ce.update(C),Fe=C.material;if(z&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ie.copy(C.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),Ie.copy(Le.boundingSphere.center)),Ie.applyMatrix4(C.matrixWorld).applyMatrix4(Ce)),Array.isArray(Fe)){const Ye=Le.groups;for(let et=0,at=Ye.length;et<at;et++){const $e=Ye[et],ft=Fe[$e.materialIndex];ft&&ft.visible&&b.push(C,Le,ft,we,Ie.z,$e,ie)}}else Fe.visible&&b.push(C,Le,Fe,we,Ie.z,null,ie)}}}const Me=C.children;for(let Ue=0,Le=Me.length;Ue<Le;Ue++)Yt(Me[Ue],ie,we,z)}function Kt(C,ie,we,z){const{opaque:V,transmissive:Me,transparent:Ue}=C;S.setupLightsView(we),ae===!0&&Y.setGlobalState(E.clippingPlanes,we),z&&Pe.viewport(de.copy(z)),V.length>0&&kt(V,ie,we),Me.length>0&&kt(Me,ie,we),Ue.length>0&&kt(Ue,ie,we),Pe.buffers.depth.setTest(!0),Pe.buffers.depth.setMask(!0),Pe.buffers.color.setMask(!0),Pe.setPolygonOffset(!1)}function bn(C,ie,we,z){if((we.isScene===!0?we.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[z.id]===void 0){const $e=ze.has("EXT_color_buffer_half_float")||ze.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[z.id]=new In(1,1,{generateMipmaps:!0,type:$e?Yn:gn,minFilter:Ms,samples:Math.max(4,He.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:St.workingColorSpace})}const Me=S.state.transmissionRenderTarget[z.id],Ue=z.viewport||de;Me.setSize(Ue.z*E.transmissionResolutionScale,Ue.w*E.transmissionResolutionScale);const Le=E.getRenderTarget(),Fe=E.getActiveCubeFace(),Ye=E.getActiveMipmapLevel();E.setRenderTarget(Me),E.getClearColor(ne),ue=E.getClearAlpha(),ue<1&&E.setClearColor(16777215,.5),E.clear(),re&&ye.render(we);const et=E.toneMapping;E.toneMapping=si;const at=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),S.setupLightsView(z),ae===!0&&Y.setGlobalState(E.clippingPlanes,z),kt(C,we,z),je.updateMultisampleRenderTarget(Me),je.updateRenderTargetMipmap(Me),ze.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let ft=0,qe=ie.length;ft<qe;ft++){const tt=ie[ft],{object:rt,geometry:gt,material:We,group:Bt}=tt;if(We.side===Pn&&rt.layers.test(z.layers)){const Tt=We.side;We.side=fn,We.needsUpdate=!0,Fn(rt,we,z,gt,We,Bt),We.side=Tt,We.needsUpdate=!0,$e=!0}}$e===!0&&(je.updateMultisampleRenderTarget(Me),je.updateRenderTargetMipmap(Me))}E.setRenderTarget(Le,Fe,Ye),E.setClearColor(ne,ue),at!==void 0&&(z.viewport=at),E.toneMapping=et}function kt(C,ie,we){const z=ie.isScene===!0?ie.overrideMaterial:null;for(let V=0,Me=C.length;V<Me;V++){const Ue=C[V],{object:Le,geometry:Fe,group:Ye}=Ue;let et=Ue.material;et.allowOverride===!0&&z!==null&&(et=z),Le.layers.test(we.layers)&&Fn(Le,ie,we,Fe,et,Ye)}}function Fn(C,ie,we,z,V,Me){U!==null&&V.isNodeMaterial&&U.setObject(C,V),C.onBeforeRender(E,ie,we,z,V,Me),C.modelViewMatrix.multiplyMatrices(we.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),V.onBeforeRender(E,ie,we,z,C,Me),V.transparent===!0&&V.side===Pn&&V.forceSinglePass===!1?(V.side=fn,V.needsUpdate=!0,E.renderBufferDirect(we,ie,z,V,C,Me),V.side=Oi,V.needsUpdate=!0,E.renderBufferDirect(we,ie,z,V,C,Me),V.side=Pn):E.renderBufferDirect(we,ie,z,V,C,Me),C.onAfterRender(E,ie,we,z,V,Me)}function Hi(C){let ie=0;for(const we of C)we.texture!==null&&ie++;return ie}function vn(C,ie,we){ie.isScene!==!0&&(ie=ge);const z=Ze.get(C),V=S.state.lights,Me=S.state.shadowsArray,Ue=V.state.version,Le=te.getParameters(C,V.state,Me,ie,we,S.state.lightProbeGridArray),Fe=te.getProgramCacheKey(Le);let Ye=z.programs;z.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?ie.environment:null,z.fog=ie.fog;const et=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;z.envMap=I.get(C.envMap||z.environment,et),z.envMapRotation=z.environment!==null&&C.envMap===null?ie.environmentRotation:C.envMapRotation,Ye===void 0&&(C.addEventListener("dispose",Qe),Ye=new Map,z.programs=Ye,z.programVariants=new Map);let at=Ye.get(Fe);if(at!==void 0){if(z.currentProgram===at&&z.lightsStateVersion===Ue)return Wi(C,Le),at}else Le.uniforms=te.getUniforms(C),U!==null&&C.isNodeMaterial&&U.build(C,we,Le),C.onBeforeCompile(Le,E),at=te.acquireProgram(Le,Fe),Ye.set(Fe,at),z.uniforms=Le.uniforms;const $e=z.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&($e.clippingPlanes=Y.uniform),Wi(C,Le),z.needsLights=wi(C),z.lightsStateVersion=Ue,z.needsLights&&($e.ambientLightColor.value=V.state.ambient,$e.sunLights.value=V.state.sun,$e.sunLightShadows.value=V.state.sunShadow,$e.directionalLights.value=V.state.directional,$e.directionalLightShadows.value=V.state.directionalShadow,$e.spotLights.value=V.state.spot,$e.spotLightShadows.value=V.state.spotShadow,$e.rectAreaLights.value=V.state.rectArea,$e.ltc_1.value=V.state.rectAreaLTC1,$e.ltc_2.value=V.state.rectAreaLTC2,$e.pointLights.value=V.state.point,$e.pointLightShadows.value=V.state.pointShadow,$e.hemisphereLights.value=V.state.hemi,$e.sunShadowMatrix.value=V.state.sunShadowMatrix,$e.sunShadowCascade.value=V.state.sunShadowCascade,$e.directionalShadowMatrix.value=V.state.directionalShadowMatrix,$e.spotLightMatrix.value=V.state.spotLightMatrix,$e.spotLightMap.value=V.state.spotLightMap,$e.pointShadowMatrix.value=V.state.pointShadowMatrix),z.numLightProbeGrids=Hi(S.state.lightProbeGridArray),z.currentProgram=at,z.uniformsList=null,at}function Vi(C,ie,we,z,V){const Me=Ze.get(C),Ue=Me.currentProgram.id+","+z+","+V;let Le=Me.programVariants.get(Ue);return Le===void 0?(Le=vn(C,ie,we),Me.programVariants.set(Ue,Le)):(Me.currentProgram=Le,Me.uniformsList=null,Me.outputColorSpace=z,Me.toneMapping=V),Le}function ui(C){if(C.uniformsList===null){const ie=C.currentProgram.getUniforms();C.uniformsList=co.seqWithValue(ie.seq,C.uniforms)}return C.uniformsList}function Wi(C,ie){const we=Ze.get(C);we.outputColorSpace=ie.outputColorSpace,we.batching=ie.batching,we.batchingColor=ie.batchingColor,we.instancing=ie.instancing,we.instancingColor=ie.instancingColor,we.instancingMorph=ie.instancingMorph,we.skinning=ie.skinning,we.morphTargets=ie.morphTargets,we.morphNormals=ie.morphNormals,we.morphColors=ie.morphColors,we.morphTargetsCount=ie.morphTargetsCount,we.numClippingPlanes=ie.numClippingPlanes,we.numIntersection=ie.numClipIntersection,we.vertexAlphas=ie.vertexAlphas,we.vertexTangents=ie.vertexTangents,we.toneMapping=ie.toneMapping}function mt(C,ie,we,z,V){ie.isScene!==!0&&(ie=ge),je.resetTextureUnits();const Me=ie.fog,Ue=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?ie.environment:null,Le=W===null?E.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:St.workingColorSpace,Fe=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Ye=I.get(z.envMap||Ue,Fe),et=z.vertexColors===!0&&!!we.attributes.color&&we.attributes.color.itemSize===4,at=!!we.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),$e=!!we.morphAttributes.position,ft=!!we.morphAttributes.normal,qe=!!we.morphAttributes.color;let tt=si;z.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(tt=E.toneMapping);const rt=we.morphAttributes.position||we.morphAttributes.normal||we.morphAttributes.color,gt=rt!==void 0?rt.length:0,We=Ze.get(z),Bt=S.state.lights;if(ae===!0&&(Oe===!0||C!==$)){const Lt=C===$&&z.id===P;Y.setState(z,C,Lt)}let Tt=!1,Ei=!1;z.version===We.__version?We.needsLights&&We.lightsStateVersion!==Bt.state.version||V.isBatchedMesh&&We.batching===!1||!V.isBatchedMesh&&We.batching===!0||V.isBatchedMesh&&We.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&We.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&We.instancing===!1||!V.isInstancedMesh&&We.instancing===!0||V.isSkinnedMesh&&We.skinning===!1||!V.isSkinnedMesh&&We.skinning===!0||V.isInstancedMesh&&We.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&We.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&We.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&We.instancingMorph===!1&&V.morphTexture!==null||We.envMap!==Ye||z.fog===!0&&We.fog!==Me||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==Y.numPlanes||We.numIntersection!==Y.numIntersection)||We.vertexAlphas!==et||We.vertexTangents!==at||We.morphTargets!==$e||We.morphNormals!==ft||We.morphColors!==qe||We.morphTargetsCount!==gt||We.numLightProbeGrids!==Hi(S.state.lightProbeGridArray)?Tt=!0:(We.outputColorSpace!==Le||We.toneMapping!==tt)&&(Ei=!0):(Tt=!0,We.__version=z.version);let en=We.currentProgram;(Tt===!0||Ei===!0)&&(en=Ei===!0?Vi(z,ie,V,Le,tt):vn(z,ie,V),U&&z.isNodeMaterial&&U.onUpdateProgram(z,en,We));let vr=!1,hi=!1,Ti=!1;const bt=en.getUniforms(),Xt=We.uniforms;if(Pe.useProgram(en.program)&&(vr=!0,hi=!0,Ti=!0),z.id!==P&&(P=z.id,hi=!0),vr||$!==C){Pe.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),bt.setValue(B,"projectionMatrix",C.projectionMatrix),bt.setValue(B,"viewMatrix",C.matrixWorldInverse);const Gt=bt.map.cameraPosition;Gt!==void 0&&Gt.setValue(B,De.setFromMatrixPosition(C.matrixWorld)),He.logarithmicDepthBuffer&&bt.setValue(B,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&bt.setValue(B,"isOrthographic",C.isOrthographicCamera===!0),$!==C&&($=C,hi=!0,Ti=!0)}if(We.needsLights&&(Bt.state.sunShadowMap.length>0&&bt.setValue(B,"sunShadowMap",Bt.state.sunShadowMap,je),Bt.state.directionalShadowMap.length>0&&bt.setValue(B,"directionalShadowMap",Bt.state.directionalShadowMap,je),Bt.state.spotShadowMap.length>0&&bt.setValue(B,"spotShadowMap",Bt.state.spotShadowMap,je),Bt.state.pointShadowMap.length>0&&bt.setValue(B,"pointShadowMap",Bt.state.pointShadowMap,je)),V.isSkinnedMesh){bt.setOptional(B,V,"bindMatrix"),bt.setOptional(B,V,"bindMatrixInverse");const Lt=V.skeleton;Lt&&(Lt.boneTexture===null&&Lt.computeBoneTexture(),bt.setValue(B,"boneTexture",Lt.boneTexture,je))}V.isBatchedMesh&&(bt.setOptional(B,V,"batchingTexture"),bt.setValue(B,"batchingTexture",V._matricesTexture,je),bt.setOptional(B,V,"batchingIdTexture"),bt.setValue(B,"batchingIdTexture",V._indirectTexture,je),bt.setOptional(B,V,"batchingColorTexture"),V._colorsTexture!==null&&bt.setValue(B,"batchingColorTexture",V._colorsTexture,je));const wn=we.morphAttributes;if((wn.position!==void 0||wn.normal!==void 0||wn.color!==void 0)&&L.update(V,we,en),(hi||We.receiveShadow!==V.receiveShadow)&&(We.receiveShadow=V.receiveShadow,bt.setValue(B,"receiveShadow",V.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&ie.environment!==null&&(Xt.envMapIntensity.value=ie.environmentIntensity),Xt.dfgLUT!==void 0&&(Xt.dfgLUT.value=__()),hi){if(bt.setValue(B,"toneMappingExposure",E.toneMappingExposure),We.needsLights&&_r(Xt,Ti),Me&&z.fog===!0&&he.refreshFogUniforms(Xt,Me),he.refreshMaterialUniforms(Xt,z,oe,j,S.state.transmissionRenderTarget[C.id]),We.needsLights&&We.numLightProbeGrids>0){const Lt=M;let Gt=0;for(const On of S.state.lightProbeGridArray)On.texture!==null&&(Lt.textures[Gt]=On.texture,Lt.min[Gt]=On.boundingBox.min,Lt.max[Gt]=On.boundingBox.max,Lt.resolution[Gt]=On.resolution,Lt.intensity[Gt]=On.intensity,Gt++);for(const On in Lt)Lt[On].length=Gt;Xt.probesSH.value=Lt.textures,Xt.probesMin.value=Lt.min,Xt.probesMax.value=Lt.max,Xt.probesResolution.value=Lt.resolution,Xt.probesIntensity.value=Lt.intensity}co.upload(B,ui(We),Xt,je)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(co.upload(B,ui(We),Xt,je),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&bt.setValue(B,"center",V.center),bt.setValue(B,"modelViewMatrix",V.modelViewMatrix),bt.setValue(B,"normalMatrix",V.normalMatrix),bt.setValue(B,"modelMatrix",V.matrixWorld),z.uniformsGroups!==void 0){const Lt=z.uniformsGroups;for(let Gt=0,On=Lt.length;Gt<On;Gt++){const $l=Lt[Gt];Ee.update($l,en),Ee.bind($l,en)}}return en}function _r(C,ie){C.ambientLightColor.needsUpdate=ie,C.sunLights.needsUpdate=ie,C.sunLightShadows.needsUpdate=ie,C.directionalLights.needsUpdate=ie,C.directionalLightShadows.needsUpdate=ie,C.pointLights.needsUpdate=ie,C.pointLightShadows.needsUpdate=ie,C.spotLights.needsUpdate=ie,C.spotLightShadows.needsUpdate=ie,C.rectAreaLights.needsUpdate=ie,C.hemisphereLights.needsUpdate=ie}function wi(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(C,ie,we){const z=Ze.get(C);z.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Ze.get(C.texture).__webglTexture=ie,Ze.get(C.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:we,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,ie){const we=Ze.get(C);we.__webglFramebuffer=ie,we.__useDefaultFramebuffer=ie===void 0},this.setRenderTarget=function(C,ie=0,we=0){W=C,k=ie,O=we;let z=null,V=!1,Me=!1;if(C){const Le=Ze.get(C);if(Le.__useDefaultFramebuffer!==void 0){Pe.bindFramebuffer(B.FRAMEBUFFER,Le.__webglFramebuffer),de.copy(C.viewport),ve.copy(C.scissor),Te=C.scissorTest,Pe.viewport(de),Pe.scissor(ve),Pe.setScissorTest(Te),P=-1;return}else if(Le.__webglFramebuffer===void 0)je.setupRenderTarget(C);else if(Le.__hasExternalTextures)je.rebindTextures(C,Ze.get(C.texture).__webglTexture,Ze.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const et=C.depthTexture;if(Le.__boundDepthTexture!==et){if(et!==null&&Ze.has(et)&&(C.width!==et.image.width||C.height!==et.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");je.setupDepthRenderbuffer(C)}}const Fe=C.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(Me=!0);const Ye=Ze.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ye[ie])?z=Ye[ie][we]:z=Ye[ie],V=!0):C.samples>0&&je.useMultisampledRTT(C)===!1?z=Ze.get(C).__webglMultisampledFramebuffer:Array.isArray(Ye)?z=Ye[we]:z=Ye,de.copy(C.viewport),ve.copy(C.scissor),Te=C.scissorTest}else de.copy(K).multiplyScalar(oe).round(),ve.copy(Q).multiplyScalar(oe).round(),Te=Se;if(we!==0&&(z=R),Pe.bindFramebuffer(B.FRAMEBUFFER,z)&&Pe.drawBuffers(C,z),Pe.viewport(de),Pe.scissor(ve),Pe.setScissorTest(Te),V){const Le=Ze.get(C.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Le.__webglTexture,we)}else if(Me){const Le=ie;for(let Fe=0;Fe<C.textures.length;Fe++){const Ye=Ze.get(C.textures[Fe]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Fe,Ye.__webglTexture,we,Le)}}else if(C!==null&&we!==0){const Le=Ze.get(C.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Le.__webglTexture,we)}P=-1};function Ns(C){const ie=Ze.get(C);return(ie.__readFormat!==C.format||ie.__readType!==C.type)&&(ie.__readFormat=C.format,ie.__readType=C.type,ie.__formatReadable=He.textureFormatReadable(C.format),ie.__typeReadable=He.textureTypeReadable(C.type)),ie}this.readRenderTargetPixels=function(C,ie,we,z,V,Me,Ue,Le=0){if(!(C&&C.isWebGLRenderTarget)){wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=Ze.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ue!==void 0&&(Fe=Fe[Ue]),Array.isArray(Fe)&&(Fe=Fe[0]),Fe){const Ye=Pe.getBoundFramebuffer(B.READ_FRAMEBUFFER);Pe.bindFramebuffer(B.READ_FRAMEBUFFER,Fe);try{const et=C.textures[Le],at=et.format,$e=et.type;C.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Le);const ft=Ns(et);if(ft.__formatReadable===!1){wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ft.__typeReadable===!1){wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ie>=0&&ie<=C.width-z&&we>=0&&we<=C.height-V&&B.readPixels(ie,we,z,V,ee.convert(at),ee.convert($e),Me)}finally{Pe.bindFramebuffer(B.READ_FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(C,ie,we,z,V,Me,Ue,Le=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=Ze.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ue!==void 0&&(Fe=Fe[Ue]),Array.isArray(Fe)&&(Fe=Fe[0]),Fe)if(ie>=0&&ie<=C.width-z&&we>=0&&we<=C.height-V){const Ye=Pe.getBoundFramebuffer(B.READ_FRAMEBUFFER);Pe.bindFramebuffer(B.READ_FRAMEBUFFER,Fe);const et=C.textures[Le],at=et.format,$e=et.type;C.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Le);const ft=Ns(et);if(ft.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ft.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const qe=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,qe),B.bufferData(B.PIXEL_PACK_BUFFER,Me.byteLength,B.STREAM_READ),B.readPixels(ie,we,z,V,ee.convert(at),ee.convert($e),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),Pe.bindFramebuffer(B.READ_FRAMEBUFFER,Ye);const tt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await id(B,tt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,qe),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Me),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(qe),B.deleteSync(tt),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,ie=null,we=0){const z=Math.pow(2,-we),V=Math.floor(C.image.width*z),Me=Math.floor(C.image.height*z),Ue=ie!==null?ie.x:0,Le=ie!==null?ie.y:0;je.setTexture2D(C,0),Pe.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,we,0,0,Ue,Le,V,Me),Pe.unbindTexture()},this.copyTextureToTexture=function(C,ie,we=null,z=null,V=0,Me=0){let Ue,Le,Fe,Ye,et,at,$e,ft,qe;const tt=C.isCompressedTexture?C.mipmaps[Me]:C.image;if(we!==null)Ue=we.max.x-we.min.x,Le=we.max.y-we.min.y,Fe=we.isBox3?we.max.z-we.min.z:1,Ye=we.min.x,et=we.min.y,at=we.isBox3?we.min.z:0;else{const bt=Math.pow(2,-V);Ue=Math.floor(C.width*bt),Le=Math.floor(C.height*bt),C.isDataArrayTexture?Fe=tt.depth:C.isData3DTexture?Fe=Math.floor(tt.depth*bt):Fe=1,Ye=0,et=0,at=0}z!==null?($e=z.x,ft=z.y,qe=z.z):($e=0,ft=0,qe=0);const rt=ee.convert(ie.format),gt=ee.convert(ie.type);let We;ie.isData3DTexture?(je.setTexture3D(ie,0),We=B.TEXTURE_3D):ie.isDataArrayTexture||ie.isCompressedArrayTexture?(je.setTexture2DArray(ie,0),We=B.TEXTURE_2D_ARRAY):(je.setTexture2D(ie,0),We=B.TEXTURE_2D),Pe.activeTexture(B.TEXTURE0),Pe.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,ie.flipY),Pe.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ie.premultiplyAlpha),Pe.pixelStorei(B.UNPACK_ALIGNMENT,ie.unpackAlignment);const Bt=Pe.getParameter(B.UNPACK_ROW_LENGTH),Tt=Pe.getParameter(B.UNPACK_IMAGE_HEIGHT),Ei=Pe.getParameter(B.UNPACK_SKIP_PIXELS),en=Pe.getParameter(B.UNPACK_SKIP_ROWS),vr=Pe.getParameter(B.UNPACK_SKIP_IMAGES);Pe.pixelStorei(B.UNPACK_ROW_LENGTH,tt.width),Pe.pixelStorei(B.UNPACK_IMAGE_HEIGHT,tt.height),Pe.pixelStorei(B.UNPACK_SKIP_PIXELS,Ye),Pe.pixelStorei(B.UNPACK_SKIP_ROWS,et),Pe.pixelStorei(B.UNPACK_SKIP_IMAGES,at);const hi=C.isDataArrayTexture||C.isData3DTexture,Ti=ie.isDataArrayTexture||ie.isData3DTexture;if(C.isDepthTexture){const bt=Ze.get(C),Xt=Ze.get(ie),wn=Ze.get(bt.__renderTarget),Lt=Ze.get(Xt.__renderTarget);Pe.bindFramebuffer(B.READ_FRAMEBUFFER,wn.__webglFramebuffer),Pe.bindFramebuffer(B.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Gt=0;Gt<Fe;Gt++)hi&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ze.get(C).__webglTexture,V,at+Gt),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ze.get(ie).__webglTexture,Me,qe+Gt)),B.blitFramebuffer(Ye,et,Ye+Ue,et+Le,$e,ft,$e+Ue,ft+Le,B.DEPTH_BUFFER_BIT,B.NEAREST);Pe.bindFramebuffer(B.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(V!==0||C.isRenderTargetTexture||Ze.has(C)){const bt=Ze.get(C),Xt=Ze.get(ie);Pe.bindFramebuffer(B.READ_FRAMEBUFFER,H),Pe.bindFramebuffer(B.DRAW_FRAMEBUFFER,G);for(let wn=0;wn<Fe;wn++)hi?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,bt.__webglTexture,V,at+wn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,bt.__webglTexture,V),Ti?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Xt.__webglTexture,Me,qe+wn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Xt.__webglTexture,Me),V!==0?B.blitFramebuffer(Ye,et,Ye+Ue,et+Le,$e,ft,$e+Ue,ft+Le,B.COLOR_BUFFER_BIT,B.NEAREST):Ti?B.copyTexSubImage3D(We,Me,$e,ft,qe+wn,Ye,et,Ue,Le):B.copyTexSubImage2D(We,Me,$e,ft,Ye,et,Ue,Le);Pe.bindFramebuffer(B.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Ti?C.isDataTexture||C.isData3DTexture?B.texSubImage3D(We,Me,$e,ft,qe,Ue,Le,Fe,rt,gt,tt.data):ie.isCompressedArrayTexture?B.compressedTexSubImage3D(We,Me,$e,ft,qe,tt.width,tt.height,Fe,rt,tt.data):B.texSubImage3D(We,Me,$e,ft,qe,Ue,Le,Fe,rt,gt,tt):C.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Me,$e,ft,Ue,Le,rt,gt,tt.data):C.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Me,$e,ft,tt.width,tt.height,rt,tt.data):B.texSubImage2D(B.TEXTURE_2D,Me,$e,ft,Ue,Le,rt,gt,tt);Pe.pixelStorei(B.UNPACK_ROW_LENGTH,Bt),Pe.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Tt),Pe.pixelStorei(B.UNPACK_SKIP_PIXELS,Ei),Pe.pixelStorei(B.UNPACK_SKIP_ROWS,en),Pe.pixelStorei(B.UNPACK_SKIP_IMAGES,vr),Me===0&&ie.generateMipmaps===!0&&ie.mipmapsAutoUpdate===!0&&B.generateMipmap(We),Pe.unbindTexture()},this.initRenderTarget=function(C){Ze.get(C).__webglFramebuffer===void 0&&je.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?je.setTextureCube(C,0):C.isData3DTexture?je.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?je.setTexture2DArray(C,0):je.setTexture2D(C,0),Pe.unbindTexture()},this.resetState=function(){k=0,O=0,W=null,Pe.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=St._getDrawingBufferColorSpace(e),t.unpackColorSpace=St._getUnpackColorSpace()}}const gs=[{name:["天空之城","Sky City"],boss:["风翼狮鹫","Wind griffin"],story:["狮鹫把城里最后一阵风藏在钥匙中。钟声响起，沉睡百年的浮岛终于再次起航。","The griffin hid the last wind inside the key. As the bells ring, the city sails again after a century asleep."],colors:[9549805,8551332,14600089,16768393,15723519],signs:["☀","☾","✦"]},{name:["海底遗迹","Sunken Ruins"],boss:["潮汐水母","Tide medusa"],story:["钥匙是一枚鲸歌音叉。水母点亮珊瑚，失散的鲸群循着歌声找到了回家的路。","The key hums like a whale. The medusa lights the coral, and a lost pod follows the song home."],colors:[342360,1267047,3115401,7208946,16748214],signs:["≈","◇","☾"]},{name:["魔法森林","Enchanted Grove"],boss:["古树鹿灵","Elder stag"],story:["鹿灵用钥匙打开树洞，里面藏着每个离家孩子的笑声。风吹过时，整片森林都笑了。","The stag unlocks a hollow full of laughter left by children who grew up. A breeze sets the whole forest laughing."],colors:[1262142,2380359,5804118,14286733,16753883],signs:["♧","✿","☀"]},{name:["冰雪城堡","Ice Castle"],boss:["霜晶王后","Frost queen"],story:["王后把最后一场春雨冻成了钥匙。你们把它捧暖，城堡的每一扇窗都开出了花。","The queen froze the last spring rain into a key. Warmed in your hands, it makes flowers bloom in every castle window."],colors:[3491457,5732268,10081789,12255231,13347839],signs:["❄","♢","✦"]},{name:["永夜星环","Midnight Halo"],boss:["终焉守护者 · 织夜","Nightweaver"],story:["星匣里是织夜守护的第一场梦：四座小岛第一次点灯。","Inside lies the first dream Nightweaver kept. Four islands light their lamps for the first time."],colors:[2298947,4732014,16760689,7733215,15052287],signs:["☀","☾","✦"]}];function M_(i,e){if(i===4){const n=Array.from({length:4},(o,a)=>(e+a*(e%2?1:3))%4),s=["羽","珠","种","钥"].map((o,a)=>y(o,["Wind","Tide","Seed","Key"][a]));let r=0;return{view:()=>[y("逆流星轨","Rewind")+" "+r+"/4",y("从右向左触碰信物 ","Tap right to left ")+n.map(o=>s[o]).join(" · "),s],press(o){return r=o===n[3-r]?r+1:0,r===4}}}if(i===1){let n=0,s=0;const r=e%2?4:2;return{view:()=>[y("潮汐池","Tide pools")+" "+n+"/3 · "+s+"/5",y("让右池恰好有 "+r+" 格水。倒水直到满或空。","Leave "+r+" units on the right. Pour until full or empty."),[y("满左","Fill L"),y("满右","Fill R"),"→","←",y("清左","Drain L"),y("清右","Drain R")]],press(o){if(o===0&&(n=3),o===1&&(s=5),o===2){const a=Math.min(n,5-s);n-=a,s+=a}if(o===3){const a=Math.min(s,3-n);s-=a,n+=a}return o===4&&(n=0),o===5&&(s=0),s===r}}}if(i===2){const n=[0,1,2,3],s=["✿","♧","❀","✾"];for(let o=3;o>0;o--){const a=e%(o+1);[n[a],n[o]]=[n[o],n[a]],e=Math.floor(e/2)}let r=0;return{view:()=>[y("花径 ","Bloom ")+r+"/4",y("按花瓣数从少到多授粉，点错重来。","Pollinate from fewest petals to most. Mistakes reset."),n.map((o,a)=>s[a]+" "+(o+3))],press(o){return r=n[o]===r?r+1:0,r===4}}}const t=[1+e%3,e%4,(e+1)%4];return{view:()=>[y("冰轮 ","Ice dials ")+t.map(n=>"↑→↓←"[n]).join("　"),y("全部转向上。转一格，右邻也会转。","Point all arrows up. Each dial turns its right neighbor too."),["1 ↻","2 ↻","3 ↻"]],press(n){for(let s=n;s<Math.min(3,n+2);s++)t[s]=(t[s]+1)%4;return t.every(s=>s===0)}}}function S_(i,e,t){return(e+[2,0,1,t%2?2:0,[2,0,1][t%3]][i])%3}function y_(i,e,t,n,s){const[r,o,a,l,c]=gs[i].colors,f=new fi(1,0),u=new yn(1,1,8),d=new Nt(1,1,1,8),h=new At(1,.07,5,24),g=new Map;function v(p,_,w,M,b,S,x,T=s,D=!1,E=0){const N=t(e,p,_,w,M,b,S,x,T,D);N.rotation.z=E;const U=T.uuid+N.material.uuid;g.has(U)||g.set(U,[]),g.get(U).push(N)}function m(p,_,w,M){v(p,w/2,_,M,w,M,o,d);for(const b of[.5,w-.42,w])v(p,b,_,M*1.16,.18,M*1.16,a,d);v(p,w+M,_,M*1.15,M*2,M*1.15,i===3?l:c,u),v(p,w+M*2+.25,_,.14,.42,.14,l,n,!0);for(let b=0;b<6;b++)v(p+Math.sin(b*1.047)*M*.95,w*.65,_+Math.cos(b*1.047)*M*.95,.14,.75,.14,l,s,!0)}for(let p=0;p<32;p++){const _=p*Math.PI/16,w=19+3*(p%3),M=w*Math.sin(_),b=w*Math.cos(_),S=3+p%6;if(i===4)v(M,S,b,2,2,2,a,h,!0),v(M,S,b,.8,1.65,.8,p%2?l:c,n,!0),v(M,S-4,b,1.15,2,1.15,o,n);else if(i===0)m(M,b,S,1.35),v(M,-1,b,3.6,1.1,2.3,16512767,f),v(M-1.8,-.65,b,1.8,1.5,1.6,16512767,f);else if(i===1){v(M,S/2,b,.72,S,.72,a,d),v(M,S,b,2,.42,2,o);for(let x=-2;x<=2;x++)v(M+x*.46,1.1,b+1.4,.14,2.8-Math.abs(x)*.5,.14,c,d,!1,-x*.32);for(let x=0;x<3;x++)v(M+.44*x,S+x*.8,b,.17,.17,.17,l,f,!0)}else if(i===2){v(M,2,b,.74,5,.74,5452871,d);for(let x=-1;x<=1;x++)v(M+x*1.3,S*.7+1-Math.abs(x),b,2.6,2,2.6,x===0?a:o,f);v(M,2.3,b+1,.32,.52,.32,c,n,!0)}else m(M,b,S+2,1.9),v(M,0,b,3.7,2,3.7,15268607,f)}for(let p=0;p<36;p++){const _=p%6*4-12,w=Math.floor(p/6)*4-12;if(i===0)v(_,2.1,w,.48,.08,.48,l,d),p%3===0&&v(_,2.47,w,.56,.56,.56,l,h,!0);else if(i===1){for(let M=-1;M<=1;M++)v(_+M*.2,1.96,w,.065,.86-Math.abs(M)*.18,.065,c,d,!1,-M*.58);v(_,2.52,w,.085,.085,.085,l,f,!0)}else if(i===2){v(_,1.78,w,.68,.37,.68,a,f),v(_,2.08,w,.26,.26,.26,c,f,!0);for(let M=0;M<3;M++)v(_+.3+M*.34,.17,w+.46,.16,.22,.16,M%2?l:c,f)}else for(let M=-1;M<=1;M++)v(_+.24*M,1.94,w,.24,1.65-Math.abs(M)*.7,.24,M?c:l,u,!1,-M*.36)}for(let p=-10;p<=10;p+=4)for(let _=-10;_<=10;_+=4){const w=(_+p)%8===0?1:-1,M=_+w*1.4,b=p-1.38;if(i===0){for(let S=0;S<3;S++)v(M+S*.22,.3+S*.16,b,.34,.17,.32,16773091,f);v(M,.83,b,.29,.29,.29,l,h,!0)}else if(i===1){for(let S=0;S<4;S++)v(M+.18*Math.cos(S*3),.33+S*.34,b,.1,.1,.1,l,h,!0);for(let S=-1;S<=1;S++)v(M+S*.17,.25,b+.22,.08,.54,.08,c,d,!1,-S*.44)}else if(i===2){v(M,.38,b,.13,.83,.13,16766622,d),v(M,.79,b,.45,.28,.45,c,f);for(let S=-1;S<=1;S++)v(M+S*.19,.99-Math.abs(S)*.055,b,.056,.056,.056,l,f,!0)}else for(let S=-1;S<=1;S++)v(M+S*.2,.52,b,.16,.78-Math.abs(S)*.25,.16,S?c:l,n,!1,-S*.43)}for(const p of g.values()){const _=new bs(p[0].geometry,p[0].material,p.length);p.forEach((w,M)=>{w.updateMatrix(),_.setMatrixAt(M,w.matrix),e.remove(w)}),e.add(_)}}function b_(i,e,t,n){const[,s,r,o,a]=gs[i].colors,l=new fi(1,1),c=(f,u,d,h,g,v,m,p=l,_=0)=>{const w=t(e,f,u,d,h,g,v,m,p,m===o);w.rotation.z=_};c(0,1.62,0,.79,i===1?.55:.97,.74,i===1?a:s);for(const f of[-1,1])if(c(.32*f,1.72,.68,.105,.17,.085,o,n),i===4){c(f*.95,1.85,-.2,1,1.7,1,r,new At(1,.05,5,28),-f*.48);for(let u=0;u<4;u++)c(f*(1+u*.34),2.7-u*.44,-.2,.24,.55,.24,u%2?o:a,n,-f*.8)}else if(i===0){c(0,1.42,.85,.23,.26,.36,r,n);for(let u=0;u<5;u++)c(f*(.85+u*.21),1.7+u*.12,0,.24,.95-u*.08,.14,u%2?o:a,n,-f*.6)}else if(i===1)for(let u=0;u<4;u++)c(f*(.11+u*.18),.88,0,.055,.63+u*.025,.055,u%2?o:r,l,f*.16);else if(i===2){c(f*.65,2.65,0,.085,.84,.095,r,l,-f*.44);for(let u=0;u<3;u++)c(f*(.76+u*.23),2.54+u*.3,0,.065,.36,.065,o,n,-f*.72)}else{c(f*.6,1.12,0,.47,.98,.47,r,n,f*.55);for(let u=0;u<3;u++)c(f*u*.22,2.55,0,.16,.64-u*.1,.16,o,n,-f*u*.25)}}function Rs(i,e,t,n,s){let r=7;for(const _ of i)r=r*31+_.charCodeAt(0)>>>0;const o=new It;e.add(o);const a=new nt().setHSL(r%360/360,.83,.73),l=s.form;l&&a.lerp(new nt(l.color),.72);const c=s.skin;c&&a.setHex({winter:11333631,spring:16750285,summer:4521915,fall:16746786,eclipse:12747263,aegis:16760180,plume0:10481663,plume1:16755928,plume2:5832676,plume3:16759396,rose:16749254,aqua:6220543,star:11901439}[c]);const f=new un({color:a,emissive:a,emissiveIntensity:.47,roughness:.18}),u=new Ct({color:16770471}),d=new Ct({color:1188675}),h=new Ht(1,14,10);function g(_,w,M,b,S,x,T,D=h){const E=new ht(D,_);return E.position.set(w,M,b),E.scale.set(S,x,T),o.add(E),E}if(["winter","spring","summer","fall"].includes(c)&&(g(f,0,.23,0,1,1,1,new At(.24,.014,5,24)).rotation.x=1.25),s.ascended||c==="eclipse"){const _=new vt;for(let w=0;w<7;w++){const M=(w-3)*.38;g(w%2?u:f,.29*Math.sin(M),.32*Math.cos(M),-.08,.026,.069,.026,_).rotation.z=-M}if(s.ascended)for(const w of[-1,1])g(f,w*.27,.08,-.08,.054,.21,.06,_).rotation.z=-w*.83}if(i==="织夜"){const _=new At(.19,.009,5,24);for(const w of[-1,1])g(u,0,.06,-.085,1,1.45,1,_).rotation.z=.65*w;g(f,0,.31,0,.034,.062,.034,new vt)}g(f,0,0,0,.155,.142,.14);const v=[];for(const _ of[-1,1])g(d,_*.054,0,.13,.013,.023,.012),v.push(g(u,_*.182,.035,-.022,.111,.035,.046)),/狐|猫|兔|狗|鹿/.test(i)&&(g(f,_*.095,.128,0,.062,/兔/.test(i)?.225:.124,.055,new yn(1,1,6)).rotation.z=-_*.24);g(u,0,.238,0,1,1,1,new At(.12,.009,6,26)).rotation.x=1.3;const m=new It;if(o.add(m),l){const _=new vt(1);for(let w=0;w<6;w++){const M=w*Math.PI/3;if(l.id==="wind"){const b=w%2?1:-1,S=Math.floor(w/2);g(f,b*(.26-S*.025),.1-S*.06,-.04,.165-S*.02,.028,.03,_).rotation.z=b*(.65-S*.32)}else{const b=l.id==="bloom",S=g(w%2?u:f,Math.cos(M)*.19,b?.22:Math.sin(M)*.24,b?Math.sin(M)*.19:-.08,.04,b?.074:.038,.035,_);m.add(S)}}l.id==="moon"&&m.add(g(u,0,0,-.08,1,1,1,new At(.24,.007,5,32))),s.master&&g(u,0,.36,0,.05,.085,.05,_)}if(c!=null&&c.startsWith("plume")||/霜铃兔|樱羽雀|潮汐鲸|枫灯狐/.test(i))for(const _ of[-1,1])for(let w=0;w<4;w++){const M=g(w===3?u:f,_*(.16+w*.034),.13-w*.042,-.09,.034,.15-w*.014,.035,new vt(1));M.rotation.z=-_*(.55+w*.24)}if(c==="aqua")for(const _ of[-1,1])for(let w=0;w<3;w++){const M=g(f,_*(.21+w*.017),.105-w*.065,-.06,.165,.036,.02);M.rotation.z=_*(.6-w*.33)}if(c==="rose")for(let _=0;_<8;_++){const w=_*Math.PI/4;g(_%2?u:f,Math.cos(w)*.15,.155,Math.sin(w)*.15,.048,.06,.038,new vt(1))}if(c==="star"){const _=g(f,0,-.09,0,1,1,1,new At(.235,.012,6,32));_.rotation.x=1.2;for(let w=-2;w<=2;w++)g(u,.075*w,-.18-.03*(2-Math.abs(w)),-.07,.025,.06,.025,new vt(1))}if(c==="aegis"){for(let _=-2;_<=2;_++)g(u,_*.067,.22+.024*(2-Math.abs(_)),.09,.044,.085,.035,new vt(1));g(f,0,.31,.11,.035,.07,.035,new vt(1))}if(n(o,a,1.24,0,.67),!t)return o;const p=t.register(o,i);return p.spirit=!0,(_,w,M,b,S,x=1)=>{const T=x*(innerWidth<620?.48:1.28);o.position.set(_.x+T*Math.cos(w)-2.15*Math.sin(w),_.y+.36+.09*Math.sin(M*2),_.z-T*Math.sin(w)-2.15*Math.cos(w)),b&&o.position.lerp(S,.22),f.emissiveIntensity=b?1.2+.4*Math.sin(M*7):.47,m.rotation[(l==null?void 0:l.id)==="moon"?"z":"y"]=M*.7,o.rotation.y=w-x*.22,v.forEach((D,E)=>D.rotation.z=(E?1:-1)*(.45+.53*Math.sin(M*6)))}}function w_({room:i,renderer:e,glow:t,sparks:n,keys:s,joy:r,reset:o,exit:a,chart:l,id:c,swap:f,hard:u,still:d,ping:h}){var ie,we;const g=u==="endless",v=g?wa(_n().run):null;g&&(u=!1,c=v.theme);const m=_s(),p=gs[c],[_,w,M,b]=p.colors,S=g?v.map:u?_h(_n().saga.night.seed,c):ho(m.week+c*7919),x=xs();!g&&!u&&c===4&&S.strikes.push((S.strikes[1]+1)%3,(S.strikes[0]+2)%3);let T=Jt(z=>{const V=eh(z),Me=ih(z);return yf(z)||V||Me})||_n(),D=rr(T),E=g?T.run:u?T.saga.night.rooms[c]:ya(T,m.week,c);const N={},U=[...new Set([...u?["织夜"]:[],...pr(x),...Object.keys(x.friends).filter(z=>cn(z,x).unlocked)])];(ie=T.saga)!=null&&ie.reward&&!U.includes("织夜")&&U.push("织夜");const{elite:R,legend:H}=g?vi(E):{elite:-1,legend:-1},G=g&&E.party.some(z=>xi(z)==="swift"),k=(((we=T.run)==null?void 0:we.party)||U).slice(0,2),O=new mr,W=new ln(68,innerWidth/innerHeight,.04,125);O.background=new nt(_),O.fog=new Ps(_,.035),O.add(new xr(16772351,9924257,1.8));const P=new As(16770732,2.3);P.position.set(-8,14,6),O.add(P);const $=n(O,innerWidth<900?g?320:480:980,44,20,b,.18),de=z=>new Z((z%Zt-2.5)*4,0,(Math.floor(z/Zt)-2.5)*4),ve=z=>Math.floor((z.z+12)/4)*Zt+Math.floor((z.x+12)/4),Te=new sn(1,1,1),ne=new vt(1),ue=new Map;function me(z,V,Me,Ue,Le,Fe,Ye,et,at=Te,$e=!1){const ft=et+":"+$e;ue.has(ft)||ue.set(ft,$e?new Ct({color:et}):new un({color:et,flatShading:!0}));const qe=new ht(at,ue.get(ft));return z.add(qe),qe.position.set(V,Me,Ue),qe.scale.set(Le,Fe,Ye),qe}me(O,0,-1,0,19,1.9,19,3289173,new Nt(1,.77,1,18)),me(O,0,-.23,0,18,.3,18,w,new Nt(1,1,1,18)),me(O,0,-2.5,0,120,.1,120,1656427);const j=me(O,-10,11,-27,3,3,3,16770988,new Ht(1,24,16),!0);t(j,16767634,4,0,.6),y_(c,O,me,ne,Te);const oe=me(O,0,-2.42,0,22,22,22,b,new At(1,.001,4,64),!0);oe.rotation.x=Math.PI/2;const J=[],_e=[];function K(z,V,Me){const Ue=Me?4.22:.28,Le=Me?.28:4.22;J.push([z,V,Ue/2+.235,Le/2+.235]),_e.push(me(O,z,.61,V,Ue,1.22,Le,w),me(O,z,1.25,V,Ue+.04,.09,Le+.04,M),me(O,z,.96,V,Ue+.02,.038,Le+.02,b,Te,!0))}for(let z=0;z<Zt*Zt;z++){const{x:V,z:Me}=de(z);_e.push(me(O,V,-.09,Me,3.98,.18,3.98,z%2?w:_));for(const Ue of S.links[z]){const Le=de(Ue).sub(de(z)).normalize();for(let Fe=0;Fe<3;Fe++){const Ye=.7+Fe*.48;_e.push(me(O,V+Le.x*Ye,.012,Me+Le.z*Ye,.13,.018,.13,9156794))}}if(z%3===1){const Ue=me(O,V-1.6,.45,Me-1.6,.08,.36,.08,16768902,ne,!0);t(Ue,16756050,7,0,.52)}S.links[z].includes(z+1)||K(V+2,Me,!1),S.links[z].includes(z+Zt)||K(V,Me+2,!0),z%Zt===0&&K(V-2,Me,!1),z<Zt&&K(V,Me-2,!0),_e.push(me(O,V-2,.8,Me-2,.48,1.65,.48,3748703),me(O,V-2,1.84,Me-2,.16,.29,.16,b,ne,!0))}for(const z of ue.values()){const V=_e.filter(Ue=>Ue.material===z);if(!V.length)continue;const Me=new bs(V[0].geometry,z,V.length);V.forEach((Ue,Le)=>{Ue.updateMatrix(),Me.setMatrixAt(Le,Ue.matrix),O.remove(Ue)}),O.add(Me)}const Q=z=>{const V=new It;return V.position.copy(de(z)),O.add(V),V},Se=S.locks.map(z=>{const V=Q(z);me(V,0,.22,0,.72,.44,.72,4338519,new Nt(1,1,1,8));const Me=me(V,0,1.1,0,.44,.65,.44,16759410,ne,!0);return t(V,16760420,3,1,.85),Me}),be=Q(S.secret);me(be,0,.36,0,1.36,.72,.87,11687235);for(const z of[-.48,.48])me(be,z,.4,0,.12,.86,.99,16762717);me(be,0,.85,0,1.45,.18,.96,16702322),t(be,16761960,3,1,.8);const Re=Q(S.guardian);if(b_(H>=0?[0,4,3][H]:(v==null?void 0:v.boss)??c,Re,me,ne),H>=0){const z=[16749398,11501823,10027001][H];Re.scale.setScalar(1.14);for(const V of[-1,1])if(H===0)me(Re,V*.51,2.62,.18,.14,.82,.18,z,ne,!0).rotation.z=-V*.46,me(Re,V*.17,1.42,.92,.18,.09,.26,z,ne,!0);else if(H===1)for(let Me=0;Me<3;Me++)me(Re,V*(.55+Me*.18),.7,-.1,.065,.73,.08,z,ne,!0).rotation.z=V*(.2+Me*.22);else me(Re,V*1.22,1.86,.12,.38,.78,.11,z,ne,!0);me(Re,0,1.9,-.65,1.9,1.9,1.9,z,new At(1,.04,6,32),!0);for(let V=0;V<8;V++){const Me=V*Math.PI/4;me(Re,1.92*Math.sin(Me),1.9+1.92*Math.cos(Me),-.55,.18,.42,.2,z,ne,!0).rotation.z=-Me}}let ae;function Oe(){if(!ae){ae=new It,O.add(ae),ae.position.x=80,me(ae,0,-.25,0,15,.5,16,w),me(ae,0,3,-4,16,8,.4,w);for(const z of[-1,1]){me(ae,z*4,3,0,.4,8,12,w);for(let V=0;V<3;V++)me(ae,z*3,3,V*3-3,.56,6,.56,M),me(ae,z*2.8,2,V*3-3,.24,1,.24,b,ne,!0)}me(ae,0,2,-2.9,2.3,2.3,1,b,new At(1,.045,5,40),!0),me(ae,0,.6,0,2,1.2,2,M),me(ae,0,2.2,0,.78,1,.78,16764776,ne,!0),t(ae,16759123,4,2.2,.2)}}const Ce=g?S.locks.map((z,V)=>{const Me=Q(z),Ue=v.enemies[V],Le=[16741724,9565075,8966143,12418303][Ue];if(V===R){Me.scale.setScalar(1.2);for(let Fe=-1;Fe<=1;Fe++)me(Me,.36*Fe,2.38,.1,.16,.4,.16,16760900,ne,!0)}me(Me,0,1.35,0,.83,1,.68,Le,ne);for(const Fe of[-1,1]){me(Me,.24*Fe,1.45,.4,.09,.16,.09,16774314,ne,!0);for(let Ye=0;Ye<=Ue;Ye++)me(Me,Fe*(.67+.11*Ye),1.45-.22*Ye,0,.25+.1*Ue,.61,.19,Le,ne,Ye===0).rotation.z=-Fe*(Ue+1)*.32}return Me}):[];let De=2;function Ie(z){ce=z,o(),I=[],mt()}t(Re,b,5,1.5,.6);const ge=de(ds),re=new It;O.add(re),me(re,0,.45,0,.24,.39,.24,16772004,ne,!0),t(re,16762209,1.15,.47,.76);const Ae=new xu(16763522,5,6);Ae.position.y=1.55,re.add(Ae);const B=n(O,400,17,3,16768392,.14),Xe=new Map;let ze,He,Pe,Je=0,Ze=.4,je=performance.now(),I=[],A=-1,le=-1,ce="",te=0,he=!1,X=!1,q=!1,Y=0;const fe=[...S.lamps],ye=fe.map((z,V)=>M_((v==null?void 0:v.locks[V])??c,z+V));let L,se,F=0;const ee=[],xe=n(O,100,1.6,2,b,.28);xe.visible=!1;const Ee=document.createElement("div");Ee.id="ruins",i.append(Ee),i.classList.add("islandWalk","inRuins");const Be=(z,V,Me,Ue)=>{const Le=document.createElement(V);return Le.textContent=Me,Ue&&(Le.onclick=Ue),z.append(Le),Le},pe=Be(Ee,"div","");pe.className="rBar",Be(pe,"button",y("回馆","Exit"),a),g||Be(pe,"button",y("海图","Chart"),l);const ke=Be(pe,"button",y("换岛","Islands"),()=>f((c+1)%(u?Math.min(5,Ni(T)+1):D.every(Boolean)?5:4)));function Ge(){ce=g?"stats":"saga",o(),I=[],mt()}const Ne=Be(pe,"button","",Ge);Ne.id="sagaOpen",ke.id="swapIsland",ke.hidden=g;const Qe=Be(pe,"button","",()=>g||u?Ge():Yt((U.indexOf(ze)+1)%U.length)),ot=Be(Ee,"canvas","");ot.width=ot.height=264,ot.id="rMap";const st=ot.getContext("2d"),ct=Be(Ee,"div","");ct.className="rPanel";const yt=Be(ct,"strong",""),_t=Be(ct,"div",""),rn=Be(ct,"div","");_t.setAttribute("aria-live","polite");const qt=Be(Ee,"output","");qt.hidden=!0;function it(z,V,Me){const Ue=Be(rn,"button",V,Me);return Ue.dataset.ruin=z,Ue}function Yt(z){if(ze=g?E.party[0]:U[z],se&&(se.visible=!1),L=g?E.party[1]:u?U[1]:U.length>1?U[(z+1)%U.length]:null,L&&!Xe.has(L)){const V=Rs(L,O,null,t,cn(L,x));V.scale.setScalar(2),Xe.set(L,V)}if(se=Xe.get(L),se&&(se.visible=!0),Pe=xi(ze||""),He&&He!==se&&(He.visible=!1),!Xe.has(ze)){const V=ze?Rs(ze,O,null,t,cn(ze,x)):new It;ze||(O.add(V),t(V,b,1,0,1)),V.scale.setScalar(2),Xe.set(ze,V)}He=Xe.get(ze),He.visible=!0,Qe.textContent=(ze?Mt(ze):y("萤火","Firefly"))+" · "+{ward:y("守护","Shield"),track:y("寻宝","Scout"),insight:y("解锁","Insight"),swift:y("疾行","Dash")}[Pe]+(U.length>1?" ↻":""),L&&(Qe.textContent=Mt(ze)+" × "+Mt(L)+" ↻"),Qe.disabled=!u&&U.length<2,u&&(Qe.textContent=Mt("织夜")+" ✦ "+Ni(T)+"/5"),(Pe==="track"||ui()||g&&E.party.some(V=>xi(V)==="track"))&&(X=!0),ce==="boss"&&Pe!=="ward"&&(he=!1),Kt(),mt()}function Kt(){st.fillStyle="#071533e6",st.fillRect(0,0,264,264),st.strokeStyle="#a1bde2",st.lineWidth=4;for(const[V,Me,Ue,Le]of J)st.beginPath(),st.moveTo(132+10*(V-(Ue>Le?2:0)),132+10*(Me-(Ue<Le?2:0))),st.lineTo(132+10*(V+(Ue>Le?2:0)),132+10*(Me+(Ue<Le?2:0))),st.stroke();st.lineWidth=3,st.strokeStyle="#91ffe7",st.beginPath(),st.moveTo(132+ge.x*10,132+ge.z*10);for(const V of I)st.lineTo(132+V.x*10,132+V.z*10);st.stroke();function z(V,Me,Ue){const Le=de(V);st.fillStyle=Ue,st.font="bold 28px system-ui",st.textAlign="center",st.fillText(Me,132+Le.x*10,142+Le.z*10)}S.locks.forEach((V,Me)=>z(V,E.lit.includes(Me)?"✓":String(Me+1),"#ffdd87")),z(S.guardian,"♛","#ff97ca"),(X||E.chest)&&z(S.secret,"◆","#9bfdea"),st.save(),st.translate(132+ge.x*10,132+ge.z*10),st.rotate(-Je),st.fillStyle="white",st.beginPath(),st.moveTo(0,-12),st.lineTo(-9,10),st.lineTo(9,10),st.fill(),st.restore()}const bn=z=>{ce||q||(I=[de(ve(ge)),...S.path(ve(ge),z).map(de)],mt(),Kt())};ot.onclick=z=>{const V=ot.getBoundingClientRect(),Me=Ue=>Math.max(0,Math.min(5,Math.floor((Ue*26.4-1.2)/4)));bn(Me((z.clientX-V.left)/V.width)+6*Me((z.clientY-V.top)/V.height))};function kt(z){const V=Jt(Me=>g?mh(Me,E,z):u?Mh(Me,c,z):ju(Me,m.week,z,Date.now(),c));return V?(g&&!E.picked&&(v.battles=wa(V.run).battles),T=V,D=rr(V),E=g?V.run:u?V.saga.night.rooms[c]:ya(V,m.week,c),h(880),Kt(),!0):(mt(y("请重新进岛，检查存档或活动时间。","Re-enter and check storage or the week.")),!1)}const Fn=p.signs;function Hi(z){return performance.now()<F&&ee.includes(z)}let vn=0,Vi=!1;function ui(){return ze==="织夜"||L==="织夜"}function Wi(){var z;ce="boss",te=0,vn=Number(ui())*((Ni(T)>=4?2:1)+ +!!((z=T.saga)!=null&&z.ascended))+(g?E.skills[2]+Number(E.party.some(V=>xi(V)==="insight")):0),g&&(vn+=Vn(E).reveal),g&&vs(E)[3]&&(vn*=2),g&&(S.strikes=v.battles[De].map(V=>V[0])),he=g?E.shield:u?+(Ni(T)>=2)+ +(E.choice==="guard"):Pe==="ward"||performance.now()<F||ui()&&Ni(T)>=2,o(),I=[],mt()}function mt(z=""){var et,at,$e,ft;if(rn.replaceChildren(),ct.scrollTop=0,be.visible=!E.chest&&(X||le===S.secret),Re.visible=!E.won,Se.forEach((qe,tt)=>{g&&(Ce[tt].visible=!E.defeated.includes(tt)),qe.visible=!E.lit.includes(tt)&&(!g||!Ce[tt].visible)}),Qe.disabled=!g&&!u&&U.length<2||ce==="boss",ct.classList.toggle("expanded",!!ce),q){yt.textContent=y("新一周已开启","A new week begins"),_t.textContent=y("回馆后重新登岛。","Exit and re-enter.");return}const V=D.filter(Boolean).length;Ne.disabled=ce==="boss",Ne.textContent=y("主线 ","Saga ")+V+"/4";const Me=T.saga||{};function Ue(){Vi=!1,ce="choice",mt()}const Le=Ni(T),Fe=u?yh[E.event]:null;u&&(Qe.textContent=Mt("织夜")+" ✦ "+Le+"/5"),u&&(Ne.textContent=y("夜巡 ","NG+ ")+Le+"/5"),g&&(Ne.textContent="∞ "+E.floor+" · ♥"+E.hp+" ♢"+E.shield,Qe.textContent=E.party.map(qe=>Mt(qe)).join(" × "),ce!=="party"&&ce!=="armory"&&(ce=E.hp?E.won?"cleared":E.picked?ce:"draft":"lost"),ct.classList.toggle("expanded",!!ce));function Ye(){Me.reward&&it("tower",y("∞ 无尽梦境","∞ Endless"),()=>Ie("tower")),Df(Me)&&it("dawn",y("✦ 真结局","✦ True ending"),()=>{if(!Me.dawn){const qe=Jt(Sh);if(!qe)return mt(y("请重新进岛","Please re-enter"));T=qe}ce="dawn",mt()}),Me.reward&&it("night",y("二周目 · 织夜","NG+ · Nightweaver")+" "+Le+"/5",()=>{if(!Me.night){const qe=Jt(xh);if(!qe)return mt(y("请重新进岛","Please re-enter"));T=qe}f(Math.min(Le,4),!0)})}if((ce==="vault"||ce==="shop")&&Oe(),ae&&(ae.visible=ce==="vault"||ce==="shop"),ct.classList.toggle("armory",ce==="armory"),ce==="armory")rh({archive:T,title:yt,hint:_t,button:it,go:Ie,state:N});else if(["talents","fortune","vault","shop","tower","stats","draft","party","lost","cleared"].includes(ce))["tower","stats","cleared","lost"].includes(ce)&&it("armory",y("装备库","Armory")+" ◆"+(((et=T.armory)==null?void 0:et.ore)||0),()=>{Object.assign(N,{view:"list",page:0,slot:0,back:ce}),Ie("armory")}),gh({title:yt,hint:_t,button:it,mode:ce,archive:T,roster:U,selected:k,go:Ie,swap:f,save:kt,r:E,plan:v});else if(ce==="dawn")yt.textContent=y("真结局 · 天亮以后","True ending · After sunrise"),_t.textContent=y("四条时间线在海边相遇。你认出一直替自己守夜的，是每一个不肯忘记伙伴的你。织夜吹熄星灯，第一次陪你看见了日出。获得传说家具「晨曦之心」。","Four timelines meet on the shore. The keeper in each was you, refusing to forget a friend. Nightweaver blows out the lamp. For the first time you share a sunrise. Legendary dawn heart unlocked.");else if(u&&ce==="saga")yt.textContent=y("织夜 · 夜巡","Nightweaver · Night watch")+" "+Le+"/5",_t.textContent=y("依次攻克五岛，手动解开机关。织夜能追踪暗箱，每战可预知一次。胜两岛增加护盾，四岛可预知两次，五岛获得传说织星仪。","Clear five islands in order. Solve seals by hand. Nightweaver tracks caches and reveals one move per duel. Win twice for a shield, four times for two reveals and five for the legendary star loom."),it("normal",y("返回一周目","Normal mode"),()=>f(0,!1)),it("resume",y("继续夜巡","Continue NG+"),()=>f(Math.min(Le,4),!0));else if(ce==="event"){yt.textContent=y(Fe[0],Fe[1]),_t.textContent=y(Fe[2],Fe[3]);for(const[qe,tt]of[["listen",y("倾听 · 秘闻","Listen · Lore")],["guard",y("封印 · 护盾","Seal · Shield")]])it(qe,tt,()=>{kt(qe)&&(ce="echo",mt())})}else if(ce==="echo")yt.textContent=y(Fe[0],Fe[1]),_t.textContent=E.choice==="listen"?y(Fe[4],Fe[5]):y("织夜将回声织成一层护盾。","Nightweaver turns the echo into a shield."),it("fight",y("开始挑战","Begin duel"),Wi);else if(ce==="saga")Ye(),yt.textContent=y("消失的第五岛","The lost fifth island")+" · "+V+"/4",_t.textContent=V===4?y("四枚信物拼成星门。去永夜星环唤醒织夜。","Four seals form a gate. Wake Nightweaver in Midnight Halo."):y("四岛曾共守一场梦。战胜各岛守护者，找回四枚永久信物。","Four islands shared one dream. Defeat their guardians to recover four permanent seals."),Sa.forEach(([qe,tt,rt,gt],We)=>{it("chapter"+We,(D[We]?"✦ ":"◇ ")+y(...gs[We].name)+" · "+y(qe,tt),()=>{D[We]?_t.textContent=y(rt,gt):c!==We?f(We):(ce="",mt())})}),V===4&&c!==4&&it("portal",y("进入永夜星环","Enter Midnight Halo"),()=>f(4)),Me.victory&&it("replay",y("重选结局","Revisit ending")+" "+(((at=Me.endings)==null?void 0:at.length)||0)+"/4",Ue);else if(ce==="choice"){const qe=Vi?0:[ze,L].filter(Boolean).reduce((tt,rt)=>{var gt,We;return tt+cn(rt,x).score+(((We=(gt=T.life)==null?void 0:gt.thanks)==null?void 0:We[rt])||0)},0);yt.textContent=y("织夜 · 谁来守梦？","Nightweaver · Who will watch?"),_t.textContent=z||y("队伍羁绊 "+qe+" · 一起经历梦境或完成心愿，满 5 点伙伴就会参与抉择。","Party bond "+qe+" · Share dreams or grant wishes. At 5 points your friends join the decision."),!Vi&&qe>=5&&it("solo",y("独自决定","Decide alone"),()=>{Vi=!0,mt()}),[y("接过星灯","Take the lamp"),y("放归旧梦","Free the dreams")].forEach((tt,rt)=>it("path"+rt,tt,()=>{const gt=Jt(We=>Ju(We,rt,qe));if(!gt)return mt(y("存档失败，请重试","Could not save. Retry."));T=gt,ce="ending",h(1175),mt()}))}else if(ce==="ending"){const[qe,tt,rt,gt]=Zu[Me.last];yt.textContent=y(qe,tt)+" · "+Me.endings.length+"/4",_t.textContent=y(rt,gt)+y(" 首通：传说伙伴织夜、300 月币。每个新结局赠 10 星砂。"," First clear: legendary Nightweaver and 300 coins. Each new ending grants 10 dust."),Ye(),it("replay",y("重选结局","Revisit ending"),Ue)}else if(ce==="lock"&&((v==null?void 0:v.locks[A])??c)){const qe=ye[A],[tt,rt,gt]=qe.view();yt.textContent=tt,_t.textContent=rt,gt.forEach((We,Bt)=>it("lamp"+Bt,We,()=>{h(380+Bt*50),qe.press(Bt)&&kt(A)&&(ce=""),mt()})),!g&&!u&&(Pe==="insight"||Hi("insight"))&&it("solve",y("星灵解锁","Unlock"),()=>{kt(A)&&(ce="",mt())})}else if(ce==="lock")yt.textContent=y("共鸣机关 · ","Resonance · ")+fe[A].toString(2).padStart(4,"0").split("").reverse().map(qe=>qe==="1"?"●":"○").join(" "),_t.textContent=y("点击会翻转自身和相邻灯。让四盏灯全亮。","Flip a lamp and its neighbors. Light all four."),Qu.forEach((qe,tt)=>it("lamp"+tt,String(tt+1),()=>{fe[A]^=qe,h(430+tt*85),fe[A]===15&&kt(A)?(ce="",mt(y("机关解开了！","Seal released!"))):mt()})),!g&&!u&&(Pe==="insight"||Hi("insight"))&&it("solve",y("星灵解锁","Unlock"),()=>{kt(A)&&(ce="",mt())});else if(ce==="boss"){yt.textContent=(g&&De===R?y("精英 ","Elite "):g&&De===2&&H>=0?y("传说 ","Legend "):"")+(g?y(...De===2?H>=0?ah[H]:gs[v.boss].boss:dh[v.enemies[De]]):y(...p.boss))+" · "+(te+1)+"/"+S.strikes.length+"　"+Fn[S.strikes[te]]+(he?" ♡":"");const qe=[y("☀ 克 ☾，☾ 克 ✦，✦ 克 ☀","☀ beats ☾, ☾ beats ✦, ✦ beats ☀"),y("模仿水母的潮汐符号。","Match the medusa’s sign."),y("跟随下一季：♧ → ✿ → ☀ → ♧","Next season: ♧ → ✿ → ☀ → ♧"),te%2?y("退一格：❄ ← ♢ ← ✦ ← ❄","Step back in ❄ → ♢ → ✦ → ❄"):y("镜像：选择相同符号。","Mirror the same sign.")];_t.textContent=(z||"")+" "+(c===4?[qe[0],y("选择相同符号","Match the sign"),y("下一符号：☀ → ☾ → ✦ → ☀","Next: ☀ → ☾ → ✦ → ☀")][te%3]:qe[c]);const tt=g?v.battles[De][te][1]:vh(E,te),rt=u||g?(S.strikes[te]+tt)%3:S_(c,S.strikes[te],te);if(u||g){const gt=[y("同符号","Match"),y("向右一格","Next"),y("向左一格","Previous")];_t.textContent=(z||"")+" "+gt[tt]+" · "+Fn.join(" → ")+" → "+Fn[0]}g&&De===2&&H>=0&&te>=S.strikes.length-6&&(_t.textContent=y("终焉阶段 · ","Final phase · ")+_t.textContent),Fn.forEach((gt,We)=>it("counter"+We,gt,()=>{if(We===rt){if(te===S.strikes.length-1){if(g&&De!==2){kt("mob"+De)&&Ie("lock");return}kt("won")&&(ce="story",mt());return}te++,h(650),mt()}else if(g){const Bt=E.shield;kt("hit")&&(he=E.shield,mt(Bt?y("护盾抵挡","Blocked"):y("失去一心","Lost a heart")))}else he?(he=Number(he)-1,mt(y("伙伴替你挡住了反击！","Your friend blocked the strike!"))):(te=0,mt(y("重新挑战。","Retry.")))})),(ui()||g)&&vn&&it("reveal",y("预知","Foresight")+" ×"+vn,()=>{vn--,mt(y("选 ","Pick ")+Fn[rt]+" · ")})}else if(ce==="story"&&u)yt.textContent=y("夜巡胜利","Night watch")+" · "+Le+"/5",_t.textContent=y("获得 100 月币。","100 coins earned. ")+(E.choice==="listen"||E.chest?y(Fe[4],Fe[5]):y("开启暗箱可找回秘闻。","Open the cache for lost lore."))+(c===4?y(" 传说织星仪已送到家园。"," Legendary star loom delivered."):Le===2?y(" 织夜领悟星盾。"," Star shield unlocked."):Le===4?y(" 预知次数升至两次。"," Two reveals unlocked."):""),c<4?it("advance",y("下一岛","Next island"),()=>f(c+1)):it("normal",y("返回一周目","Normal mode"),()=>f(0,!1));else if(ce==="story")if(yt.textContent=y("守护者的誓言","The keeper’s oath"),_t.textContent=(E.chest?y(...p.story)+" ✦ "+y(...Wn["totem"+c]):y("「我在等一把钥匙。」去迷宫尽头的岔路找隐藏宝箱。","“I await a key.” Search a dead end for a hidden chest."))+y(" 已获守望星冠和 60 月币。"," Keeper crown and 60 coins earned."),c===4)it("decide",y("决定织夜的命运","Decide their fate"),Ue);else{const[qe,tt,rt,gt]=Sa[c];yt.textContent="✦ "+y(qe,tt)+" · "+V+"/4",_t.textContent=y(rt,gt)+" "+_t.textContent,it("next",V===4?y("进入永夜星环","Enter Midnight Halo"):y("下一枚信物","Next seal"),()=>f(V===4?4:D.indexOf(!1)))}else{const qe=S.locks.indexOf(le),tt=S.locks.find((rt,gt)=>!E.lit.includes(gt))??S.guardian;yt.textContent=y(...p.name)+" · "+y("机关 ","Seals ")+E.lit.length+"/2",_t.textContent=z||(I.length?y("正在寻路，移动可中断","Following trail. Move to stop."):y("拖动环顾，点地图行走。","Drag to look. Tap map to walk.")),g&&le===S.secret&&E.chest&&it("vault",y("进入隐室","Hidden vault"),()=>Ie("vault")),le===S.secret&&!E.chest?it("cache",y("开启暗箱","Open cache"),()=>{if(kt("chest")){if(g){Ie("vault");return}ce=E.won?"story":"",mt(g?y("生命 +1 · 星砂 +5","Heart +1 · Dust +5"):u?y("星砂 ×15","15 dust"):y("古钥匙、星砂 ×5 和秘钥座！","Key, 5 dust and a key shrine!"))}}):qe>=0&&!E.lit.includes(qe)?it("lock",g&&!E.defeated.includes(qe)?y("击退梦魇","Battle"):y("解机关","Puzzle"),()=>{if(A=qe,g&&!E.defeated.includes(qe)){De=qe,Wi();return}ce="lock",o(),I=[],mt()}):le===S.guardian&&E.lit.length===2&&!E.won?it("duel",y("挑战守护者","Challenge"),()=>{De=2,u&&!E.choice?(ce="event",o(),I=[],mt()):Wi()}):E.won?it("story",y("重读誓言","Story"),()=>{ce="story",mt()}):it("guide",tt===S.guardian?y("去守护者","Guardian"):y("去机关","Find seal"),()=>bn(tt)),!E.chest&&le!==S.secret&&it("seek",y("寻宝","Treasure"),()=>{if(g||X||ui()||Pe==="track"||Hi("track"))bn(S.secret);else{const rt=de(S.secret),gt=(rt.z<0?y("北","north"):y("南","south"))+(rt.x<0?y("西","west"):y("东","east"));_t.textContent=y("暗箱藏在"+(rt.x<0?"西":"东")+(rt.z<0?"北":"南")+"方的岔路尽头。","Search the "+gt+" dead ends.")}})}if(g&&ce==="lock"&&De===R&&(($e=E.loot)!=null&&$e.length)){const qe=(ft=T.armory)==null?void 0:ft.items.find(tt=>tt.id===E.loot[0]);qe&&(_t.textContent+=" · "+y("掉落 ","Loot ")+Ui(qe))}if(g&&!ce&&it("shop",y("商店","Shop")+" "+(E.shards??3),()=>Ie("shop")),g&&ce==="lock"&&E.skills[4]&&it("key",y("星钥","Key")+" ×"+E.skills[4],()=>{kt("skip"+A)&&Ie("")}),!g&&!u&&L&&!E.won&&!ce&&!q){const qe=[Pe,xi(L)],tt=qe.includes("track")?y("双星寻宝","Twin trail"):qe.includes("insight")?y("共鸣解锁","Twin key"):y("星盾疾行","Star rush"),rt=it("combo",tt,()=>{ee.splice(0,2,...qe),F=performance.now()+15e3,qe.includes("track")&&(X=!0),h(1046),Kt(),mt(y("合击 15 秒，疾行和护盾","15s dash + shield")+(qe.includes("insight")?y("、解锁"," + unlock"):""))});rt.disabled=performance.now()<F}ce&&!["draft","lost","cleared"].includes(ce)&&it("close","×",()=>{ce="",mt()})}le=ds,Yt(0);const _r=(z,V)=>!J.some(([Me,Ue,Le,Fe])=>Math.abs(z-Me)<Le&&Math.abs(V-Ue)<Fe),wi=new Z;let Ns=0,C=0;return{start(){},finish(){},tap(){},move(z,V,Me){ce||(Je-=V*.006,Ze=ys.clamp(Ze+Me*.005,.25,1.18))},frame(z){const V=Math.max(0,Math.min(.075,(z-je)/1e3));if(je=z,z>Y&&(Y=z+1500,!g&&!u&&!q&&_s().week!==m.week&&(q=!0,ce="",I=[],mt())),ce&&innerWidth<900&&z-C<(ce==="armory"?100:50))return;if(C=z,!ce&&!q){const Le=r.x+Number(s.has("KeyD"))-Number(s.has("KeyA")),Fe=r.y+Number(s.has("KeyS"))-Number(s.has("KeyW"));Je+=V*2*(Number(s.has("ArrowLeft"))-Number(s.has("ArrowRight")));const Ye=z<F?10:Pe==="swift"||G?7:4.6;if(Le||Fe)I=[],wi.set(Le*Math.cos(Je)+Fe*Math.sin(Je),0,Fe*Math.cos(Je)-Le*Math.sin(Je)).clampLength(0,1).multiplyScalar(V*Ye),_r(ge.x+wi.x,ge.z)&&(ge.x+=wi.x),_r(ge.x,ge.z+wi.z)&&(ge.z+=wi.z);else if(I.length){const et=I[0],at=ge.distanceTo(et);ge.lerp(et,d||at<.04?1:Math.min(1,V*Ye/at)),ge.distanceTo(et)<.03&&(I.shift(),I.length||mt())}ve(ge)!==le&&(le=ve(ge),mt())}if(re.position.copy(ge),He.position.set(ge.x+.52*Math.cos(Je),.94+(d?0:.13*Math.sin(z*.003)),ge.z-.52*Math.sin(Je)),He.rotation.y=Je,se&&(se.position.set(ge.x-.56*Math.cos(Je),.88+(d?0:.1*Math.cos(z*.004)),ge.z+.56*Math.sin(Je)),se.rotation.y=Je),xe.visible=z<F,d||(xe.rotation.y=z*.004),qt.hidden=!xe.visible,xe.visible){const Le="✦ "+Math.ceil((F-z)/1e3)+"s";qt.textContent!==Le&&(qt.textContent=Le)}xe.position.copy(ge),F&&z>=F&&(F=0,mt()),Re.rotation.y=Math.atan2(ge.x-Re.position.x,ge.z-Re.position.z);const Me=innerHeight>innerWidth?8.2:7.5,Ue=Math.cos(Ze)*Me;if(W.aspect!==innerWidth/innerHeight&&(W.aspect=innerWidth/innerHeight,W.updateProjectionMatrix()),W.position.set(ge.x+Ue*Math.sin(Je),1.15+Math.sin(Ze)*Me,ge.z+Ue*Math.cos(Je)),ae!=null&&ae.visible)W.position.set(80,3.1,W.aspect<1?6.8:5.3),W.lookAt(80,W.aspect<1?1.5:.65,0);else if(["boss","event","echo"].includes(ce)){const Le=g&&De!==2?Ce[De]:Re,{x:Fe,z:Ye}=Le.position,et=Math.atan2(-Fe,-Ye);Le.rotation.y=et;const at=H>=0&&De===2?W.aspect<1?9:6:W.aspect<1?6.8:4.6;W.position.set(Fe+Math.sin(et)*at,4.5,Ye+Math.cos(et)*at),W.lookAt(Fe,W.aspect<1?1.35:.55,Ye)}else W.lookAt(ge.x,.62,ge.z);d||(B.rotation.y=z*7e-5),d||($.rotation.y=z*25e-6,Re.position.y=.2*Math.sin(z*.002),Se.forEach(Le=>Le.rotation.y=z*.001)),!ce&&z-Ns>(innerWidth<900?110:75)&&(Kt(),Ns=z),e.render(O,W)},dispose(){i.classList.remove("islandWalk","inRuins"),Ee.remove(),O.traverse(z=>{var V,Me;z.isInstancedMesh&&z.dispose(),(V=z.geometry)==null||V.dispose(),(Me=z.material)==null||Me.dispose()})}}}function E_({room:i,chart:e,renderer:t,glow:n,sparks:s,keys:r,exit:o,still:a,ping:l}){const c=_s(),f=gl[c.season],u=f[6],d=["☾","✦","◇","☀"];let h=Ao(_n(),c.week);const g=xs(),v=pr(g)[0]||Object.keys(g.friends).find(ge=>cn(ge,g).unlocked),m=v?Mt(v):y("引路萤火","Firefly"),p=new mr,_=new Vl(-7,7,7,-7,.1,80);_.position.set(0,15,13),_.lookAt(0,0,0);const w=new It;p.add(w,new xr(16772863,5461126,2.1));const M=new As(16772305,2.2);M.position.set(-6,10,4),p.add(M);const b=s(p,360,10,6,u,.18),S=[y("从左往右 ","Left to right "),y("从右往左 ","Right to left "),y("先两端后中间 ","Outer pair first "),y("先中间后两端 ","Inner pair first ")],x=[[0,1,2,3],[3,2,1,0],[0,3,1,2],[1,2,0,3]][c.pattern],T=[];x.forEach((ge,re)=>T[ge]=c.order[re]);function D(ge,re,Ae,B,Xe,ze=!1){const He=new ht(ge,ze?new Ct({color:re}):new un({color:re,flatShading:!0}));return w.add(He),He.position.set(Ae,B,Xe),He}const E=(ge,re,Ae,B,Xe,ze)=>D(new Nt(ge,ge*.91,re,12),ze,Ae,B,Xe);E(5.35,1.4,0,-.96,0,3421273);const N=E(5.2,.36,0,-.33,0,f[7]);E(5.12,.04,0,-.54,0,u);for(let ge=0;ge<3;ge++){const re=D(new At(5.6+ge*.55,.016,4,72),ge===0?u:5462158,0,-1.15,0,!0);re.rotation.x=Math.PI/2}for(let ge=0;ge<26;ge++){const re=ge*2.4+c.angle,Ae=4.7+ge%4*.12,B=Ae*Math.sin(re),Xe=Ae*Math.cos(re);ge%4===0?(E(.08,.7,B,.18,Xe,5519705),D(c.season===0?new yn(.5,1.35,6):new fi(.49,0),u,B,.83,Xe)):D(new vt(.16+ge%3*.06),ge%3?f[7]:u,B,.04,Xe).scale.y=1+ge%4*.5}const U=v?Rs(v,p,null,n,cn(v,g)):new It;v||(p.add(U),n(U,16768902,1,0,1)),U.scale.setScalar(2.3),U.position.set(0,.8,1.35);const R=new It;p.add(R);const H=new ht(new Ht(.19,14,10),new Ct({color:16772546}));R.add(H),n(R,16760156,1.4,0,.94),R.position.set(0,.34,1.5);const G=document.createElement("div");G.id="voyage",i.append(G);const k=(ge,re,Ae,B)=>{const Xe=document.createElement(re);return Xe.textContent=Ae,B&&(Xe.onclick=B),ge.append(Xe),Xe},O=k(G,"div","");O.className="vTop",k(O,"strong",y(f[0],f[1])+" · "+y("至 ","Until ")+c.end),k(O,"button",y("迷宫","Maze"),e),k(O,"button",y("回馆","Exit"),o);const W=k(G,"div","");W.className="vInfo";const P=k(W,"strong",""),$=k(W,"div","");$.setAttribute("aria-live","polite");const de=k(W,"div",""),ve=k(de,"button",m+" · "+y("引路","Guide"),Re),Te=k(de,"button","",()=>{const ge=[4,5,6].find(re=>!h.petals.includes(re));ge&&be(ge)}),ne=new Map;D(new sn(1.25,.67,.85),12086321,0,.2,0);const ue=D(new sn(1.32,.18,.93),16767618,0,.61,0,!0);for(const ge of[-.46,.46])D(new sn(.11,.86,.98),16761187,ge,.28,0);D(new sn(.28,.31,.15),16765569,0,.35,.44,!0),D(new vt(.113),u,0,.35,.55,!0);for(let ge=0;ge<2;ge++){const re=D(new At(1.16+ge*.22,.022,4,48),u,0,-.11,0,!0);re.rotation.x=Math.PI/2}const me=[];let j=null,oe=null,J=0,_e=performance.now(),K=0,Q=!1;function Se(ge,re,Ae,B){const Xe=new Z(re,.34,Ae),ze=k(G,"button",B,()=>be(ge));ze.className="vMark",ze.dataset.rune=ge;const He=D(new vt(ge<4?.43:.24),ge<4?16768420:u,re,.52,Ae,!0);n(He,u,1.5,0,.65),ne.set(ge,{pos:Xe,b:ze,stone:He})}for(let ge=0;ge<4;ge++){const re=ge*Math.PI/2+c.angle,Ae=3.4*Math.cos(re),B=3.4*Math.sin(re);E(.76,.4,Ae,.02,B,4340325),E(.64,.07,Ae,.25,B,u),Se(c.layout[ge],Ae,B,d[c.layout[ge]]);const Xe=D(new sn(1.65,.04,.085),u,Ae*.58,-.085,B*.58,!0);Xe.rotation.y=-re,me[c.layout[ge]]=Xe;for(const ze of[-.32,.32]){const He=D(new sn(.32,.055,.28),9999799,Ae*.58+ze*Math.cos(re),-.09,B*.58+ze*Math.sin(re));He.rotation.y=-re}}for(let ge=0;ge<3;ge++){const re=(ge+c.week%4+.5)*Math.PI/2+c.angle;Se(ge+4,3.35*Math.cos(re),3.35*Math.sin(re),f[8])}Se("chest",0,0,"✧");function be(ge){Q||(h.chest&&ge<4&&J&&(J=0,ae()),oe=ge,j=ne.get(ge).pos.clone())}function Re(){if(!Q){if(h.chest&&h.echo<5){J=performance.now()+4e3,ae();return}h.chest||be(h.lit===4?"chest":c.order[h.lit])}}function ae(ge=""){const re=h.chest&&h.echo<5;N.material.color.setHex(re?5320819:f[7]),b.material.color.setHex(re?16761087:u),p.background=new nt(re?2298946:664647);for(const[B,{b:Xe,stone:ze}]of ne){Xe.hidden=B==="chest"?h.lit!==4||h.chest:B>=4?h.petals.includes(B):h.echo===5,ze.visible=!Xe.hidden&&B!=="chest";const He=typeof B=="number"&&B<4&&!h.chest&&c.order.slice(0,h.lit).includes(B);B<4&&me[B].material.color.setHex((re?c.echo.slice(0,h.echo).includes(B):He||h.chest)?16771729:3222614),Xe.classList.toggle("lit",He),Xe.disabled=He||Q}ue.rotation.x=h.chest?-1:0,ue.position.y=h.chest?.93:.61,ve.hidden=h.echo===5,ve.textContent=re?y("重看星序","Reveal code"):m+" · "+y("引路","Guide"),Te.textContent=f[8]+" "+h.petals.length+"/3 · "+Mt(f[2]),Te.disabled=h.petals.length===3;const Ae=re?c.echo:T;P.textContent=h.echo===5?y("秘境通过 · ","Vault cleared · ")+y(f[4],f[5]):re?y("回声秘境 ","Echo vault ")+h.echo+"/5　"+Ae.map((B,Xe)=>J>performance.now()||Xe<h.echo?d[B]:"·").join(" "):h.lit===4?y("✧ 打开中央宝箱","✧ Open the chest"):S[c.pattern]+Ae.map(B=>d[B]).join(" "),$.textContent=ge||(re?y("记住星序后依次点亮，解锁限定外观。","Repeat the code to unlock a look."):h.echo===5?y("在伙伴收藏册换装。","Equip in Collections → Friends."):y("按线索点石碑，收集三枚季节印记。","Tap runes in order. Gather 3 seasonal seals."))}function Oe(ge){const re=Jt(B=>$u(B,c.week,ge));if(!re){ae(y("进度已变化，请返回重进或检查存储。","Reopen the island or check storage."));return}h=re.voyage;let Ae="";ge==="chest"?(J=performance.now()+4800,Ae="✦ "+y(...Wn["beacon"+c.season])+y(" +20 月币 · 记住星序！"," +20 coins · Memorize!")):ge>=4?Ae=h.petals.length===3?Mt(f[2])+y(" 已入住！ +3 星砂"," joined! +3 dust"):y("季节印记 +1","Seasonal seal +1"):h.echo===5?Ae=y("外观已解锁 · 35 月币","Look unlocked · 35 coins"):(h.chest?h.echo:h.lit)===0&&(Ae=y("顺序不对，重新开始。","Wrong rune. Start again.")),l(Ae?520:760),ae(Ae)}function Ce(){const ge=innerWidth>innerHeight*1.4,re=Math.min(innerWidth*(ge?.6:.96),innerHeight-(ge?40:212)),Ae=Math.max(7,re/10.7),B=ge?innerWidth*.32:innerWidth*.5,Xe=ge?innerHeight*.52:(innerHeight-60)*.5;_.left=-B/Ae,_.right=(innerWidth-B)/Ae,_.top=Xe/Ae,_.bottom=-(innerHeight-Xe)/Ae,_.updateProjectionMatrix(),_.updateMatrixWorld();for(const{pos:ze,b:He}of ne.values()){const Pe=ze.clone().project(_);He.style.left=(Pe.x+1)*50+"%",He.style.top=(1-Pe.y)*50+"%"}}Ce(),h.chest&&h.echo<5&&(J=performance.now()+4e3),ae(),window.addEventListener("resize",Ce);const De=new Xl,Ie=new Cn(new Z(0,1,0),-.34);return{start(){},move(){},finish(){},tap(ge){De.setFromCamera(new Ve(ge.clientX/innerWidth*2-1,1-ge.clientY/innerHeight*2),_);const re=De.ray.intersectPlane(Ie,new Z);re&&Math.hypot(re.x,re.z)<5&&(oe=null,j=re)},frame(ge){const re=Math.max(0,Math.min(.08,(ge-_e)/1e3));_e=ge,ge>K&&(K=ge+1500,!Q&&_s().week!==c.week&&(Q=!0,J=0,j=null,ae(y("新岛已开放，请回馆重新出发。","A new island awaits. Exit and re-enter.")),ve.disabled=Te.disabled=!0)),J&&ge>=J&&(J=0,h.echo<5&&ae());const Ae=Number(r.has("KeyD"))-Number(r.has("KeyA")),B=Number(r.has("KeyS"))-Number(r.has("KeyW"));if((Ae||B)&&(j=null,R.position.x+=Ae*re*4,R.position.z+=B*re*4,R.position.clampLength(0,5),R.position.y=.34),j){const Xe=R.position.distanceTo(j);R.position.lerp(j,a||Xe<.04?1:Math.min(1,re*7/Xe)),R.position.distanceTo(j)<.04&&(j=null,oe!==null&&Oe(oe),oe=null)}if(U.position.lerp(R.position.clone().add(new Z(.58,.53+Math.sin(a?0:ge*.003)*.11,.3)),a?1:.13),!a){b.rotation.y+=re*.03;for(const{stone:Xe}of ne.values())Xe.rotation.y+=re}t.render(p,_)},dispose(){window.removeEventListener("resize",Ce),G.remove(),p.traverse(ge=>{var re,Ae;(re=ge.geometry)==null||re.dispose(),(Ae=ge.material)==null||Ae.dispose()})}}}const Pu=[["#48dbff","潮汐来信","海浪","Waves"],["#63f6bc","林间秘语","森林","Forest"],["#c4a1ff","失重漫游","飞翔","Flight"],["#909cff","午夜迷宫","迷路","Getting lost"],["#ff9dbb","旧日放映厅","家人","Family"],["#ffcc72","奇遇手记","沙漠","Desert"],["#ffa7d0","樱雨回廊","樱花","Cherry blossoms"],["#a3eaff","雪灯夜话","雪村","Snow village"],["#64dcff","守灯人的海","灯塔","Lighthouse"],["#ff995f","风的信笺","风车","Windmill"]],Eo=["tank","clock","spring","summer","fall","winter"],Xs={...ba,eclipse:["蚀月羽冠","Eclipse crest"],aegis:["守望星冠","Keeper crown"],plume0:["霜羽","Frost plume"],plume1:["花羽","Bloom plume"],plume2:["海羽","Tide plume"],plume3:["枫羽","Maple plume"],aqua:["潮光羽","Tide wings"],rose:["绯樱冠","Petal crown"],star:["星环斗篷","Orbit mantle"]};function T_(i){!i.id||i.id==="SKY"||Jt(e=>{const t=e.album??(e.album={}),n=t.seen??(t.seen=[]);return n.includes(i.id)?!1:(n.push(i.id),!0)})}function dl(i,e,t){var h,g;const n=i.album||{},s=Object.keys(t.friends).map(v=>cn(v,t)),r=new Set([...n.seen||[],...Object.keys(i.claims||{}).map(v=>v.split(".")[0]),...s.flatMap(v=>v.memories.map(m=>m.id)),...e.filter(v=>v.adventure).map(v=>v.id)]),o=i.plots[0].flatMap(v=>(v==null?void 0:v.room)||[]).filter(Boolean),a=Eo.filter(v=>{var m,p,_,w,M;return((m=i.life)==null?void 0:m.stock[v])>0||o.some(b=>b.id===v)||((p=i.keepsakes)==null?void 0:p.includes(v))||((w=(_=i.life)==null?void 0:_.festivals)==null?void 0:w.some(b=>b.startsWith(v)))||v==="clock"&&((M=i.week)==null?void 0:M.paid.includes(6))}),l=e.filter(v=>r.has(v.id)),c=new Set(l.map(v=>v.hue)),f=Pu.filter(([v])=>c.has(v)).length,u=s.reduce((v,m)=>v+m.score,0),d=[["first","点灯人","Lamplighter","探索梦境","Explore dreams",l.length,1],["sea","逐浪者","Wave rider","探索不同主题","Explore themes",f,3,"aqua"],["week","月湾居民","Bay resident","领取七日成长奖励","Claim journey rewards",((h=i.week)==null?void 0:h.paid.length)||0,7,"orrery"],["friends","知心旅伴","Kindred soul","累计伙伴好感","Earn hearts",u,15,"rose"],["tales","藏星人","Star keeper","解锁小岛奇遇","Discover island tales",i.events.length,3,"tree"],["rare","寻宝家","Treasure hunter","集齐不同珍藏","Collect rare items",a.length,3,"star"],["worlds","梦境绘图师","Dream cartographer","探索不同主题","Explore themes",f,10],["evolve","星契导师","Spirit mentor","进化伙伴","Evolve spirits",s.filter(v=>v.form).length,3],["library","百梦馆长","Grand archivist","探索不同梦瓶","Explore bottles",l.length,100],["master","星灵守护者","Spirit guardian","培养大师伙伴","Master spirits",s.filter(v=>v.master).length,3],["seasons","四季拾光者","Season collector","集齐四季灯","Collect seasonal lamps",a.filter(v=>Eo.indexOf(v)>1).length,4],["month","守夜人","Night watch","累计签到","Check in",((g=i.week)==null?void 0:g.count)||0,30]];return{a:n,friends:s,visited:r,found:a,tasks:d,n:f}}function A_(i,e,t,n){const s=dl(i,e,t).tasks.find(a=>a[0]===n);if(!s||s[5]<s[6])return!1;const r=i.album??(i.album={}),o=r.paid??(r.paid=[]);return o.includes(n)?!1:(o.push(n),r.title=n,Wn[s[7]]&&($t(i,Date.now()),Pt(i,s[7],1)),!0)}function R_(i,e,t){const n=(a,l,c,f)=>{const u=document.createElement(l);return u.textContent=c,f&&(u.onclick=f),a.append(u),u},s=n(i,"button","",o);s.id="albumOpen";function r(){try{const{a,tasks:l}=dl(_n(),e,xs()),c=l.find(u=>u[0]===a.title),f=l.filter(u=>{var d;return u[5]>=u[6]&&!((d=a.paid)!=null&&d.includes(u[0]))}).length;s.textContent=(c?"✧ "+y(c[1],c[2])+" · ":"")+y("成就与图鉴","Collections")+(f?"  ✦ "+f:"")}catch{s.hidden=!0}}r();function o(){const a=n(document.body,"dialog","");a.id="album",a.ariaLabel=y("成就与图鉴","Collections");const l=n(a,"div","");l.className="albumTop";const c=n(l,"strong","");n(l,"button","×",()=>a.close()).ariaLabel=y("关闭","Close");const f=n(a,"div","");f.className="albumTabs";const u=n(a,"small","");u.setAttribute("role","status");const d=n(a,"div","");d.className="albumGrid";let h=0;const g=[y("成就","Awards"),y("梦境","Dreams"),y("伙伴","Friends"),y("珍藏","Rare")].map((m,p)=>n(f,"button",m,()=>{h=p,v(),d.scrollTop=0}));function v(m=""){var R,H,G,k,O;const p=d.scrollTop,_=xs(),w=_n(),{tasks:M,visited:b,found:S,friends:x,a:T,n:D}=dl(w,e,_),E=T.paid||[],N=(W,P)=>{const $=n(d,"div","");return n($,"strong",W),n($,"small",P),$};function U(W,P){const $=Jt(W);r(),v($?P:y("未保存，请重试","Could not save. Try again."))}if(g.forEach((W,P)=>W.setAttribute("aria-pressed",String(h===P))),d.replaceChildren(),c.textContent=[y("终身成就","Lifetime awards")+" · "+E.length+"/"+M.length,y("梦境图鉴","Dream atlas")+" · "+D+"/10",y("伙伴收藏册","Companions")+" · "+x.length,y("珍藏","Rare finds")+" · "+(S.length+(((R=w.beacons)==null?void 0:R.length)||0)+(((H=T.plumes)==null?void 0:H.length)||0)+(((G=w.visitors)==null?void 0:G.filter(W=>W!=="织夜").length)||0))+"/18"][h],u.textContent=m||[y("领奖后自动佩戴称号，可随时更换。","Claim a title to wear it. Switch anytime."),y("进入梦瓶点亮主题，试飞不计入。","Visit a personal dream to light its theme."),y("在梦里交谈结识伙伴。外观会随伙伴登岛、入梦。","Meet friends in dreams. Looks travel with them."),y("已获得的物品放置或出售后仍会留在图鉴。","Placed or sold items stay in your collection.")][h],h===0){const W=P=>E.includes(P[0])?2:P[5]>=P[6]?0:1;for(const[P,$,de,ve,Te,ne,ue,me]of M.sort((j,oe)=>W(j)-W(oe))){const j=Xs[me]?y("外观 · ","Look · ")+y(...Xs[me]):me?y("家具 · ","Decor · ")+y(...Wn[me]):"",oe=N("✧ "+y($,de),y(ve,Te)+"  "+Math.min(ne,ue)+"/"+ue),J=n(oe,"progress","");J.max=ue,J.value=ne,j&&n(oe,"small",j);const _e=E.includes(P);if(_e||ne>=ue){const K=n(oe,"button",T.title===P?y("佩戴中","Wearing"):_e?y("佩戴","Wear"):y("领取","Claim"),()=>U(Q=>{var Se;return _e?(Se=Q.album)!=null&&Se.paid.includes(P)?(Q.album.title=P,!0):!1:A_(Q,e,_,P)},y("已佩戴 · ","Wearing · ")+y($,de)+(me&&!_e?Xs[me]?y(" · 在伙伴页换装"," · Dress up in Friends"):y(" · 进屋摆放家具"," · Place inside a house"):"")));K.disabled=T.title===P,K.dataset.award=P}}}else if(h===1){const W=new Map;e.forEach((P,$)=>{W.has(P.hue)||W.set(P.hue,[]),W.get(P.hue).push($)});for(const[P,$,de,ve]of Pu){const Te=W.get(P)||[],ne=Te.filter(me=>b.has(e[me].id)).length,ue=N((ne?"✦ ":"◇ ")+Mt($),Te.length?y("已探索 ","Visited ")+ne+"/"+Te.length:y("线索 · ","Hint · ")+y(de,ve));if(ue.style.borderLeftColor=P,Te.length){let me=Te.find(J=>!b.has(e[J].id))??Te[0];const j=()=>b.has(e[me].id)?y("重温","Replay"):y("探索","Explore");if(Te.length>1){const J=n(ue,"select","");J.ariaLabel=Mt($);for(const _e of Te){const K=e[_e];n(J,"option",(b.has(K.id)?"✦ ":"◇ ")+K.date+" · "+K.symbols).value=_e}J.value=me,J.onchange=()=>{me=Number(J.value),oe.textContent=j()}}else n(ue,"small",e[me].date+" · "+e[me].symbols);const oe=n(ue,"button",j(),()=>{a.close(),t(me)})}}}else if(h===2){const W=M.filter(P=>E.includes(P[0])&&Xs[P[7]]).map(P=>P[7]);T.aegis&&W.push("aegis"),T.eclipse&&W.push("eclipse"),W.push(...T.mantles||[]),W.push(...(T.plumes||[]).map(P=>"plume"+P));for(const P of x){const $=N(Mt(P.id)+(pr(_).includes(P.id)?y(" · 在队"," · Team"):""),"♥ "+P.score+" · "+P.memories.length+y(" 场梦"," dreams")+" · "+Mt(P.nature));if(n($,"small",P.form?Mt(P.form.name):P.unlocked?y("已结契","Bonded"):y("2 场梦和 5 ♥ 后可组队","Team up at 2 dreams and 5 ♥")),W.length)for(const de of["",...W]){const ve=n($,"button",de?y(...Xs[de]):y("原貌","Original"),()=>U(Te=>{var ue;const ne=(ue=Te.album).skins??(ue.skins={});return ne[P.id]=de,!0},y("换装成功，下次见面生效","Equipped for your next meeting")));ve.disabled=(((k=T.skins)==null?void 0:k[P.id])||"")===de,ve.dataset.skin=de}}for(const P of["白狐狸","白鹿","猫头鹰","鲸鱼","兔子"])_.friends[P]||N("◇ "+Mt(P),y("试着梦见它，再和它说说话。","Dream of this friend and say hello."))}else{gs.forEach((W,P)=>{var de;const $=(de=T.chapters)==null?void 0:de.includes(P);N(($?"✦ ":"◇ ")+y(...W.name)+" · "+y(...Wn["totem"+P]),$?y(...W.story):y("同一周打开暗箱并击败守护者。","Open the cache and defeat the keeper in one week."))}),T.lore&&!((O=T.chapters)!=null&&O.length)&&N(y("✦ 守护者的誓言","✦ The keeper’s oath"),y("第一只迷路的伙伴把钥匙藏在岔路尽头，自己留下来为后来者点灯。","The first lost companion hid the key in a dead end and stayed to light the way.")),gl.forEach((W,P)=>{var Te,ne,ue;const $=[(Te=w.visitors)==null?void 0:Te.includes(W[2]),(ne=w.beacons)==null?void 0:ne.includes(P),(ue=T.plumes)==null?void 0:ue.includes(P)],de=[Mt(W[2]),y(...Wn["beacon"+P]),y(W[4],W[5])],ve=N(W[8]+" "+y(W[0],W[1])+" · "+$.filter(Boolean).length+"/3",y("每周探险 · 印记 / 宝箱 / 秘境","Weekly · Seals / Chest / Vault"));de.forEach((me,j)=>n(ve,"small",($[j]?"✦ ":"◇ ")+me))});for(const W of Eo)N((S.includes(W)?"✦ ":"◇ ")+Sn(W),S.includes(W)?y("已收藏","Collected"):Eo.indexOf(W)<2?y("在小岛「生活」制作","Craft in Island Life"):y("在对应季节的活动中兑换","Redeem at the seasonal festival"))}d.scrollTop=p}v(),a.onclose=()=>a.remove(),a.showModal()}return r}const pl=[{wood:2},{dew:2},{dust:2},{wood:3,dew:2},{fish:2},{ore:3},{coin:30}],Lu=[{coin:8},{wood:3},{dust:3},{dew:4},{coin:15},{wood:4,dust:2},{clock:1,coin:50}],Gn=[["窗边的信","Window Letter","用建房礼包建一间小屋，再邀我入住吧。","Build a lodge with your kit and invite me in.","home"],["瓶中寻星","Starlight","点梦瓶进入自己的梦，跟着光收集一枚碎片。没有梦瓶就先记梦吧。","Enter your own bottle and follow the light to a fragment. Write a dream first if needed.","dream"],["月湾采集","Gather","在「生活」钓鱼或采矿，成功两次就好。","Catch fish or mine twice in Life.","gather"],["新岸线","New shores","攒齐 4 星木、2 月露、2 星砂，和我扩建小岛。","Gather 4 wood, 2 dew and 2 dust to grow our island.","expand"],["花间访客","Garden Visitor","种花浇水，花开后别急着收，留在岛上等我带来萤火虫。","Water a flower. Leave it in bloom and stay on the island until I visit.","plant"],["小小心愿","Make a wish","去「生活」看看伙伴的心愿，送出一份礼物。","Visit Wishes in Life and give a friend a gift.","wish"],["月湾合奏","Moon Bay Duet","在两场梦中与另一位伙伴攒够 5 ♥。放一件装饰，留在岛上等两位居民相聚。","Earn 5 ♥ with another friend across two dreams. Place decor and stay for two residents to meet.","decor"]];function sr(i,e=Date.now()){var l;const t=i.week||{count:0,paid:[]},n=[0,1,2].map(c=>i.events.some(f=>f.which===c)),s=i.gathers||0,r=[n[0],Object.keys(i.claims||{}).some(c=>c.includes(".piece")),s>=2,!!i.level,n[1],Object.values(((l=i.life)==null?void 0:l.thanks)||{}).some(Boolean),n[2]],o=r.map((c,f)=>f<t.count&&c&&!t.paid.includes(f)),a=oi(e).serial;return{w:t,today:a,can:t.last==null||a>t.last,done:r,ready:o,n:s}}function C_(i,e,t=Date.now()){const{w:n,today:s,can:r,ready:o}=sr(i,t);let a;if(e===-1){if(!r)return;a=pl[n.count%7],n.count++,n.last=s}else{if(!Number.isInteger(e)||!o[e])return;n.paid.push(e),a=Lu[e]}i.week=n,$t(i,t);for(const[l,c]of Object.entries(a))Pt(i,l,c);return a}const $r=i=>Object.entries(i).map(([e,t])=>Sn(e)+" ×"+t).join(" · ");function Du(i,e){return!i.starter&&[0,4,5,6].includes(e)?y("先领一位伙伴，带它登岛吧。","Adopt a companion and visit the island together."):y(Gn[e][2],Gn[e][3])}function P_(i){var a;if(!((a=i.starter)!=null&&a.paid))return"";const{w:e,ready:t,can:n,done:s}=sr(i),r=Gn.findIndex((l,c)=>c<e.count&&!s[c]),o=t.some(Boolean)?y("礼物准备好啦，点领奖吧！","Your gift is ready. Tap Claim!"):r>=0?Du(i,r):n?y("今天的签到礼物还在等你！","Your check-in gift is waiting!"):"";return o?Mt(i.starter.name)+" · "+o:""}function Iu(i,e,t=()=>{}){const n=document.createElement("button");n.className="weekBtn",i.prepend(n);function s(r){var a;const o=sr(r);if(n.textContent=o.can?y("✦ 签到","✦ Check in"):o.ready.some(Boolean)?y("✦ 领奖","✦ Claim"):y("七日成长","Journey"),i.tagName==="SECTION"&&((a=r.starter)!=null&&a.name)){const l=Gn.findIndex((c,f)=>f<o.w.count&&!o.done[f]);n.textContent=Mt(r.starter.name)+" · "+(!o.can&&!o.ready.some(Boolean)&&l>=0?y(Gn[l][0],Gn[l][1])+" ›":n.textContent)}}try{s(_n())}catch{n.hidden=!0}return n.onclick=()=>{const r=document.createElement("dialog");r.id="weekBook",r.setAttribute("aria-label",y("七日成长","Seven-day journey")),document.body.append(r);const o=setInterval(()=>{var c;r.open&&sr(_n()).can&&((c=r.querySelector("#dailyCheck"))!=null&&c.disabled)&&l()},3e4);r.onclose=()=>{clearInterval(o),r.remove()};const a=(c,f,u,d)=>{const h=document.createElement(f);return h.textContent=u,c.append(h),d&&(h.onclick=d),h};function l(c=""){var x,T;const f=_n(),{w:u,can:d,done:h,ready:g,n:v}=sr(f);s(f),r.replaceChildren(),r.scrollTop=0;const m=a(r,"header","");a(m,"strong",y("七日成长","Seven-day journey")+" · "+Math.min(7,u.count)+"/7"),a(m,"button","×",()=>r.close()).ariaLabel=y("关闭","Close"),a(r,"small",c||y("每天签到解锁一项，漏签不重置。每签到七次循环发奖。","Check in to unlock a step. Missed days won’t reset progress. Gifts repeat every 7 visits.")).setAttribute("role","status");function _(D){let E;const N=Jt(U=>!!(E=C_(U,D)));N&&t(N),l(N?"✦ +"+$r(E):N===!1?y("存储空间不足","Check storage"):y("进度已更新","Progress updated"))}const w=a(r,"button",d?y("今日签到 · ","Check in · ")+$r(pl[u.count%7]):y("✓ 已签到 · 明日 ","✓ Checked in · Next ")+$r(pl[u.count%7]),()=>_(-1));w.disabled=!d,w.id="dailyCheck";const M=g.indexOf(!0)>=0?g.indexOf(!0):Gn.findIndex((D,E)=>!u.paid.includes(E)&&!h[E]&&E<u.count),b=((x=f.starter)==null?void 0:x.name)||Object.keys(((T=f.life)==null?void 0:T.jobs)||{})[0],S=a(r,"p",(b?Mt(b):y("守梦人","Dream keeper"))+" · "+(M<0?u.paid.length===7?y("七段旅程都完成了！明天再一起看海吧。","All seven complete! Meet me by the sea tomorrow."):y("明天再来找我吧。","See you tomorrow."):g[M]?y("做到了！快收下礼物吧。","You did it! Claim your gift."):Du(f,M)));d&&M<0&&u.count<7&&(S.textContent=(b?Mt(b):y("守梦人","Dream keeper"))+" · "+y("签到后和我一起出发吧！","Check in and join me!")),Gn.forEach(([D,E,,,N],U)=>{const R=a(r,"div",""),H=a(R,"div",U+1+" · "+y(D,E)+(U===2?" "+Math.min(v,2)+"/2":""));a(H,"small",$r(Lu[U]));const G=u.paid.includes(U),k=U>=u.count,O=a(R,"button",G?"✓":k?y("未解锁","Locked"):g[U]?y("领取","Claim"):y("前往","Go"),()=>{if(g[U])return _(U);r.close(),e(N,y(Gn[U][2],Gn[U][3]))});O.disabled=G||k,O.dataset.day=U+1,U===M&&(R.className="current")})}l(),r.showModal()},s}const Nu=["白狐狸","白鹿","猫头鹰"];function df(){var i;try{return(i=_n().starter)==null?void 0:i.name}catch{return null}}function L_(i,e){return i.starter||!Nu.includes(e)?!1:(i.starter={name:e},i.bag[1]+=2,!0)}function fo(i){return!i.starter||i.starter.paid?-1:i.events.some(e=>e.which===0)?2:i.plots[0].some(Boolean)?1:0}function D_(i,e){return fo(i)!==e?!1:e===0?(i.starter.kitUsed||(Ys.cottage[3].forEach((t,n)=>i.bag[n]+=t),i.starter.kitUsed=!0),ga(i,0,0,"cottage")):e===1?vf(i,0,[i.starter.name]):e!==2?!1:(i.starter.paid=!0,$t(i,Date.now()).stock.coin+=20,i.bag[2]+=3,!0)}function I_(i,e){var t;return[(t=e.starter)!=null&&t.kitUsed?y("重新放置松果屋","Restore lodge"):y("✦ 1/3  用礼包建松果屋","✦ 1/3  Build free lodge"),y("✦ 2/3  邀伙伴入住，找彩蛋","✦ 2/3  Welcome your friend"),y("✦ 3/3  拆信领 20 月币和 3 星砂","✦ 3/3  Read letter · +20 coins +3 dust")][i]}const pf="bublaxy:museum-tour:v1";function N_(i,e,t){const n=document.createElement("div");n.id="tourBar";const s=document.createElement("button");s.id="tourOpen",s.textContent=y("✧ 导览","✧ Guide");const r=document.createElement("div");r.id="tourCard",r.hidden=!0,r.innerHTML='<strong></strong><p aria-live="polite"></p><div><button id="tourSkip"></button><button id="tourGo"></button><button id="tourNext"></button></div>',n.append(e,s,r),i.append(n);const o=[[y("瓶中的梦","Dreams in bottles"),t?y("拖动环顾，轻点发光的梦瓶走近它，再点一次重温梦境。","Drag to look around. Tap a glowing bottle to approach, then tap again to enter."):y("记下一场梦，它就会变成发光的梦瓶。点梦瓶可以回到梦里。","Write a dream to light your first bottle. Tap it to return to that world."),t?y("找梦瓶","Find bottle"):y("记梦","Write"),()=>i.querySelector("#focusDream").click()],[y("伙伴家园 · 梦境小岛","Companion island"),y("从「伙伴家园」登岛，在「生活」里钓鱼、做饭。在两场梦里结识同一位伙伴，攒够 5 ♥ 就能邀它入住。","Open Spirit haven to visit your island. Tap Life to fish or cook. Meet a friend in two dreams and earn 5 ♥ to have them move in."),y("去小岛","Visit"),()=>e.click()],[y("隐藏彩蛋 · 窗边的信","Secret · Window Letter"),y("在岛上建一间小屋，等伙伴回来休息。打开「奇遇」还能找到另外两条线索。","Build a cottage and wait for a resident to rest. Open Tales for two more clues."),y("看奇遇","Tales"),()=>{var M;e.click(),(M=i.querySelector('[data-action="tab3"]'))==null||M.click()}]],a=xs(),l=Nu.filter(M=>!cn(M,a).unlocked),c=document.createElement("div");c.id="starterChoices",r.querySelector("p").after(c);let f=l[0];function u(M){f=M,Array.from(c.children).forEach((b,S)=>b.setAttribute("aria-pressed",String(l[S]===M)))}for(const M of l){const b=document.createElement("button");b.textContent=Mt(M),b.onclick=()=>u(M),c.append(b)}u(f);const d=()=>f&&!df();function h(){s.textContent=d()&&r.hidden?y("✦ 领伙伴","✦ Adopt"):y("✧ 导览","✧ Guide")}h();let g=0;const v=r.querySelector("#tourSkip"),m=r.querySelector("#tourNext"),p=r.querySelector("#tourGo");function _(){if(!r.hidden){r.hidden=!0,h(),s.setAttribute("aria-expanded","false");try{localStorage.setItem(pf,"1")}catch{}}}function w(M){g=M;const[b,S,x]=o[M];r.hidden=!1,h(),s.setAttribute("aria-expanded","true"),r.querySelector("strong").textContent="✦ "+(M+1)+" / 3　"+b,r.querySelector("p").textContent=S,v.textContent=M?y("上一步","Back"):y("跳过","Skip"),p.textContent=x,m.textContent=M===2?y("完成","Done"):y("下一步","Next"),c.hidden=!!M||!d(),c.hidden||(r.querySelector("strong").textContent=y("✦ 选择你的第一位伙伴","✦ Choose a companion"),r.querySelector("p").textContent=y("限选一只，陪你登岛。赠松果屋礼包和 2 月露。","Pick one for your island. Includes a free lodge kit and 2 dew."),p.textContent=y("领取并登岛","Adopt & visit")),r.scrollTop=0}return s.onclick=()=>r.hidden?w(0):_(),v.onclick=()=>g?w(g-1):_(),m.onclick=()=>g===2?_():w(g+1),p.onclick=()=>{if(!c.hidden){if(!Jt(S=>L_(S,f))&&!df()){r.querySelector("p").textContent=y("无法保存，请检查浏览器存储空间。","Check storage and try again.");return}_(),e.click();return}const M=o[g][3];_(),M()},{close:_,invite(){return d()?(w(0),!0):!1},start(){try{if(localStorage.getItem(pf))return}catch{}w(0)}}}const Qr=i=>Object.entries(i).map(([e,t])=>Sn(e)+" ×"+t).join(" · "),mf=i=>i==="fish"?y("渔夫","Fisher"):i==="ore"?y("矿工","Miner"):y("伐木工","Woodcutter"),U_=[["采集","Gather"],["厨房","Cook"],["制作","Craft"],["商店","Shop"],["心愿","Wishes"],["日历","Events"]],F_={fish:["钓到鱼","Catch a fish"],ore:["开采星矿","Mine ore"],cook:["烹饪一次","Cook a meal"],craft:["制作家具","Craft furniture"],sell:["卖出物品","Sell an item"]};function O_({ui:i,garden:e,world:t,names:n,ping:s,reset:r,still:o,note:a}){const l=document.createElement("dialog");l.id="islandLife",document.body.append(l);function c(j,oe,J,_e){const K=document.createElement(oe);return _e&&(K.className=_e),K.textContent=J,j.append(K),K}function f(j,oe,J,_e,K=!1){const Q=c(j,"button",J);return Q.dataset.life=oe,Q.disabled=K,Q.onclick=_e,Q}const u=f(i.querySelector("#islandTools"),"open",y("生活","Life"),()=>H(0)),d=c(l,"div","","lifeHead");c(d,"strong",y("月湾 · 岛上生活","Moon Bay · Island Life")),f(d,"close","×",()=>l.close()).ariaLabel=y("关闭","Close");const h=c(l,"div","","wallet"),g=c(l,"nav",""),v=U_.map((j,oe)=>f(g,"tab"+oe,y(...j),()=>H(oe))),m=c(l,"div","","lifeContent"),p=c(l,"div","","lifeStatus");p.setAttribute("role","status");let _,w=0,M,b,S="",x=0,T,D=0;const E=performance.now(),N=y("保存失败，请检查浏览器存储空间","Check browser storage to save"),U=j=>Fi(_,j);function R(j){let oe=[];const J=Jt(_e=>(oe=Yu(_e,n,j),!0));if(!J){u.disabled=!0,a.textContent=N;return}_=J,T=_.life.day,b=T.serial,x=Math.min(...n.map(_e=>_.life.jobs[_e].since+9e4)),oe.length&&(S=oe.map(_e=>Mt(_e.who)+" +"+Qr({[_e.id]:_e.n})).join(" · "),l.open||(a.textContent=S))}R(Date.now());function H(j){_&&(r(),clearTimeout(M),w=j,l.open||(R(Date.now()),l.showModal()),$(),p.textContent=S||y("所有物品自动保存在此浏览器","Items are saved in this browser."),S="",m.scrollTop=0)}l.onclose=()=>{var j;clearTimeout(M),_&&((j=e.refresh)==null||j.call(e,_n())),r()};function G(j,oe){clearTimeout(M);let J;const _e=Jt(Q=>(J=Ku(Q,j,oe,n),!!J));if(!_e){p.textContent=_e===!1?N:y("材料不足或奖励已领取","Missing supplies or already claimed");return}_=_e,T=_.life.day,b=T.serial,s(830);const K=m.scrollTop;$(),m.scrollTop=K,p.textContent=j==="eat"?y("下一轮采集加成 ×","Extra yield for ")+_.life.boost+y(" 次"," gathers"):(j==="wish"?Mt(oe)+y("很开心！ "," is delighted! "):"")+"✦ +"+Qr(J)}const k=j=>c(m,"p",j);function O(j,oe){const J=c(m,"div","","lifeRow"),_e=c(J,"div","");return c(_e,"strong",j),c(_e,"small",oe),J}function W(){const j=c(m,"div","","activityScene");j.innerHTML='<svg viewBox="0 0 340 124" aria-hidden="true"><circle cx="84" cy="38" r="21" fill="#ffe6b5"/><path d="M0 75L54 42L104 72L193 19L248 59L309 25L340 57V124H0Z" fill="#475982"/><path d="M0 71Q93 59 195 71T340 74V124H0Z" fill="#206888"/><path d="M0 101L39 68L71 65L130 87L76 89L66 124H0Z" fill="#3e928e"/><path d="M204 124L260 46L280 72L310 48L340 91V124Z" fill="#332d5a"/><path d="M258 95L247 67L254 56L269 83L281 61L287 81L273 98Z" fill="#8fe7fa"/><path d="M88 83H159M114 84V100M146 84V98" stroke="#e5a76d" stroke-width="6"/><path d="M35 110H55M126 117H185M175 90H213M66 78H98" stroke="#9ee9eb" stroke-width="2"/><g class="bobber"><path d="M128 78L171 44L189 96" fill="none" stroke="#ffdaa1" stroke-width="2"/><circle cx="189" cy="96" r="5" fill="#ff9868"/></g></svg>';const oe=c(m,"div","","lifeActions"),J=f(oe,"fish",y("抛竿","Cast line"),()=>{_e.disabled=!0,J.disabled=!0,j.classList.add("cast"),p.textContent=y("等待浮漂下沉…","Wait for the float to dip…"),M=setTimeout(()=>{s(670),J.disabled=!1,j.classList.add("bite"),J.textContent=y("收竿！","Reel in!"),p.textContent=y("上钩了，快收竿！","A bite! Reel it in."),J.onclick=()=>G("catch","fish"),M=setTimeout(()=>{$(),p.textContent=y("鱼游走了，再试一次吧","It got away. Try again.")},o?12e3:4600)},900+Math.random()*1500)}),_e=f(oe,"mine",y("采矿","Mine"),()=>{oe.replaceChildren(),j.remove();const K=c(m,"div","","oreGrid");m.prepend(K);let Q=0,Se=-1;function be(){let Re=(Se+1+Math.floor(Math.random()*8))%9;Se<0&&(Re=Math.floor(Math.random()*9)),Se=Re,K.replaceChildren(),p.textContent=y("点击发光的晶簇","Tap the glowing crystal")+" · "+Q+"/3";for(let ae=0;ae<9;ae++){const Oe=f(K,ae===Re?"vein":"rock",ae===Re?"✦":"◆",()=>{if(ae!==Re){p.textContent=y("这是岩石，找亮起的星星","Look for the bright star.");return}s(430+Q*118),++Q===3?G("catch","ore"):be()});Oe.ariaLabel=ae===Re?y("晶簇","Crystal"):y("岩石","Rock")}}be()});k(y("钓鱼等浮漂下沉再收竿。采矿连续点亮三颗星。","Reel in when the float dips. Strike three glowing crystals to mine.")),n.length&&k(n.map(K=>Mt(K)+" · "+mf($s(K,b))).join(" / ")),_.life.boost&&k(y("料理加成剩余 ","Meal bonus left: ")+_.life.boost)}function P(){h.replaceChildren();for(const j of["coin","fish","ore","wood","dew","dust"])c(h,"span",Sn(j)+" "+U(j))}function $(){if(clearTimeout(M),m.replaceChildren(),P(),v.forEach((j,oe)=>j.setAttribute("aria-pressed",String(oe===w))),w===0)return W();if(w===1||w===2){k(w===1?y("吃下料理可让每次采集多得一份，效果不能叠加。","Eat for +1 per gather. Finish one meal bonus before the next."):y("进屋选择空位摆放。收起时家具会退回背包。","Choose an empty spot inside a home. Removed pieces return to your bag."));for(const[j,oe]of Object.entries(va)){if(w===1!==["stew","grill"].includes(j))continue;const J=O(Sn(j)+" ×"+U(j),Qr(oe));f(J,j,y("制作","Make"),()=>G("make",j),!Ma(_,oe)),w===1&&f(J,"eat"+j,y("吃","Eat")+" ×"+(j==="stew"?3:5),()=>G("eat",j),!U(j)||!!_.life.boost)}if(w===1&&_.life.boost&&k(y("加成剩余 ","Boost left: ")+_.life.boost),w===2)for(const[j]of Object.entries(ni))!ni[j][2]&&!ni[j][3]&&j!=="coin"&&U(j)&&k(Sn(j)+" ×"+U(j))}else if(w===3){k(y("价格单位为月币，每次交易一件。","Prices in coins. Trade one item at a time."));for(const[j,[,,oe,J]]of Object.entries(ni)){if(!J)continue;const _e=O(Sn(j)+" ×"+U(j),"");oe&&f(_e,"buy"+j,y("买 ","Buy ")+oe,()=>G("buy",j),U("coin")<oe),f(_e,"sell"+j,y("卖 ","Sell ")+J,()=>G("sell",j),!U(j))}}else if(w===4){n.length?k(y("每 90 秒工作一次，离线最多积累 6 轮。渔夫和矿工帮你额外采集一份。每实现 3 个心愿，产量 +1，最高 3。","Residents work every 90 s, up to 6 rounds away. Fishers and miners add one to matching gathers. Each 3 wishes raise work yield by one, up to 3.")):k(y("与同一伙伴相遇两场梦并达到 5 ♥，即可入住。","Reach 5 ♥ with a friend in two dreams to welcome them home."));for(const j of n){const oe=Sf(j,b),J=T.wishes.includes(j),_e=O(Mt(j)+" · "+mf($s(j,b))+"　♡ "+(_.life.thanks[j]||0),J?y("谢谢你的礼物！","Thanks for the gift!"):y("今天我想要","Today I’d love ")+Sn(oe)+" ×1");f(_e,"wish-"+j,J?"✓":y("赠送","Give"),()=>G("wish",j),J||!U(oe))}}else{const{tasks:j,season:oe,festival:J}=oi(Date.now()),[_e,K,Q,Se]=oe,be=_.life.festivals.includes(J),Re=O("✧ "+y(K,Q),Qr(Se)+" → "+Sn(_e)+" +15 "+Sn("coin"));f(Re,"festival",be?"✓":y("兑换","Redeem"),()=>G("season",J),be||!Ma(_,Se)),k(y("每年 3、6、9、12 月换季，限定灯可在室内摆放。每日任务于本地午夜刷新。","Seasons change in March, June, September and December. Place the special lamp indoors. Daily tasks reset at local midnight."));for(const ae of j){const Oe=T.claimed.includes(ae),Ce=O(y(...F_[ae]),"+6 "+Sn("coin")+" · +1 "+Sn("wood"));f(Ce,"claim"+ae,Oe?"✓":y("领取","Claim"),()=>G("daily",ae),Oe||!T.progress[ae])}}}const de=new It;t.add(de);const ve=new It,Te=new It;de.add(ve,Te);function ne(j,oe,J,_e,K,Q,Se=!1){const be=new ht(oe,Se?new Ct({color:J}):new un({color:J}));return be.position.set(_e,K,Q),j.add(be),be}for(let j=0;j<6;j++)ne(ve,new sn(1,.12,.3),j%2?12028526:8477012,0,.04,j*.32-.4);for(const j of[-.41,.41])ne(ve,new Nt(.06,.07,1.4,8),8409159,j,.06,.92),ne(ve,new Ht(.105,9,7),16768904,j,.78,.92,!0);for(let j=0;j<7;j++){const oe=j*2.39,J=ne(Te,new vt(.22+j*.024),j%2?7859967:6576263,.41*Math.cos(oe),.31,.4*Math.sin(oe),j%2);J.scale.y=1.7,J.rotation.z=Math.cos(oe)*.34}function ue(){var J,_e;const j=Date.now();if(_&&!u.disabled&&j>=D&&(D=j+1e3,j>=x||oi(j).serial!==b)&&!((J=e.drag)!=null&&J.active)){const K=b;R(j),l.open&&K!==b?H(w):l.open?(P(),w!==0&&$(),p.textContent=S):_&&((_e=e.refresh)==null||_e.call(e,_))}de.visible=e.inside<0;const oe=e.radius;ve.position.set(-oe*.69,0,oe*.67),ve.rotation.y=-.78,Te.position.set(oe*.78,0,oe*.56)}function me(j,oe){if(!_||e.inside>=0||Math.floor((oe-E)/1e3)%18<13)return;const J=$s(j,b),_e=J==="fish"?ve.position:Te.position;return J==="wood"?[0,1,-e.radius*.84]:[_e.x*.9,1.18,_e.z*.9]}return{tap(j){if(!de.visible||u.disabled)return!1;const oe=j.intersectObjects(de.children,!0)[0];return oe?(H(0),l.querySelector(oe.object.parent===ve?"[data-life=fish]":"[data-life=mine]").click(),!0):!1},get active(){return l.open},show:H,update:ue,target:me,dispose(){clearTimeout(M),l.onclose=null,l.remove()}}}function B_({world:i,cam:e,ui:t,room:n,keys:s,joy:r,reset:o,garden:a,sun:l,stars:c,still:f,terrain:u,rim:d,woods:h,moon:g,make:v,note:m}){const p=document.createElement("div");p.id="islandTools",t.querySelector("output").after(p);const _=["walk","sky","weather"].map(Q=>{const Se=document.createElement("button");return Se.dataset.action=Q,p.append(Se),Se}),[w,M,b]=_;M.title=y("切换时段，↻ 表示自动","Change time · ↻ means automatic"),b.title=y("切换天气，↻ 表示自动","Change weather · ↻ means automatic"),w.disabled=!a.walk;const S=new Z(0,1.37,3.55),x=new Z,T=new Z(0,1,0);let D=0,E=-.15,N=performance.now(),U=-1,R=-1,H="",G=0,k=0;const O=()=>Math.floor(Date.now()/6e4)%4,W=[y("晨曦","Dawn"),y("白昼","Day"),y("黄昏","Dusk"),y("夜晚","Night")],P=[15645074,8441582,10971810,1381440].map(Q=>new nt(Q)),$=[y("晴","Clear"),y("雨","Rain"),y("雪","Snow")],de=v(new Es(36,64),2251143,0,-.56,0);de.rotation.x=-Math.PI/2;const ve=[];for(let Q=0;Q<4;Q++){const Se=v(new kl(1,1.008,96),8781814,0,-.535,0,!0);Se.rotation.x=-Math.PI/2,Se.material.transparent=!0,ve.push(Se)}const Te=new Float32Array(540);for(let Q=0;Q<Te.length;Q++)Te[Q]=Math.random()*18-9;const ne=new Ot;ne.setAttribute("position",new Nn(Te,3));const ue=new au(ne,new Nl({color:15137279,size:.056,transparent:!0,opacity:.78}));i.add(ue);const me=new bs(new Ht(1,10,7),new Ct({color:16772572,transparent:!0,opacity:.52,depthWrite:!1}),48),j=new Et;for(let Q=0;Q<48;Q++){const Se=Math.floor(Q/4),be=Se*2.4,Re=15+Se%3*2,ae=Q%4;me.setMatrixAt(Q,j.makeScale(1.9,.36+ae%3*.32,1.1).setPosition(Math.sin(be)*Re+ae*.97,2+Se%5*.82,Math.cos(be)*Re))}const oe=new bs(new Si(1,1),new Ct({color:11335167,transparent:!0,opacity:.49}),380);for(let Q=0;Q<380;Q++){const Se=4.55+Q*17%83/5;oe.setMatrixAt(Q,j.makeRotationX(-Math.PI/2).scale(new Z(.08+Q%8*.08,.028,1)).setPosition(Math.sin(Q*2.4)*Se,-.51,Math.cos(Q*2.4)*Se))}i.add(me,oe);const J=[de,...ve,ue,me,oe],_e=i.children.find(Q=>Q.isHemisphereLight);w.onclick=()=>{o(),a.walk(),a.walking&&(D=0,E=-.12,S.set(0,1.35,a.radius-.41),a.blocked(S.x,S.z)&&S.set(0,1.35,0)),m.textContent=a.walking?y("摇杆或 WASD 移动 · 拖动环顾 · 点房屋进入","Stick or WASD to move · Drag to look · Tap a home"):y("直接拖动物件 · 点选旋转","Drag items to move · Tap to rotate")},M.onclick=()=>{U=U===-1?(G+1)%4:U===O()?-1:(U+1)%4},b.onclick=()=>{R=R===-1?(k+1)%3:R===Math.floor(Date.now()/9e4)%3?-1:(R+1)%3};function K(Q){const Se=Math.min(.08,(Q-N)/1e3);N=Q;const be=a.inside>=0,Re=a.walking;G=U<0?O():U,k=R<0?Math.floor(Date.now()/9e4)%3:R;const ae=[be,Re,G,k,U,R,a.radius].join("/");if(ae!==H){H=ae,n.classList.toggle("islandWalk",Re),t.classList.toggle("roaming",Re),w.textContent=Re?y("俯视","Overview"):y("漫游","Walk"),M.textContent=(U<0?"↻ ":"")+W[G],b.textContent=(R<0?"↻ ":"")+$[k],p.hidden=be,t.querySelector("h2").textContent="✧ "+(be?a.cabin.id==="cottage"?y("松果屋","Pine Lodge"):y("观星塔","Star Tower"):y("月湾小岛","Moon Bay Island"))+" ✧",de.material.color.set([5020602,3515050,5925023,1520745][G]),me.material.color.set([16769206,16775152,16162230,5722765][G]);for(const De of[...u,...J])De.visible=!be;ue.visible=!be&&k>0,ue.material.size=k===1?.042:.091,c.visible=!be&&G!==1;const Ce=a.radius/4.3;d.forEach(De=>De.scale.set(Ce,De.geometry.type==="TorusGeometry"?Ce:1,Ce)),h.forEach(De=>{var Ie;(Ie=De.userData).original??(Ie.original=De.position.clone()),De.position.x=De.userData.original.x*Ce*1.09,De.position.z=De.userData.original.z*Ce*1.09}),l.intensity=be?2.6:[1.9,2.45,1.7,1.32][G],l.color.set(be?16770748:[16766362,16775135,16755846,10466815][G]),_e.intensity=be?2:k?1.48:1.9,g.material.color.set(G===1?16772511:16770762),i.fog.density=be?.007:(k===1?.033:.016)*(Re?1:1/Ce);for(const De of u)(De===g||De.userData.celestial)&&(De.position.z=-a.radius-2.2)}i.background.lerp(be?P[3]:P[G],f?1:1-Math.exp(-Se*2.5)),i.fog.color.copy(i.background);const Oe=f?0:Q/1e3;if(!Re&&!be&&!a.editing){const Ce=f?0:Math.sin(Q/9500)*.085;g.rotation.y=Ce}if(me.rotation.y=Oe*.009,oe.rotation.y=Oe*.012,oe.material.opacity=.33+.15*Math.sin(Oe*1.93),ve.forEach((Ce,De)=>{const Ie=(Oe*.17+De*.25)%1;Ce.scale.setScalar(a.radius+.2+Ie*3),Ce.material.opacity=.5*(1-Ie)}),ue.visible&&!f){for(let Ce=1;Ce<Te.length;Ce+=3)Te[Ce]-=Se*(k===1?7:1.2),Te[Ce]<-.5&&(Te[Ce]+=9);ne.attributes.position.needsUpdate=!0,ue.rotation.y=Oe*(k===1?.04:.12)}if(e.aspect=innerWidth/innerHeight,e.clearViewOffset(),e.fov=Re?71:42,Re){const Ce=De=>Number(s.has(De));D+=Se*1.85*(Ce("ArrowLeft")-Ce("ArrowRight")),x.set(r.x+Ce("KeyD")-Ce("KeyA"),0,r.y+Ce("KeyS")-Ce("KeyW")+Ce("ArrowDown")-Ce("ArrowUp")).clampLength(0,1).applyAxisAngle(T,D).multiplyScalar(Se*2.7);for(const De of["x","z"])S[De]+=x[De],(Math.hypot(S.x,S.z)>a.radius-.16||a.blocked(S.x,S.z))&&(S[De]-=x[De]);e.position.copy(S),e.rotation.set(E,D,0,"YXZ")}else{const Ce=be||a.editing,De=be?3.6:a.radius+.23,Ie=Ce?Math.max(2*De/(.66*e.aspect),De*5.5):Math.max(10,8.65/e.aspect)*a.radius/4.3,ge=Ce?1.045:.39;e.position.set(0,(Ce?.55:1)+Ie*Math.sin(ge),Ie*Math.cos(ge)),e.lookAt(0,Ce?.55:1,0),innerHeight<=550&&e.aspect>1?e.setViewOffset(innerWidth,innerHeight,innerWidth*.21,0,innerWidth,innerHeight):Ce&&e.setViewOffset(innerWidth,innerHeight,0,innerHeight*.055,innerWidth,innerHeight)}e.updateProjectionMatrix(),e.updateMatrixWorld()}return{frame:K,look(Q,Se){D-=Q*.005,E=ys.clamp(E-Se*.005,-1.1,1.15)},activity(Q,Se){var be;return a.inside>=0?((be=a.cabin.room)==null?void 0:be.find(ae=>(ae==null?void 0:ae.id)===(G===3?"bed":G===1?"desk":"seat")))?G===3?y("在云朵床上打盹","is napping on the cloud bed"):G===1?y("正在绘制星图","is charting the stars"):y("在贝壳椅上休息","is resting in the shell chair"):y("正在房间里探险","is exploring the room"):k===1?y("在听雨声","is listening to the rain"):k===2?y("在追逐小雪花","is chasing snowflakes"):G===3?y("在数星星","is counting stars"):Q%2?y("正在海边散步","is strolling by the sea"):y("在寻找今天的第一束花","is looking for flowers")},routine(Q,Se){var be;if(a.inside>=0){const Re=((be=a.cabin.room)==null?void 0:be.filter(Boolean))||[],ae=Re.find(Oe=>Oe.id===(G===3?"bed":G===1?"desk":"seat"))||Re[Q%Re.length];return ae?[ae.pos[0]+(Q%2?.34:-.34)+Math.sin((ae.angle||0)*Math.PI/4)*.43,G===3?.82:1.14,ae.pos[1]+Math.cos((ae.angle||0)*Math.PI/4)*.43+Q%3*.39]:[Math.sin(Q*2.4)*1.67,.92,Math.cos(Q*2.4)*1.5]}if(k===2&&Math.floor(Se/6e3)%4===3){const Re=Q*2.4+(f?0:Se/1800);return[Math.sin(Re)*a.radius*.65,1.3+.24*Math.sin(Re*3),Math.cos(Re)*a.radius*.65]}if(a.plots&&(G===3||k===1)&&Math.floor((Se+Q*750)/6e3)%4!==1){const Re=a.plots[0].flatMap((ae,Oe)=>ae?[Oe]:[]);if(Re.length){const[ae,Oe]=jr({plots:a.plots},0,Re[Q%Re.length]),De=(a.plots[0][Re[Q%Re.length]].angle||0)*Math.PI/4;return[ae+Math.sin(De)*.96+(Q%2?.42:-.42),.54,Oe+Math.cos(De)*.96]}}},dispose(){n.classList.remove("islandWalk"),o()}}}function gf(i,e){const t=(o,a,l,c,f,u,d,h=!1)=>{const g=new ht(new sn(c,f,u),h?new Ct({color:d}):new un({color:d,roughness:.6}));return i.add(g),g.position.set(o,a,l),g};if(e==="room"||e==="tower"){for(let a=0;a<12;a++)t(0,-.09,a*.5-2.75,6,.18,.49,a%2?9791323:8937812);const o=e==="tower"?3557748:7030879;for(const a of[-2,2])t(a,1.42,-3,2,2.84,.12,o);for(const a of[.4,2.62])t(0,a,-3,2,a<1?.8:.42,.1,o);t(0,1.6,-3.08,2,1.64,.05,e==="tower"?7912959:16760455,!0);for(const a of[-1,1]){const l=e==="tower"?4343428:12341871;for(let c=0;c<3;c++)t(a*(1.01+c*.112),1.54,-2.85,.145,1.95-c*.08,.11,l).rotation.z=a*.065;t(a*1.13,1.22,-2.75,.41,.08,.09,16435324),t(a*2,1.72,-2.85,.24,.47,.19,16766064,!0);for(const c of[1.47,1.98])t(a*2,c,-2.85,.33,.08,.28,16435324);t(a*2,2.36,-2.84,.032,.72,.035,16435324);for(let c=0;c<5;c++)t(1.4*a,.038,-.45+c*.43,.18,.03,.055,15052704)}t(0,.81,-2.87,2.65,.11,.35,8867659);for(const a of[-1,0,1])t(a,1.62,-2.99,.07,1.7,.12,16435324);t(0,1.6,-3,2,.06,.13,16435324);for(const a of[-3,3])t(a,.32,0,.1,.64,6,o),t(a,.68,0,.16,.07,6,16435324),t(a,1.42,-3,.17,2.86,.19,8867659);t(0,2.87,-3,6.2,.13,.2,16435324),t(0,.012,.4,2.75,.022,2.3,4279684);for(const a of[-1,1])t(a*1.28,.03,.4,.035,.01,2.2,16435324)}else if(e.startsWith("totem")){const o=Number(e.at(-1)),a=[16764265,7929343,16745419,8764927,13800191,6946788,16750974][o];if(t(0,.15,0,.78,.3,.72,4337745),t(0,.33,0,.84,.08,.78,16435324),o>=5){for(const c of[-1,1]){const f=new ht(new At(.4,.025,6,28),new Ct({color:16435324}));f.position.y=.92,f.rotation.y=c*.7,f.rotation.x=c*.55,i.add(f)}const l=new ht(o===5?new vt(.27):new fi(.25,1),new Ct({color:a}));l.position.y=.92,i.add(l)}else if(o===3){t(0,.89,-.31,.78,1.1,.14,a);for(let l=-2;l<=2;l++)t(l*.16,1.4-Math.abs(l)*.08,-.31,.11,.6,.11,a,!0);for(const l of[-.34,.34])t(l,.55,0,.12,.36,.72,16435324)}else{const l=new ht(new Ht(.28,16,12),new Ct({color:a}));l.position.y=1,i.add(l);for(let c=0;c<8;c++){const f=c*Math.PI/4;o===0?t(.32*Math.sin(f),.7,.32*Math.cos(f),.05,.5+c*.04,.05,16435324):t(.3*Math.sin(f),.66,.3*Math.cos(f),.15,.63,.15,o===4?16435324:o===1?8379370:9630871).rotation.z=-.65*Math.sin(f)}}}else if(e==="relic"){t(0,.12,0,.7,.24,.7,4337745),t(0,.29,0,.55,.1,.55,16435324),t(0,.84,0,.09,.95,.09,16435324,!0);for(const a of[.51,.7])t(.1,a,0,.25,.09,.09,16435324,!0);const o=new ht(new At(.24,.055,8,22),new Ct({color:16768895}));o.position.y=1.49,i.add(o),t(0,1.49,0,.14,.14,.14,8387327,!0).rotation.z=.785}else if(e==="orrery"||e==="tree"){t(0,.08,0,.55,.16,.55,4337745),t(0,.19,0,.45,.08,.45,16435324),t(0,.57,0,.09,.76,.09,16435324);const o=(a,l,c,f,u)=>{const d=new ht(a,new Ct({color:l}));return d.position.set(c,f,u),i.add(d),d};if(e==="orrery"){o(new Ht(.15,16,10),16771764,0,.95,0);for(let a=0;a<3;a++){const l=.26+a*.09,c=o(new At(l,.014,6,36),16435324,0,.95,0);c.rotation.set(.45+a*.52,a*.84,a*.3);const f=o(new Ht(.052,10,8),[16751055,8253183,10983935][a],0,0,0);c.add(f),f.position.set(l*Math.cos(a*2),l*Math.sin(a*2),0)}}else for(let a=0;a<14;a++){const l=a*2.4,c=.4-a*.023,f=.68+a*.061,u=t(0,f-.1,0,.034,.034,.034,16435324),d=new Z(Math.cos(l)*c,f-.65,Math.sin(l)*c);u.position.copy(d).multiplyScalar(.5),u.position.y+=.65,u.scale.y=d.length()/.034,u.quaternion.setFromUnitVectors(new Z(0,1,0),d.clone().normalize()),o(new vt(.12),[8388590,13020415,16763114][a%3],d.x,f,d.z).scale.y=1.65}}else if(e.startsWith("beacon")){const o=[10481663,16755928,5832676,16759396][Number(e.slice(-1))];for(let l=0;l<5;l++){const c=.66-l*.07;t(0,.13+.23*l,0,c,.23,c,l%2?4337745:15325103)}t(0,1.17,0,.68,.1,.68,16435324),t(0,1.42,0,.38,.4,.38,o,!0);for(const l of[-.23,.23])for(const c of[-.23,.23])t(l,1.42,c,.055,.4,.055,16435324);const a=new ht(new yn(.49,.42,6),new un({color:4337745}));a.position.y=1.82,i.add(a),t(0,2.08,0,.1,.15,.1,o,!0)}else if(e==="tank"){t(0,.27,0,1.12,.54,.59,4337745),t(0,.84,0,1.08,.61,.52,1674665,!0);for(const o of[.54,1.16])t(0,o,0,1.14,.06,.61,16435324);for(const o of[-.52,.52])t(o,.84,.27,.045,.61,.045,16435324);for(let o=0;o<3;o++){const a=o*.29-.26,l=.78+.13*Math.sin(o*3.8);t(a,l,.278,.18,.09,.025,16767879,!0),t(a-.11,l,.28,.062,.062,.026,16748169,!0).rotation.z=.78}}else if(e==="clock"){t(0,.7,0,.61,1.4,.47,8867659),t(0,.4,.24,.26,.52,.04,4337745),t(0,.46,.28,.022,.43,.02,16435324),t(0,.29,.28,.13,.13,.03,16435324).rotation.z=.78,t(0,1.43,0,.71,.11,.52,16435324);const o=new ht(new Es(.246,24),new Ct({color:16770493}));o.position.set(0,1.04,.25),i.add(o),t(0,1.11,.27,.033,.16,.02,4337745),t(.06,1.04,.27,.145,.033,.02,4337745)}else if(e==="bed")t(0,.22,0,1.04,.4,1.35,8867659),t(0,.49,0,1.08,.2,1.36,16773338),t(0,.64,.19,1.1,.15,.9,8094669),t(0,.65,-.46,.77,.18,.32,16767715),t(0,.52,-.68,1.12,.92,.09,16435324);else if(e==="desk"){t(0,.69,0,1.09,.12,.77,8867659);for(const o of[-.44,.44])for(const a of[-.3,.3])t(o,.35,a,.09,.7,.09,16435324);t(0,.76,0,.73,.025,.45,16768409),t(.17,.78,0,.27,.018,.28,5204372).rotation.y=.55}else if(e==="shelf"){t(0,.88,-.17,1.19,1.76,.13,4337745);for(const o of[-.61,.61])t(o,.88,0,.08,1.76,.41,8867659);for(let o=0;o<4;o++)if(t(0,.1+o*.53,0,1.32,.09,.42,16435324),o<3)for(let a=0;a<6;a++)t(-.47+.18*a,.34+o*.53,.05,.157,.33+a%3*.05,.28,[10016712,13260656,4351896][(o+a)%3])}else if(e==="seat"){t(0,.24,0,.69,.46,.62,4337745),t(0,.51,0,.7,.14,.62,16030632);for(let o=-2;o<=2;o++)t(.14*o,.77,-.29,.145,.66-.06*Math.abs(o),.16,16760753).rotation.z=-o*.095}else{t(0,.07,0,.42,.14,.42,8867659),t(0,.59,0,.08,1.16,.08,16435324);const o=new ht(new Ht(.29,18,12),new Ct({color:16770469}));if(e!=="light"){const l={winter:10678271,spring:16752076,summer:4386748,fall:16745545}[e];o.material.color.setHex(l);for(let c=0;c<6;c++)t(.27*Math.cos(c*1.047),1.22+.27*Math.sin(c*1.047),0,.124,.124,.11,l,!0).rotation.z=.78}o.position.y=1.22,i.add(o);const a=new ht(new At(.36,.025,6,24),new Ct({color:16435324}));a.position.y=1.22,a.rotation.x=1.1,i.add(a)}}function k_(i,e,t,n){let s;function r(l,c){const f=l.intersectObjects(i.children,!0).find(g=>{var v;return(v=g.object.parent)==null?void 0:v.userData.handle});if(!f)return;const u=f.object.parent,[d,h]=u.userData.handle;s={group:u,row:d,i:h,inside:c,plane:new Cn(new Z(0,1,0),-f.point.y),offset:u.position.clone().sub(f.point),origin:u.position.clone()}}function o(l,c){if(!s)return;const f=l.ray.intersectPlane(s.plane,new Z);if(!f)return;f.add(s.offset);const u=[f.x,f.z].map(d=>Math.round(d*100)/100);s.valid=uo(c,s.row,s.i,u,s.inside),s.group.position.set(u[0],s.valid?0:.24,u[1]),s.to=u,e(s.valid?y("松开放置","Release to place"):y("此处放不下，松开撤回","No space here. Release to undo."))}function a(l){if(!s)return!1;const{row:c,i:f,group:u,inside:d,to:h,origin:g,valid:v}=s;return u.position.copy(g),s=null,!l&&v?(n(c,f),t(m=>{if(!uo(m,c,f,h,d))return!1;const p=d<0?m.plots[c][f]:m.plots[0][d].room[f];return p?(p.pos=h,!0):!1},y("已移动","Moved"))):l||e(y("已放回原位","Returned to the original spot")),!0}return{start:r,move:o,finish:a,get active(){return!!s}}}function z_({ui:i,note:e,world:t,make:n,orb:s,glow:r,dispose:o,ping:a,pets:l,routeWeek:c}){const f=i.querySelector("section"),u=document.createElement("output");u.id="supplies",i.querySelector("div").after(u);const d=document.createElement("div"),h=document.createElement("div");d.id="projects",h.id="workbench",f.prepend(d,h);const g=[y("建屋","Build"),y("花圃","Plant"),y("装饰","Decor"),y("奇遇","Tales")];let v=-1,m=0,p,_=!1,w=-1,M=-1,b=-1,S=!1;const x=()=>v>=0&&v<3||b>=0,T=new It;t.add(T);const D=y("收集梦境碎片、穿越星门或完成剧情，带回更多材料。","Collect fragments, cross gates or finish a dream for supplies."),E=y("无法保存，请检查浏览器存储空间。","Check your browser storage to save."),N=K=>e.textContent=K;try{p=_n()}catch{_=!0,N(E)}const U=(K,Q,Se,be)=>{const Re=document.createElement("button");return Re.textContent=Q,Re.onclick=Se,be&&(Re.dataset.action=be),K.append(Re),Re},R=g.map((K,Q)=>U(d,K,()=>{v=v===Q?-1:Q,m=0,v>=0&&v<3&&(m=Math.max(0,p.plots[v].findIndex(Se=>!Se))),ne(),ue()},"tab"+Q));if(_)return d.hidden=!0,p={level:0},{update(){},target(){},tap(){},feast(){},inside:-1,radius:4.3};const H=document.createElement("button");H.id="starterTask",f.prepend(H);const G=Iu(f,c,K=>{p=K,ne()}),k=f.querySelector(".weekBtn"),O=P_(p);O&&N(O),H.onclick=()=>{const K=fo(p);K<0||(K===2&&(v=3,m=0),Te(Q=>D_(Q,K),[y("松果屋建好了！","Your lodge is ready!"),y("窗台上多了一封信。","A letter appeared on the sill."),y("已领取 20 月币和 3 星砂！","Received 20 coins and 3 dust!")][K]))};const W=k_(T,N,Te,(K,Q)=>{v=K,m=Q}),P=U(d,"",()=>{v=v===4?-1:4,ne(),ue()},"expand"),$=K=>{b=K,v=0,m=0,S=!1,ne(),ue(),N(y("拖动家具摆放，点击选中","Drag furniture to place it. Tap to select."))};function de(){b=-1,v=-1,S=!1,ne(),ue(),N(y("返回小岛","Back on the island"))}const ve=K=>y(Ys[K][1],Ys[K][2]);function Te(K,Q){const Se=Jt(K);if(!Se){N(Se===!1?E:D);return}p=Se,a(784),N(Q),ne(),ue()}function ne(){var Ie,ge;W.finish(!0);const K=fo(p);if(k.hidden=K>=0||b>=0||v>=0,k.hidden||G(p),H.hidden=b>=0||v>=0||K<0,K>=0&&(H.textContent=I_(K,p)),d.hidden=b>=0,i.classList.toggle("interior",b>=0),P.textContent=y("扩建","Grow"),u.textContent=Uu.map((re,Ae)=>["♧","◊","✧"][Ae]+" "+y(...re)+" "+p.bag[Ae]).join("　"),R.forEach((re,Ae)=>re.setAttribute("aria-pressed",String(Ae===v))),R[3].textContent=g[3]+" "+p.events.length+"/3",h.replaceChildren(),h.hidden=v<0,f.classList.toggle("working",v>=0),v<0)return;const Q=document.createElement("div");h.append(Q);function Se(re){m=(m+re+be)%be,ne(),ue()}const be=b>=0?Ql.length:v===4?1:v===3?Lo.length:p.plots[v].length;U(Q,"‹",()=>Se(-1),"prev").ariaLabel=y("上一个","Previous");const Re=document.createElement("strong");Q.append(Re),Re.textContent=v===4?y("岛屿","Island")+" Lv."+(1+(p.level||0)):(b>=0?y("家具","Furniture"):g[v])+"　"+(m+1)+" / "+be,U(Q,"›",()=>Se(1),"next").ariaLabel=y("下一个","Next"),U(Q,"×",()=>{if(b>=0)return de();v=-1,ne(),ue()},"close").ariaLabel=y("关闭","Close");const ae=document.createElement("small");if(h.append(ae),v===4){Q.querySelectorAll("button").forEach((Ae,B)=>Ae.hidden=B<2);const re=Fu[p.level||0];ae.textContent=re?y("增加一栋房屋、一块花圃和一件装饰的空间","Adds space for a home, a garden bed and a decoration."):y("已扩建到最大面积","Your island is fully expanded."),re&&(U(h,y("扩建 · ","Expand · ")+Xi(re),()=>Te(Bu,y("新岸线升起了！","A new shoreline rises!")),"grow").disabled=re.some((Ae,B)=>Ae>p.bag[B]));return}const Oe=()=>U(h,y("↻ 旋转","↻ Rotate"),()=>Te(re=>{const Ae=b>=0?re.plots[0][b].room[m]:re.plots[v][m];return Ae?(Ae.angle=((Ae.angle||0)+1)%8,!0):!1},y("已旋转 45°","Rotated 45°")),"rotate");if(b>=0){const re=p.plots[0][b],Ae=(Ie=re.room)==null?void 0:Ie[m];if(ae.textContent=ve(re.id)+" · "+(Ae?y(...Wn[Ae.id]):y("选择家具后拖动摆放","Choose a piece, then drag to place.")),Ae)Oe(),U(h,y("收起","Remove"),()=>Te(B=>{const Xe=B.plots[0][b].room[m];return Xe?(Wn[Xe.id][3]&&Pt(B,Xe.id,1),B.plots[0][b].room[m]=null,!0):!1},y("已收起","Removed")),"remove");else for(const[B,Xe]of Object.entries(Wn))Xe[3]&&!Fi(p,B)||U(h,y(...Xe),()=>Te(ze=>{var Je;const He=(Je=ze.plots[0][b]).room??(Je.room=Array(Ql.length).fill(null)),Pe=ku(ze,0,m,b,B);if(He[m]||!Pe)return!1;if(Xe[3]){if(!Fi(ze,B))return!1;Pt(ze,B,-1)}return He[m]={id:B,pos:Pe},!0},y("已摆放","Placed")),B);U(h,y("出门","Outside"),de,"outside");return}if(v===3){const re=p.events.find(Xe=>Xe.which===m),Ae=Lo[m],B=[y("建好房屋，等伙伴回家休息。","Build a home and wait for a resident to rest."),y("留一朵盛开的花，等伙伴来访。","Leave a flower in bloom for a visitor."),y("摆放装饰，等两位伙伴相聚。","Place a decoration and let two friends meet.")];ae.textContent=re?re.actors.map(Mt).join(" × ")+" · "+y(Ae[0],Ae[1])+" — "+y(Ae[2],Ae[3])+" +"+Xi(Ae[4]):"◇ "+B[m];return}const Ce=p.plots[v][m];function De(re,Ae,B){return U(h,Ae,()=>Te(Xe=>ga(Xe,v,m,re),B),re)}if(Ce)if(v===1){ae.id="growing";const re=Ai(Ce);ae.textContent=ve(Ce.id)+" · "+(re?y("盛开","In bloom"):Math.ceil((Ce.due-Date.now())/1e3)+" s")+(Ce.tended?y(" · 伙伴照料 −15 秒"," · Tended −15 s"):"");const Ae="+"+Xi(Ce.id==="lily"?[0,3,1]:[2,1,1]);re?De("harvest",y("收获 ","Harvest ")+Ae,Ae):De("water",Ce.water?y("已浇水","Watered"):y("浇水 −30 秒","Water −30 s"),y("嫩芽舒展开了。","The leaves unfurl.")).disabled=!!Ce.water}else{const re=Xi(Ys[Ce.id][3]);if(ae.textContent=ve(Ce.id)+" · "+y("拖动或点空地移动","Drag or tap empty ground"),Oe(),v===0&&U(h,y("进屋","Enter"),()=>$(m),"enter"),(ge=Ce.room)!=null&&ge.some(Boolean)){ae.textContent+=y(" · 拆除前请收起家具"," · Remove furniture before reclaiming");return}De("store",y("拆回材料 ","Reclaim ")+re,"+"+re)}else{ae.textContent=D;for(const[re,[Ae,,,B]]of Object.entries(Ys)){if(Ae!==v)continue;const Xe=De(re,ve(re)+" · "+Xi(B),ve(re)+" ✧ "+y("已放置","Placed"));Xe.disabled=B.some((ze,He)=>p.bag[He]<ze)}}}function ue(){var Oe;if(o(T),T.clear(),b>=0){const Ce=p.plots[0][b],De=new It;T.add(De),gf(De,Ce.id==="cottage"?"room":"tower");for(const Ie of[-2,2])r(De,16758384,1.7,1.68,.74).position.set(Ie,1.68,-2.72);(Oe=Ce.room)==null||Oe.forEach((Ie,ge)=>{if(!Ie)return;const re=new It;if(T.add(re),re.position.set(Ie.pos[0],0,Ie.pos[1]),re.rotation.y=(Ie.angle||0)*Math.PI/4,re.userData.handle=[0,ge],gf(re,Ie.id),Ie.id==="light"&&r(re,16764800,1.6,1.2,.76),ge===m){const Ae=new ht(new At(Wn[Ie.id][2],.025,6,32),new Ct({color:7929855}));Ae.rotation.x=Math.PI/2,Ae.position.y=.065,re.add(Ae)}});return}let K,Q=null;const Se=Ce=>(Ce.userData.plot=Q,K?(Ce.position.sub(K.position),K.add(Ce)):T.add(Ce),Ce),be=(...Ce)=>Se(s(...Ce)),Re=(Ce,De,Ie,ge,re,Ae)=>Se(n(new Nt(ge,ge*1.15,re,10),Ae,Ce,De,Ie)),ae=16763765;p.plots.forEach((Ce,De)=>Ce.forEach((Ie,ge)=>{const[re,Ae]=jr(p,De,ge);K=new It,T.add(K),K.position.set(re,0,Ae),K.rotation.y=((Ie==null?void 0:Ie.angle)||0)*Math.PI/4,Ie&&(K.userData.handle=[De,ge]),Q=[De,ge];const B=p.plots[De][ge],Xe=De===v&&ge===m;if((Xe||!B&&v===De)&&(Se(n(new At([.87,.53,.52][De],Xe?.045:.015,5,32),Xe?8454143:ae,re,.09,Ae,!0)).rotation.x=Math.PI/2),!!B)if(De===0){const ze=B.id==="observatory",He=ze?1.82:1.16;Re(re,He/2,Ae,.64,He,ze?5334686:11693157);for(const Je of[.1,He])Re(re,Je,Ae,.71,.085,ae);if(ze)be(.71,3575219,re,He,Ae).scale.y=1.03,Se(n(new At(.53,.035,6,28),ae,re,He+.69,Ae,!0)).rotation.z=.5;else for(let Je=0;Je<3;Je++)Se(n(new yn(1-.2*Je,.86,10),[4732788,8474777,13137308][Je],re,He+.39+Je*.33,Ae));be(.095,ae,re,He+1.51,Ae,!0);const Pe=be(.3,ae,re,.38,Ae+.62,!0);Pe.scale.set(.8,1.55,.4),r(Pe,ae,1.9,0,.8);for(const Je of[-.46,.46])be(.11,ae,re+Je,He-.29,Ae+.46,!0)}else if(De===1){Re(re,.08,Ae,.44,.17,9918068);const ze=Ai(B),He=B.id==="lily",Pe=ze?.77:B.water?.52:.33;Re(re,Pe/2,Ae,.04,Pe,6344864);for(const je of[-1,1])be(.19,5952660,re+je*.15,.28,Ae).scale.set(1,.4,.52);const Je=He?16756191:8584683;if(ze)for(let je=0;je<6;je++){const I=je*Math.PI/3,A=be(.138,Je,re+Math.cos(I)*.21,Pe+Math.sin(I)*.19,Ae,!0);A.scale.set(He?1.45:1,He?.72:1.55,.8),A.rotation.z=I}const Ze=be(.14,ze?ae:Je,re,Pe,Ae+.06,!0);ze&&r(Ze,Je,1.7,0,.8)}else{const ze=B.id==="crystal";if(Re(re,.54,Ae,.045,1.08,ae),be(.08,16764531,re,.64,Ae+.16,!0).scale.set(.6,1.25,1.65),B.id==="chime"){Re(re,1.16,Ae,.39,.09,ae);for(let Pe=-1;Pe<=1;Pe++)Re(re+Pe*.23,.85,Ae,.034,.65-.17*Math.abs(Pe),8519679)}else{const Pe=ze?7728895:ae,Je=Se(n(ze?new vt(.37):new Ht(.253,12,8),Pe,re,1.13,Ae,!0));Je.scale.y=1.37,r(Je,Pe,2.25,0,.94)}}})),K=null,Q=null;for(const Ce of p.events)if(Ce.which===2&&(Se(n(new At(.72,.032,6,40),ae,0,1.19,0,!0)).rotation.x=1.2),Ce.which===1)for(let De=0;De<9;De++)be(.044,16449400,Math.sin(De*2.4)*1.94,.6+.54*Math.sin(De),1.6+.5*Math.cos(De),!0);M=p.plots[1].map(Ce=>+Ai(Ce)).join("")}ne(),ue();const me=performance.now();function j(K){var Re;const Q=K.intersectObjects(T.children,!0).find(ae=>{var Oe;return((Oe=ae.object.parent)==null?void 0:Oe.userData.handle)||ae.object.userData.plot});if(!Q){if(!x()||!(b>=0?(Re=p.plots[0][b].room)==null?void 0:Re[m]:p.plots[v][m]))return;const Oe=K.ray.intersectPlane(new Cn(new Z(0,1,0),0),new Z);if(!Oe)return;const Ce=[Oe.x,Oe.z];if(!uo(p,v,m,Ce,b)){N(y("这里没有足够的空间","Not enough space here"));return}Te(De=>{var ge;const Ie=b>=0?(ge=De.plots[0][b].room)==null?void 0:ge[m]:De.plots[v][m];return!Ie||!uo(De,v,m,Ce,b)?!1:(Ie.pos=Ce,!0)},y("已移动","Moved"));return}const[Se,be]=Q.object.parent.userData.handle||Q.object.userData.plot;if(S&&Se===0)return $(be);S=!1,v=Se,m=be,ne(),ue()}function oe(){const K=new Date().toDateString();if(!p.plots[0].some(Boolean)||p.daily===K||!l().length)return;const Q=l()[0].name,Se=Jt(be=>be.daily===K||!be.plots[0].some(Boolean)?!1:(be.daily=K,be.bag[1]++,be.bag[2]++,!0));Se?(p=Se,ne(),N(Mt(Q)+y("分享星果，送来今日礼物 · 月露 +1 · 星砂 +1"," shared star fruit. Daily gift · Dew +1 · Dust +1"))):Se===!1&&N(E)}function J(K,Q){const Se=Math.floor(Math.max(0,K-me)/6e3)%4;if(Se===3)return;const be=p.plots[Se],Re=be.flatMap((Ie,ge)=>Ie?[ge]:[]);if(!Re.length)return;const ae=Re[(Se===2?Math.floor(Q/2):Q)%Re.length],[Oe,Ce]=jr(p,Se,ae),De=(be[ae].angle||0)*Math.PI/4;return Se===0?[Oe+Math.sin(De)*1.1+(Q%2?1:-1)*.42,.6,Ce+Math.cos(De)*1.1]:[Oe+(Q%2?1:-1)*(.47+.2*Math.floor(Q/2)),Se===0?.62:1.3,Ce+(Se===0?1.03:.35)]}function _e(K,Q){if(W.active||b>=0)return;const Se=Math.floor(K/1e3);if(Se===w)return;w=Se;const be=Math.max(0,K-me),Re=l().map(De=>De.name),ae=Math.floor(be/6e3)%4;if(!Q&&Re.length&&be%6e3>1900&&ae<3){const De=p.plots[1].findIndex(Ie=>Ie&&!Ie.tended&&!Ai(Ie));if(ae===1&&De>=0&&Te(Ie=>ga(Ie,1,De,"tend"),Mt(Re[0])+y("帮花圃浇了水。"," watered the garden.")),!(ae===0&&be<24e3&&fo(p)===1)&&!p.events.some(Ie=>Ie.which===ae)&&p.plots[ae].some(Ie=>Ie&&(ae!==1||Ai(Ie)))&&(ae!==2||Re.length>=2)){const Ie=Lo[ae];Te(ge=>vf(ge,ae,Re),"✧ "+y(Ie[0],Ie[1])+" · "+y(Ie[2],Ie[3])+" +"+Xi(Ie[4]))}}M!==p.plots[1].map(De=>+Ai(De)).join("")&&(ue(),ne());const Oe=h.querySelector("#growing"),Ce=p.plots[1][m];Oe&&Ce&&!Ai(Ce)&&(Oe.textContent=Oe.textContent.replace(/\d+ s/,Math.ceil((Ce.due-Date.now())/1e3)+" s"))}return{target:J,update:_e,tap:j,feast:oe,drag:W,move(K){W.move(K,p)},refresh(K){p=K,ne()},get editing(){return x()},get inside(){return b},get walking(){return S},get radius(){return Ou(p)},get plots(){return p.plots},get cabin(){return p.plots[0][b]},walk(){S=!S,v=-1,ne(),ue()},blocked(K,Q){return p.plots[0].some((Se,be)=>{if(!Se)return!1;const[Re,ae]=jr(p,0,be);return Math.hypot(K-Re,Q-ae)<.88})}}}function G_(i,e,t,n,s,r,o,a,l,c,f){const u=new mr,d=new ln(42,1,.1,80);u.background=new nt(1381440),u.fog=new Ps(3154003,.036),u.add(new xr(16772863,8939770,2));const h=new As(16772016,2.3);h.position.set(-4,7,4),u.add(h);const g=(J,_e,K,Q,Se,be=!1)=>{const Re=new ht(J,be?new Ct({color:_e}):new un({color:_e}));return Re.position.set(K,Q,Se),u.add(Re),Re},v=(J,_e,K)=>g(new Nt(J,J*.92,.22,64),K,0,_e,0),m=(J,_e,K,Q,Se,be)=>g(new Ht(J,20,12),_e,K,Q,Se,be),p=16766615;v(4.4,-.32,5720451),v(4.3,-.15,3372407);for(const J of[1.05,4.29])g(new At(J,.035,6,80),p,0,.01,0,!0).rotation.x=Math.PI/2;const _=[u.children[2],u.children[3],u.children[5]];v(1,.01,3775424);const w=m(1.12,16770748,0,3,-5,!0);t(w,p,7,0,.88);for(const J of[1.45,1.58])g(new At(J,.014,6,80),p,0,3,-5,!0);for(const J of u.children.slice(u.children.indexOf(w)))J.userData.celestial=!0;const M=n(u,950,9,8,16769195,.08);for(let J=0;J<13;J++){const _e=J*.31-.3,K=Math.cos(_e)*3.82,Q=-Math.sin(_e)*3.82,Se=.6+J*7%5*.19;g(new Nt(.045,.11,Se),7753847,K,Se/2,Q),m(.55,J%2?9788065:3438978,K,Se,Q).scale.y=1.3,m(.34,14323112,K-.28,Se+.32,Q+.15)}const b=u.children.slice(u.children.indexOf(M)+1),S=m(.15,16756067,0,.65,0,!0);t(S,p,1.7,0,.95);for(let J=0;J<8;J++){const _e=J*Math.PI/4,K=m(.15,16754887,.38*Math.sin(_e),.29,.38*Math.cos(_e));K.scale.set(.85,.45,1.85),K.rotation.order="YXZ",K.rotation.y=_e,K.rotation.x=-.28}const x=new bs(new vt(.065),new Ct,160);u.add(x);for(let J=0;J<x.count;J++){const _e=3.15+.88*Math.abs(Math.sin(J*7));x.setMatrixAt(J,new Et().makeTranslation(_e*Math.cos(J*2.4),.1+.09*Math.sin(J),_e*Math.sin(J*2.4))),x.setColorAt(J,new nt([16756703,16769689,9108462][J%3]))}const T=u.children.slice(2);_.push(x);const D=document.createElement("div");D.id="haven",D.innerHTML='<h2>✧　月湾家园　✧</h2><div></div><section style="position:static;transform:none"><p aria-live="polite"></p><button>召集</button><button>星契组队</button><button>下一组</button><button>回馆</button></section>',i.append(D);const[E,N,U,R]=D.querySelectorAll("button"),H=D.querySelector("p"),G=xs(),k=pr(G),O=[...new Set([...k,...Object.keys(G.friends).filter(J=>cn(J,G).unlocked)])];let W=0,P=[],$=0;const de=J=>J.traverse(_e=>{var K,Q;_e.isInstancedMesh&&_e.dispose(),(K=_e.geometry)==null||K.dispose(),(Q=_e.material)==null||Q.dispose()});function ve(){for(const _e of P)u.remove(_e),de(_e);P=O.slice(W,W+6).map(_e=>{const K=Rs(_e,u,null,t,cn(_e,G));return K.name=_e,K.scale.setScalar(2.3),K});const J=xa(k,G);D.querySelector("div").textContent=O.length+" 位居民　"+(J?k.join(" × ")+" · "+J.rank:"轻触星灵，听听它的心事"),H.textContent=P.length?P.map(_e=>_e.name).join("　"):"在两场梦里结识同一位伙伴，积累 5 ♥ 后入住",U.hidden=O.length<=6,E.hidden=!P.length,eo(D)}ve();const Te=z_({ui:D,note:H,world:u,make:g,orb:m,glow:t,dispose:de,ping:r,pets:()=>P,routeWeek:f}),ne=B_({world:u,cam:d,ui:D,room:i,keys:a,joy:l,reset:c,garden:Te,sun:h,stars:M,still:s,terrain:T,rim:_,woods:b,moon:w,make:g,note:H}),ue=O_({ui:D,garden:Te,world:u,names:O,ping:r,reset:c,still:s,note:H});U.onclick=()=>{W=W+6>=O.length?0:W+6,ve()},E.onclick=()=>{$=performance.now()+6500,r(784),H.textContent=P.map(J=>J.name).join("、")+"围在月泉边分享星果。",eo(H),Te.feast()},N.onclick=()=>{o(),zu()},R.onclick=o;const me=new Xl,j=new Z;function oe(J){return me.setFromCamera(new Ve(J.clientX/innerWidth*2-1,1-J.clientY/innerHeight*2),d),me}return{start(J){var _e;Te.walking||(_e=Te.drag)==null||_e.start(oe(J),Te.inside)},move(J,_e,K,Q){var Se;Te.walking?ne.look(_e,K):Q>=6&&((Se=Te.move)==null||Se.call(Te,oe(J)))},finish(J){var _e;(_e=Te.drag)==null||_e.finish(J)},tap(J){if(me.setFromCamera(new Ve(J.clientX/innerWidth*2-1,1-J.clientY/innerHeight*2),d),Te.editing&&Te.inside<0)return Te.tap(me);const _e=me.intersectObjects(P,!0)[0];if(!_e)return ue.tap(me)||Te.tap(me);let K=_e.object;for(;K.parent!==u;)K=K.parent;K.userData.happy=performance.now()+2e3,r(660);const Q=P.find(be=>be!==K),Se=Q&&xa([K.name,Q.name],G);H.textContent=Se!=null&&Se.count?K.name+"「和"+Q.name+"一起走过 "+Se.count+" 场梦了。下次去"+Se.site+"吧！」":K.name+"「"+cn(K.name,G).voice+"」",eo(H),(Te.inside>=0||Te.walking)&&(H.textContent=Mt(K.name)+" · "+ne.activity(P.indexOf(K),performance.now())),Q&&(Q.userData.happy=performance.now()+1500)},frame(J){ue.update(),ue.active||Te.update(J,J<$),ne.frame(J);const _e=s?0:J*.001;S.position.y=.64+.08*Math.sin(_e*2),S.scale.setScalar(J<$?1.8:1),M.rotation.y=_e*.035,P.forEach((K,Q)=>{const Se=J<$&&Te.inside<0,be=J<K.userData.happy,Re=Q*6.283/P.length+1.57+_e*.36,ae=(_e+Q*.28)%24,Oe=ae>18&&!Se,Ce=ae>11&&!Oe&&!Se,De=Oe?(Q%2?2:-2)+(Math.floor(Q/2)-1)*.55:Ce?Q%2?.57:-.57:Math.sin(Re)*(Se?1.28:2.32),Ie=Oe?-.72+Math.floor(Q/2)*.44:Ce?1.7-Math.floor(Q/2)*1.48:Math.cos(Re)*(Se?1.28:2),ge=(Oe?.42:1.02)+(be?.65:0)+Math.sin(_e*(Ce?6:2)+Q)*.12,re=!Se&&(ue.target(K.name,J)||ne.routine(Q,J)||Te.target(J,Q));K.scale.setScalar(Te.inside>=0?1.57:2.3),re&&Te.inside>=0&&(re[0]=ys.clamp(re[0],-2.6,2.6),re[2]=ys.clamp(re[2],-2.6,2.6)),K.position.lerp(re?j.set(re[0],re[1]+(be?.65:0)+Math.sin(_e*2)*.08,re[2]):j.set(De,ge,Ie),s||!K.userData.ready?1:.055),K.userData.ready=!0,K.rotation.y=Ce||Se?-Math.sign(De)*1.12:Math.sin(Re)*.36,re&&(K.rotation.y=Q%2?-1:1),K.rotation.z=(re?re[1]<1:Oe)?1.02:Math.sin(_e*3+Q)*.13}),e.render(u,d)},dispose(){ue.dispose(),ne.dispose(),de(u),D.remove()}}}function H_(i,e,t,n){const s=document.createElement("div");s.id="quest",s.innerHTML='<div class="chapter"></div><button id="journey"></button><div id="choice" hidden><button>Keep</button><button>Release</button></div><div id="reply" role="status"></div>',i.append(s);const[r,o,a,l]=s.children,c=document.createElement("div");c.id="seal";const f=document.createElement("div");c.append(f);for(const m of e.symbols){const p=document.createElement("button");p.textContent=m,p.onclick=()=>{e.rune(m,t),v()},c.append(p)}const u=document.createElement("button");u.id="cast",u.onclick=()=>{n(),e.cast(t),v()},l.before(c,u);const d=(m,p)=>{p=Mt(p),m.textContent!==p&&(m.textContent=p)},h=document.createElement("div");h.id="conversation",h.setAttribute("role","dialog"),i.append(h),h.hidden=!0;let g=null;const v=()=>{var w,M,b;const m=e.talk.current;if(m!==g&&(g=m,h.hidden=!m,i.classList.toggle("talking",!!m),h.replaceChildren(),m)){n(),e.stop();const S=document.createElement("strong"),x=document.createElement("p");S.textContent="✧　"+m.name+(m.rank?"　"+m.rank:""),x.textContent=m.line,h.append(S,x),m.options.forEach(([T],D)=>{const E=document.createElement("button");E.textContent=T,E.onclick=()=>{e.talk.current===m&&(t(620+D*100),e.talk.choose(D),v())},h.append(E)}),eo(h),h.scrollTop=0,h.querySelector("button").focus({preventScroll:!0})}if(m)return;const p=e.step;d(r,"✧ "+e.title+"　"+Math.min(e.index+1,e.steps.length)+" / "+e.steps.length);const _=e.talk.partner;if(u.hidden=!_||!p||e.nearby&&!e.locked||!e.locked&&e.guide,u.hidden||d(u,e.talk.pair?"♢ "+e.talk.pair.names.join(" × ")+" · "+(e.talk.pair.count>=3?"三术合一":e.talk.pair.name):"✧ "+e.talk.visitor+" · "+(e.locked?((w=_.form)==null?void 0:w.id)==="moon"?"月读解印":"点亮一纹":((M=_.form)==null?void 0:M.id)==="wind"?"乘风追踪":((b=_.form)==null?void 0:b.id)==="bloom"?"花域寻踪":"星术引路")),c.hidden=!e.locked,e.locked&&d(f,"Tap in order　"+e.code.map((S,x)=>x<e.progress?"✓":S).join("  ")),o.hidden=!p||e.locked,a.hidden=!!p||!!e.answer,p){const S=p.prompt;d(o,e.nearby?"✦ "+S+" · Act":e.guide?"Stop · "+S:"Go to "+p.label+"　"+e.distance),o.classList.toggle("ready",e.nearby)}d(l,e.message||(!p&&!e.answer?"Where should the starlight go?":"")),s.hidden=!!e.answer&&!e.message};return o.onclick=()=>{n(),e.act(t),v()},a.children[0].onclick=()=>{e.finish("keep",t),v()},a.children[1].onclick=()=>{e.finish("release",t),v()},{update:v,activate:()=>{o.hidden||o.click()}}}const V_=/小魔女|魔法师|巫师|女巫|星术师|王子|公主|女王|国王|小精灵|精灵|旅人|探险家|水手|妈妈|爸爸|奶奶|爷爷|朋友|同学|姐姐|妹妹|哥哥|弟弟|陌生人|小女孩|小男孩|老师|外婆|外公|伙伴|小孩|孩子/g,W_=/[黑白橙橘金灰]?(?:色的?|小)?(?:狐狸|猫咪|猫(?!头鹰)|狗狗|狗|兔子|兔)/g,X_=/猫头鹰|夜枭|白鹿|小鹿|梅花鹿|鹿|鲸鱼|鲸|海豚/g,q_=/跳舞|起舞|旋转|挥手|招手|奔跑|跑步|追赶|追逐|逃跑|跳跃|蹦跳|跳起来|鞠躬|低头|哭泣|哭了|睡着|睡觉|打盹|躲藏|带路|跟随|点头|唱歌|飞翔|飞舞|飞行|飞起来/g,Y_=/(?:没有|并没有|并未|并不|不会|没|别|不再|从未|不是|不想|不敢|无法|不能|不)(?:一只|一个|在|再|任何|看到|看见|正在|了|地)*$/,ml=i=>{var e;return((e=i.match(/猫头鹰|狐狸|猫|狗|兔|鹿|鲸|海豚/))==null?void 0:e[0])||i};function K_(i){var v,m;const e=i.replace(/(?:没有|没|并无|不存在|未曾)(?:看见|看到|遇到|遇见|出现)?(?:一只|一个|任何|了)?(?:猫头鹰|白鹿|小鹿|鹿|白狐狸|狐狸|小猫|猫|狗|兔子|鲸鱼|灯塔|城堡|木屋|神社|下雨|下雪|妈妈|爸爸|妹妹|哥哥)/g,""),t=[...new Set(e.match(V_)||[])].slice(0,4),n=[...new Set(e.match(W_)||[])].slice(0,3),s=[...t,...n,...e.match(X_)||[]].sort((p,_)=>_.length-p.length),r=new RegExp([...s,"我们","我","她","他","它"].join("|"),"g"),o=new Map;let a=[],l,c;for(const p of e.split(/[，。！？、；,!?\n]|然后|接着|后来|最后|随后/)){const _=[...p.matchAll(r),...p.matchAll(q_)].sort((M,b)=>M.index-b.index);let w=-1;for(const M of _){const b=M[0],S=p.slice(0,M.index);if(!Y_.test(S))if(s.includes(b)||/^(我|我们|他|她|它)$/.test(b)){let x=b;if(b==="它"&&(x=c),(b==="他"||b==="她")&&(x=l),t.includes(x)?l=x:s.includes(x)&&(c=x),b==="我们"){a=t;continue}if(!x)continue;a=w>=0&&/^(和|与|跟|还有)$/.test(p.slice(w,M.index))?[...a,x]:[x],w=M.index+b.length}else for(const x of a){if(x==="我")continue;const T=ml(x);o.has(T)||o.set(T,[]),o.get(T).push(b)}}}const f=/丢失|遗失|弄丢|丢了|找不到|寻找|找回|搜寻|藏着|藏起/.test(e),u=/迷路|受伤|走散|被困|害怕|哭泣|救出|救了|救下/.test(e),d=(v=e.match(/钥匙|项链|花束|戒指|贝壳|羽毛|信封|[一封]信(?!号)|宝石|星星|月亮|灯笼|提灯|愿灯|水晶|铃铛|蝴蝶|花瓣/))==null?void 0:v[0],h=d!=null&&d.endsWith("信")?"信笺":d||(u?"暖光":"星砂"),g=(m=e.match(/(?:交给|还给|送给|递给|送到|给了)(?:了)?([^，。！？]{1,12})/))==null?void 0:m[1];return{text:e,people:t,animals:n,actions:o,action:p=>{var _;return((_=o.get(ml(p)))==null?void 0:_.join(" "))||""},lost:f,rescue:u,item:h,gift:d,recipient:g}}const pa={星角鹿:/白鹿|小鹿|鹿/,月光猫头鹰:/猫头鹰|夜枭/,星鲸:/鲸鱼|鲸|海豚|鱼/,朱砂鸟居:/神社|鸟居|古寺|寺庙|樱花/,引航灯塔:/灯塔|海岸|海边|海岛|航海/,松林小屋:/木屋|雪夜|雪村|小屋|山村|风车/,星塔:/城堡|宫殿|塔楼|城市|小镇/,愿灯:/提灯|灯笼|愿灯|一盏/,星瓶:/星瓶|花瓶|魔法瓶/};function Z_(i,e,t){var v,m;const{text:n,item:s,lost:r,rescue:o,recipient:a}=i,l=[],c=[],f=new Set;for(const p of e){const{name:_}=p;if(f.has(_))continue;f.add(_);const w=n.search(pa[_]||_);if(w<0)continue;const M=/鸟居|灯塔|小屋|星塔|愿灯|星瓶/.test(_),b=_==="松林小屋"?((v=n.match(/小屋|木屋|风车/))==null?void 0:v[0])||"木屋":_==="引航灯塔"?"灯塔":_==="朱砂鸟居"?n.includes("神社")?"神社":"鸟居":pa[_]?n.match(pa[_])[0]:_,S=i.action(_),x=M?/灯|塔/.test(_)?"点亮":b==="风车"?"转动":/小屋/.test(_)?"敲门":"唤醒":o?"安抚":/睡/.test(S)?"轻唤":/跳舞|起舞/.test(S)?"共舞":/挥手|招手/.test(S)?"挥手":"结伴",T={at:w,target:p,label:b,verb:x,kind:M?"place":"meet"};(M?c:l).push(T)}l.sort((p,_)=>p.at-_.at),c.sort((p,_)=>p.at-_.at);const u=a&&l.find(p=>a.includes(p.label)||a.includes(ml(p.label))),d=l.filter(p=>p!==u).slice(0,2),h={kind:"collect",label:s,verb:r?"找回":"拾取",at:i.gift?n.indexOf(i.gift):1/0};if(d.push(h),c.length&&d.push(...c.slice(0,2)),d.sort((p,_)=>p.at-_.at),o&&c.length&&l.length&&!u){const p=c[c.length-1],_=d.indexOf(p);_>=0&&d.splice(_,1),d.push({...p,verb:"护送至"})}u?d.push({...u,kind:"give",verb:"交给"}):r&&l.length&&!o&&d.push({...l[0],kind:"give",verb:"归还"}),(d.length===1||s==="钥匙"||t||/穿过|追逐|带路|跟着|逃离/.test(n))&&d.splice(d.at(-1).kind==="give"?d.length-1:d.length,0,{kind:"cross",label:t?"云上星环":"回声之门",verb:s==="钥匙"?"解锁":"穿过"});const g=u?s+"的归途":o?"迷途相遇":r?"失落的"+s:t?"逐风之旅":c.length?c[0].label+"之约":l.length?l[0].label+"的邀请":"拾光之旅";for(const p of d){const{verb:_,label:w}=p;p.prompt={归还:"把"+s+"还给"+w,共舞:"与"+w+"共舞",结伴:"邀请"+w+"同行",挥手:"向"+w+"挥手",敲门:"敲响"+w+"的门",护送至:"护送"+((m=l[0])==null?void 0:m.label)+"到"+w}[_]||_+w}return{title:g,steps:d}}function J_(i,e,t){var O,W;const{text:n,item:s}=e,o=((O=t.find(P=>P.kind==="place"))==null?void 0:O.label)||(/海|鲸/.test(n)?"潮汐深处":/森林|树/.test(n)?"林间":"夜空"),[a,l,c]=/雪|冬/.test(n)?["雪中火种","积雪下面，有一团火一直没有熄灭。","❄"]:/海|船|鲸/.test(n)?["潮汐贝壳","退潮的时候，有只贝壳叫了你的名字。","≈"]:/花|神社|鹿/.test(n)?["月下花种","有一颗种子只在月光下发芽。","❀"]:["迷途星核","有颗星星一直找不到回家的路。","✦"],f=((W=t.find(P=>P.kind==="meet"||P.kind==="give"))==null?void 0:W.label)||"守梦人";function u(P){return/狐/.test(P)?"嘘，听听我尾巴上的铃声。":/鹿/.test(P)?"我角上的光，能照见藏起来的路。":/猫头鹰/.test(P)?"咕，我在树梢看见了另一条路。":/猫/.test(P)?"喵，月亮把秘密藏在了爪印里。":/狗/.test(P)?"汪！我闻到一条熟悉的小路。":/兔/.test(P)?"我的耳朵听见了地下的回声。":/鲸/.test(P)?"跟着我的歌声，别怕深水。":/奶奶|外婆|妈妈/.test(P)?"慢些走，我还记得你小时候的愿望。":/妹妹|弟弟/.test(P)?"你终于来了！我想给你看个秘密。":"我在"+o+"等你很久了。"}const d=e.rescue?"我一路走到这里，却找不到回去的路。":e.lost?"我知道"+s+"掉在哪里了。":/伤心|难过|孤独|哭/.test(n)?"你不用一个人走完这段路。":"你也听见那阵回声了吗？",h=t.find(P=>["meet","give"].includes(P.kind))||t[0],g=[],v=new Set,m=Gu(i),p=m?xa(pr()):null,_=t.filter(P=>P.kind==="meet"||P.kind==="give").map(P=>P.label).find(P=>{var $;return($=Do(i,P))==null?void 0:$.memories.some(de=>de.id!==i.id)}),w=m||_,M=w&&Do(i,w),b=M==null?void 0:M.memories.find(P=>P.id!==i.id),S=m?M??cn(m):null,x=S==null?void 0:S.form,T=m&&b;function D(P,$){const de=Do(i,P);return de?de.line+" "+$:$}let E="direct",N=null;function U(P,$,de){const ve=cn(P);N={name:P,line:$,options:de,rank:i.id==="SKY"||P==="守梦人"?"":ve.rank+" ♥ "+ve.score}}function R(P,$){const de=P.label;if(P===h)U(f,D(f,u(f)+d),[["一起继续走",$],["问起另一条路",()=>{U(f,l+" 如果绕道去找它，你愿意吗？",[["去找"+a,()=>{E="detour",t.splice(t.indexOf(P)+1,0,{kind:"secret",label:a,verb:"探查",prompt:"探查"+a}),$()}],["先完成约定",$]])}]]),b&&N.options.push([T?"✦ 与"+w+"缔结星契":"✧ 追寻"+w+"的旧梦",()=>{U(w,M.line+" 那场梦留下了一盏灯。我们把它带来吧。",[["接起两场梦",()=>{E=T?"pact":"memory",t.splice(t.indexOf(P)+1,0,{kind:"beacon",label:"旧梦之灯",prompt:"唤回《"+b.title+"》",memory:!0}),$()}],["留在此刻",$]])}]),x&&N.options.push(["✦ "+w+" · "+x.site,()=>{t.splice(t.indexOf(P)+1,0,{kind:"beacon",trial:!0,label:x.site,prompt:"与"+w+"探查"+x.site}),$()}]),p!=null&&p.count&&N.options.push(["♢ 双人秘境 · "+p.site,()=>{t.splice(t.indexOf(P)+1,0,{kind:"beacon",duo:!0,label:p.site,prompt:p.action}),$()}]);else if(P.duo)U(m,p.line,[["听听"+p.names[1]+"的想法",()=>U(p.names[1],p.reply,[[p.action,()=>{E="duet",$()}],["留待下次",$]])]]);else if(P.trial){const ve=()=>U(w,S.voice+" 《"+b.title+"》的光落在这里。"+x.story,[[x.answers[0],()=>{E="trial",$()}],[x.answers[1],()=>U(w,"光慢慢暗了下去。要不要再试一次？",[["再试一次",ve],["让它安睡",$]])]]);ve()}else if(P.memory)U(w,(b.gift?"你送的"+b.gift:"那束星光")+"还在。要把它带到下一场梦吗？",[["一起守护它",$],["把光送回过去",()=>{E=T?"homecoming":"echo",$()}]]);else if(P.kind==="secret")U(f,"它在你手心里发亮。你想把这点光留给谁？",[["送给"+f,()=>{E="bond",Js(i,f,"gift",a),$()}],["让它照亮"+o,()=>{E="beacon",t.splice(t.indexOf(P)+1,0,{kind:"beacon",label:"许愿台",prompt:"在许愿台点灯"}),$()}]]);else if(P.kind==="meet"||P.kind==="give"){const ve=P.kind==="give";U(de,ve?"这是给我的"+s+"吗？我还以为再也见不到它了。":u(de)+"要我陪你走一段吗？",[[ve?"把它交给你":"请跟我来",$],["说起"+f,()=>U(de,(E==="bond"?"我认得那束光。":"原来你们遇见了。")+"我会在这里留一盏灯。",[["点亮约定之灯",()=>{t.splice(t.indexOf(P)+1,0,{kind:"beacon",label:"约定之灯",prompt:"点亮约定之灯"}),$()}]])]])}else $()}function H(P,$){N||U(P,D(P,u(P)),[["下一步去哪儿？",()=>U(P,$?"去找"+$.label+"吧。青色星芒会指路。":"你的故事已经走到尽头，下次也许会不同。",[["谢谢你",()=>{}]])],["晚点见",()=>{}]])}function G(P){const $=N==null?void 0:N.options[P];if(!$)return;const de=Vu(N.name);Js(i,de,"choice",$[0]),N.main&&v.add(de),N.main&&g.push(N.name+" · "+$[0]),N=null,$[1]()}function k(P){if(E==="duet")return{named:p.ends[P?0:1],ending:p.names.join("和")+"在"+p.site+"一同"+p.action+"。"+(P?"你把这段回忆带回了伙伴家园。":"它化作星光，为后来的人指路。"),choices:g.slice()};if(E==="trial")return{named:(S.master?"星耀 · ":"")+x.ending[P?0:1],ending:w+"与你唤醒了"+x.site+"。"+x.result[P?0:1]+(S.master?" 从此，两场梦之间多了一扇只有你们能打开的星门。":""),choices:g.slice()};if(b&&["memory","pact","homecoming","echo"].includes(E))return{named:{memory:["昨日来信","隔梦相望"],echo:["回声邮局","逆流的星"],pact:["双梦守望者","并翼星河"],homecoming:["归途灯塔","穿梦信使"]}[E][P?0:1],ending:w+(["homecoming","echo"].includes(E)?"把灯送回了《"+b.title+"》。":"把《"+b.title+"》的灯带到了这里。")+(P?"两场梦在瓶中相连。":"天上多了一道星桥。"),choices:g.slice(),source:b.id};const $=E==="bond"?P?"掌心的约定":"两颗同行星":E==="beacon"?P?"不灭的灯":"星河归途":P?"瓶底留光":"夜空来信",de=E==="bond"?f+"收下了"+a+"，"+(P?"把一半光藏进了你的口袋。":"你们的影子化作并肩的双星。"):E==="beacon"?o+(P?"从此有了一盏永不熄灭的灯。":"亮起了一条通向银河的小路。"):f+(P?"在瓶底留下一枚印记。":"抬头看着光点飞回星空。");return{named:$,ending:de,choices:g.slice()}}return{visitor:m,pair:p,partner:S,complete(P){var de;const $=[];if(m&&v.add(m),p){v.add(p.names[1]);const ve=Hu(p,i);$.push(ve?"双人同行 "+ve+" 场 · "+p.site:"小队羁绊未保存")}for(const ve of v){if(ve==="守梦人"||i.id==="SKY")continue;if(!Js(i,ve,"finish",P.named)){$.push("羁绊未保存");continue}const Te=cn(ve);$.push(ve+" ♥ "+Te.score+(Te.unlocked?ve===m||ve===(p==null?void 0:p.names[1])?" · "+Te.stage+(((de=Te.form)==null?void 0:de.name)||""):" · 可邀请同行":""))}return $.join("　")},get current(){return N},get branch(){return E},sign:c,begin(P,$){R(P,$),N&&P!==h&&["give","meet"].includes(P.kind)&&(N.line=D(N.name,N.line)),N&&(N.main=!0)},chat:H,choose(P){const $=N==null?void 0:N.main;G(P),$&&N&&(N.main=!0)},ending:k}}const qs=Math.PI*2;function $_({d:i,story:e,art:t,scene:n,group:s,put:r,shape:o,glow:a,sparks:l,heights:c,flying:f,gold:u,white:d,burst:h}){const{title:g,steps:v}=Z_(e,t.targets,f),m=J_(i,e,v),p=m.visitor?Rs(m.visitor,n,t,a,m.partner):null,_=m.pair,w=_==null?void 0:_.names[1],M=w&&cn(w),b=w&&Rs(w,n,t,a,M),S=(te,he)=>{var X,q,Y;return((q=(X=m.partner)==null?void 0:X.form)==null?void 0:q.id)===te||((Y=M==null?void 0:M.form)==null?void 0:Y.id)===te||(_==null?void 0:_.index)===he||(_==null?void 0:_.count)>=3},x=S("wind",0),T=S("moon",1),D=S("bloom",2);let E=null;function N(te){if(!(!p||!B()||m.current)){if(E=B(),Js(i,m.visitor,"skill",!0),w&&Js(i,w,"skill",!0),te(880),Pe){const he=T?ze.length:1;for(let X=0;X<he&&Pe;X++)Ze(ze[He],te);return}ge=!Re,Oe=_?_.names.join(" × ")+" · "+_.name+" · "+(_.count>=3?"三术合一":_.power):m.visitor+"「"+m.partner.voice+"」",Ce=De+2300}}const U=new Ct({color:8911615}),R=s(n),H=s(n),G=s(n),k=(te,he,X,q)=>r(te,new ht(new At(he,X,6,40),q)),O=new vt(1),W=new sn,{item:P}=e;if(P==="钥匙"){k(R,.16,.037,u).position.y=.2,o(R,W,u,0,-.16,0,.052,.46,.052);for(const te of[-.34,-.21])o(R,W,u,.078,te,0,.15,.044,.052);R.rotation.z=-.54}else if(/信/.test(P)){o(R,W,d,0,0,0,.65,.4,.06);for(const te of[-1,1])o(R,W,u,te*.152,.082,.04,.364,.019,.014).rotation.z=te*.58;o(R,O,U,0,0,.06,.091)}else if(/星|光|砂/.test(P))for(let te=0;te<5;te++){const he=qs*te/5;o(R,O,u,.149*Math.sin(he),.149*Math.cos(he),0,.14,.24,.116).rotation.z=-he}else if(/花|蝶|贝壳|羽毛/.test(P)){const te=new Ct({color:16759271});for(let he=0;he<7;he++){const X=qs*he/7;o(R,O,te,.15*Math.sin(X),.15*Math.cos(X),0,.109,.192,.074).rotation.z=-X}o(R,O,u,0,0,.07,.133)}else k(R,.31,.019,u),o(R,O,U,0,0,0,.18,.28,.18);a(R,5372666,1.83,0,.94),k(H,1.46,.037,U),k(H,1.56,.018,u);for(let te=0;te<10;te++){const he=qs*te/10;o(H,O,d,Math.sin(he)*1.51,Math.cos(he)*1.51,0,.064,.143,.064).rotation.z=-he}const $=o(G,O,U,0,.35,0,.12,.24,.12);a(G,6160375,1.4,.35,.91),k(G,.42,.017,U).rotation.x=Math.PI/2;let de=123;for(const te of i.id+i.text)de=Math.imul(de,31)+te.codePointAt(0)>>>0;const ve=()=>(de=Math.imul(de,1664525)+1013904223>>>0)/4294967296,Te=l(n,165,2.25,4.5,10027007,.14,ve);Te.visible=!1;const ne=ve()>.5?1:-1;R.position.set(ne*(1.1+ve()*1.45),0,-3-ve()*5),H.position.set(-ne*(1.3+ve()*1.3),0,-8-ve()*4),H.rotation.y=ne*.22;const ue=(te,he)=>f?he:c(te.x,te.z)+1.42,me=ue(R.position,6+ve()*3);H.position.y=ue(H.position,8+ve()*4);const j=s(n),oe=s(j),J=new Ct({color:16750543});for(let te=0;te<8;te++){const he=te*qs/8;o(oe,O,te%2?J:u,.27*Math.sin(he),.27*Math.cos(he),0,.125,.29,.093).rotation.z=-he}a(oe,16751324,2.5,0,.89);const _e=s(j);k(_e,.39,.024,u),o(_e,O,d,0,0,0,.22,.46,.22),a(_e,16764528,3,0,.93);const K=new Z,Q=new Z,Se=new Z;let be=0,Re=!1,ae="",Oe="",Ce=0,De=0,Ie,ge=!1,re=0;const Ae=new Z,B=()=>v[be],Xe=["☾","✦","❀"],ze=Array.from({length:3},()=>Xe[Math.floor(ve()*3)]);let He=0,Pe=!1;const Je=s(H);k(Je,.62,.043,u),o(Je,new Ht(.174,20,12),u,0,.12,0,1),o(Je,W,u,0,-.11,0,.16,.41,.13),Je.visible=P==="钥匙";function Ze(te,he){if(!(!Pe||!Re)){if(te!==ze[He]){if(D&&E===B()){Oe="花冠护住了已点亮的星纹",Ce=De+1800,he(440);return}He=0,Oe="星纹熄灭了，按顺序再试一次",Ce=De+1600,he(262);return}He++,he(540+He*112),Oe="",Ce=0,He===ze.length&&(Pe=!1,Je.visible=!1,je(he))}}function je(te){const he=B();if(!(!he||m.current)){if(!Re){ge=!ge;return}if(ge=!1,he.kind==="cross"&&P==="钥匙"&&He<ze.length){Pe=!0,Oe="",Ce=0;return}m.begin(he,()=>I(he,te))}}function I(te,he){const X=te.target;X&&(X.reaction=De+2250),te.kind==="meet"?(Ie&&Ie!==X&&(Ie.arrived=Ae.clone()),Ie=X,Ae.copy(X.p.position),Oe=te.verb==="安抚"?te.label+"放松下来，跟上了你":te.label+"回应了你，与你同行"):te.kind==="secret"?(Oe=m.branch==="bond"?"伙伴接住了光，身边亮起一圈星尘。":"远处浮现了一座许愿台。",Ie&&m.branch==="bond"&&a(Ie.p,16751057,2.8,1,.85)):te.kind==="beacon"?(Oe="暖光穿过了整片夜空。",a(n,16758872,8,0,.9).position.copy(K)):te.kind==="give"?(Oe=te.label+"接过了"+P+"，向你点头",Ie===X&&(Ie=null)):te.kind==="collect"?Oe="你拾起了"+P:te.kind==="cross"?Oe="门后传来你自己的回声":(Oe=te.verb==="护送至"?"暖光照亮了归途，伙伴平安到家了":te.label+"亮起了引路的光",te.verb==="护送至"&&Ie&&(Ie.arrived=K.clone(),Ie.arrived.z+=1.45,Ie=null)),h(K,De),he(550+be*82),Ce=De+2100,Re=!1,be++,j.visible=G.visible=R.visible=H.visible=!1}function A(te,he){if(ae||B())return;ae=te==="keep"?"收藏":"放飞";const X={title:g,answer:ae,...m.ending(te==="keep"),route:v.map(ye=>ye.prompt)},{ending:q}=X;function Y(ye){const L=ye.endings||[ye.adventure].filter(Boolean);ye.endings=[X,...L.filter(se=>(se.named||se.answer)!==X.named)],ye.adventure=X}Y(i);let fe=!1;try{const ye="dream.v1."+i.id,L=localStorage.getItem(ye);if(L){const se=JSON.parse(L);se.text===i.text&&(Y(se),i.endings=se.endings,localStorage.setItem(ye,JSON.stringify(se)),fe=!0)}}catch{}Oe=[_a(i,"end"),q+(fe?" 已写入档案 ":"")+m.complete(X)].filter(Boolean).join("　"),Ce=De+6500,re=De,he(1174),Te.position.copy(Q),Te.position.y-=1.3,Te.visible=!0}function le(te,he,X,q){De=X,b==null||b(he,q,te,!!B()&&E===B(),K,-1),p==null||p(he,q,te,!!B()&&E===B(),K),Q.copy(he);const Y=B();for(const ee of t.targets)if(ee.arrived){const{x:xe,z:Ee}=ee.arrived;ee.p.position.set(xe,c(xe,Ee),Ee),ee.p.rotation.y=.12*Math.sin(te)}if(Ie&&(Y==null?void 0:Y.kind)==="give"&&Y.target===Ie&&(Ie.arrived=Ae.clone(),Ie=null),Ie){const ee=innerWidth<600,xe=ee?.75:1.1,Ee=ee?3.6:2.4,Be=Se.set(he.x-xe*Math.cos(q)-Ee*Math.sin(q),0,he.z+xe*Math.sin(q)-Ee*Math.cos(q)),pe=te>0,ke=pe?Math.min(1,(X-(Ie.last||X))*.004):1;Ie.last=X,Ae.lerp(Be,ke);const Ge=Ie.p,Ne=/鲸|猫头鹰/.test(Ie.name);Ge.position.set(Ae.x,(f?he.y-(Ne?-.32:1.08):c(Ae.x,Ae.z)+(Ne?2.24:0))+(pe?.08*Math.abs(Math.sin(te*6)):0),Ae.z),Ge.rotation.y=q+.34*Math.sin(te*2),Ne&&/鲸/.test(Ie.name)&&Ge.scale.setScalar(.37)}if(Te.visible){const ee=(X-re)/4400;Te.rotation.y=te*.85,Te.material.opacity=Math.max(0,1-ee),ae==="放飞"&&te?Te.position.y=Q.y-1.3+5*ee:Te.scale.setScalar(1-.68*Math.min(ee,1)),ee>=1&&(Te.visible=!1)}if(G.visible=!!Y,R.visible=(Y==null?void 0:Y.kind)==="collect",H.visible=(Y==null?void 0:Y.kind)==="cross",j.visible=(Y==null?void 0:Y.kind)==="secret"||(Y==null?void 0:Y.kind)==="beacon",!Y)return;if(j.visible){const ee=Y.kind==="secret";oe.visible=ee,_e.visible=!ee,j.position.set(ee?-ne*4:ne*5,0,ee?6:-5),j.position.y=ue(j.position,ee?7:5)+.13*Math.sin(te*2),j.rotation.y=Math.atan2(he.x-j.position.x,he.z-j.position.z),oe.rotation.z=te*.55,K.copy(j.position)}else if(R.visible)R.position.y=me+.15*Math.sin(te*1.8),R.rotation.y=.76*Math.sin(te),K.copy(R.position);else if(H.visible)K.copy(H.position);else{const ee=Y.target;K.copy(ee.p.position),Y.kind==="place"?(K.y=ue(K,4.8),/星塔|灯塔|小屋/.test(ee.name)&&(K.z+=2.3)):/鲸|猫头鹰/.test(ee.name)||(K.y+=1.25)}G.position.copy(K),G.position.y+=Y.kind==="cross"?1.86:R.visible?.66:.95,$.position.y=.35+.11*Math.sin(te*3),G.rotation.y=te;const fe=K.x-he.x,ye=K.z-he.z,L=Math.hypot(fe,ye,f?K.y-he.y:0);Re=L<ce.stopDistance+.46,H.visible&&P==="钥匙"&&(H.rotation.y=Math.atan2(-fe,-ye)),Re?ge=!1:Pe=!1;const se=Math.atan2(fe,-ye)+q,F="↑↗→↘↓↙←↖"[(Math.round(se*8/qs)%8+8)%8];ce.distance=F+" "+Math.ceil(L)+" m"}const ce={talk:m,frameSpeaker(te){var ye,L;G.visible=!1;const he=(ye=m.current)==null?void 0:ye.name,X=t.targets.find(se=>se.name===he)||((L=v.find(se=>se.label===he))==null?void 0:L.target);if(!X)return;const q=X.p.position.clone();q.y+=X.spirit||/猫头鹰|鲸/.test(X.name)?0:/鹿/.test(X.name)?1.35:/猫|狗|兔|狐/.test(X.name)?1.05:1.35;const Y=X.spirit?1.15:/鲸/.test(X.name)?6:te.aspect<.7?2.9:2.45,fe=/鲸/.test(X.name)?new Z().subVectors(te.position,q):new Z(0,0,1).applyQuaternion(X.p.quaternion);fe.y=0,fe.lengthSq()<.001&&(fe.z=1),fe.setLength(Y),te.position.copy(q).add(fe),te.position.y+=.24,q.y-=Y*.13,te.lookAt(q)},cast:N,get boost(){return ge&&E===B()?x?(_==null?void 0:_.index)===0||(_==null?void 0:_.count)>=3?3:2:1.35:1},get stopDistance(){var te,he;return D&&E===B()&&((te=B())==null?void 0:te.kind)!=="cross"?4:((he=B())==null?void 0:he.kind)==="cross"?P==="钥匙"?3.65:.65:2},title:g,steps:v,code:ze,symbols:Xe,rune:Ze,get locked(){return Pe},get progress(){return He},update:le,act:je,finish:A,get destination(){return ge?K:null},get guide(){return ge},stop(){ge=!1},get nearby(){return Re},get step(){return B()},get index(){return be},get answer(){return ae},get message(){return De<Ce?Oe:""}};return ce}const ma=Math.PI*2;function Q_({scene:i,group:e,shape:t,ball:n,box:s,cone:r,ink:o,gold:a,white:l,heights:c,material:f,lit:u,glow:d,moving:h,rng:g,text:v,art:m,compact:p,batch:_,flying:w}){const M=R=>R.test(v),b=f(8009282),S=f(12987942),x=f(16772561),T=f(2184310),D=(R,H)=>e(i,R,c(R,H),H),E=(R,H,G,k,O,W,P,$)=>t(R,s,H,G,k,O,W,P,$),N=(R,H,G,k,O)=>{const W=new Z(...G),P=new Z(...k),$=P.clone().sub(W),de=W.lerp(P,.5);t(R,new Nt(.64,1,1,7),H,de.x,de.y,de.z,O,$.length(),O).quaternion.setFromUnitVectors(new Z(0,1,0),$.normalize())},U=M(/狐狸|猫咪|小狗|兔子/)?1.65:0;if(M(/鹿/)){const R=D(U,-1.45),H=m.register(R,"星角鹿"),G=f(M(/白鹿|雪鹿/)?16773858:13138759);t(R,n,G,0,.88,0,.34,.38,.61),t(R,n,G,0,1.19,.33,.235,.47,.233).rotation.x=.27;const k=e(R,0,1.57,.46);t(k,n,G,0,0,0,.33,.32,.34),t(k,n,x,0,-.108,.235,.207,.154,.183),t(k,n,o,0,-.066,.402,.076,.048,.04);for(const O of[-1,1]){t(k,n,G,O*.353,.154,0,.091,.205,.081).rotation.z=-O*.86,t(k,n,o,O*.168,.024,.282,.047,.067,.035),t(k,n,l,O*.16,.045,.31,.014);for(const $ of[-.33,.31])N(R,G,[.16*O,.07,$],[.196*O,.88,$],.069),t(R,n,o,O*.16,.066,$,.075,.071,.09);for(let $=0;$<5;$++)t(R,n,l,O*(.25+.056*Math.sin($*.79)),1+$%2*.081,$*.122-.26,.03);const W=[[O*.13,.2,0],[O*.23,.51,-.06],[O*.45,.68,-.1],[O*.52,.88,-.08]];for(let $=1;$<W.length;$++)N(k,a,W[$-1],W[$],.046-$*.006);N(k,a,W[1],[O*.17,.76,-.1],.023),N(k,a,W[2],[O*.36,.93,-.08],.021);const P=t(k,new vt(.048),a,...W[3],1,1.53,1);d(P,16761975,.61,0,.83)}h.push(O=>{R.rotation.y=-.42+.18*Math.sin(O),k.rotation.x=Math.sin(O*.82)*.11+H.energy*.48,k.rotation.z=.09*Math.sin(O*1.44),w&&(R.position.y=4+.2*Math.sin(O))})}if(M(/猫头鹰|夜枭/)){const R=e(i),H=m.register(R,"月光猫头鹰");t(R,n,b,0,0,0,.34,.435,.28),t(R,n,x,0,-.12,.1,.26,.29,.22);for(const G of[-1,1]){t(R,r,b,G*.205,.374,0,.139,.228,.13).rotation.z=-G*.33;for(const[O,W,P]of[[x,.194,.184],[a,.312,.109],[o,.365,.084],[l,.44,.019]])t(R,n,O,G*.14,.119,W,P);const k=e(R,G*.263,.022,0);for(let O=0;O<4;O++)t(k,n,O%2?T:b,G*(.21+O*.037),.04-O*.064,0,.288,.076,.08);h.push(O=>k.rotation.z=G*Math.sin(O*5)*.54)}t(R,r,a,0,.005,.366,.057,.152,.058).rotation.x=-2.93,h.push(G=>R.position.set(1+.58*Math.sin(G*.73),(w?5.6:2.14)+.21*Math.cos(G*1.5)+H.energy,-1.36))}if(M(/神社|鸟居|古寺|寺庙|樱花/)){const R=D(0,-6.8),H=m.register(R,"朱砂鸟居");for(const k of[-1,1]){E(R,S,2*k,2,0,.34,4.9,.35),E(R,o,2*k,.3,0,.44,1,.46),E(R,a,2*k,.82,0,.45,.075,.47),E(R,o,2*k,4.06,0,.69,.18,.6);for(let O=0;O<3;O++){const W=k*(1.34-O*.388);E(R,b,W,3.23,0,.023,.55,.023);const P=t(R,n,S,W,2.92,0,.165,.203,.165);t(R,n,a,W,2.731,0,.096,.041,.096),d(P,16750135,5,0,.89)}}E(R,S,0,3.55,0,5.64,.24,.22),E(R,S,0,4.33,0,6.16,.27,.48),E(R,o,0,4.53,0,6.7,.22,.71),E(R,b,0,3.97,.16,.58,.84,.13),t(R,new vt(.16),a,0,3.96,.26,1,1.55,.5);for(const k of[-1,1])E(R,o,k*3.39,4.62,0,.86,.21,.71).rotation.z=k*.24;const G=d(R,16756313,4,3.25,.25);h.push(k=>G.material.opacity=.19+.07*Math.sin(k)+H.energy*.62)}if(M(/灯塔|海岸|海边|海岛|航海/)){const R=D(4,-9),H=m.register(R,"引航灯塔");t(R,new dr(1),o,0,-.25,0,3,1.12,2.7);for(let W=0;W<6;W++)t(R,new Nt(1-(W+1)*.065,1-W*.065,1,16),W%2?x:S,0,W+1,0,1);t(R,new Nt(1,1,.2,16),T,0,6.55,0,1),t(R,new Nt(.58,.58,1,12),a,0,7.1,0,1),t(R,r,S,0,8,0,1,.95,1);for(let W=0;W<6;W++)E(R,o,.58*Math.sin(W*ma/6),7.1,.58*Math.cos(W*ma/6),.08,1.16,.08);const G=d(R,16767626,6,7,.9),k=e(R,0,7,0),O=t(k,r,new Ct({color:16772513,transparent:!0,opacity:.09,depthWrite:!1,blending:or}),0,0,6,1.5,12,1.5);O.rotation.x=-Math.PI/2,h.push(W=>{k.rotation.y=W*.59,G.material.opacity=.59+.32*Math.cos(W*.59)+H.energy})}if(M(/木屋|雪夜|雪村|小屋|山村|风车/)){const R=D(2.5,-6),H=m.register(R,"松林小屋");E(R,b,0,1,0,3.6,2.55,3);for(const k of[-1,1])E(R,M(/雪/)?x:T,k,2.75,0,2.7,.25,3.65).rotation.z=-k*.62,E(R,a,k*1.08,1.3,1.51,.72,.83,.06),E(R,b,k*1.08,1.3,1.56,.07,.85,.056),E(R,b,k*1.08,1.3,1.56,.74,.07,.056);t(R,new yn(2.53,1.39,4),b,0,2.78,0,1,1,.83).rotation.y=Math.PI/4,E(R,o,0,.74,1.536,.83,1.73,.09),E(R,b,1,3.31,0,.52,1.7,.62);const G=d(R,16758097,3,1.27,.62);if(G.position.z=1.64,h.push(k=>G.material.opacity=.46+.06*Math.sin(k*3)+H.energy),M(/风车/)){const k=e(R,0,3.03,1.96);for(let O=0;O<4;O++){const W=e(k);W.rotation.z=O*ma/4,E(W,b,0,1.31,0,.105,2.62,.1),E(W,x,.25,1.71,0,.44,1.65,.07)}t(k,n,a,0,0,.1,.23),h.push(O=>k.rotation.z=O*.48)}}if(M(/樱花|桃花|枫叶|秋天|落叶/)){const R=M(/枫叶|秋天|落叶/),H=u(R?16750139:16759519),G=Array.from({length:p?120:260},()=>[g()*22-11,g()*9,g()*22-11]),k=_(new fi(.052),H,G.length,(W,P)=>{W.position.set(...G[P]),W.scale.set(.82,1.44,.32),W.rotation.set(0,P*.23,P)}),O=new jt;h.push(W=>{for(let P=0;P<k.count;P++){const[$,de,ve]=G[P];O.position.set($+.58*Math.sin(W+P),(de+9-W*.57%9)%9,ve+.39*Math.cos(P+W)),O.rotation.set(W+P,P,W*.83+P),O.scale.set(.82,1.44,.32),O.updateMatrix(),k.setMatrixAt(P,O.matrix)}k.instanceMatrix.needsUpdate=!0})}}const j_=[{kind:"人物",name:"紫色星月礼裙，宽裙摆收腰",radii:[9,7,5,3,5,4],color:"紫",detail:"星月",finish:"绒毛"},{kind:"人物",name:"青色羽翼斗篷",radii:[8,1,3,6,4,2],color:"青",detail:"羽翼",finish:"金属"},{kind:"人物",name:"粉色荷花裙",radii:[9,7,5,3,5,4],color:"粉",detail:"花瓣",finish:"水晶"},{kind:"人物",name:"银色收腰长袍",radii:[9,7,5,3,5,4],color:"银",detail:"花瓣",finish:"金属"},{kind:"动物",name:"橙色狐狸，圆肚细颈",radii:[9,7,5,3,5,4],color:"橙",detail:"花瓣",finish:"金属"},{kind:"动物",name:"白色猫咪",radii:[9,7,5,3,5,4],color:"白",detail:"花瓣",finish:"金属"},{kind:"动物",name:"金色小狗",radii:[9,7,5,3,5,4],color:"金",detail:"花瓣",finish:"金属"},{kind:"动物",name:"银灰兔子",radii:[9,7,5,3,5,4],color:"银",detail:"花瓣",finish:"绒毛"},{kind:"建筑",name:"蓝色流线尖塔",radii:[9,6,4,3,2,1],color:"蓝",detail:"流苏",finish:"金属"},{kind:"建筑",name:"紫色洋葱圆顶",radii:[9,6,4,3,2,1],color:"紫",detail:"花瓣",finish:"金属"},{kind:"建筑",name:"青色宝塔飞檐",radii:[9,6,4,3,2,1],color:"青",detail:"花瓣",finish:"金属"},{kind:"建筑",name:"红色锥形钟楼",radii:[9,6,4,3,2,1],color:"红",detail:"花瓣",finish:"金属"},{kind:"物件",name:"金色流苏提灯",radii:[9,6,4,3,2,1],color:"金",detail:"流苏",finish:"金属"},{kind:"物件",name:"蓝水晶花瓶",radii:[9,7,5,3,5,4],color:"蓝",detail:"花瓣",finish:"水晶"},{kind:"物件",name:"粉色莲花灯",radii:[4,7,8,7,5,3],color:"粉",detail:"花瓣",finish:"金属"},{kind:"物件",name:"银色魔法瓶",radii:[9,7,5,3,5,4],color:"银",detail:"花瓣",finish:"金属"}];function ev(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Ot;l.morphTargetsRelative=a;let c=0;for(let f=0;f<i.length;++f){const u=i[f];let d=0,h=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const g in u.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(u.attributes[g]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const g in u.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(u.morphAttributes[g]),h++}if(h!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=u.index.count;else if(u.attributes.position!==void 0)g=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,f),c+=g}}if(t){let f=0;const u=[];for(let d=0;d<i.length;++d){const h=i[d].index;for(let g=0;g<h.count;++g)u.push(h.getX(g)+f);f+=i[d].attributes.position.count}l.setIndex(u)}for(const f in r){const u=xf(r[f]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,u)}for(const f in o){const u=o[f][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let d=0;d<u;++d){const h=[];for(let v=0;v<o[f].length;++v)h.push(o[f][v][d]);const g=xf(h);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(g)}}}return l}function xf(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){const f=i[c];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=f.itemSize),t!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=f.normalized),n!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;const u=f.isInterleavedBufferAttribute?xn:f.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*t}const o=new e(r),a=new Nn(o,t,n);let l=0;for(let c=0;c<i.length;++c){const f=i[c];if(f.isInterleavedBufferAttribute){const u=l/t;for(let d=0,h=f.count;d<h;d++)for(let g=0;g<t;g++){const v=f.getComponent(d,g);a.setComponent(d+u,g,v)}}else o.set(f.array,l);l+=f.count*t}return s!==void 0&&(a.gpuType=s),a}const tv=new Float64Array(1);new Int32Array(tv.buffer);const hs=Math.PI*2,nv={金:16759368,银:11782911,白:16774370,蓝:3565252,青:1617071,绿:5815156,紫:10247900,粉:15892648,红:12598352,橙:15429937,黑:2498617,棕:8737331};function fs(i,e,t,n,s,r=0,o=!1){const a=new Ol(i.map((h,g)=>new Ve(h,e*g/(i.length-1)))),l=[],c=[],f=o?32:64,u=o?14:32;a.getPoints(u).forEach(({x:h,y:g},v)=>{for(let m=0;m<f;m++){const p=hs*m/f,_=t*h*(1+s*Math.cos(n*p+r*v/u));l.push(Math.cos(p)*_,g,Math.sin(p)*_);const w=v*f+m,M=v*f+(m+1)%f;v&&c.push(w-f,w,M,M,M-f,w-f)}});const d=new Ot;return d.setAttribute("position",new xt(l,3)),d.setIndex(c),d.computeVertexNormals(),d}function iv({scene:i,group:e,shape:t,put:n,ball:s,ink:r,white:o,gold:a,glow:l,moving:c,rng:f,text:u,heights:d,flying:h,compact:g}){const v=[],m=new un({color:16762999,metalness:.52,roughness:.23,emissive:5580808}),p=(E,N=.44)=>new un({color:E,roughness:N,side:Pn});function _(E,N=null){const U=j_.filter(G=>G.kind===E),R=U[N??Math.floor(f()*U.length)],H=new nt(nv[R.color]).offsetHSL((f()-.5)*.045,0,0);return{...R,color:H,fold:6+Math.floor(f()*8),curve:R.radii.map(G=>G/9*(.91+f()*.18))}}const w=(E,N,U,R=m,H=.012)=>{const G=n(E,new ht(new At(N,H,8,44),R),0,U);return G.rotation.x=Math.PI/2,G};function M(E,N,U,R){const H=new hu(N.map(G=>new Z(...G)));return n(E,new ht(new zl(H,18,U,7),R))}function b(E,N){const U={p:E,name:N,energy:0};return v.push(U),U}function S(E,N){const U=/紫色|紫裙/.test(u)?0:/粉色/.test(u)?2:null,R=_("人物",U),{color:H,curve:G,fold:k}=R,O=/魔女|魔法师|巫师|女巫|星术师/.test(N),W=/公主|王子|国王|女王/.test(N),P=/探险家|旅人|水手/.test(N),$=/精灵/.test(N);O&&H.set(5719725),W&&H.set(12337516),P&&H.set(3437690),$&&H.set(4832412);const de=p(H,R.finish==="金属"?.3:.56),ve=p(/奶奶|爷爷|老人/.test(N)?13222869:3482423),Te=p(16762777),ne=p(16157831),ue=e(E,0,1.5,0),me=b(E,N);if(O){t(ue,s,de,0,.263,-.04,.52,.052,.46),n(ue,new ht(fs([1,.85,.57,.43,.2,.012],.67,.316,8,.04),de),0,.245,-.04).rotation.z=.19,w(ue,.29,.348,m,.027),t(ue,new vt(.071),a,-.13,.916,-.04,1,1.62,1);const K=e(E,.58,.15,.18);t(K,new Nt(.025,.034,1.59,7),m,0,.72,0,1);const Q=t(K,new vt(.13),a,0,1.64,0,1,1.55,1);l(Q,9559807,1.13,0,.82),c.push(Se=>{Q.rotation.y=Se,K.position.y=.19+.06*Math.sin(Se*2)})}else if(W){w(ue,.235,.286,m,.039);for(let K=0;K<9;K++){const Q=K*hs/9;t(ue,new yn(.076,.202,5),m,Math.sin(Q)*.23,.38,Math.cos(Q)*.23,1,K%3?1:1.47,1)}t(ue,new vt(.063),a,0,.352,.281,1,1.44,1)}else if(P)t(ue,s,de,0,.222,0,.42,.044,.39),t(ue,s,de,0,.281,0,.291,.164,.284),w(ue,.288,.301,m,.021),t(E,s,ve,0,.881,-.235,.308,.331,.183);else if($){for(const K of[-1,1])t(ue,s,Te,.294*K,.01,0,.064,.174,.064).rotation.z=-K*.95,t(ue,s,m,.357*K,.1,0,.022);w(ue,.24,.433,a,.012)}const j=[.44,.37,.275,.172,.196,.15].map((K,Q)=>K*(.75+.32*G[Q])),oe=.34+f()*.13;n(E,new ht(fs(j,1.22-oe,1,k,.076,1.8),de),0,oe),w(E,j[0],oe+.01,m,.019),w(E,j[3]+.012,oe+(1.22-oe)*.6,m,.029),t(E,s,Te,0,1.236,0,.093,.13,.092),t(ue,s,Te,0,0,0,.26,.274,.246),t(ue,s,ve,0,.066,-.068,.302,.285,.265);for(let K=-4;K<=4;K++){const Q=K*.285;t(ue,s,ve,.232*Math.sin(Q),.184+.027*Math.sin(K),.218*Math.cos(Q),.077,.108+.03*Math.cos(K),.06).rotation.z=.39}const J=[],_e=[];for(const K of[-1,1]){const Q=K;t(ue,s,ve,Q*.245,.01,.04,.062,.193,.11),t(ue,s,ve,Q*.237,.221,-.086,.118,.118,.118),t(ue,s,m,Q*.25,-.14,.106,.025,.047,.025),_e.push(t(ue,s,r,Q*.103,.001,.226,.035,.05,.023)),t(ue,s,o,Q*.095,.019,.246,.011),t(ue,s,ne,Q*.147,-.062,.196,.042,.019,.013),M(ue,[[.065*Q,.079,.233],[.108*Q,.091,.218],[.144*Q,.078,.199]],.009,ve);const Se=e(E,Q*.173,1.158,0);t(Se,s,de,0,-.061,0,.107,.125,.107),t(Se,s,Te,0,-.279,0,.055,.185,.056),w(Se,.058,-.39,m,.011),t(Se,s,Te,0,-.47,0,.06,.083,.053),t(Se,s,Te,.044,-.455,.029,.03,.048,.026);const be=e(E,Q*.102,.57,0);t(be,s,o,0,-.26,0,.075,.275,.077),t(be,s,de,0,-.504,.034,.094,.072,.139),t(be,s,m,0,-.48,.144,.043,.027,.025),J.push({arm:Se,leg:be,sign:K});for(let Re=0;Re<5;Re++){const ae=Re*hs/5;t(ue,s,Re%2?a:de,Q*.217+Math.cos(ae)*.042,.178+.043*Math.sin(ae),.186,.034,.032,.027)}}M(ue,[[-.039,-.084,.231],[0,-.097,.232],[.039,-.084,.231]],.007,p(11289675)),w(E,.171,1.202),t(E,new vt(.054),a,0,1.12,.202,1,1.4,1);for(let K=0;K<k;K++){const Q=hs*K/k;t(E,new vt(.028),a,Math.sin(Q)*j[0],oe-.024,Math.cos(Q)*j[0],1,1.55,1)}if($||h||R.detail==="羽翼")for(const K of[-1,1])for(let Q=0;Q<6;Q++){const Se=t(E,s,p(Q%2?16768957:16774655),K*(.38+Q*.029),.83+Q*.07,-.21,.085,.34+Q*.036,.046);Se.rotation.z=K*(-1.99+Q*.23)}return c.push(K=>{ue.rotation.z=.05*Math.sin(K*1.5)+me.energy*.26,ue.rotation.y=.12*Math.sin(K*.9),_e.forEach(Q=>Q.scale.y=.05*(Math.cos(K*2+1.3)>.996?.14:1))}),{limbs:J,state:me}}function x(E,N,U){const R=/狐/.test(E),H=/兔/.test(E),G=/狗|犬/.test(E),k=_("动物",R?0:G?2:H?3:1),O=p(/白/.test(E)?16774107:/黑/.test(E)?3156288:/橘|橙/.test(E)?14846526:k.color,.86),W=p(16773849),P=p(16160662),$=[0,1.62,-.75][N],de=[-1,-2.35,-3.76][N],ve=/睡|打盹/.test(U),Te=/跳|蹦/.test(U),ne=/跑|追/.test(U),ue=e(i,$,0,de),me=e(ue,0,1.07,.05),j=b(ue,E);n(ue,new ht(fs(k.curve.map((J,_e)=>[.24,.35,.37,.315,.24,.175][_e]*(.74+.42*J)),.87,1,k.fold,.018),O),0,.06),t(ue,s,W,0,.49,.256,.196,.314,.117),t(me,s,O,0,0,0,.468,.389,.394);for(const J of[-1,1]){const _e=e(me,.305*J,.235,0);_e.rotation.z=J*(G?-2.78:-.26);const K=H?.75:G?.43:R?.405:.295;for(const Q of[!1,!0]){const Se=fs(G?[.65,1,.89,.03]:H?[.55,1,.79,.01]:[1,.81,.48,.01],K*(Q?.7:1),Q?.091:.15,6,.016),be=n(_e,new ht(Se,Q?P:O),0,.012,Q?.082:0);be.scale.z=.63}if(t(me,s,W,J*.092,-.092,.344,.147,.104,.091),t(me,s,r,J*.17,.019,.366,.068,.089,.04),t(me,s,o,J*.154,.05,.402,.019),t(me,s,P,J*.277,-.075,.313,.058,.026,.022),t(ue,s,W,J*.19,.12,.29,.145,.105,.164),!G&&!H)for(let Q=0;Q<3;Q++)M(me,[[J*.148,-.1,.424],[J*.33,-.098+Q*.026,.419],[J*.54,-.141+Q*.06,.394]],.004,o)}t(me,s,r,0,-.058,.446,.05,.035,.034);const oe=e(ue,.227,.16,-.16);M(oe,[[0,0,0],[.31,.14,.01],[.49,.53,.01],[.37,.78,0]],R?.173:.083,O),t(oe,s,W,.37,.78,0,R?.169:.086),w(ue,.265,.743,m,.03),t(ue,s,a,0,.67,.298,.064),c.push(J=>{ue.position.x=$+(ne?Math.sin(J*1.8)*1.2:0),ue.position.z=de+(ne?Math.cos(J*1.8)*.66:0),ue.position.y=(Te||ne?Math.abs(Math.sin(J*4))*(Te?.54:.14):0)+(h?4.24+.14*Math.sin(J):d(ue.position.x,ue.position.z))+j.energy*.4,me.rotation.z=.091*Math.sin(J*1.44)+j.energy*.36;const _e=ve?1-j.energy:0;me.rotation.x=_e*.56+j.energy*.21,ue.scale.y=1-_e*.41+Math.sin(J*2)*.015,oe.rotation.z=Math.sin(J*(G?6:2)+j.energy*3)*(.24+.52*j.energy),ue.rotation.y=.19*Math.sin(J)})}function T(E,N,U,R){const H=e(i,E,d(E,N)-.24,N),G=_("建筑",R%4),k=.78+f()*.61,O=R%2?8:12,W=p(new nt(6574474).lerp(G.color,.2)),P=p(G.color.clone().multiplyScalar(.6)),$=new Nt(k,k*1.1,U,O);n(H,new ht($,W),0,U/2);const de=G.curve.map((j,oe)=>j*[1,.95,.72,.6,.44,.2][oe]+(R%4===1?Math.sin(oe*.63)*.35:0)),ve=U+k*2.14;n(H,new ht(fs(de,k*2.14,k*1.26,O,.056,0,g),P),0,U),t(H,new vt(.12),a,0,ve,0,1,2.8,1);const Te=[],ne=[];for(let j=0;j<Math.floor(U);j++)for(let oe=0;oe<8;oe++){const J=hs*(oe+.5)/8,_e=new Ul(.105,.32,g?1:3,g?4:6);_e.translate(Math.sin(J)*k*(1.075-j*.1/U),j+.6,Math.cos(J)*k*(1.075-j*.1/U)),ne.push(_e)}for(const j of[.36,U-.25,U,U+.12])Te.push(new At(k*(j<1?1.1:1.055),.041,g?4:6,g?18:32).rotateX(Math.PI/2).translate(0,j,0));for(const[j,oe]of[[Te,m],[ne,a]])n(H,new ht(ev(j),oe)),j.forEach(J=>J.dispose());const ue=b(H,"星塔"),me=l(H,16759648,2.9,ve,.46);c.push(j=>me.material.opacity=.38+.14*Math.sin(j+R)+ue.energy)}function D(){const E=_("物件",/灯/.test(u)?0:/花瓶/.test(u)?1:3),N=e(i,1.66,h?5.12:1.43,-.32),U=b(N,/灯/.test(u)?"愿灯":"星瓶"),R=new up({color:E.color,emissive:E.color,emissiveIntensity:.42,roughness:.15,clearcoat:1,transparent:!0,opacity:.65,side:Pn});n(N,new ht(fs(E.curve,.62,.31,E.fold,.145,2),R),0,-.31);for(const G of[-1,1])w(N,.31*E.curve[G<0?0:5],.31*G,m,.022);t(N,new vt(.119),a,0,0,0,1,1.65,1);const H=l(N,E.color,1.96,0,.65);M(N,[[-.14,.29,0],[-.17,.47,0],[0,.59,0],[.17,.47,0],[.14,.29,0]],.015,m);for(let G=0;G<6;G++){const k=hs*G/6,O=.3*E.curve[0];t(N,new vt(.04),m,O*Math.sin(k),-.38,O*Math.cos(k),1,2.5,1)}c.push(G=>{N.rotation.y=G*.63+U.energy*3,N.position.y=(h?5.1:1.42)+.095*Math.sin(G),H.material.opacity=.58+.21*Math.sin(G*2)+U.energy})}return{person:S,animal:x,tower:T,relic:D,register:b,targets:v}}const Ii=Math.PI*2;function sv(i,e,t,n,s=!1){const r=new mr,o=K_(i.text+Wu(i.text)),a=o.text,l=i.plan,c=Xu(a,l),f=l?[...l.places,...l.objects,...l.events,l.mood,l.action,a].join(" "):a,u=X=>X.test(f),d=u(/樱花|桃花|秋天|枫叶|落叶/),h=u(/灯塔|海|鲸|船|潜水|游泳|沙滩|湖|水面|河流|水下|大水/),g=d||u(/鹿|神社|木屋|树|森|林|花|草|山|公园|猫|狗|兔|狐狸/),v=u(/雪|冰川|冬天/),m=u(/城|宫殿|塔楼|学校|街|楼|家|房|村|车站|小镇|教室/),p=c||u(/飞|云端|天空|宇宙|星空|太空/),_=u(/雨|风暴/),w=u(/落日|夕阳|晚霞|黄昏|日出|火焰/),M=u(/黑暗|害怕|逃|追赶|恐怖|噩梦|焦虑|紧张|恐惧|不安/),b=new nt(d?"#ff97c9":w?"#ff9969":v?"#a6e9ff":M?"#da5985":i.hue),S=new nt(d?"#ffaccb":w?"#ff9261":M?"#8e477e":g?"#81d8cb":h?"#68bfff":"#c28aff").lerp(b,.22),x=e()*30;r.fog=new Ps(S,.032);const T=X=>new un({color:X,roughness:.62}),D=X=>new Ct({color:X});function E(X,q,Y=0,fe=0,ye=0){return q.position.set(Y,fe,ye),X.add(q),q}const N=(...X)=>E(X[0],new It,...X.slice(1)),U=new sn,R=new Ht(1,s?14:24,s?10:16),H=new dr(1),G=new yn(1,1,9);function k(X,q,Y,fe,ye,L,se,F=se,ee=se){const xe=E(X,new ht(q,Y),fe,ye,L);return xe.scale.set(se,F,ee),xe}const O=D(16770976),W=D(16775137),P=T(1381938),$=T(4405873),de=T(v?13171455:2583668);r.add(new xr(16772863,10060478,1.22));const ve=E(r,new As(16768693,2.35),-8,14,6);ve.castShadow=!0,Object.assign(ve.shadow.camera,{left:-16,right:16,bottom:-16,top:16,near:.3,far:45}),ve.shadow.camera.updateProjectionMatrix(),ve.shadow.mapSize.set(1024,1024),ve.shadow.normalBias=.026,ve.shadow.bias=-35e-5,E(r,new As(b,2.25),4,4,-7);const Te=E(r,new xu(16759399,0,5),0,0,0),ne={value:0},ue=new Un({side:fn,depthWrite:!1,uniforms:{clock:ne,base:{value:S},light:{value:b},seed:{value:x}},vertexShader:`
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
 }`}),me=k(r,new Ht(1,64,32),ue,0,0,0,54),j=n(r,4800,42,32,16775935,.14,e),oe=k(r,R,W,-5,8,-25,3.15);t(oe,b,4.8,0,.85);const J=(X,q)=>h?0:Math.sin(X*.33+x)*Math.cos(q*.41)*.53+.25*Math.sin(q*.68+X*.15),_e=new Si(86,86,s?80:148,s?80:148);_e.rotateX(-Math.PI/2);const K=_e.attributes.position;for(let X=0;X<K.count;X++)K.setY(X,J(K.getX(X),K.getZ(X)));_e.computeVertexNormals();const Q=T(v?11131642:g?1393746:4206693),Se=new Un({uniforms:{clock:ne,base:{value:S}},vertexShader:`
 varying vec3 v;uniform float clock;void main(){v=position;v.y=.06*sin(v.x*1.7+clock)+.07*cos(v.z*2.-clock);gl_Position=projectionMatrix*modelViewMatrix*vec4(v,1.);}`,fragmentShader:`
 varying vec3 v;uniform float clock;uniform vec3 base;
 void main(){vec3 n=normalize(cameraPosition-v);float d=length(cameraPosition-v);
 float wave=sin(16.*v.z+clock+2.*sin(v.x*2.+clock+v.z)+sin(8.*v.x+v.z*9.)+sin(v.x*14.-v.z*17.+clock));
 float b=pow(max(dot(normalize(-n.xz),normalize(vec2(-5.,-25.)+vec2(wave*3.,0.))),0.),75.);
 vec3 col=mix(vec3(.006,.028,.115),base,.08+.042*wave+.56*exp(-.26*d)+smoothstep(4.,45.,d)*.9);
 col+=vec3(1.,.78,.55)*b*smoothstep(.25,1.,wave)*smoothstep(2.,12.,d);
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 }`});E(r,new ht(_e,h?Se:Q)).receiveShadow=!0;const be=new jt;function Re(X,q,Y,fe){const ye=E(r,new bs(X,q,s?Math.ceil(Y*(Y>800?.38:Y>=120?.73:1)):Y));for(let L=0;L<Y;L++)fe(be,L),be.updateMatrix(),L<ye.count&&ye.setMatrixAt(L,be.matrix);return ye}Re(G,$,64,(X,q)=>{const Y=q*Ii/64,fe=26+e()*10,ye=4+e()*12;X.position.set(Math.cos(Y)*fe,-1,Math.sin(Y)*fe),X.scale.set(4+e()*5,ye*2,6)});const ae=[];if(g||v||!h&&!m&&!p){for(let X=0;X<245;X++){const q=e()*46-23,Y=e()*46-23;if(Math.abs(q)<3||Math.hypot(q,Y-4)<5)continue;const fe=1+e()*4;d&&Math.abs(q)<3.2+.65*fe&&Y>-12&&Y<7||u(/木屋|风车|雪夜/)&&Math.hypot(q-2.5,Y+6)<5||ae.push([q,J(q,Y)-.2,Y,fe])}Re(U,P,ae.length,(X,q)=>{const[Y,fe,ye,L]=ae[q];X.position.set(Y,fe+L*.26,ye),X.scale.set(.16,L*.9,.16)}),Re(d?new dr(1):G,d?T(u(/枫叶|秋天|落叶/)?15297323:16753103):v?T(13493758):de,ae.length*3,(X,q)=>{const[Y,fe,ye,L]=ae[Math.floor(q/3)],se=q%3;X.position.set(Y,fe+L*(.46+.22*se),ye),X.scale.setScalar(L*(.28-se*.045)),X.scale.y=L*.56,d&&(X.position.x+=Math.sin(q*3.7)*.38*L,X.position.y=fe+L*(.67+se*.13),X.scale.set(.37*L,.26*L,.34*L))})}const Oe=[],Ce=[];let De=0;const Ie=u(/快乐|开心|温馨|温暖|喜悦|幸福|兴奋|愉悦/),ge=u(/平静|宁静|安详|思念|想念|怀念/);Ie&&S.lerp(new nt("#ffc584"),.42),ge&&b.lerp(new nt("#9fdfff"),.36);const re=[...o.people,...(l==null?void 0:l.people)||[]],Ae=iv({scene:r,group:N,shape:k,put:E,ball:R,ink:P,white:W,gold:O,glow:t,moving:Oe,rng:e,text:a,heights:J,flying:c,compact:s});u(/灯笼|提灯|灯盏|魔法瓶|花瓶|水晶瓶|愿灯|一盏|神灯/)&&Ae.relic(),Q_({scene:r,group:N,shape:k,ball:R,box:U,cone:G,ink:P,gold:O,white:W,heights:J,material:T,lit:D,glow:t,moving:Oe,rng:e,text:a,art:Ae,compact:s,batch:Re,flying:c});for(const[X,q]of[...new Set(re)].filter(Y=>Y&&!/^(无|自己|我|没有|未知)$/.test(Y)).slice(0,4).entries()){const Y=o.action(q),fe=/追逐|奔跑|跑步|追赶|逃跑/.test(Y),ye=/跳舞|起舞|旋转/.test(Y),L=/跳跃|蹦跳|跳起来/.test(Y),se=/低头|鞠躬|哭|点头/.test(Y),F=N(r),{limbs:ee,state:xe}=Ae.person(F,q);/小孩|孩子|小朋友/.test(q)&&F.scale.setScalar(.73);const Ee=(X%2?1:-1)*((s?1.14:1.65)+Math.floor(X/2)*1.4),Be=-1-X*.8;Oe.push(pe=>{const ke=Math.sin(pe*(fe?7:2)+X),Ge=Ee+(fe?1.5*Math.sin(pe):0);F.position.set(Ge,c?4.15+.32*Math.sin(pe+X):J(Ge,Be),Be),(L||ye)&&(F.position.y+=Math.abs(Math.sin(pe*3.1))*(L?.46:.15)),F.rotation.x=se?.27+.22*Math.sin(pe*2.5):0,F.rotation.z=ye?.12*Math.sin(pe*3):0,F.rotation.y=ye?pe*1.5:-Ee*.23;for(const{arm:Ne,leg:Qe,sign:ot}of ee)Ne.rotation.z=ot===1&&(/挥手|招手/.test(Y)||xe.energy>.08)?2.54+.42*Math.sin(pe*5):ot*(c?1.42:ye?1.8+ke*.55:.27),Ne.rotation.x=ot*ke*(fe?.78:.1),Qe.rotation.x=-ot*ke*(fe?.76:.09)}),t(F,16768407,1.3,1.25,.22)}if(c){for(let fe=0;fe<7;fe++){const ye=fe*Ii/7,L=N(r,Math.sin(ye)*12,5+Math.sin(ye*.5)*6,-Math.cos(ye)*12);L.rotation.y=-ye,Ce.push(L);for(const se of[1.86,2.01])E(L,new ht(new At(se,.022,8,80),se<2?O:W));for(let se=0;se<12;se++){const F=Ii*se/12,ee=k(L,new vt(.08),W,Math.sin(F)*1.935,Math.cos(F)*1.935,0,1,se%3?1:2.8,1);ee.rotation.z=-F,(!s||se%3===0)&&t(ee,b,.93,0,.63)}Oe.push(se=>L.rotation.z=se*.16+fe)}const X=D(16772863);X.transparent=!0,X.opacity=.062,X.depthWrite=!1;const q=Array.from({length:24},()=>[e()*44-22,1+e()*10,e()*44-22]);Re(new Ht(1,9,6),X,120,(fe,ye)=>{const[L,se,F]=q[Math.floor(ye/5)];fe.position.set(L+ye%5-2,se+e()*.6,F+e()),fe.scale.set(1.3+e(),.5+e()*.48,1.2)});const Y=N(r);for(let fe=0;fe<9;fe++){const ye=N(Y,e()*11-5,6+e()*2,-7-e()*6);for(const L of[-1,1]){const se=N(ye);k(se,R,W,L*.21,0,0,.245,.025,.091),Oe.push(F=>se.rotation.z=L*(.26+.7*Math.sin(F*4+fe)))}}Oe.push(fe=>{Y.rotation.y=fe*.12,Y.position.y=Math.sin(fe*.6)*1.4})}if(u(/灯|思念|心愿|愿望|怀念|庙|古镇|节日|烟火|烟花/))for(let X=0;X<24;X++){const q=N(r,e()*26-13,0,e()*26-13),Y=e()*7+2;k(q,new Nt(.17,.11,.39,8),O,0,0,0,1),k(q,U,P,0,-.2,0,.21,.022,.21),t(q,16750402,2.4,0,.7),Oe.push(fe=>q.position.y=Y+Math.sin(fe*.54+X)*.64)}if(u(/火车|列车|地铁|车厢|铁轨/)){const X=N(r);for(let q=0;q<5;q++){const Y=N(X,(q-2)*3,0,0);k(Y,U,T(8926030),0,.91,0,2.92,1.35,1.4),k(Y,U,P,0,1.6,0,3.01,.14,1.53);for(const fe of[-.95,0,.95])k(Y,U,O,fe,1.12,0,.57,.48,1.42);for(const fe of[-.91,.91])k(Y,R,P,fe,.27,0,.29,.29,.77)}Oe.push(q=>X.position.set((q*2+25)%50-25,c?5:.4,-6))}function B(X,q,Y,fe){if(c&&Math.hypot(X,Y-4)<6)return;const ye=N(r,X,q,Y);k(ye,G,$,0,-fe*.54,0,fe,fe*1.3,fe).rotation.z=Math.PI,k(ye,H,de,0,0,0,fe*1.06,fe*.23,fe*1.06),Oe.push(L=>ye.position.y=q+.25*Math.sin(L*.5+X))}if(p||!g&&!m&&!h)for(let X=0;X<14;X++)B((e()-.5)*38,4+e()*8,(e()-.5)*36,.65+e()*1.8);if(m)for(let X=0;X<15;X++)Ae.tower((X%2?1:-1)*(4+e()*5),12-X*1.9,2+e()*6,X);if(u(/城堡|宫殿|古堡/)){Ae.tower(0,-15,9,0);for(const X of[-1,1])Ae.tower(X*2.1,-14,6,1)}if(u(/鲸|鱼|海豚/)){const X=N(r),q=Ae.register(X,"星鲸"),Y=new un({color:8709887,emissive:3579903,emissiveIntensity:.8});for(let F=0;F<54;F++){const ee=e()*3.45-1.75,xe=e()*2.4+.23,Ee=Math.sqrt(1-(ee/2.35)**2);k(X,R,Y,ee,.89*Ee*Math.sin(xe),.939*Ee*Math.cos(xe),.012+e()*.021)}const fe=n(X,200,1.62,.84,10087167,.091,e);fe.position.y=.26;const ye=T(3701428),L=T(12774906);k(X,R,ye,0,0,0,2.35,.88,.93),k(X,R,L,-.25,-.31,0,1.94,.61,.84),k(X,R,ye,1.95,.14,0,1.54,.42,.44).rotation.z=.23;const se=N(X,3.25,.49,0);for(const F of[-1,1])k(se,R,ye,.15,0,F*.66,.55,.12,1).rotation.y=F*.5,k(X,R,ye,.1,-.37,F*.99,.53,.14,.94).rotation.z=-.37,k(X,R,P,-1.34,-.08,F*.764,.089),k(X,R,W,-1.37,-.06,F*.84,.024);for(let F=0;F<16;F++)k(X,R,W,e()*2-1,.87,e()*.13-.065,.023);Oe.push(F=>{X.position.set(Math.sin(F*.23)*5,(c?5.4:2.48)+q.energy+Math.sin(F*.65)*.68,-4+Math.cos(F*.23)),X.rotation.set(.27,F*.23+.35,.1*Math.cos(F)),se.rotation.z=.36*Math.sin(2*F)})}if(o.animals.forEach((X,q)=>Ae.animal(X,q,o.action(X))),u(/船|帆/)){const X=N(r,-3.5,0,-4);k(X,H,$,0,.1,0,1.4,.42,.64),k(X,U,P,0,1.24,0,.07,2.5,.07),k(X,G,W,.35,1.48,0,.74,1.88,.1),Oe.push(q=>X.rotation.z=.09*Math.sin(q))}if(!h&&!v&&(g||u(/花|草|花园/))){let q=function(){return new un({color:16757983,emissive:7481687})};const X=Array.from({length:840},()=>{const Y=e()*32-16,fe=e()*32-16;return[Y,J(Y,fe),fe,.14+e()*.29]});Re(new yn(.014,1,4),de,X.length,(Y,fe)=>{const[ye,L,se,F]=X[fe];Y.position.set(ye,L+F*.48,se),Y.scale.set(1,F,1)}),Re(new fi(1),q(),X.length*5,(Y,fe)=>{const[ye,L,se,F]=X[Math.floor(fe/5)],ee=fe*Ii/5;Y.position.set(ye+Math.sin(ee)*.048,L+F,se+Math.cos(ee)*.048),Y.scale.set(.036,.038,.064),Y.rotation.set(-.38,ee,0,"YXZ")}),Re(H,O,X.length,(Y,fe)=>{const[ye,L,se,F]=X[fe];Y.position.set(ye,L+F+.026,se),Y.rotation.set(0,0,0),Y.scale.setScalar(.032)}),Re(new yn(1,1,3),de,6200,Y=>{const fe=e()*32-16,ye=e()*32-16,L=.06+e()*.23;Y.position.set(fe,J(fe,ye)+L*.4,ye),Y.rotation.set(0,e()*Ii,.3),Y.scale.set(.025,L,.024)})}const Xe=n(r,1700,26,13,_?11787519:16770202,v?.17:.092,e);(_||v)&&Oe.push(X=>{const q=Xe.geometry.attributes.position;for(let Y=0;Y<q.count;Y++)q.setY(Y,(Y*1.618+13-X*(_?4:.67)%13)%13);q.needsUpdate=!0});const ze=i.text.split(/[，。！？、；,!?\n]+/).map(X=>X.trim()).filter(Boolean).flatMap(X=>X.match(/.{1,26}/gu)||[]).slice(0,8);ze.length||ze.push(i.title);function He(X){const q=E(X,new ht(new At(.25,.009,8,36),O));q.rotation.x=.56}let Pe=null;const Je=ze.map((X,q)=>{const Y=q*Ii/ze.length+.2,fe=6+q%3*2,ye=Math.sin(Y)*fe,L=4-Math.cos(Y)*fe,se=c?5+q%4*2.3:J(ye,L)+1.35,F=k(r,new vt(.14),O,ye,se,L);return F.scale.set(1,1.75,1),t(F,16760160,1.25,0,1),He(F),Oe.push(ee=>{F.rotation.y=ee,F.position.y=se+.15*Math.sin(ee+q)}),F});if(r.traverse(X=>{!s&&X.isMesh&&X.material.isMeshStandardMaterial&&(X.castShadow=!0,X.receiveShadow=!0)}),s&&!h&&!c){const X=new Un({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 p;void main(){p=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 p;void main(){gl_FragColor=vec4(.015,.009,.065,.49*(1.-smoothstep(.0,.49,length(p))));}"}),q=new Si(1.5,1.2);for(const Y of Ae.targets){if(/星鲸|夜枭|猫头鹰|星塔|灯塔|小屋|鸟居|星瓶|愿灯/.test(Y.name))continue;const fe=E(r,new ht(q,X));fe.rotation.x=-Math.PI/2,Oe.push(()=>{const{x:ye,z:L}=Y.p.position;fe.position.set(ye,J(ye,L)+.045,L),fe.rotation.order="YXZ",fe.rotation.x=-Math.PI/2-Math.atan(J(ye,L+.5)-J(ye,L-.5)),fe.rotation.y=Math.atan(J(ye+.5,L)-J(ye-.5,L))})}}const Ze=n(r,172,1,1,16768135,.16,e);Ze.visible=!1;let je=-1/0,I=null;function A(X,q){je=q,Ze.position.copy(X),Te.position.copy(X),Te.position.y+=.44}const le=$_({d:i,story:o,art:Ae,scene:r,group:N,put:E,shape:k,glow:t,sparks:n,heights:J,flying:c,gold:O,white:W,burst:A}),ce=new Set;let te="",he=0;return{scene:r,flying:c,quest:le,touch(X,q,Y){var L;const fe=X.intersectObjects(Ae.targets.map(se=>se.p),!0).find(se=>se.object.isMesh);if(!fe)return;let ye=fe.object;for(;ye&&ye.parent!==r;)ye=ye.parent;if(I=Ae.targets.find(se=>se.p===ye),!!I){if(le.nearby&&((L=le.step)==null?void 0:L.target)===I){le.act(Y);return}!/塔|小屋|鸟居|灯|星瓶/.test(I.name)&&!le.locked&&le.talk.chat(I.name,le.step),te="✧ "+Mt(I.name)+" · Spark activated",he=q+1900,A(fe.point,q),Y(920)}},get passed(){return De},get nearest(){return Pe},update(X,q,Y,fe,ye=0){ne.value=X,me.position.copy(q),j.rotation.y=X*.009;const L=Math.max(0,(Y-je)/1350),se=Math.max(0,1-L);for(const pe of Ae.targets)pe.energy=Math.max(pe===I?se:0,Math.min(1,Math.max(0,((pe.reaction||0)-Y)/1800)));Ze.visible=L<1,Ze.visible&&(Ze.scale.setScalar(.12+L*1.7),Ze.material.opacity=se,Ze.rotation.y=L*2),Te.intensity=se*3,!_&&!v&&(Xe.rotation.y=X*.026,Xe.position.y=.31*Math.sin(X*.64)),Oe.forEach(pe=>pe(X));const F=q.y;q.y=0,q.clampLength(0,20);const ee=J(q.x,q.z)+1.6;q.y=c?ys.clamp(F,ee,16):ee,le.update(X,q,Y,ye);for(const pe of Ce){if(!pe.visible)continue;const ke=pe.worldToLocal(q.clone());if(Math.abs(ke.z)<.46&&Math.hypot(ke.x,ke.y)<1.86){pe.visible=!1,A(pe.position,Y),De++,fe(550+60*De),te=De===7?"All seven gates lit":"Star gates · "+De+" / 7";const Ge=_a(i,"gate"+Ce.indexOf(pe));Ge&&(te+=" · "+Ge),he=Y+1800}}let xe=1/0;Pe=null,Je.forEach((pe,ke)=>{if(ce.has(ke))return;const Ge=q.distanceTo(pe.position);Ge<1.85?(A(pe.position,Y),ce.add(ke),pe.visible=!1,te=[ze[ke],_a(i,"piece"+ke)].filter(Boolean).join(" · "),he=Y+5500,fe(680+ke*50)):Ge<xe&&(xe=Ge,Pe=pe.position)});const Ee=Pe?Math.atan2(Pe.x-q.x,q.z-Pe.z)+ye:0,Be="↑↗→↘↓↙←↖"[(Math.round(Ee*8/Ii)%8+8)%8];return[Y<he?"「"+te+"」":ce.size===ze.length?"All fragments found":Be+"  Find a spark · "+Math.ceil(xe)+" m",ce.size+" / "+ze.length]},dispose(){r.traverse(X=>{var q,Y;(q=X.geometry)==null||q.dispose(),(Y=X.material)==null||Y.dispose(),X.isInstancedMesh&&X.dispose()}),ve.shadow.dispose(),Q.dispose(),Se.dispose()}}}const rv=""+new URL("atlas-small-1HOPauSb.webp",import.meta.url).href,ov=""+new URL("atlas-CKfR4c88.webp",import.meta.url).href,jn=Math.PI*2,Ut=i=>document.querySelector(i);function _f(i){let e=17;for(const t of i)e=Math.imul(e,31)+t.charCodeAt(0)>>>0;return()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296}function lv(i,e,t,n,s,r,o){const a=new v_({canvas:i,antialias:!0}),l=new mr,c=new ln(68,1,.04,65);l.background=new nt(1381440),l.fog=new Ps(2170960,.055);const f=c.position;f.set(0,1.56,e.length?-1:2);let u=(t==null?void 0:t.yaw)||0,d=(t==null?void 0:t.pitch)??(e.length?0:.28),h=(t==null?void 0:t.idx)||0,g=null;t&&f.copy(t.pos);const v=new AbortController,m=(F,ee,xe)=>F.addEventListener(ee,xe,{signal:v.signal}),p=matchMedia("(pointer:coarse), (max-width:700px)").matches;let _=p?1.25:1.6;function w(){a.setPixelRatio(Math.min(devicePixelRatio,_)),a.setSize(innerWidth,innerHeight),c.aspect=innerWidth/innerHeight,c.updateProjectionMatrix()}w(),m(window,"resize",w);function M(F,ee,xe,Ee=0,Be=0,pe=0){const ke=new ht(ee,xe);return F.add(ke),ke.position.set(Ee,Be,pe),ke}const b=F=>new Ct(F),S=new un({color:16761964,metalness:.48,roughness:.25}),x=new un({color:2433086});l.add(new xr(16772607,11638271,1.6));const T=new As(16768687,2.6);T.position.set(3,5,3),l.add(T);function D(F,ee,xe,Ee=.015,Be=S){const pe=M(F,new At(ee,Ee,8,80),Be,0,xe);return pe.rotation.x=Math.PI/2,pe}const E=new _p().load(p?rv:ov,()=>{N[1].needsUpdate=!0}),N=[0,1].map(F=>{const ee=F?E.clone():E;return ee.colorSpace=mn,ee.repeat.x=.497,ee.offset.x=F*.5+.001,ee.anisotropy=4,ee}),U=new Si(4.31,8.58),R=new Nt(.14,.19,8.6,12);for(let F=0;F<12;F++){const ee=new It;l.add(ee),ee.rotation.y=jn*F/12;const xe=N[+(F%3===0)];M(ee,U,b({map:xe,color:13024746}),0,4.29,-8),M(ee,U,b({map:xe,color:8879817}),0,-4.29,-8).scale.y=-1,M(ee,R,x,2.14,4.3,-7.89);for(const Ee of[.22,7.98,8.4])M(ee,new Nt(.25,.26,.12,12),S,2.14,Ee,-7.89)}M(l,new Es(8.5,100),b({color:593193,transparent:!0,opacity:.77}),0,0).rotation.x=-Math.PI/2;for(const F of[1.2,1.32,3.21,3.28,4.75,4.83,7.5])D(l,F,.012,.01);for(let F=0;F<48;F++){const ee=jn*F/48,xe=M(l,new vt(.08),S,Math.sin(ee)*3.06,.018,Math.cos(ee)*3.06);xe.rotation.y=ee,xe.scale.set(.48,.12,F%4?1:3)}for(const F of[5.8,6.1,8.48])D(l,F===8.48?8:2.7,F,.045);const H=document.createElement("canvas");H.width=H.height=128;const G=H.getContext("2d"),k=G.createRadialGradient(64,64,0,64,64,64);k.addColorStop(0,"white"),k.addColorStop(.28,"#ffffff60"),k.addColorStop(1,"#ffffff00"),G.fillStyle=k,G.fillRect(0,0,128,128);const O=new Xd(H);function W(F,ee,xe,Ee,Be){const pe=new Gd(new su({map:O,color:ee,transparent:!0,opacity:Be,blending:or,depthWrite:!1}));return pe.scale.setScalar(xe),pe.position.y=Ee,F.add(pe),pe}function P(F,ee,xe,Ee,Be,pe,ke=Math.random){const Ge=[];for(let ot=0;ot<ee;ot++){const st=ke()*jn,ct=Math.sqrt(ke())*xe;Ge.push(Math.sin(st)*ct,ke()*Ee,Math.cos(st)*ct)}const Ne=new Ot;Ne.setAttribute("position",new xt(Ge,3));const Qe=new au(Ne,new Nl({color:Be,size:pe,map:O,transparent:!0,depthWrite:!1,blending:or}));return F.add(Qe),Qe}const $=P(l,2600,8,11,16768415,.073);P(l,2600,14,3,11656703,.12).position.y=8.5;const de=[];for(let F=0;F<3;F++)D(l,1.25+F*.28,4.8,.019).rotation.set(.55+F*.9,F*1.7,.4);const ve=M(l,new Ht(.44,36,24),b({color:16772541}),0,4.8);W(ve,16759912,4,0,.83);for(let F=0;F<12;F++){const ee=F*jn/12,xe=M(l,new vt(.1),b({color:16766090}),Math.sin(ee)*2.7,5.94,Math.cos(ee)*2.7);xe.scale.y=1.7}function Te(F,ee){const xe=_f(F.id+F.text),Ee=ee*jn/12,Be=new It;l.add(Be),Be.position.set(Math.sin(Ee)*4,0,-Math.cos(Ee)*4);const pe=new nt(F.hue).offsetHSL((xe()-.5)*.12,0,-.09);for(const[Yt,Kt,bn,kt,Fn]of[[.47,.56,.08,.16,x],[.22,.37,.48,.68,x],[.44,.22,.87,.17,S],[.46,.46,.98,.09,x]])M(Be,new Nt(Yt,Kt,kt,32),Fn,0,bn);for(const[Yt,Kt]of[[.55,.065],[.47,.16],[.32,.4],[.245,.74],[.46,1.025]])D(Be,Yt,Kt);D(Be,.34,1.03,.012,b({color:pe}));const ke=new It;Be.add(ke),ke.position.y=1.56;const Ge=.24+xe()*.105,Ne=.85+xe()*.42,Qe=xe()*.13,ot=[[0,-.31],[.16,-.3],[Ge,-.21],[Ge+.028,-Qe],[Ge,.08],[.12,.24],[.085,.29],[.09,.39]],st=new Ol(ot.map(([Yt,Kt])=>new Ve(Yt,Kt*Ne))),ct=new Bl(st.getPoints(44),48),yt=new Un({transparent:!0,depthWrite:!1,uniforms:{tint:{value:pe}},vertexShader:`
 varying vec3 N,V;
 void main(){vec4 p=modelViewMatrix*vec4(position,1.);N=normalMatrix*normal;V=-p.xyz;gl_Position=projectionMatrix*p;}`,fragmentShader:`
 varying vec3 N,V;uniform vec3 tint;
 void main(){vec3 n=normalize(N),v=normalize(V);float f=pow(1.-abs(dot(n,v)),2.);
 float s=pow(max(0.,dot(reflect(-v,n),normalize(vec3(-.6,.7,.3)))),28.);
 gl_FragColor=vec4(tint*(.52+f)+vec3(f*.85+s),.23+.73*f+.68*s);
 #include <colorspace_fragment>
 }`});M(ke,ct,yt);const _t=M(ke,new fi(.084+xe()*.04,0),new hp({color:pe,emissive:pe,emissiveIntensity:.65,flatShading:!0})),rn=D(ke,.177,0,.005);rn.rotation.z=xe()*3,rn.rotation.x=xe()*2,P(ke,85,Ge*.74,.34,16777215,.026,xe).position.y=-.18,W(ke,pe,1.6,0,.48),W(ke,pe,.68,0,.95);const qt=.39*Ne;for(const Yt of[qt,qt-.085])D(ke,.104,Yt,.019);M(ke,new Nt(.083,.07,.112,20),S,0,qt+.052),M(ke,new vt(.058),b({color:pe}),0,qt+.15),D(ke,.161,-.298*Ne,.014);const it=M(ke,new Ht(.43,12,8),b({visible:!1}));it.userData.i=ee,de.push({base:Be,body:ke,core:_t,hit:it,phase:xe()*jn})}const ne=Math.floor(h/12)*12;e.slice(ne,ne+12).forEach(Te);const ue=new It;l.add(ue);for(let F=0;F<36;F++){const ee=jn*F/36,xe=2.5+Math.sin(7*ee)*1.3,Ee=M(ue,new vt(.06),b({color:F%2?16768161:10091263}),Math.sin(ee)*xe,3.4+Math.cos(ee*5)*.64,Math.cos(ee)*xe);Ee.scale.y=1.8,W(Ee,Ee.material.color,.78,0,.7)}const me=Ut("#help"),j=Ut("#focusDream"),oe=Ut("#stick"),J=new Set,_e=new Ve,K=new Xl,Q=getComputedStyle(oe).display!=="none";function Se(F){if(h=(F+e.length)%e.length,Math.floor(h/12)*12!==ne){o({idx:h,pos:new Z(0,1.56,0),yaw:-h%12*jn/12,pitch:0});return}g=de[h-ne].base.position.clone().multiplyScalar(.51),g.y=1.56,s(460+h%12*24)}let be=!1,Re,ae=null,Oe=null,Ce,De=0;const Ie=Ut("#room"),ge=Ut("#back");let re=null;const Ae=document.createElement("button");Ae.id="gate",Ae.textContent=Mt("✧ 伙伴家园");const B=N_(Ie,Ae,e.length>0),Xe=Iu(Ut("#tourBar"),Je),ze=R_(Ut("#tourBar"),e,F=>{const ee=F%12*jn/12;o({idx:F,yaw:-ee,pitch:0,pos:new Z(Math.sin(ee)*2,1.56,-Math.cos(ee)*2),direct:!0})}),He=document.createElement("button");He.id="sail",He.textContent=y("✧ 每周探险","✧ Weekly quest"),Ut("#tourBar").append(He),He.onclick=()=>{re||ae||Oe||(ce(),B.close(),Ie.classList.add("visiting"),Pe(!1))};function Pe(F,ee=0,xe=!1){re==null||re.dispose(),ce(),re=(F?E_:w_)({reset:ce,joy:_e,chart:()=>Pe(!F,ee,xe),id:ee,hard:xe,swap:(Ee,Be=xe)=>Pe(!1,Ee,Be),room:Ie,renderer:a,glow:W,sparks:P,keys:J,exit:Ze,still:n,ping:s})}function Je(F,ee){var Be;if(["home","plant","wish","decor"].includes(F)&&B.invite()){re&&Ze();return}if(F==="dream"){re&&Ze(),B.close(),j.click();return}re||Ae.click();const xe=Ut("#haven");if(!xe)return;const Ee={expand:"expand",plant:"tab1",decor:"tab2",home:"tab0"}[F];Ee&&!(F==="home"&&xe.querySelector("#starterTask:not([hidden])"))&&((Be=xe.querySelector('[data-action="'+Ee+'"]'))==null||Be.click()),(F==="gather"||F==="wish")&&(xe.querySelector('[data-life="open"]').click(),F==="wish"&&Ut("#islandLife [data-life=tab4]").click()),xe.querySelector("section p").textContent=ee}function Ze(){try{Xe(_n()),ze()}catch{}ce(),re==null||re.dispose(),re=null,Ie.classList.remove("visiting")}Ae.onclick=()=>{ae||re||Oe||(ce(),B.close(),Ie.classList.add("visiting"),re=G_(Ie,a,W,P,n,s,Ze,J,_e,ce,Je))};function je(F){B.close();const ee=e[F],xe=de[F-ne];T_(ee),Ce={idx:F,pos:f.clone(),yaw:u,pitch:d},g=null,ce(),he=null,a.shadowMap.enabled=!p,a.shadowMap.type=Qs,ae=sv(ee,_f(ee.id+ee.text),W,P,p),Re=H_(Ie,ae.quest,s,()=>be=!1);const Ee=xe.body.getWorldPosition(new Z),Be=new ln(68,c.aspect,.04,80);if(Be.position.set(0,ae.flying?5:1.6,c.aspect<.6?5.35:4),ae.flying){const Ne=document.createElement("div");Ne.id="flight",Ne.innerHTML='<button aria-label="Up">↑</button><button aria-label="Down">↓</button>',Ie.append(Ne);for(const[Qe,ot]of[...Ne.children].entries()){const st=Qe?"lower":"raise";ot.onpointerdown=ct=>{ot.setPointerCapture(ct.pointerId),J.add(st)},ot.onlostpointercapture=()=>J.delete(st)}}const pe=new In(p?384:640,p?384:640),ke=M(l,new Es(1,64),b({map:pe.texture,transparent:!0,depthTest:!1,fog:!1}));ke.renderOrder=100,ke.position.copy(Ee),Oe={begin:performance.now(),center:Ee,view:Be,rt:pe,portal:ke,from:c.quaternion.clone(),to:null};const Ge=c.clone();Ge.lookAt(Ee),Oe.to=Ge.quaternion,Ie.className="entering",ge.textContent="‹ Museum",ge.onclick=()=>o(Ce),Ut("#add").textContent="Journal",Ut("#add").onclick=()=>r(ee,Ce),Ut(".heading").firstChild.textContent="✧　"+Mt(ee.title)+"　✧",Ut(".heading div").textContent="",j.textContent="Follow light",j.onclick=()=>{if(ee.id==="SKY"&&(ae.passed>=7||!ae.nearest))return o(Ce);ae.quest.stop(),be=!be},i.setAttribute("aria-label","Dream world")}function I(){if(!Oe)return;const{rt:F,portal:ee}=Oe;l.remove(ee),ee.geometry.dispose(),ee.material.dispose(),F.dispose(),Oe=null}function A(F){const{begin:ee,center:xe,view:Ee,rt:Be,portal:pe,from:ke,to:Ge}=Oe,Ne=n?1:Math.min(1,Math.max(0,(F-ee)/2700)),Qe=Ne*Ne*(3-2*Ne);f.lerpVectors(Ce.pos,xe,Qe*.982),c.quaternion.slerpQuaternions(ke,Ge,Math.min(1,Qe*3)),pe.quaternion.copy(c.quaternion),pe.scale.setScalar(.105+.32*Qe),pe.material.opacity=Math.min(1,Ne*4);const ot=c.aspect;Ee.aspect=ot,Ee.updateProjectionMatrix();const st=2*f.distanceTo(xe)*Math.tan(c.fov*Math.PI/360),ct=pe.scale.x*2/st;Be.texture.repeat.set(ct/ot,ct),Be.texture.offset.set(.5-ct/ot/2,.5-ct/2),ae.update(n?0:Ne,Ee.position,F,s),a.setRenderTarget(Be),a.render(ae.scene,Ee),a.setRenderTarget(null),a.render(l,c),(ct>Math.hypot(1,ot)||Ne===1)&&(I(),u=d=0,f.copy(Ee.position),De=n?0:Ne,Ie.className="dreaming",ce(),s(1046))}function le(F){if(ae)return;const ee=de[F-ne];if(Math.hypot(f.x-ee.base.position.x,f.z-ee.base.position.z)>2.65){Se(F);return}s(880),je(F)}Ut("#prev").onclick=()=>Se(h-1),Ut("#next").onclick=()=>Se(h+1),j.onclick=()=>e.length?le(h):Ut("#add").click();for(const F of["#prev","#next"])Ut(F).hidden=e.length<2;m(window,"keydown",F=>{if(!document.querySelector("#friends,#islandLife[open],#weekBook[open],#album[open]")){if(re){F.code==="Escape"?Ze():J.add(F.code);return}if(F.code==="KeyE"&&e.length&&!F.repeat){ae&&!Oe?Re.activate():le(h);return}if(ae&&F.code==="Escape"){o(Ce);return}ae!=null&&ae.flying&&F.code==="Space"&&F.preventDefault(),J.add(F.code)}}),m(window,"keyup",F=>J.delete(F.code));function ce(){J.clear(),_e.set(0,0),oe.firstChild.style.transform=""}m(window,"blur",ce);function te(F){const ee=oe.getBoundingClientRect();_e.set(F.clientX-ee.left-48,F.clientY-ee.top-48).clampLength(0,34),oe.firstChild.style.transform="translate("+_e.x+"px,"+_e.y+"px)",_e.divideScalar(34)}oe.onpointerdown=F=>{oe.setPointerCapture(F.pointerId),te(F)},oe.onpointermove=F=>{oe.hasPointerCapture(F.pointerId)&&te(F)},oe.onlostpointercapture=()=>{_e.set(0,0),oe.firstChild.style.transform=""};let he;i.onpointerdown=F=>{he||(i.setPointerCapture(F.pointerId),re==null||re.start(F),he={x:F.clientX,y:F.clientY,id:F.pointerId,total:0})},i.onpointermove=F=>{if((he==null?void 0:he.id)!==F.pointerId)return;const ee=F.clientX-he.x,xe=F.clientY-he.y;if(he.total+=Math.hypot(ee,xe),he.x=F.clientX,he.y=F.clientY,re)return re.move(F,ee,xe,he.total);he.total>5&&(g=null,u-=ee*.005,d=ys.clamp(d-xe*.004,-1.18,1.4))},i.onpointercancel=F=>{F.pointerId===(he==null?void 0:he.id)&&(re==null||re.finish(!0),he=null)},i.onpointerup=F=>{if((he==null?void 0:he.id)!==F.pointerId)return;const ee=he.total<6;if(he=null,re==null||re.finish(ee),!ee||Oe)return;if(re)return re.tap(F);if(K.setFromCamera(new Ve(2*F.clientX/innerWidth-1,1-2*F.clientY/innerHeight),c),ae){ae.touch(K,performance.now(),s);return}const xe=K.intersectObjects(de.map(Ee=>Ee.hit),!1)[0];xe&&le(ne+xe.object.userData.i)};let X=performance.now();const q=new Z,Y=new Z,fe=new Z(0,1,0);let ye=0,L=0;function se(F){var st;const ee=Math.min(.075,(F-X)/1e3);if(X=F,re)return re.frame(F);if(Oe){A(F);return}if(p&&!document.hidden&&(ye++,L+=ee,ye===60)){const ct=L>2.25?Math.max(.85,_-.2):L<1.25?Math.min(1.25,_+.1):_;ct!==_&&(_=ct,w()),ye=L=0}const xe=n?0:F*.001;$.rotation.y=xe*.018,ue.rotation.y=xe*.038;const Ee=ct=>Number(J.has(ct)),Be=Ee("ArrowLeft")-Ee("ArrowRight");if(u+=Be*ee*1.8,q.set(Ee("KeyD")-Ee("KeyA")+_e.x,0,Ee("KeyS")-Ee("KeyW")+Ee("ArrowDown")-Ee("ArrowUp")+_e.y).clampLength(0,1),ae!=null&&ae.quest.talk.current){be=!1,ce(),Re.update();const ct=f.clone(),yt=c.quaternion.clone();ae.quest.frameSpeaker(c),a.render(ae.scene,c),f.copy(ct),c.quaternion.copy(yt);return}if(ae){const ct=ae.flying?Math.sign(Ee("Space")+Ee("raise")-Ee("ShiftLeft")-Ee("ShiftRight")-Ee("lower")):0;(q.lengthSq()||Be||he||ct)&&(be=!1,ae.quest.stop());const yt=ae.quest.destination||(be?ae.nearest:null);if(yt){q.subVectors(yt,f),ae.flying||(q.y=0);const Kt=Math.atan2(-q.x,-q.z)-u;u+=Math.atan2(Math.sin(Kt),Math.cos(Kt))*(n?1:1-Math.exp(-ee*5)),d*=Math.exp(-ee*5);const bn=q.length(),kt=ae.quest.destination?ae.quest.stopDistance:.6;f.addScaledVector(q.normalize(),n?Math.max(0,bn-kt):Math.min(bn,ee*4.4*ae.quest.boost))}else ae.flying&&(q.applyAxisAngle(new Z(1,0,0),d),ct&&(q.y=ct)),f.addScaledVector(q.applyAxisAngle(fe,u),ee*(ae.flying?6.4:4.2));c.rotation.set(d,u,0,"YXZ"),De+=n?0:ee;const[_t,rn]=ae.update(De,f,F,s,u);Re.update(),(_t.startsWith("「")||!ae.nearest)&&(be=!1);const qt=((st=e[h])==null?void 0:st.id)==="SKY"&&(ae.passed>=7||!ae.nearest);j.hidden=!qt&&(!ae.nearest||_t.startsWith("「"));const it=qt?"✧ My museum":be?"Stop":"Follow light";j.textContent!==it&&(j.textContent=it),me.textContent!==_t&&(me.textContent=_t);const Yt=ae.flying?(Q?"Hold ↑ ↓ to fly":"Space up · Shift down")+"　"+f.y.toFixed(1)+" m　✦ "+rn+"　◎ "+ae.passed+"/7":"Fragments　"+rn;Ut(".heading div").textContent!==Yt&&(Ut(".heading div").textContent=Yt),a.render(ae.scene,c);return}if((q.lengthSq()||Be)&&(g=null),g){const ct=n?1:1-Math.exp(-ee*5);f.lerp(g,ct);const yt=Math.atan2(-g.x,-g.z)-u;u+=Math.atan2(Math.sin(yt),Math.cos(yt))*ct,d*=1-ct,f.distanceTo(g)<.01&&Math.cos(yt)>.999&&(g=null)}else f.addScaledVector(q.applyAxisAngle(fe,u),ee*2.9);f.y=0,f.clampLength(0,7.35);for(const ct of de)q.subVectors(f,ct.base.position),q.length()<.83&&f.copy(ct.base.position).add(q.setLength(.83));f.y=1.56,c.rotation.set(d,u,0,"YXZ"),c.getWorldDirection(Y);let pe=.86;de.forEach(({body:ct,base:yt,core:_t,phase:rn},qt)=>{ct.position.y=1.56+.053*Math.sin(xe*1.45+rn),ct.rotation.y=xe*.47+rn,_t.rotation.x=xe+rn,q.subVectors(yt.position,f),q.y=0;const it=q.normalize().dot(Y);!g&&it>pe&&(pe=it,h=ne+qt)});const ke=de[h-ne],Ge=ke&&Math.hypot(f.x-ke.base.position.x,f.z-ke.base.position.z)<=2.65,Ne=ke?(Ge?"Visit":"Approach")+" · "+Mt(e[h].title):"Write a dream",Qe=e[h],ot=Qe?(e.length>12?"Room "+(ne/12+1)+" · ":"")+Qe.date+"　·　"+Qe.symbols.split(" · ")[0]+"　·　"+(h+1)+" / "+e.length:"Write a dream to light a bottle";Ut(".heading div").textContent!==ot&&(Ut(".heading div").textContent=ot),j.textContent!==Ne&&(j.textContent=Ne,me.textContent=Q?"Move with joystick · Drag to look · Tap a bottle":"WASD to move · Drag to look · Press E"),a.render(l,c)}return t!=null&&t.direct&&(c.rotation.set(d,u,0,"YXZ"),je(h)),t!=null&&t.direct||B.start(),a.setAnimationLoop(se),()=>{I(),Ze(),ae==null||ae.dispose(),v.abort(),a.setAnimationLoop(null),l.traverse(F=>{var ee,xe;(ee=F.geometry)==null||ee.dispose(),(xe=F.material)==null||xe.dispose()}),N.forEach(F=>F.dispose()),O.dispose(),a.dispose(),a.forceContextLoss()}}export{lv as explore};
