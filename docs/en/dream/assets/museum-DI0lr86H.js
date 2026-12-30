import{s as E,c as en,t as ge,l as vn,j as ps,a as ur,p as ln,f as Hn,i as Ws,b as la,d as ff,e as $r,g as ao,r as Su,h as To,k as yu,m as Hi,n as Ei,o as bu,q as wu,u as Vl,v as Eu,w as Qr,x as Tu,y as ca,z as Au,A as Ao,B as Ru,C as Ys,D as Cu,E as fa,F as Pu,G as Lu}from"./index-CeJ9de9J.js";const ti={fish:["银鳞鱼","Silverscale",4,2],ore:["星矿","Star ore",5,3],wood:["星木","Wood",4,2],dew:["月露","Dew",3,1],dust:["星砂","Dust",6,3],stew:["月露鱼汤","Moon soup",0,8],grill:["星火烤鱼","Star roast",0,12],tank:["星海鱼缸","Star aquarium",0,17],clock:["潮汐钟","Tide clock",0,21],spring:["樱花灯","Bloom lantern"],summer:["珊瑚灯","Coral lantern"],fall:["枫叶灯","Maple lantern"],winter:["冰晶灯","Frost lantern"],coin:["月币","Coins"]},ua={stew:{fish:1,dew:1},grill:{fish:2,dust:1},tank:{fish:1,ore:2,wood:1},clock:{ore:3,wood:2,dust:1}},Du=[["winter","冰湖星祭","Frozen Lake Festival",{ore:3,stew:1}],["spring","花朝集会","Blossom Fair",{wood:2,fish:2}],["summer","潮汐夜市","Summer Tides",{fish:3,dew:1}],["fall","丰收晚宴","Harvest Feast",{grill:1,wood:2}]],Sn=i=>E(...ti[i]),Ni=(i,t)=>{var n;const e=["wood","dew","dust"].indexOf(t);return e>=0?i.bag[e]:((n=i.life)==null?void 0:n.stock[t])||0},ha=(i,t)=>Object.entries(t).every(([e,n])=>Ni(i,e)>=n);function Re(i,t,e){if(["tank","clock","spring","summer","fall","winter"].includes(t)&&(e>0||Ni(i,t)>0)){const s=i.keepsakes??(i.keepsakes=[]);s.includes(t)||s.push(t)}const n=["wood","dew","dust"].indexOf(t);n>=0?i.bag[n]+=e:i.life.stock[t]=Ni(i,t)+e}function si(i){const t=new Date(i),e=t.getMonth(),n=t.getFullYear(),s=Math.floor(Date.UTC(n,e,t.getDate())/864e5),r=Du[Math.floor((e+1)%12/3)];return{serial:s,season:r,festival:r[0]+(n+(e===11?1:0)),tasks:["fish","ore",["cook","sell","craft"][s%3]]}}function Ye(i,t){const e=i.life??(i.life={stock:{coin:10},jobs:{},festivals:[],thanks:{},boost:0}),{serial:n}=si(t);return(!e.day||e.day.serial!==n)&&(e.day={serial:n,progress:{},claimed:[],wishes:[]}),e}function uf(i){return Array.from(i).reduce((t,e)=>t+e.codePointAt(0),0)}const hf=(i,t)=>["fish","ore","stew","grill"][(uf(i)+t)%4],Ks=(i,t)=>["fish","ore","wood"][(uf(i)+t)%3];function Iu(i,t,e){var r;const n=Ye(i,e),s=[];for(const o of t){const a=(r=n.jobs)[o]??(r[o]={since:e}),c=Math.max(0,Math.floor((e-a.since)/9e4));if(!c)continue;const l=Ks(o,si(a.since).serial),f=Math.min(c,6)*(1+Math.min(2,Math.floor((n.thanks[o]||0)/3)));Re(i,l,f),s.push({who:o,id:l,n:f}),a.since+=c*9e4}return s}function Nu(i,t,e,n=[],s=Date.now()){var h,g;const r=Ye(i,s),o=r.day,{festival:a,season:c,tasks:l}=si(s);let f={},u={},p=t;if(t==="catch"&&["fish","ore"].includes(e)){i.gathers=Math.min(2,(i.gathers||0)+1);const v=n.some(m=>Ks(m,o.serial)===e);u[e]=1+Number(v)+ +(r.boost>0),r.boost&&r.boost--,p=e}else if(t==="make"&&Object.hasOwn(ua,e))f=ua[e],u[e]=1,p=["stew","grill"].includes(e)?"cook":"craft";else if(t==="eat"&&["stew","grill"].includes(e)){if(r.boost||!Ni(i,e))return;f[e]=1,r.boost=e==="stew"?3:5}else if(t==="buy"&&((h=ti[e])!=null&&h[2]))f.coin=ti[e][2],u[e]=1;else if(t==="sell"&&((g=ti[e])!=null&&g[3]))f[e]=1,u.coin=ti[e][3];else if(t==="wish"&&n.includes(e)){if(o.wishes.includes(e))return;f[hf(e,o.serial)]=1,u={coin:12,dust:1}}else if(t==="daily"&&l.includes(e)){if(o.claimed.includes(e)||!o.progress[e])return;u={coin:6,wood:1}}else if(t==="season"&&e===a){if(r.festivals.includes(a))return;f=c[3],u={[c[0]]:1,coin:15}}else return;if(ha(i,f)){t==="wish"&&(o.wishes.push(e),r.thanks[e]=(r.thanks[e]||0)+1),t==="daily"&&o.claimed.push(e),t==="season"&&r.festivals.push(a),o.progress[p]=(o.progress[p]||0)+1;for(const[v,m]of Object.entries(f))Re(i,v,-m);for(const[v,m]of Object.entries(u))Re(i,v,m);return u}}const da=[["风羽","Wind feather","狮鹫说，第五座岛从海图上消失的那天，风里只剩半句歌。","The griffin heard half a song the day a fifth island vanished from the chart."],["潮珠","Tide pearl","水母从鲸歌里捞出后半句：有人替我们守着被遗忘的梦。","The medusa finds the missing verse in a whale song. Someone still guards our forgotten dreams."],["月种","Moon seed","古树根下埋着守梦人的信：我快忘了自己的名字。","A letter lies beneath the roots. “I guard your dreams, but my own name is fading.”"],["霜钥","Frost key","冰镜浮现一个名字：织夜。四枚信物能唤醒它，谁来接过它的长夜？","A name appears in the ice. Nightweaver. Four seals can wake it, but who will take its watch?"]];function nr(i){const t=i.voyage;return da.map((e,n)=>{var s,r,o,a,c,l,f;return!!((r=(s=i.saga)==null?void 0:s.tokens)!=null&&r.includes(n)||(a=(o=i.album)==null?void 0:o.chapters)!=null&&a.includes(n)||(l=n?(c=t==null?void 0:t.islands)==null?void 0:c[n]:t==null?void 0:t.ruins)!=null&&l.won||!n&&((f=i.album)!=null&&f.lore)&&!i.album.chapters)})}function df(i){var e,n;const t=nr(i).flatMap((s,r)=>s?[r]:[]);return!t.length||t.length===((n=(e=i.saga)==null?void 0:e.tokens)==null?void 0:n.length)?!1:((i.saga??(i.saga={})).tokens=t,!0)}const Uu=[["长夜的灯","Lamp of night","你接过灯，织夜第一次入睡。天亮时，窗边多了一封它写给你的梦。","You take the lamp. Nightweaver sleeps for the first time and leaves a dream on your sill."],["流星归海","Starfall","你打开星门，旧梦化作流星。织夜跟着最后一颗星，走进了你的家园。","You open the gate. Dreams fall like stars. Nightweaver follows the last one to your home."],["轮值星河","Shared watch","伙伴把灯分成四盏。四岛从此轮流守夜，你和织夜终于能一起做梦。","Your companions split the lamp in four. The islands take turns keeping watch. You and Nightweaver dream together."],["第五个黎明","The fifth dawn","伙伴唤出织夜的名字。梦群循声归来，在你们脚下织出永不消失的第五岛。","Your friends call Nightweaver by name. Returning dreams weave a fifth island that will never fade."]];function Fu(i,t,e){var o;if(!((o=i.saga)!=null&&o.victory)||!nr(i).every(Boolean)||![0,1].includes(t))return!1;const n=i.saga,s=t+(e>=5?2:0);n.last=s;const r=n.endings??(n.endings=[]);if(r.includes(s)||(Ye(i,Date.now()),Re(i,"dust",10),r.push(s)),!n.reward){const a=i.visitors??(i.visitors=[]);a.includes("织夜")||a.push("织夜"),Re(i,"coin",300),n.reward=!0}return!0}const ll=[["霜晶湾","Frost Bay","霜铃兔","Frost Hare","霜羽","Frost plume",10481663,4678030,"❄"],["樱雾岛","Bloom Isle","樱羽雀","Bloom Finch","花羽","Bloom plume",16755928,5600377,"✿"],["珊瑚礁","Coral Reef","潮汐鲸","Tide Whale","海羽","Tide plume",5832676,2124160,"≈"],["琥珀林","Amber Grove","枫灯狐","Maple Fox","枫羽","Maple plume",16759396,8409690,"❖"]];function ms(i=Date.now()){const{serial:t}=si(i),e=Math.floor((t+3)/7),n=e*7-3,s=Math.floor((new Date(n*864e5).getUTCMonth()+1)%12/3);let r=e;function o(){return r=Math.imul(r,1664525)+1013904223>>>0,r/4294967296}function a(p){for(let h=p.length-1;h>0;h--){const g=Math.floor(o()*(h+1));[p[h],p[g]]=[p[g],p[h]]}return p}const c=a([0,1,2,3]),l=a([0,1,2,3]),f=a([0,1,2,3]).concat(e%4),u=new Date((n+7)*864e5);return{week:e,season:s,order:c,layout:l,echo:f,pattern:e%4,end:u.getUTCMonth()+1+"/"+u.getUTCDate(),angle:(o()-.5)*.55}}const yo=(i,t)=>{var e;return((e=i.voyage)==null?void 0:e.week)===t?i.voyage:{week:t,lit:0,petals:[],chest:!1,echo:0}};function Ou(i,t,e,n=Date.now()){var o,a;const s=ms(n);if(t!==s.week||((o=i.voyage)==null?void 0:o.week)>t)return!1;const r=yo(i,t);if(e==="chest"){if(r.chest||r.lit!==4)return!1;r.chest=!0;const c=i.beacons??(i.beacons=[]);c.includes(s.season)||c.push(s.season),Ye(i,n),Re(i,"beacon"+s.season,1),Re(i,"coin",20)}else if(Number.isInteger(e)&&e>=4&&e<=6){if(r.petals.includes(e))return!1;if(r.petals.push(e),r.petals.length===3){const c=i.visitors??(i.visitors=[]),l=ll[s.season][2];c.includes(l)||c.push(l),Ye(i,n),Re(i,"dust",3)}}else if(Number.isInteger(e)&&e>=0&&e<4)if(r.chest){if(r.echo>=5)return!1;if(r.echo=s.echo[r.echo]===e?r.echo+1:0,r.echo===5){const c=(a=i.album??(i.album={})).plumes??(a.plumes=[]);c.includes(s.season)||c.push(s.season),Ye(i,n),Re(i,"coin",35)}}else{if(r.lit===4)return!1;r.lit=s.order[r.lit]===e?r.lit+1:0}else return!1;return i.voyage=r,!0}const qe=6,fs=32,Bu=[3,7,14,12],Ii=i=>/鹿|鲸|狗/.test(i)?"ward":/狐|猫(?!头鹰)/.test(i)?"track":/鸟|雀|猫头鹰/.test(i)?"insight":"swift";function lo(i){let t=i*1987;const e=h=>(t=Math.imul(t,1664525)+1013904223>>>0,Math.floor(t/4294967296*h)),n=Array.from({length:qe*qe},()=>[]),s=[fs],r=new Set(s);for(;s.length;){const h=s.at(-1),g=[h-1,h+1,h-qe,h+qe].filter(m=>m>=0&&m<qe*qe&&!r.has(m)&&(Math.abs(h-m)===qe||Math.floor(h/qe)===Math.floor(m/qe)));if(!g.length){s.pop();continue}const v=g[e(g.length)];n[h].push(v),n[v].push(h),r.add(v),s.push(v)}function o(h,g){const v=[h],m=new Map([[h,null]]);for(const _ of v)for(const b of n[_])m.has(b)||(m.set(b,_),v.push(b));const d=[];for(let _=g;_!=null&&_!==h;_=m.get(_))d.unshift(_);return d}const a=n.map((h,g)=>g).sort((h,g)=>o(fs,h).length-o(fs,g).length),c=a.at(-1),l=[a[9+e(5)],a[21+e(6)]],f=a.filter(h=>h!==c&&h!==fs&&!l.includes(h)&&n[h].length===1).at(-1)??a[18],u=l.map(()=>1+e(13)),p=[e(3),e(3),e(3),e(3)];return{links:n,guardian:c,locks:l,secret:f,path:o,lamps:u,strikes:p}}function pa(i,t,e=0){var s;const n=yo(i,t);return(e?(s=n.islands)==null?void 0:s[e]:n.ruins)||{lit:[],chest:!1,won:!1}}function zu(i,t,e,n=Date.now(),s=0){var a;if(!Number.isInteger(s)||s<0||s>4||s===4&&!nr(i).every(Boolean)||ms(n).week!==t||((a=i.voyage)==null?void 0:a.week)>t)return!1;const r=yo(i,t),o=pa(i,t,s);if(e===0||e===1){if(o.lit.includes(e))return!1;o.lit.push(e)}else if(e==="chest"){if(o.chest)return!1;o.chest=!0,Ye(i,n),Re(i,"relic",1),Re(i,"dust",5)}else if(e==="won"){if(o.won||o.lit.length!==2)return!1;o.won=!0,Ye(i,n),Re(i,"coin",60),(i.album??(i.album={})).aegis=!0}else return!1;return o.chest&&o.won&&pf(i,s,n),s?(r.islands??(r.islands={}))[s]=o:r.ruins=o,i.voyage=r,df(i),s===4&&o.won&&(i.saga.victory=!0),!0}function pf(i,t,e){const n=i.album??(i.album={});n.lore=!0;const s=n.chapters??(n.chapters=[]);return s.includes(t)?!1:(s.push(t),Ye(i,e),Re(i,"totem"+t,1),!0)}function ku(i){var t;return!((t=i.album)!=null&&t.lore)||i.album.chapters?!1:pf(i,0,Date.now())}const ma={winter:["雪夜星环","Snow halo"],spring:["花雨星环","Petal halo"],summer:["潮光星环","Surf halo"],fall:["焰枫星环","Maple halo"]},Gu=[["吞日龙","Sun eater"],["虚空织者","Void weaver"],["万镜女王","Mirror queen"]],Hu=[["星井倒映出两个月亮。带走哪一枚？","Two moons in a well. Which will you take?",["满月 · 生命 +2","Full · +2 HP"],["弯月 · 星屑 +4","Crescent · +4 shards"]],["流浪铁匠愿意替你重铸一件装备。","A wandering smith offers a new tool.",["锻盾 · 护盾 +2","Shield · +2 blocks"],["铸钥 · 星钥 +1","Key · +1 skip"]],["迷路的星鲸背上藏着两份礼物。","A lost whale carries two gifts.",["鲸歌 · 洞察 +1","Song · +1 Sight"],["星贝 · 星屑 +5","Shell · +5 shards"]]],mf=[["心露 +2","Heal 2",3],["护盾 +2","Block 2",4],["星钥 +1","Key +1",5],["洞察 +1","Sight +1",6]],gf=[["初始生命","Starting HP"],["每层护盾","Floor shield"],["初始星屑","Starting shards"]];function Vu(i,t){const e=i.training;return!e||!gf[t]||e.levels[t]>=3||e.points<=e.levels[t]?!1:(e.points-=e.levels[t]+1,e.levels[t]++,!0)}function gs(i){const t=i.party.map(Ii),e=n=>t.includes(n);return[e("ward")&&i.skills[0]>0,e("track")&&i.skills[5]>0,e("swift")&&i.skills[3]>0,e("insight")&&i.skills[2]>0,i.party.includes("织夜")&&e("ward")]}const Wu=[["反震 · 击败精英回复 1 心","Rebound · Heal 1 on elite wins"],["寻金 · 击败梦魇多得 2 星屑","Prospect · +2 shards per mob"],["突袭 · 梦魇少一轮","Ambush · One less mob round"],["明镜 · 预知翻倍","Mirror · Double Sight"],["双星 · 每层多一盾","Twin stars · +1 shield per floor"]];function Ui(i){const t=Math.imul(i.seed,2654435761)+Math.imul(i.floor,2246822519)>>>0;return{event:t%3,elite:i.floor%2===0?(t>>>5)%2:-1,legend:i.floor%10===0?(Math.floor(i.floor/10)-1)%3:-1,sale:(t>>>9)%4}}function Xu(i,t){const{event:e,sale:n}=Ui(i);if(t==="gift0"||t==="gift1"){if(i.gift)return!1;i.gift=t;const s=t==="gift1";e===0&&(s?i.shards+=4:i.hp+=2),e===1&&(s?i.skills[4]++:i.shield+=2),e===2&&(s?i.shards+=5:i.skills[2]++)}else if(/^buy[0-3]$/.test(t)){const s=Number(t.at(-1)),r=mf[s][2]-+(s===n);if(i.shards<r||i.bought.includes(s))return!1;i.bought.push(s),i.shards-=r,s===0&&(i.hp+=2),s===1&&(i.shield+=2),s===2&&i.skills[4]++,s===3&&i.skills[2]++}else if(t==="vault"){if(!i.chest||i.vault)return!1;i.vault=!0,i.shards+=4,i.shield++}else return!1;return!0}function qu(i,t,e){var a;const{season:n,festival:s}=si(e),r=i.training??(i.training={points:0,levels:[0,0,0]}),o=Ui(t).legend>=0;if(r.points+=o?3:1,o&&(Re(i,"relic",1),Re(i,"coin",120)),r.season!==s&&(r.season=s,r.clears=0),r.clears++,r.clears===10){const c=(a=i.album??(i.album={})).mantles??(a.mantles=[]);c.includes(n[0])||c.push(n[0]),t.prize=n[0]}}const Wl=[["星盾 · 每层多挡一次","Ward · Block one more hit per floor"],["复苏 · 恢复 3 心","Bloom · Heal 3 hearts"],["洞察 · 每战多预知一次","Sight · One more reveal per battle"],["破阵 · 守护者少一轮","Breach · One less boss round"],["星钥 · 跳过一道机关","Key · Skip one puzzle"],["炼金 · 每层多得 15 月币","Alchemy · 15 extra coins per floor"]],Yu=[["焰尾蝠","Ember bat"],["棘刺灵","Thorn wisp"],["冰晶蛾","Frost moth"],["潮汐眼","Tide eye"]];function ga(i){let t=i.seed+Math.imul(i.floor,2654435761)>>>0;function e(h){return t=Math.imul(t,1664525)+1013904223>>>0,Math.floor(t/4294967296*h)}const n=lo(t),s=e(5),r=e(5),o=[e(4),e(4)],a=[e(5),e(5)];o[1]===o[0]&&(o[1]=(o[1]+1)%4);const c=[0,1,2,3,4,5].filter(h=>![0,3].includes(h)||i.skills[h]<4),l=Array.from({length:3},()=>c.splice(e(c.length),1)[0]),f=[...o,r].map((h,g)=>Array.from({length:g===2?Math.max(3,Math.min(16,4+Math.floor(i.floor/2))-Math.min(4,i.skills[3])):Math.min(6,1+Math.ceil(i.floor/4))},(v,m)=>[e(3),(h+m+e(3))%3])),{elite:u,legend:p}=Ui(i);if(u>=0&&f[u].push([e(3),1],[e(3),2]),gs(i)[2])for(const h of f.slice(0,2))h.pop();if(p>=0)for(let h=0;h<6;h++)f[2].push([e(3),(p+h)%3]);return{map:n,theme:s,boss:r,enemies:o,locks:a,draft:l,battles:f}}function xf(i){Object.assign(i,{lit:[],defeated:[],won:!1,chest:!1,gift:null,bought:[],vault:!1,prize:null,picked:!1,shield:(i.armor||0)+Number(gs(i)[4])+Math.min(4,i.skills[0])+Number(i.party.some(t=>Ii(t)==="ward"))})}function Ku(i,t,e){var s,r,o,a;if(!((s=i.saga)!=null&&s.reward)||!t.length||t.length>2||new Set(t).size!==t.length||!t.every(c=>e.includes(c)))return!1;const n={seed:Math.floor(Math.random()*2**32),floor:1,hp:5+(((r=i.training)==null?void 0:r.levels[0])||0),armor:((o=i.training)==null?void 0:o.levels[1])||0,shards:3+2*(((a=i.training)==null?void 0:a.levels[2])||0),party:t,skills:[0,0,0,0,0,0],rev:0};return xf(n),i.run=n,!0}function Zu(i,t,e){const n=i.run;if(!n||n.seed!==t.seed||n.rev!==t.rev||!n.hp)return!1;if(n.bought??(n.bought=[]),n.shards??(n.shards=3),n.won){if(e!=="next")return!1;n.floor++,xf(n)}else if(n.picked){if(e==="hit")n.shield?n.shield--:n.hp--;else if(e==="chest"){if(n.chest)return!1;n.chest=!0,n.hp++,Ye(i,Date.now()),Re(i,"dust",5)}else if(e==="mob0"||e==="mob1"){const s=Number(e.at(-1));if(n.defeated.includes(s))return!1;n.defeated.push(s);const r=Ui(n).elite===s;n.shards+=(r?5:2)+(gs(n)[1]?2:0),r&&gs(n)[0]&&n.hp++}else if([0,1,"skip0","skip1"].includes(e)){const s=Number(String(e).at(-1));if(!n.defeated.includes(s)||n.lit.includes(s))return!1;if(typeof e=="string"){if(!n.skills[4])return!1;n.skills[4]--}n.lit.push(s)}else if(e==="won"){if(n.lit.length!==2)return!1;n.won=!0,Ye(i,Date.now()),qu(i,n,Date.now()),Re(i,"coin",30+15*n.skills[5]),Re(i,"dust",5),n.floor%3===0&&Re(i,"relic",1),i.depth=Math.max(i.depth||0,n.floor),i.depth>=3&&((i.album??(i.album={})).eclipse=!0),i.depth>=5&&(i.saga.ascended=!0)}else if(!Xu(n,e))return!1}else{if(!ga(n).draft.includes(e))return!1;n.skills[e]++,n.picked=!0,e===1&&(n.hp+=3),e===0&&n.shield++}return n.rev++,!0}function Ju({title:i,hint:t,button:e,mode:n,archive:s,roster:r,selected:o,go:a,swap:c,save:l,r:f,plan:u}){const p=s.run,h=()=>c(0,!1),g=()=>c(0,"endless"),v=E("最高通关 ","Best clear ")+(s.depth||0),{season:m,festival:d}=si(Date.now()),_=s.training||{points:0,levels:[0,0,0]},b=_.season===d?_.clears:0,M=E(m[1],m[2])+" · "+Math.min(b,10)+"/10 "+E(...ma[m[0]]);if(n==="talents")i.textContent=E("永久天赋 · ","Talents · ")+_.points+E(" 点"," points"),t.textContent=E("新挑战生效。每级消耗 1 / 2 / 3 点。赛季累计通关 10 层得外观。","Applies to new runs. Levels cost 1 / 2 / 3 points. Clear 10 floors this season for a look. ")+M,gf.forEach(([y,S],x)=>e("train"+x,E(y,S)+" +"+_.levels[x]*(x===2?2:1)+" → "+(_.levels[x]===3?E("已满","MAX"):(x===2?2:1)*(_.levels[x]+1)),()=>{const T=en(I=>Vu(I,x));T&&(s.training=T.training,a("talents"))}).disabled=_.levels[x]>=3||_.points<=_.levels[x]),e("tower",E("返回","Back"),()=>a("tower"));else if(n==="fortune"){const[y,S,...x]=Hu[Ui(f).event];i.textContent=E("星途奇遇","Crossroads"),t.textContent=E(y,S),x.forEach((T,I)=>e("gift"+I,E(...T),()=>{l("gift"+I)&&a("")}))}else if(n==="vault")i.textContent=E("隐室 · 星砂宝库","Hidden vault"),t.textContent=f.vault?E("宝库已开启。","Vault claimed."):E("星门背后藏着古老的防护符。","An ancient ward glows behind the gate."),f.vault||e("claimVault",E("领取 4 星屑和 1 盾","Take 4 shards + 1 shield"),()=>{l("vault")&&a("vault")}),e("shop",E("神秘商店","Mystery shop"),()=>a("shop"));else if(n==="shop")i.textContent=E("神秘商店 · 星屑 ","Mystery shop · Shards ")+(f.shards??3),t.textContent=E("每种商品每层限购一次。★ 本层特价","One of each per floor. ★ Floor deal"),mf.forEach(([y,S,x],T)=>{var F;const I=T===Ui(f).sale,w=x-Number(I),L=(F=f.bought)==null?void 0:F.includes(T);e("buy"+T,(I?"★ ":"")+E(y,S)+" · "+(L?E("售罄","Sold"):w+" ✦"),()=>{l("buy"+T)&&a("shop")}).disabled=L||(f.shards??3)<w});else if(n==="tower")i.textContent=E("无尽梦境","Endless dreams")+" · "+v,t.textContent=E("两名伙伴同行。每层击退两只梦魇、解机关、挑战守护者。第三层解锁蚀月羽冠，第五层织夜进化。","Bring up to two friends. Defeat two nightmares, solve seals and face a keeper. Floor 3 grants the Eclipse crest. Nightweaver evolves on floor 5."),t.textContent+=" "+M,e("talents",E("永久天赋 ","Talents ")+_.points,()=>a("talents")),p!=null&&p.hp&&e("resumeRun",E("续玩 · 第 ","Resume · F")+p.floor+" ♥"+p.hp,g),e("party",E("新挑战","New run"),()=>a("party"));else if(n==="party"){i.textContent=E("选择伙伴 ","Choose party ")+o.length+"/2",t.textContent=p!=null&&p.hp?E("开始新挑战会替换当前挑战进度，保留纪录与奖励。","Starting replaces this run. Records and rewards stay."):E("选择一至两名伙伴。每层选一次强化。","Select one or two friends. Draft one perk per floor."),t.textContent+=E(" 鹿配星盾、狐配炼金、疾行配破阵、洞察伙伴配洞察。织夜与守护伙伴每层多一盾。"," Pair Ward with deer, Alchemy with foxes, Breach with Dash and Sight with Insight. Nightweaver + a defender adds a shield.");for(const[y,S]of r.entries())e("ally"+y,(o.includes(S)?"✓ ":"")+ge(S),()=>{const x=o.indexOf(S);x>=0?o.splice(x,1):(o.length===2&&o.shift(),o.push(S)),a("party")});e("startRun",E("开始挑战","Begin run"),()=>{en(y=>Ku(y,o,r))?g():t.textContent=E("存档失败，请重试","Could not save. Retry.")}).disabled=!o.length}else if(n==="draft"){i.textContent=E("第 ","Floor ")+f.floor+E(" 层 · 选择强化"," · Pick a perk")+" ♥"+f.hp,t.textContent=E("本局持续生效。护盾强化上限 4，破阵上限 4。","Run perks persist. Ward and Breach cap at 4.");for(const y of u.draft)e("perk"+y,E(...Wl[y]),()=>{l(y)&&a("fortune")})}else n==="lost"?(i.textContent=E("梦醒 · 第 ","Awake · Floor ")+f.floor+" · "+v,t.textContent=E("本局结束，已获得的奖励保留。","Run over. Your earned rewards are safe."),e("retry",E("重新组队","New party"),()=>a("party")),e("leaveRun",E("返回主线","Back to saga"),h)):n==="cleared"?(i.textContent=E("通关 · 第 ","Cleared · Floor ")+f.floor+" · "+v,t.textContent="✦ "+(30+15*f.skills[5])+E(" 月币 · 5 星砂"," coins · 5 dust")+(f.floor%3===0?E(" · 古钥匙"," · Ancient key"):"")+(f.floor===3?E(" · 蚀月羽冠已解锁，前往收藏册穿戴。"," · Eclipse crest unlocked in Companions."):"")+(f.floor===5?E(" · 织夜进化为星翼形态，每战额外预知一次。"," · Nightweaver evolved into Starwing. One extra reveal per fight."):""),t.textContent+=(f.floor%10===0?E(" · 传说奖励 +120 月币、古钥匙、3 天赋点"," · Legendary bonus +120 coins, key, 3 talent points"):E(" · 天赋点 +1"," · Talent +1"))+" · "+(f.prize?E("解锁 ","Unlocked ")+E(...ma[f.prize]):M),e("nextFloor",E("下一层","Next floor"),()=>{l("next")&&g()}),e("leaveRun",E("稍后继续","Save & exit"),h)):(i.textContent=f.party.map(y=>ge(y)).join(" × ")+" · "+v,t.textContent="♥ "+f.hp+" · ♢ "+f.shield+`
`+f.skills.map((y,S)=>y?E(...Wl[S]).split(" · ")[0]+" ×"+y:"").filter(Boolean).join(" · "),t.textContent+=" · "+gs(f).map((y,S)=>y?E(...Wu[S]):"").filter(Boolean).join(" · "),e("shop",E("神秘商店","Mystery shop"),()=>a("shop")),f.gift||e("fortune",E("奇遇","Encounter"),()=>a("fortune")),e("leaveRun",E("保存并返回","Save & exit"),h))}const _f=i=>[0,1,2,3].every(t=>{var e;return(e=i==null?void 0:i.endings)==null?void 0:e.includes(t)}),Di=i=>{var t,e;return((e=(t=i.saga)==null?void 0:t.night)==null?void 0:e.rooms.filter(n=>n.won).length)||0};function $u(i){const t=i.saga;if(!(t!=null&&t.reward)||t.night)return!1;const e=[0,1,2,3,4];for(let n=4;n>0;n--){const s=Math.floor(Math.random()*(n+1));[e[n],e[s]]=[e[s],e[n]]}return t.night={seed:Math.floor(Math.random()*1e8),rooms:e.map(n=>({event:n,lit:[],won:!1,chest:!1}))},!0}function Qu(i,t){const e=lo(i+t*3571);return e.strikes.push(...lo(i+t*3571+1).strikes.slice(0,t===4?4:2)),e}const ju=(i,t)=>(i.event+t+(t%2?1:0)+Math.floor(t/3))%3;function th(i,t,e){var s,r;const n=(r=(s=i.saga)==null?void 0:s.night)==null?void 0:r.rooms[t];if(!n||t>Di(i))return!1;if(e===0||e===1){if(n.lit.includes(e))return!1;n.lit.push(e)}else if(e==="chest"){if(n.chest)return!1;n.chest=!0,Ye(i,Date.now()),Re(i,"dust",15)}else if(e==="listen"||e==="guard"){if(n.choice||n.lit.length!==2)return!1;n.choice=e}else if(e==="won"){if(!n.choice||n.won||n.lit.length!==2)return!1;n.won=!0,Ye(i,Date.now()),Re(i,"coin",100),t===4&&Re(i,"totem5",1)}else return!1;return!0}function eh(i){var t;return!((t=i.saga)!=null&&t.victory)||!_f(i.saga)||i.saga.dawn?!1:(Ye(i,Date.now()),Re(i,"totem6",1),i.saga.dawn=!0,!0)}const nh=[["无声的钟","Silent bell","钟摆停在你出生前一刻。","The pendulum stopped just before your birth.","钟里藏着你第一次笑的声音。","Inside the bell you hear your very first laugh."],["逆流来信","Letter upstream","一封湿透的信逆流而上，收件人是织夜。","A sodden letter floats upstream to Nightweaver.","信上只有一行：这次，换我等你回家。","One line remains. “My turn to wait for you at home.”"],["睡着的树","Sleeping tree","树在梦里轻声喊你的名字。","A tree whispers your name in its sleep.","树根缠着一枚旧路标，箭头指向你的枕边。","Roots cradle a signpost pointing to your pillow."],["雪中足迹","Snow prints","身后的脚印比你们多一双。","An extra trail of footsteps follows you.","是年幼的织夜。它一直害怕独自醒来。","A younger Nightweaver was afraid to wake alone."],["掉色的星","Fading star","星星的光从织夜指尖漏下。","Starlight slips through Nightweaver’s fingers.","每一束光都是一个醒来后仍记得它的人。","Each ray belongs to someone who remembered it after waking."]];/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const cl="188",ih=0,Xl=1,sh=2,Zs=1,rh=2,Xs=3,Fi=0,cn=1,Cn=2,us=0,Js=1,ir=2,ql=3,Yl=4,oh=5,ls=100,ah=101,lh=102,ch=103,fh=104,uh=200,hh=201,dh=202,ph=203,vf=204,Mf=205,mh=206,gh=207,xh=208,_h=209,vh=210,Mh=211,Sh=212,yh=213,bh=214,xa=0,_a=1,va=2,sr=3,Ma=4,Sa=5,ya=6,ba=7,fl=0,wh=1,Eh=2,ni=0,Sf=1,yf=2,bf=3,wf=4,Ef=5,Tf=6,Af=7,Rf=300,xi=301,Oi=302,jr=303,to=304,wa=1e3,ei=1001,Ea=1002,Ne=1003,Ro=1004,Kl=1005,hn=1006,Th=1007,xs=1008,xn=1009,Cf=1010,Pf=1011,rr=1012,ul=1013,Wn=1014,_n=1015,Xn=1016,hl=1017,dl=1018,_s=1020,Lf=35902,Df=35899,If=1021,Nf=1022,Vn=1023,ri=1026,Qn=1027,pl=1028,ml=1029,Bi=1030,gl=1031,xl=1033,eo=33776,no=33777,io=33778,so=33779,Ta=35840,Aa=35841,Ra=35842,Ca=35843,Pa=36196,La=37492,Da=37496,Ia=37488,Na=37489,co=37490,Ua=37491,Fa=37808,Oa=37809,Ba=37810,za=37811,ka=37812,Ga=37813,Ha=37814,Va=37815,Wa=37816,Xa=37817,qa=37818,Ya=37819,Ka=37820,Za=37821,Ja=36492,$a=36494,Qa=36495,ja=36283,tl=36284,fo=36285,el=36286,Ah=3200,uo=0,Rh=1,gi="",gn="srgb",ho="srgb-linear",po="linear",Ee="srgb",Co=7680,Ch=519,Ph=512,Lh=513,Dh=514,Uf=515,Ih=516,Nh=517,Ff=518,Of=519,Bf=35044,Zl="300 es",Pn=2e3,or=2001;function Uh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ar(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Fh(){const i=ar("canvas");return i.style.display="block",i}const Jl={};function mo(...i){const t="THREE."+i.shift();console.log(t,...i)}function zf(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function oe(...i){i=zf(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ve(...i){i=zf(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ln(...i){const t=i.join(" ");t in Jl||(Jl[t]=!0,oe(...i))}function Oh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Bh={[xa]:xa,[va]:ya,[Ma]:Ma,[sr]:Sa,[_a]:_a,[ya]:va,[ba]:ba,[Sa]:sr};class zi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let $l=1234567;const $s=Math.PI/180,lr=180/Math.PI;function vi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qe[i&255]+Qe[i>>8&255]+Qe[i>>16&255]+Qe[i>>24&255]+"-"+Qe[t&255]+Qe[t>>8&255]+"-"+Qe[t>>16&15|64]+Qe[t>>24&255]+"-"+Qe[e&63|128]+Qe[e>>8&255]+"-"+Qe[e>>16&255]+Qe[e>>24&255]+Qe[n&255]+Qe[n>>8&255]+Qe[n>>16&255]+Qe[n>>24&255]).toLowerCase()}function ce(i,t,e){return Math.max(t,Math.min(e,i))}function _l(i,t){return(i%t+t)%t}function zh(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function kh(i,t,e){return i!==t?(e-i)/(t-i):0}function Qs(i,t,e){return(1-e)*i+e*t}function Gh(i,t,e,n){return Qs(i,t,1-Math.exp(-e*n))}function Hh(i,t=1){return t-Math.abs(_l(i,t*2)-t)}function Vh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Wh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Xh(i,t){return i+Math.floor(Math.random()*(t-i+1))}function qh(i,t){return i+Math.random()*(t-i)}function Yh(i){return i*(.5-Math.random())}function Kh(i){i!==void 0&&($l=i);let t=$l+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Zh(i){return i*$s}function Jh(i){return i*lr}function $h(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Qh(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function go(i){return Math.pow(2,Math.floor(Math.log2(i)))}function jh(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),f=o((t+n)/2),u=r((t-n)/2),p=o((t-n)/2),h=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*f,c*u,c*p,a*l);break;case"YZY":i.set(c*p,a*f,c*u,a*l);break;case"ZXZ":i.set(c*u,c*p,a*f,a*l);break;case"XZX":i.set(a*f,c*g,c*h,a*l);break;case"YXY":i.set(c*h,a*f,c*g,a*l);break;case"ZYZ":i.set(c*g,c*h,a*f,a*l);break;default:oe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function bo(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function vl(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;const e=bo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Ml(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;const e=bo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}const vs={DEG2RAD:$s,RAD2DEG:lr,generateUUID:vi,clamp:ce,euclideanModulo:_l,mapLinear:zh,inverseLerp:kh,lerp:Qs,damp:Gh,pingpong:Hh,smoothstep:Vh,smootherstep:Wh,randInt:Xh,randFloat:qh,randFloatSpread:Yh,seededRandom:Kh,degToRad:Zh,radToDeg:Jh,isPowerOfTwo:$h,ceilPowerOfTwo:Qh,floorPowerOfTwo:go,setQuaternionFromProperEuler:jh,normalize:Ml,denormalize:vl},Bl=class Bl{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Bl.prototype.isVector2=!0;let qt=Bl;class Ts{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],f=n[s+2],u=n[s+3],p=r[o+0],h=r[o+1],g=r[o+2],v=r[o+3];if(u!==v||c!==p||l!==h||f!==g){let m=c*p+l*h+f*g+u*v;m<0&&(p=-p,h=-h,g=-g,v=-v,m=-m);let d=1-a;if(m<.9995){const _=Math.acos(m),b=Math.sin(_);d=Math.sin(d*_)/b,a=Math.sin(a*_)/b,c=c*d+p*a,l=l*d+h*a,f=f*d+g*a,u=u*d+v*a}else{c=c*d+p*a,l=l*d+h*a,f=f*d+g*a,u=u*d+v*a;const _=1/Math.sqrt(c*c+l*l+f*f+u*u);c*=_,l*=_,f*=_,u*=_}}t[e]=c,t[e+1]=l,t[e+2]=f,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],f=n[s+3],u=r[o],p=r[o+1],h=r[o+2],g=r[o+3];return t[e]=a*g+f*u+c*h-l*p,t[e+1]=c*g+f*p+l*u-a*h,t[e+2]=l*g+f*h+a*p-c*u,t[e+3]=f*g-a*u-c*p-l*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),f=a(s/2),u=a(r/2),p=c(n/2),h=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=p*f*u+l*h*g,this._y=l*h*u-p*f*g,this._z=l*f*g+p*h*u,this._w=l*f*u-p*h*g;break;case"YXZ":this._x=p*f*u+l*h*g,this._y=l*h*u-p*f*g,this._z=l*f*g-p*h*u,this._w=l*f*u+p*h*g;break;case"ZXY":this._x=p*f*u-l*h*g,this._y=l*h*u+p*f*g,this._z=l*f*g+p*h*u,this._w=l*f*u-p*h*g;break;case"ZYX":this._x=p*f*u-l*h*g,this._y=l*h*u+p*f*g,this._z=l*f*g-p*h*u,this._w=l*f*u+p*h*g;break;case"YZX":this._x=p*f*u+l*h*g,this._y=l*h*u+p*f*g,this._z=l*f*g-p*h*u,this._w=l*f*u-p*h*g;break;case"XZY":this._x=p*f*u-l*h*g,this._y=l*h*u-p*f*g,this._z=l*f*g+p*h*u,this._w=l*f*u+p*h*g;break;default:oe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],f=e[6],u=e[10],p=n+a+u;if(p>0){const h=.5/Math.sqrt(p+1);this._w=.25/h,this._x=(f-c)*h,this._y=(r-l)*h,this._z=(o-s)*h}else if(n>a&&n>u){const h=2*Math.sqrt(1+n-a-u);this._w=(f-c)/h,this._x=.25*h,this._y=(s+o)/h,this._z=(r+l)/h}else if(a>u){const h=2*Math.sqrt(1+a-n-u);this._w=(r-l)/h,this._x=(s+o)/h,this._y=.25*h,this._z=(c+f)/h}else{const h=2*Math.sqrt(1+u-n-a);this._w=(o-s)/h,this._x=(r+l)/h,this._y=(c+f)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,f=e._w;return this._x=n*f+o*a+s*l-r*c,this._y=s*f+o*c+r*a-n*l,this._z=r*f+o*l+n*c-s*a,this._w=o*f-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){const l=Math.acos(a),f=Math.sin(l);c=Math.sin(c*l)/f,e=Math.sin(e*l)/f,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const zl=class zl{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ql.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ql.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),f=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*f,this.y=n+c*f+a*l-r*u,this.z=s+c*u+r*f-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Po.copy(this).projectOnVector(t),this.sub(Po)}reflect(t){return this.sub(Po.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};zl.prototype.isVector3=!0;let $=zl;const Po=new $,Ql=new Ts,kl=class kl{constructor(t,e,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){const f=this.elements;return f[0]=t,f[1]=s,f[2]=a,f[3]=e,f[4]=r,f[5]=c,f[6]=n,f[7]=o,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],f=n[4],u=n[7],p=n[2],h=n[5],g=n[8],v=s[0],m=s[3],d=s[6],_=s[1],b=s[4],M=s[7],y=s[2],S=s[5],x=s[8];return r[0]=o*v+a*_+c*y,r[3]=o*m+a*b+c*S,r[6]=o*d+a*M+c*x,r[1]=l*v+f*_+u*y,r[4]=l*m+f*b+u*S,r[7]=l*d+f*M+u*x,r[2]=p*v+h*_+g*y,r[5]=p*m+h*b+g*S,r[8]=p*d+h*M+g*x,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8];return e*o*f-e*a*l-n*r*f+n*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8],u=f*o-a*l,p=a*c-f*r,h=l*r-o*c,g=e*u+n*p+s*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(s*l-f*n)*v,t[2]=(a*n-s*o)*v,t[3]=p*v,t[4]=(f*e-s*c)*v,t[5]=(s*r-a*e)*v,t[6]=h*v,t[7]=(n*c-l*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return Ln("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Lo.makeScale(t,e)),this}rotate(t){return Ln("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Lo.makeRotation(-t)),this}translate(t,e){return Ln("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Lo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};kl.prototype.isMatrix3=!0;let ae=kl;const Lo=new ae,jl=new ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),tc=new ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function td(){const i={enabled:!0,workingColorSpace:ho,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ee&&(s.r=ii(s.r),s.g=ii(s.g),s.b=ii(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ee&&(s.r=hs(s.r),s.g=hs(s.g),s.b=hs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gi?po:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ho]:{primaries:t,whitePoint:n,transfer:po,toXYZ:jl,fromXYZ:tc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:gn},outputColorSpaceConfig:{drawingBufferColorSpace:gn}},[gn]:{primaries:t,whitePoint:n,transfer:Ee,toXYZ:jl,fromXYZ:tc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:gn}}}),i}const xe=td();function ii(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function hs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Vi;class ed{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Vi===void 0&&(Vi=ar("canvas")),Vi.width=t.width,Vi.height=t.height;const s=Vi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Vi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ar("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ii(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ii(e[n]/255)*255):e[n]=ii(e[n]);return{data:e,width:t.width,height:t.height}}else return oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let nd=0;class Sl{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:nd++}),this.uuid=vi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Do(s[o].image)):r.push(Do(s[o]))}else r=Do(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Do(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ed.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(oe("Texture: Unable to serialize Texture."),{})}let id=0;const Io=new $;class Ke extends zi{constructor(t=Ke.DEFAULT_IMAGE,e=Ke.DEFAULT_MAPPING,n=ei,s=ei,r=hn,o=xs,a=Vn,c=xn,l=Ke.DEFAULT_ANISOTROPY,f=gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:id++}),this.uuid=vi(),this.name="",this.source=new Sl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new qt(0,0),this.repeat=new qt(1,1),this.center=new qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ae,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Io).x}get height(){return this.source.getSize(Io).y}get depth(){return this.source.getSize(Io).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){oe(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){oe(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Rf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case wa:t.x=t.x-Math.floor(t.x);break;case ei:t.x=t.x<0?0:1;break;case Ea:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case wa:t.y=t.y-Math.floor(t.y);break;case ei:t.y=t.y<0?0:1;break;case Ea:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ke.DEFAULT_IMAGE=null;Ke.DEFAULT_MAPPING=Rf;Ke.DEFAULT_ANISOTROPY=1;const Gl=class Gl{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){const e=ce(t.w,-1,1);this.w=2*Math.acos(e);const n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],f=c[4],u=c[8],p=c[1],h=c[5],g=c[9],v=c[2],m=c[6],d=c[10];if(Math.abs(f-p)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(f+p)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+h+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const b=(l+1)/2,M=(h+1)/2,y=(d+1)/2,S=(f+p)/4,x=(u+v)/4,T=(g+m)/4;return b>M&&b>y?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=S/n,r=x/n):M>y?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=S/s,r=T/s):y<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(y),n=x/r,s=T/r),this.set(n,s,r,e),this}let _=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(p-f)*(p-f));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-v)/_,this.z=(p-f)/_,this.w=Math.acos((l+h+d-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this.w=ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this.w=ce(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Gl.prototype.isVector4=!0;let Pe=Gl;class sd extends zi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Pe(0,0,t,e),this.scissorTest=!1,this.viewport=new Pe(0,0,t,e),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ke({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:hn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){const a=this.textures[r],c=a.images?a.images[0]:a.image;c.width=t,c.height=e,c.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Sl(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Dn extends sd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class kf extends Ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ne,this.minFilter=Ne,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class rd extends Ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ne,this.minFilter=Ne,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const So=class So{constructor(t,e,n,s,r,o,a,c,l,f,u,p,h,g,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,f,u,p,h,g,v,m)}set(t,e,n,s,r,o,a,c,l,f,u,p,h,g,v,m){const d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=f,d[10]=u,d[14]=p,d[3]=h,d[7]=g,d[11]=v,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new So().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,s=1/Wi.setFromMatrixColumn(t,0).length(),r=1/Wi.setFromMatrixColumn(t,1).length(),o=1/Wi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),f=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const p=o*f,h=o*u,g=a*f,v=a*u;e[0]=c*f,e[4]=-c*u,e[8]=l,e[1]=h+g*l,e[5]=p-v*l,e[9]=-a*c,e[2]=v-p*l,e[6]=g+h*l,e[10]=o*c}else if(t.order==="YXZ"){const p=c*f,h=c*u,g=l*f,v=l*u;e[0]=p+v*a,e[4]=g*a-h,e[8]=o*l,e[1]=o*u,e[5]=o*f,e[9]=-a,e[2]=h*a-g,e[6]=v+p*a,e[10]=o*c}else if(t.order==="ZXY"){const p=c*f,h=c*u,g=l*f,v=l*u;e[0]=p-v*a,e[4]=-o*u,e[8]=g+h*a,e[1]=h+g*a,e[5]=o*f,e[9]=v-p*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const p=o*f,h=o*u,g=a*f,v=a*u;e[0]=c*f,e[4]=g*l-h,e[8]=p*l+v,e[1]=c*u,e[5]=v*l+p,e[9]=h*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const p=o*c,h=o*l,g=a*c,v=a*l;e[0]=c*f,e[4]=v-p*u,e[8]=g*u+h,e[1]=u,e[5]=o*f,e[9]=-a*f,e[2]=-l*f,e[6]=h*u+g,e[10]=p-v*u}else if(t.order==="XZY"){const p=o*c,h=o*l,g=a*c,v=a*l;e[0]=c*f,e[4]=-u,e[8]=l*f,e[1]=p*u+v,e[5]=o*f,e[9]=h*u-g,e[2]=g*u-h,e[6]=a*f,e[10]=v*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(od,t,ad)}lookAt(t,e,n){const s=this.elements;return pn.subVectors(t,e),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),hi.crossVectors(n,pn),hi.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),hi.crossVectors(n,pn)),hi.normalize(),_r.crossVectors(pn,hi),s[0]=hi.x,s[4]=_r.x,s[8]=pn.x,s[1]=hi.y,s[5]=_r.y,s[9]=pn.y,s[2]=hi.z,s[6]=_r.z,s[10]=pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],f=n[1],u=n[5],p=n[9],h=n[13],g=n[2],v=n[6],m=n[10],d=n[14],_=n[3],b=n[7],M=n[11],y=n[15],S=s[0],x=s[4],T=s[8],I=s[12],w=s[1],L=s[5],F=s[9],R=s[13],V=s[2],k=s[6],N=s[10],z=s[14],Y=s[3],P=s[7],Z=s[11],dt=s[15];return r[0]=o*S+a*w+c*V+l*Y,r[4]=o*x+a*L+c*k+l*P,r[8]=o*T+a*F+c*N+l*Z,r[12]=o*I+a*R+c*z+l*dt,r[1]=f*S+u*w+p*V+h*Y,r[5]=f*x+u*L+p*k+h*P,r[9]=f*T+u*F+p*N+h*Z,r[13]=f*I+u*R+p*z+h*dt,r[2]=g*S+v*w+m*V+d*Y,r[6]=g*x+v*L+m*k+d*P,r[10]=g*T+v*F+m*N+d*Z,r[14]=g*I+v*R+m*z+d*dt,r[3]=_*S+b*w+M*V+y*Y,r[7]=_*x+b*L+M*k+y*P,r[11]=_*T+b*F+M*N+y*Z,r[15]=_*I+b*R+M*z+y*dt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],f=t[2],u=t[6],p=t[10],h=t[14],g=t[3],v=t[7],m=t[11],d=t[15],_=c*h-l*p,b=a*h-l*u,M=a*p-c*u,y=o*h-l*f,S=o*p-c*f,x=o*u-a*f;return e*(v*_-m*b+d*M)-n*(g*_-m*y+d*S)+s*(g*b-v*y+d*x)-r*(g*M-v*S+m*x)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],f=t[10];return e*(o*f-a*l)-n*(r*f-a*c)+s*(r*l-o*c)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8],u=t[9],p=t[10],h=t[11],g=t[12],v=t[13],m=t[14],d=t[15],_=e*a-n*o,b=e*c-s*o,M=e*l-r*o,y=n*c-s*a,S=n*l-r*a,x=s*l-r*c,T=f*v-u*g,I=f*m-p*g,w=f*d-h*g,L=u*m-p*v,F=u*d-h*v,R=p*d-h*m,V=_*R-b*F+M*L+y*w-S*I+x*T;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const k=1/V;return t[0]=(a*R-c*F+l*L)*k,t[1]=(s*F-n*R-r*L)*k,t[2]=(v*x-m*S+d*y)*k,t[3]=(p*S-u*x-h*y)*k,t[4]=(c*w-o*R-l*I)*k,t[5]=(e*R-s*w+r*I)*k,t[6]=(m*M-g*x-d*b)*k,t[7]=(f*x-p*M+h*b)*k,t[8]=(o*F-a*w+l*T)*k,t[9]=(n*w-e*F-r*T)*k,t[10]=(g*S-v*M+d*_)*k,t[11]=(u*M-f*S-h*_)*k,t[12]=(a*I-o*L-c*T)*k,t[13]=(e*L-n*I+s*T)*k,t[14]=(v*b-g*y-m*_)*k,t[15]=(f*y-u*b+p*_)*k,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,f=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,f*a+n,f*c-s*o,0,l*c-s*a,f*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,f=o+o,u=a+a,p=r*l,h=r*f,g=r*u,v=o*f,m=o*u,d=a*u,_=c*l,b=c*f,M=c*u,y=n.x,S=n.y,x=n.z;return s[0]=(1-(v+d))*y,s[1]=(h+M)*y,s[2]=(g-b)*y,s[3]=0,s[4]=(h-M)*S,s[5]=(1-(p+d))*S,s[6]=(m+_)*S,s[7]=0,s[8]=(g+b)*x,s[9]=(m-_)*x,s[10]=(1-(p+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Wi.set(s[0],s[1],s[2]).length();const a=Wi.set(s[4],s[5],s[6]).length(),c=Wi.set(s[8],s[9],s[10]).length();r<0&&(o=-o),wn.copy(this);const l=1/o,f=1/a,u=1/c;return wn.elements[0]*=l,wn.elements[1]*=l,wn.elements[2]*=l,wn.elements[4]*=f,wn.elements[5]*=f,wn.elements[6]*=f,wn.elements[8]*=u,wn.elements[9]*=u,wn.elements[10]*=u,e.setFromRotationMatrix(wn),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,s,r,o,a=Pn,c=!1){const l=this.elements,f=2*r/(e-t),u=2*r/(n-s),p=(e+t)/(e-t),h=(n+s)/(n-s);let g,v;if(c)g=r/(o-r),v=o*r/(o-r);else if(a===Pn)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===or)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=u,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Pn,c=!1){const l=this.elements,f=2/(e-t),u=2/(n-s),p=-(e+t)/(e-t),h=-(n+s)/(n-s);let g,v;if(c)g=1/(o-r),v=o/(o-r);else if(a===Pn)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===or)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=u,l[9]=0,l[13]=h,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};So.prototype.isMatrix4=!0;let ye=So;const Wi=new $,wn=new ye,od=new $(0,0,0),ad=new $(1,1,1),hi=new $,_r=new $,pn=new $,ec=new ye,nc=new Ts;class oi{constructor(t=0,e=0,n=0,s=oi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],f=s[9],u=s[2],p=s[6],h=s[10];switch(e){case"XYZ":this._y=Math.asin(ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,h),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ce(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,h),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ce(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,h),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ce(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,h),this._y=0);break;default:oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ec.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ec,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return nc.setFromEuler(this),this.setFromQuaternion(nc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}oi.DEFAULT_ORDER="XYZ";class yl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let ld=0;const ic=new $,Xi=new Ts,qn=new ye,vr=new $,Ds=new $,cd=new $,fd=new Ts,sc=new $(1,0,0),rc=new $(0,1,0),oc=new $(0,0,1),ac={type:"added"},ud={type:"removed"},qi={type:"childadded",child:null},No={type:"childremoved",child:null};let Uo=!0,Fo=!0;class Ze extends zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ld++}),this.uuid=vi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ze.DEFAULT_UP.clone();const t=new $,e=new oi,n=new Ts,s=new $(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ye},normalMatrix:{value:new ae}}),this.matrix=new ye,this.matrixWorld=new ye,this.matrixAutoUpdate=Uo,this.matrixWorldAutoUpdate=Fo,this.matrixWorldNeedsUpdate=!1,this.layers=new yl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Xi.setFromAxisAngle(t,e),this.quaternion.multiply(Xi),this}rotateOnWorldAxis(t,e){return Xi.setFromAxisAngle(t,e),this.quaternion.premultiply(Xi),this}rotateX(t){return this.rotateOnAxis(sc,t)}rotateY(t){return this.rotateOnAxis(rc,t)}rotateZ(t){return this.rotateOnAxis(oc,t)}translateOnAxis(t,e){return ic.copy(t).applyQuaternion(this.quaternion),this.position.add(ic.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(sc,t)}translateY(t){return this.translateOnAxis(rc,t)}translateZ(t){return this.translateOnAxis(oc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(qn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?vr.copy(t):vr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ds.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qn.lookAt(Ds,vr,this.up):qn.lookAt(vr,Ds,this.up),this.quaternion.setFromRotationMatrix(qn),s&&(qn.extractRotation(s.matrixWorld),Xi.setFromRotationMatrix(qn),this.quaternion.premultiply(Xi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ve("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ac),qi.child=t,this.dispatchEvent(qi),qi.child=null):ve("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ud),No.child=t,this.dispatchEvent(No),No.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),qn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),qn.multiply(t.parent.matrixWorld)),t.applyMatrix4(qn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ac),qi.child=t,this.dispatchEvent(qi),qi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,t,cd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,fd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),f=o(t.images),u=o(t.shapes),p=o(t.skeletons),h=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),f.length>0&&(n.images=f),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),h.length>0&&(n.animations=h),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const c=[];for(const l in a){const f=a[l];delete f.metadata,c.push(f)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ln('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Uo}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ln('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Uo=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ln('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Fo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ln('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Fo=t}}Ze.DEFAULT_UP=new $(0,1,0);class Le extends Ze{constructor(){super(),this.isGroup=!0,this.type="Group"}}const hd={type:"move"};class Oo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),d=this._getHandJoint(l,v);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const f=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],p=f.position.distanceTo(u.position),h=.02,g=.005;l.inputState.pinching&&p>h+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&p<=h-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(hd)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Le;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Gf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},En={h:0,s:0,l:0},Ti={h:0,s:0,l:0};function Bo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class ne{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=gn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=xe.workingColorSpace){return this.r=t,this.g=e,this.b=n,xe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=xe.workingColorSpace){if(t=_l(t,1),e=ce(e,0,1),n=ce(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Bo(o,r,t+1/3),this.g=Bo(o,r,t),this.b=Bo(o,r,t-1/3)}return xe.colorSpaceToWorking(this,s),this}setStyle(t,e=gn){function n(r){r!==void 0&&parseFloat(r)<1&&oe("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:oe("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);oe("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=gn){const n=Gf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):oe("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ii(t.r),this.g=ii(t.g),this.b=ii(t.b),this}copyLinearToSRGB(t){return this.r=hs(t.r),this.g=hs(t.g),this.b=hs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=gn){return xe.workingToColorSpace(je.copy(this),t),Math.round(ce(je.r*255,0,255))*65536+Math.round(ce(je.g*255,0,255))*256+Math.round(ce(je.b*255,0,255))}getHexString(t=gn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(je.copy(this),e);const n=je.r,s=je.g,r=je.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const f=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=f<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=f,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(je.copy(this),e),t.r=je.r,t.g=je.g,t.b=je.b,t}getStyle(t=gn){xe.workingToColorSpace(je.copy(this),t);const e=je.r,n=je.g,s=je.b;return t!==gn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(En),this.setHSL(En.h+t,En.s+e,En.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(En),t.getHSL(Ti),En.s===0&&(En.h=Ti.h),Ti.s===0&&(Ti.h=En.h);const n=Qs(En.h,Ti.h,e),s=Qs(En.s,Ti.s,e),r=Qs(En.l,Ti.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const je=new ne;ne.NAMES=Gf;class As{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ne(t),this.density=e}clone(){return new As(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class hr extends Ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new oi,this.environmentIntensity=1,this.environmentRotation=new oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Tn=new $,Yn=new $,zo=new $,Kn=new $,Yi=new $,Ki=new $,lc=new $,ko=new $,Go=new $,Ho=new $,Vo=new Pe,Wo=new Pe,Xo=new Pe;class jn{constructor(t=new $,e=new $,n=new $){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Tn.subVectors(t,e),s.cross(Tn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Tn.subVectors(s,e),Yn.subVectors(n,e),zo.subVectors(t,e);const o=Tn.dot(Tn),a=Tn.dot(Yn),c=Tn.dot(zo),l=Yn.dot(Yn),f=Yn.dot(zo),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const p=1/u,h=(l*c-a*f)*p,g=(o*f-a*c)*p;return r.set(1-h-g,g,h)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Kn)===null?!1:Kn.x>=0&&Kn.y>=0&&Kn.x+Kn.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Kn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Kn.x),c.addScaledVector(o,Kn.y),c.addScaledVector(a,Kn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Vo.setScalar(0),Wo.setScalar(0),Xo.setScalar(0),Vo.fromBufferAttribute(t,e),Wo.fromBufferAttribute(t,n),Xo.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Vo,r.x),o.addScaledVector(Wo,r.y),o.addScaledVector(Xo,r.z),o}static isFrontFacing(t,e,n,s){return Tn.subVectors(n,e),Yn.subVectors(t,e),Tn.cross(Yn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Tn.subVectors(this.c,this.b),Yn.subVectors(this.a,this.b),Tn.cross(Yn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return jn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return jn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return jn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return jn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return jn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Yi.subVectors(s,n),Ki.subVectors(r,n),ko.subVectors(t,n);const c=Yi.dot(ko),l=Ki.dot(ko);if(c<=0&&l<=0)return e.copy(n);Go.subVectors(t,s);const f=Yi.dot(Go),u=Ki.dot(Go);if(f>=0&&u<=f)return e.copy(s);const p=c*u-f*l;if(p<=0&&c>=0&&f<=0&&c-f>0)return o=c/(c-f),e.copy(n).addScaledVector(Yi,o);Ho.subVectors(t,r);const h=Yi.dot(Ho),g=Ki.dot(Ho);if(g>=0&&h<=g)return e.copy(r);const v=h*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Ki,a);const m=f*g-h*u;if(m<=0&&u-f>=0&&h-g>=0)return lc.subVectors(r,s),a=(u-f)/(u-f+(h-g)),e.copy(s).addScaledVector(lc,a);const d=1/(m+v+p);return o=v*d,a=p*d,e.copy(n).addScaledVector(Yi,o).addScaledVector(Ki,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class ki{constructor(t=new $(1/0,1/0,1/0),e=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(An.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(An.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=An.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,An):An.fromBufferAttribute(r,o),An.applyMatrix4(t.matrixWorld),this.expandByPoint(An);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Mr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Mr.copy(n.boundingBox)),Mr.applyMatrix4(t.matrixWorld),this.union(Mr)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,An),An.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Is),Sr.subVectors(this.max,Is),Zi.subVectors(t.a,Is),Ji.subVectors(t.b,Is),$i.subVectors(t.c,Is),!qo(dd,Zi,Ji,$i,Sr)))return!1;di.subVectors(Ji,Zi),pi.subVectors($i,Ji),Ai.subVectors(Zi,$i);let e=[0,-di.z,di.y,0,-pi.z,pi.y,0,-Ai.z,Ai.y,di.z,0,-di.x,pi.z,0,-pi.x,Ai.z,0,-Ai.x,-di.y,di.x,0,-pi.y,pi.x,0,-Ai.y,Ai.x,0];return qo(e,Zi,Ji,$i,Sr)?(yr.crossVectors(di,pi),e=[yr.x,yr.y,yr.z],qo(e,Zi,Ji,$i,Sr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,An).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(An).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Zn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Zn=[new $,new $,new $,new $,new $,new $,new $,new $],An=new $,Mr=new ki,Zi=new $,Ji=new $,$i=new $,di=new $,pi=new $,Ai=new $,Is=new $,Sr=new $,yr=new $,Ri=new $,dd=[1,0,0,0,1,0,0,0,1];function qo(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ri.fromArray(i,r);const a=s.x*Math.abs(Ri.x)+s.y*Math.abs(Ri.y)+s.z*Math.abs(Ri.z),c=t.dot(Ri),l=e.dot(Ri),f=n.dot(Ri);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>a)return!1}return!0}const Oe=new $,br=new qt;let pd=0;class In extends zi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Bf,this.updateRanges=[],this.gpuType=_n,this.version=0,this._normalizationScale=t!==void 0?bo(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)br.fromBufferAttribute(this,e),br.applyMatrix3(t),this.setXY(e,br.x,br.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):vl(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ml(t,this.array)}}class Hf extends In{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Vf extends In{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class pe extends In{constructor(t,e,n){super(new Float32Array(t),e,n)}}const md=new ki,Ns=new $,Yo=new $;class Rs{constructor(t=new $,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):md.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ns.subVectors(t,this.center);const e=Ns.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ns,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Yo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ns.copy(t.center).add(Yo)),this.expandByPoint(Ns.copy(t.center).sub(Yo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let gd=0;const Mn=new ye,Ko=new Ze,Qi=new $,mn=new ki,Us=new ki,On=new $,wr=new $,Er=new $;class Ue extends zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=vi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Uh(t)?Vf:Hf)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ae().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Mn.makeRotationFromQuaternion(t),this.applyMatrix4(Mn),this}rotateX(t){return Mn.makeRotationX(t),this.applyMatrix4(Mn),this}rotateY(t){return Mn.makeRotationY(t),this.applyMatrix4(Mn),this}rotateZ(t){return Mn.makeRotationZ(t),this.applyMatrix4(Mn),this}translate(t,e,n){return Mn.makeTranslation(t,e,n),this.applyMatrix4(Mn),this}scale(t,e,n){return Mn.makeScale(t,e,n),this.applyMatrix4(Mn),this}lookAt(t){return Ko.lookAt(t),Ko.updateMatrix(),this.applyMatrix4(Ko.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qi).negate(),this.translate(Qi.x,Qi.y,Qi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new pe(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ki);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ve("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];mn.setFromBufferAttribute(r),this.morphTargetsRelative?(wr.addVectors(this.boundingBox.min,mn.min),Er.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(wr),this.boundingBox.expandByPoint(Er)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ve('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ve("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(t){const n=this.boundingSphere.center;if(mn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Us.setFromBufferAttribute(a),this.morphTargetsRelative?(wr.addVectors(mn.min,Us.min),Er.addVectors(mn.max,Us.max),mn.expandByPoint(wr),mn.expandByPoint(Er)):(mn.expandByPoint(Us.min),mn.expandByPoint(Us.max))}mn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)On.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(On));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,f=a.count;l<f;l++)On.fromBufferAttribute(a,l),c&&(Qi.fromBufferAttribute(t,l),On.add(Qi)),s=Math.max(s,n.distanceToSquared(On))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ve('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ve("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new In(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));const a=[],c=[],l=new Uint8Array(n.count);for(let I=0;I<n.count;I++)a[I]=new $,c[I]=new $;const f=new $,u=new $,p=new $,h=new qt,g=new qt,v=new qt,m=new $,d=new $;function _(I,w,L){l[I]=l[w]=l[L]=1,f.fromBufferAttribute(n,I),u.fromBufferAttribute(n,w),p.fromBufferAttribute(n,L),h.fromBufferAttribute(r,I),g.fromBufferAttribute(r,w),v.fromBufferAttribute(r,L),u.sub(f),p.sub(f),g.sub(h),v.sub(h);const F=1/(g.x*v.y-v.x*g.y);isFinite(F)&&(m.copy(u).multiplyScalar(v.y).addScaledVector(p,-g.y).multiplyScalar(F),d.copy(p).multiplyScalar(g.x).addScaledVector(u,-v.x).multiplyScalar(F),a[I].add(m),a[w].add(m),a[L].add(m),c[I].add(d),c[w].add(d),c[L].add(d))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let I=0,w=b.length;I<w;++I){const L=b[I],F=L.start,R=L.count;for(let V=F,k=Math.min(t.count,F+R);V<k;V+=3)_(t.getX(V+0),t.getX(V+1),t.getX(V+2))}const M=new $,y=new $,S=new $,x=new $;function T(I){S.fromBufferAttribute(s,I),x.copy(S);const w=a[I];M.copy(w),M.sub(S.multiplyScalar(S.dot(w))).normalize(),M.lengthSq()===0&&(Math.abs(x.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(x,M).normalize()),y.crossVectors(x,w);const F=y.dot(c[I])<0?-1:1;o.setXYZW(I,M.x,M.y,M.z,F)}for(let I=0,w=n.count;I<w;++I)l[I]&&T(I);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new In(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,h=n.count;p<h;p++)n.setXYZ(p,0,0,0);const s=new $,r=new $,o=new $,a=new $,c=new $,l=new $,f=new $,u=new $;if(t)for(let p=0,h=t.count;p<h;p+=3){const g=t.getX(p+0),v=t.getX(p+1),m=t.getX(p+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),f.subVectors(o,r),u.subVectors(s,r),f.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(f),c.add(f),l.add(f),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let p=0,h=e.count;p<h;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),f.subVectors(o,r),u.subVectors(s,r),f.cross(u),n.setXYZ(p+0,f.x,f.y,f.z),n.setXYZ(p+1,f.x,f.y,f.z),n.setXYZ(p+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)On.fromBufferAttribute(t,e),On.normalize(),t.setXYZ(e,On.x,On.y,On.z)}toNonIndexed(){function t(a,c){const l=a.array,f=a.itemSize,u=a.normalized,p=new l.constructor(c.length*f);let h=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?h=c[v]*a.data.stride+a.offset:h=c[v]*f;for(let d=0;d<f;d++)p[g++]=l[h++]}return new In(p,f,u)}if(this.index===null)return oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ue,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let f=0,u=l.length;f<u;f++){const p=l[f],h=t(p,n);c.push(h)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],f=[];for(let u=0,p=l.length;u<p;u++){const h=l[u];f.push(h.toJSON(t.data))}f.length>0&&(s[c]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const l in s){const f=s[l];this.setAttribute(l,f.clone(e))}const r=t.morphAttributes;for(const l in r){const f=[],u=r[l];for(let p=0,h=u.length;p<h;p++)f.push(u[p].clone(e));this.morphAttributes[l]=f}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,f=o.length;l<f;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class xd{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Bf,this.updateRanges=[],this.version=0,this.uuid=vi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=cc(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=cc(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function cc(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=vi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const rn=new $;class xo{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?bo(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix4(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyNormalMatrix(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.transformDirection(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){mo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new In(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new xo(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){mo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):vl(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ml(t,this.data.array)}}const Zo=new $,_d=new $,vd=new ae;class Rn{constructor(t=new $(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Zo.subVectors(n,e).cross(_d.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const s=t.delta(Zo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||vd.getNormalMatrix(t),s=this.coplanarPoint(Zo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let Md=0;class Mi extends zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Md++}),this.uuid=vi(),this.name="",this.type="Material",this.blending=Js,this.side=Fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vf,this.blendDst=Mf,this.blendEquation=ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ne(0,0,0),this.blendAlpha=0,this.depthFunc=sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ch,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Co,this.stencilZFail=Co,this.stencilZPass=Co,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){oe(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){oe(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ne().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Rn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new qt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new qt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Wf extends Mi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ne(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ji;const Fs=new $,ts=new $,es=new $,ns=new qt,Os=new qt,Xf=new ye,Tr=new $,Bs=new $,Ar=new $,fc=new qt,Jo=new qt,uc=new qt;class Sd extends Ze{constructor(t=new Wf){if(super(),this.isSprite=!0,this.type="Sprite",ji===void 0){ji=new Ue;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new xd(e,5);ji.setIndex([0,1,2,0,2,3]),ji.setAttribute("position",new xo(n,3,0,!1)),ji.setAttribute("uv",new xo(n,2,3,!1))}this.geometry=ji,this.material=t,this.center=new qt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ve('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ts.setFromMatrixScale(this.matrixWorld),Xf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),es.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ts.multiplyScalar(-es.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;Rr(Tr.set(-.5,-.5,0),es,o,ts,s,r),Rr(Bs.set(.5,-.5,0),es,o,ts,s,r),Rr(Ar.set(.5,.5,0),es,o,ts,s,r),fc.set(0,0),Jo.set(1,0),uc.set(1,1);let a=t.ray.intersectTriangle(Tr,Bs,Ar,!1,Fs);if(a===null&&(Rr(Bs.set(-.5,.5,0),es,o,ts,s,r),Jo.set(0,1),a=t.ray.intersectTriangle(Tr,Ar,Bs,!1,Fs),a===null))return;const c=t.ray.origin.distanceTo(Fs);c<t.near||c>t.far||e.push({distance:c,point:Fs.clone(),uv:jn.getInterpolation(Fs,Tr,Bs,Ar,fc,Jo,uc,new qt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}}function Rr(i,t,e,n,s,r){ns.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Os.x=r*ns.x-s*ns.y,Os.y=s*ns.x+r*ns.y):Os.copy(ns),i.copy(t),i.x+=Os.x,i.y+=Os.y,i.applyMatrix4(Xf)}const Jn=new $,$o=new $,Cr=new $,Pr=new $;class bl{constructor(t=new $,e=new $(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Jn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Jn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Jn.copy(this.origin).addScaledVector(this.direction,e),Jn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){$o.copy(t).add(e).multiplyScalar(.5),Cr.copy(e).sub(t).normalize(),Pr.copy(this.origin).sub($o);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Cr),a=Pr.dot(this.direction),c=-Pr.dot(Cr),l=Pr.lengthSq(),f=Math.abs(1-o*o);let u,p,h,g;if(f>0)if(u=o*c-a,p=o*a-c,g=r*f,u>=0)if(p>=-g)if(p<=g){const v=1/f;u*=v,p*=v,h=u*(u+o*p+2*a)+p*(o*u+p+2*c)+l}else p=r,u=Math.max(0,-(o*p+a)),h=-u*u+p*(p+2*c)+l;else p=-r,u=Math.max(0,-(o*p+a)),h=-u*u+p*(p+2*c)+l;else p<=-g?(u=Math.max(0,-(-o*r+a)),p=u>0?-r:Math.min(Math.max(-r,-c),r),h=-u*u+p*(p+2*c)+l):p<=g?(u=0,p=Math.min(Math.max(-r,-c),r),h=p*(p+2*c)+l):(u=Math.max(0,-(o*r+a)),p=u>0?r:Math.min(Math.max(-r,-c),r),h=-u*u+p*(p+2*c)+l);else p=o>0?-r:r,u=Math.max(0,-(o*p+a)),h=-u*u+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy($o).addScaledVector(Cr,p),h}intersectSphere(t,e){if(t.radius<0)return null;Jn.subVectors(t.center,this.origin);const n=Jn.dot(this.direction),s=Jn.dot(Jn)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const l=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,p=this.origin;return l>=0?(n=(t.min.x-p.x)*l,s=(t.max.x-p.x)*l):(n=(t.max.x-p.x)*l,s=(t.min.x-p.x)*l),f>=0?(r=(t.min.y-p.y)*f,o=(t.max.y-p.y)*f):(r=(t.max.y-p.y)*f,o=(t.min.y-p.y)*f),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-p.z)*u,c=(t.max.z-p.z)*u):(a=(t.max.z-p.z)*u,c=(t.min.z-p.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Jn)!==null}intersectTriangle(t,e,n,s,r){const o=this.origin,a=this.direction,c=a.x,l=a.y,f=a.z,u=t.x-o.x,p=t.y-o.y,h=t.z-o.z,g=e.x-o.x,v=e.y-o.y,m=e.z-o.z,d=n.x-o.x,_=n.y-o.y,b=n.z-o.z,M=Math.abs(c),y=Math.abs(l),S=Math.abs(f);let x,T,I,w,L,F,R,V,k,N,z,Y;if(M>=y&&M>=S?(I=c,F=u,k=g,Y=d,c>=0?(x=l,T=f,w=p,L=h,R=v,V=m,N=_,z=b):(x=f,T=l,w=h,L=p,R=m,V=v,N=b,z=_)):y>=S?(I=l,F=p,k=v,Y=_,l>=0?(x=f,T=c,w=h,L=u,R=m,V=g,N=b,z=d):(x=c,T=f,w=u,L=h,R=g,V=m,N=d,z=b)):(I=f,F=h,k=m,Y=b,f>=0?(x=c,T=l,w=u,L=p,R=g,V=v,N=d,z=_):(x=l,T=c,w=p,L=u,R=v,V=g,N=_,z=d)),I===0)return null;const P=x/I,Z=T/I,dt=1/I,Mt=w-P*F,St=L-Z*F,at=R-P*k,it=V-Z*k,Pt=N-P*Y,et=z-Z*Y,lt=Pt*it-et*at,J=Mt*et-St*Pt,xt=at*St-it*Mt;if(s){if(lt<0||J<0||xt<0)return null}else if((lt<0||J<0||xt<0)&&(lt>0||J>0||xt>0))return null;const K=lt+J+xt;if(K===0)return null;const tt=dt*(lt*F+J*k+xt*Y);return(K>0?tt<0:tt>0)?null:this.at(tt/K,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ae extends Mi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=fl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const hc=new ye,Ci=new bl,Lr=new Rs,dc=new $,Dr=new $,Ir=new $,Nr=new $,pc=new $,mc=new $,gc=new $,Ur=new qt,Fr=new qt,Or=new qt,Qo=new Pe,Br=new Pe,xc=new $,zr=new $;class le extends Ze{constructor(t=new Ue,e=new Ae){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){const s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);const c=this.morphTargetInfluences;if(o&&c){Br.setScalar(0);for(let l=0,f=o.length;l<f;l++){const u=c[l];u!==0&&(Qo.fromBufferAttribute(o[l],e),a?Br.addScaledVector(Qo,u):Br.addScaledVector(Qo.sub(n),u))}n.add(Br)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Lr.copy(n.boundingSphere),Lr.applyMatrix4(r),Ci.copy(t.ray).recast(t.near),!(Lr.containsPoint(Ci.origin)===!1&&(Ci.intersectSphere(Lr,dc)===null||Ci.origin.distanceToSquared(dc)>(t.far-t.near)**2))&&(hc.copy(r).invert(),Ci.copy(t.ray).applyMatrix4(hc),!(n.boundingBox!==null&&Ci.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ci)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,f=r.attributes.uv1,u=r.attributes.normal,p=r.groups,h=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=p.length;g<v;g++){const m=p[g],d=o[m.materialIndex],_=Math.max(m.start,h.start),b=Math.min(a.count,Math.min(m.start+m.count,h.start+h.count));for(let M=_,y=b;M<y;M+=3){const S=a.getX(M),x=a.getX(M+1),T=a.getX(M+2);s=kr(this,d,t,n,l,f,u,S,x,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,h.start),v=Math.min(a.count,h.start+h.count);for(let m=g,d=v;m<d;m+=3){const _=a.getX(m),b=a.getX(m+1),M=a.getX(m+2);s=kr(this,o,t,n,l,f,u,_,b,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=p.length;g<v;g++){const m=p[g],d=o[m.materialIndex],_=Math.max(m.start,h.start),b=Math.min(c.count,Math.min(m.start+m.count,h.start+h.count));for(let M=_,y=b;M<y;M+=3){const S=M,x=M+1,T=M+2;s=kr(this,d,t,n,l,f,u,S,x,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,h.start),v=Math.min(c.count,h.start+h.count);for(let m=g,d=v;m<d;m+=3){const _=m,b=m+1,M=m+2;s=kr(this,o,t,n,l,f,u,_,b,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function yd(i,t,e,n,s,r,o,a){let c;if(t.side===cn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Fi,a),c===null)return null;zr.copy(a),zr.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(zr);return l<e.near||l>e.far?null:{distance:l,point:zr.clone(),object:i}}function kr(i,t,e,n,s,r,o,a,c,l){i.getVertexAttribute("position",a,Dr),i.getVertexAttribute("position",c,Ir),i.getVertexAttribute("position",l,Nr);const f=yd(i,t,e,n,Dr,Ir,Nr,xc);if(f){const u=new $;jn.getBarycoord(xc,Dr,Ir,Nr,u),s&&(i.getVertexAttribute("uv",a,Ur),i.getVertexAttribute("uv",c,Fr),i.getVertexAttribute("uv",l,Or),f.uv=new qt().addScaledVector(Ur,u.x).addScaledVector(Fr,u.y).addScaledVector(Or,u.z)),r&&(i.getVertexAttribute("uv1",a,Ur),i.getVertexAttribute("uv1",c,Fr),i.getVertexAttribute("uv1",l,Or),f.uv1=new qt().addScaledVector(Ur,u.x).addScaledVector(Fr,u.y).addScaledVector(Or,u.z)),o&&(i.getVertexAttribute("normal",a,pc),i.getVertexAttribute("normal",c,mc),i.getVertexAttribute("normal",l,gc),f.normal=new $().addScaledVector(pc,u.x).addScaledVector(mc,u.y).addScaledVector(gc,u.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));const p={a,b:c,c:l,normal:new $,materialIndex:0};jn.getNormal(Dr,Ir,Nr,p.normal),f.face=p,f.barycoord=u}return f}class qf extends Ke{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Ne,f=Ne,u,p){super(null,o,a,c,l,f,s,r,u,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class _c extends In{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const is=new ye,vc=new ye,Gr=[],Mc=new ki,bd=new ye,zs=new le,ks=new Rs;class Ms extends le{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new _c(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,bd)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ki),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,is),Mc.copy(t.boundingBox).applyMatrix4(is),this.boundingBox.union(Mc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Rs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,is),ks.copy(t.boundingSphere).applyMatrix4(is),this.boundingSphere.union(ks)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(zs.geometry=this.geometry,zs.material=this.material,zs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ks.copy(this.boundingSphere),ks.applyMatrix4(n),t.ray.intersectsSphere(ks)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,is),vc.multiplyMatrices(n,is),zs.matrixWorld=vc,zs.raycast(t,Gr);for(let o=0,a=Gr.length;o<a;o++){const c=Gr[o];c.instanceId=r,c.object=this,e.push(c)}Gr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new _c(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new qf(new Float32Array(s*this.count),s,this.count,pl,_n));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const Pi=new Rs,wd=new qt(.5,.5),Hr=new $;class cr{constructor(t=new Rn,e=new Rn,n=new Rn,s=new Rn,r=new Rn,o=new Rn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Pn,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],f=r[4],u=r[5],p=r[6],h=r[7],g=r[8],v=r[9],m=r[10],d=r[11],_=r[12],b=r[13],M=r[14],y=r[15];if(s[0].setComponents(l-o,h-f,d-g,y-_).normalize(),s[1].setComponents(l+o,h+f,d+g,y+_).normalize(),s[2].setComponents(l+a,h+u,d+v,y+b).normalize(),s[3].setComponents(l-a,h-u,d-v,y-b).normalize(),n)s[4].setComponents(c,p,m,M).normalize(),s[5].setComponents(l-c,h-p,d-m,y-M).normalize();else if(s[4].setComponents(l-c,h-p,d-m,y-M).normalize(),e===Pn)s[5].setComponents(l+c,h+p,d+m,y+M).normalize();else if(e===or)s[5].setComponents(c,p,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Pi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Pi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Pi)}intersectsSprite(t){Pi.center.set(0,0,0);const e=wd.distanceTo(t.center);return Pi.radius=.7071067811865476+e,Pi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Pi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Hr.x=s.normal.x>0?t.max.x:t.min.x,Hr.y=s.normal.y>0?t.max.y:t.min.y,Hr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Hr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Sc=new ye;class wl{constructor(){this.coordinateSystem=Pn,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){const r=e[s];Sc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new cr),n[s].setFromProjectionMatrix(Sc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new cr),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new wl().copy(this)}}class El extends Mi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const yc=new ye,nl=new bl,Vr=new Rs,Wr=new $;class Yf extends Ze{constructor(t=new Ue,e=new El){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Vr.copy(n.boundingSphere),Vr.applyMatrix4(s),Vr.radius+=r,t.ray.intersectsSphere(Vr)===!1)return;yc.copy(s).invert(),nl.copy(t.ray).applyMatrix4(yc);const a=r/s.getMaxScaleOnAxis(),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){const p=Math.max(0,o.start),h=Math.min(l.count,o.start+o.count);for(let g=p,v=h;g<v;g++){const m=l.getX(g);Wr.fromBufferAttribute(u,m),bc(Wr,m,c,s,t,e,this)}}else{const p=Math.max(0,o.start),h=Math.min(u.count,o.start+o.count);for(let g=p,v=h;g<v;g++)Wr.fromBufferAttribute(u,g),bc(Wr,g,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function bc(i,t,e,n,s,r,o){const a=nl.distanceSqToPoint(i);if(a<e){const c=new $;nl.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Kf extends Ke{constructor(t=[],e=xi,n,s,r,o,a,c,l,f){super(t,e,n,s,r,o,a,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Ed extends Ke{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ss extends Ke{constructor(t,e,n=Wn,s,r,o,a=Ne,c=Ne,l,f=ri,u=1){if(f!==ri&&f!==Qn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const p={width:t,height:e,depth:u};super(p,s,r,o,a,c,f,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Sl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Zf extends Ss{constructor(t,e=Wn,n=xi,s,r,o=Ne,a=Ne,c,l=ri){const f={width:t,height:t,depth:1},u=[f,f,f,f,f,f];super(t,t,e,n,s,r,o,a,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Jf extends Ke{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class tn extends Ue{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],f=[],u=[];let p=0,h=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new pe(l,3)),this.setAttribute("normal",new pe(f,3)),this.setAttribute("uv",new pe(u,2));function g(v,m,d,_,b,M,y,S,x,T,I){const w=M/x,L=y/T,F=M/2,R=y/2,V=S/2,k=x+1,N=T+1;let z=0,Y=0;const P=new $;for(let Z=0;Z<N;Z++){const dt=Z*L-R;for(let Mt=0;Mt<k;Mt++){const St=Mt*w-F;P[v]=St*_,P[m]=dt*b,P[d]=V,l.push(P.x,P.y,P.z),P[v]=0,P[m]=0,P[d]=S>0?1:-1,f.push(P.x,P.y,P.z),u.push(Mt/x),u.push(1-Z/T),z+=1}}for(let Z=0;Z<T;Z++)for(let dt=0;dt<x;dt++){const Mt=p+dt+k*Z,St=p+dt+k*(Z+1),at=p+(dt+1)+k*(Z+1),it=p+(dt+1)+k*Z;c.push(Mt,St,it),c.push(St,at,it),Y+=6}a.addGroup(h,Y,I),h+=Y,p+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Tl extends Ue{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const o=[],a=[],c=[],l=[],f=e/2,u=Math.PI/2*t,p=e,h=2*u+p,g=n*2+r,v=s+1,m=new $,d=new $;for(let _=0;_<=g;_++){let b=0,M=0,y=0,S=0;if(_<=n){const I=_/n,w=I*Math.PI/2;M=-f-t*Math.cos(w),y=t*Math.sin(w),S=-t*Math.cos(w),b=I*u}else if(_<=n+r){const I=(_-n)/r;M=-f+I*e,y=t,S=0,b=u+I*p}else{const I=(_-n-r)/n,w=I*Math.PI/2;M=f+t*Math.sin(w),y=t*Math.cos(w),S=t*Math.sin(w),b=u+p+I*u}const x=Math.max(0,Math.min(1,b/h));let T=0;_===0?T=-.5/s:_===g&&(T=.5/s);for(let I=0;I<=s;I++){const w=I/s,L=w*Math.PI*2,F=Math.sin(L),R=Math.cos(L);d.x=-y*R,d.y=M,d.z=y*F,a.push(d.x,d.y,d.z),m.set(-y*R,S,y*F),m.normalize(),c.push(m.x,m.y,m.z),l.push(w+T,x)}if(_>0){const I=(_-1)*v;for(let w=0;w<s;w++){const L=I+w,F=I+w+1,R=_*v+w,V=_*v+w+1;o.push(L,F,R),o.push(F,V,R)}}}this.setIndex(o),this.setAttribute("position",new pe(a,3)),this.setAttribute("normal",new pe(c,3)),this.setAttribute("uv",new pe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tl(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class ys extends Ue{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new $,f=new qt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,p=3;u<=e;u++,p+=3){const h=n+u/e*s;l.x=t*Math.cos(h),l.y=t*Math.sin(h),o.push(l.x,l.y,l.z),a.push(0,0,1),f.x=(o[p]/t+1)/2,f.y=(o[p+1]/t+1)/2,c.push(f.x,f.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new pe(o,3)),this.setAttribute("normal",new pe(a,3)),this.setAttribute("uv",new pe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ys(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class De extends Ue{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const f=[],u=[],p=[],h=[];let g=0;const v=[],m=n/2;let d=0;_(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(f),this.setAttribute("position",new pe(u,3)),this.setAttribute("normal",new pe(p,3)),this.setAttribute("uv",new pe(h,2));function _(){const M=new $,y=new $;let S=0;const x=(e-t)/n;for(let T=0;T<=r;T++){const I=[],w=T/r,L=w*(e-t)+t;for(let F=0;F<=s;F++){const R=F/s,V=R*c+a,k=Math.sin(V),N=Math.cos(V);y.x=L*k,y.y=-w*n+m,y.z=L*N,u.push(y.x,y.y,y.z),M.set(k,x,N).normalize(),p.push(M.x,M.y,M.z),h.push(R,1-w),I.push(g++)}v.push(I)}for(let T=0;T<s;T++)for(let I=0;I<r;I++){const w=v[I][T],L=v[I+1][T],F=v[I+1][T+1],R=v[I][T+1];(t>0||I!==0)&&(f.push(w,L,R),S+=3),(e>0||I!==r-1)&&(f.push(L,F,R),S+=3)}l.addGroup(d,S,0),d+=S}function b(M){const y=g,S=new qt,x=new $;let T=0;const I=M===!0?t:e,w=M===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,m*w,0),p.push(0,w,0),h.push(.5,.5),g++;const L=g;for(let F=0;F<=s;F++){const V=F/s*c+a,k=Math.cos(V),N=Math.sin(V);x.x=I*N,x.y=m*w,x.z=I*k,u.push(x.x,x.y,x.z),p.push(0,w,0),S.x=k*.5+.5,S.y=N*.5*w+.5,h.push(S.x,S.y),g++}for(let F=0;F<s;F++){const R=y+F,V=L+F;M===!0?f.push(V,V+1,R):f.push(V+1,V,R),T+=3}l.addGroup(d,T,M===!0?1:2),d+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new De(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class yn extends De{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new yn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class dr extends Ue{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),l(n),f(),this.setAttribute("position",new pe(r,3)),this.setAttribute("normal",new pe(r.slice(),3)),this.setAttribute("uv",new pe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){const b=new $,M=new $,y=new $;for(let S=0;S<e.length;S+=3)h(e[S+0],b),h(e[S+1],M),h(e[S+2],y),c(b,M,y,_)}function c(_,b,M,y){const S=y+1,x=[];for(let T=0;T<=S;T++){x[T]=[];const I=_.clone().lerp(M,T/S),w=b.clone().lerp(M,T/S),L=S-T;for(let F=0;F<=L;F++)F===0&&T===S?x[T][F]=I:x[T][F]=I.clone().lerp(w,F/L)}for(let T=0;T<S;T++)for(let I=0;I<2*(S-T)-1;I++){const w=Math.floor(I/2);I%2===0?(p(x[T][w+1]),p(x[T+1][w]),p(x[T][w])):(p(x[T][w+1]),p(x[T+1][w+1]),p(x[T+1][w]))}}function l(_){const b=new $;for(let M=0;M<r.length;M+=3)b.x=r[M+0],b.y=r[M+1],b.z=r[M+2],b.normalize().multiplyScalar(_),r[M+0]=b.x,r[M+1]=b.y,r[M+2]=b.z}function f(){const _=new $;for(let b=0;b<r.length;b+=3){_.x=r[b+0],_.y=r[b+1],_.z=r[b+2];const M=m(_)/2/Math.PI+.5,y=d(_)/Math.PI+.5;o.push(M,1-y)}g(),u()}function u(){for(let _=0;_<o.length;_+=6){const b=o[_+0],M=o[_+2],y=o[_+4],S=Math.max(b,M,y),x=Math.min(b,M,y);S>.9&&x<.1&&(b<.2&&(o[_+0]+=1),M<.2&&(o[_+2]+=1),y<.2&&(o[_+4]+=1))}}function p(_){r.push(_.x,_.y,_.z)}function h(_,b){const M=_*3;b.x=t[M+0],b.y=t[M+1],b.z=t[M+2]}function g(){const _=new $,b=new $,M=new $,y=new $,S=new qt,x=new qt,T=new qt;for(let I=0,w=0;I<r.length;I+=9,w+=6){_.set(r[I+0],r[I+1],r[I+2]),b.set(r[I+3],r[I+4],r[I+5]),M.set(r[I+6],r[I+7],r[I+8]),S.set(o[w+0],o[w+1]),x.set(o[w+2],o[w+3]),T.set(o[w+4],o[w+5]),y.copy(_).add(b).add(M).divideScalar(3);const L=m(y);v(S,w+0,_,L),v(x,w+2,b,L),v(T,w+4,M,L)}}function v(_,b,M,y){y<0&&_.x===1&&(o[b]=_.x-1),M.x===0&&M.z===0&&(o[b]=y/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function d(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dr(t.vertices,t.indices,t.radius,t.detail)}}class fr extends dr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new fr(t.radius,t.detail)}}class ai{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){oe("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const f=n[s],p=n[s+1]-f,h=(o-f)/p;return(s+h)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new qt:new $);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new $,s=[],r=[],o=[],a=new $,c=new ye;for(let h=0;h<=t;h++){const g=h/t;s[h]=this.getTangentAt(g,new $)}r[0]=new $,o[0]=new $;let l=Number.MAX_VALUE;const f=Math.abs(s[0].x),u=Math.abs(s[0].y),p=Math.abs(s[0].z);f<=l&&(l=f,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),p<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let h=1;h<=t;h++){if(r[h]=r[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(s[h-1],s[h]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(ce(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(c.makeRotationAxis(a,g))}o[h].crossVectors(s[h],r[h])}if(e===!0){let h=Math.acos(ce(r[0].dot(r[t]),-1,1));h/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(h=-h);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],h*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class $f extends ai{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new qt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const f=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=c-this.aX,h=l-this.aY;c=p*f-h*u+this.aX,l=p*u+h*f+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Td extends $f{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Al(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,f,u){let p=(o-r)/l-(a-r)/(l+f)+(a-o)/f,h=(a-o)/f-(c-o)/(f+u)+(c-a)/u;p*=f,h*=f,s(o,a,p,h)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const wc=new $,Ec=new $,jo=new Al,ta=new Al,ea=new Al;class Qf extends ai{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new $){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,f;this.closed||a>0?l=s[(a-1)%r]:(Ec.subVectors(s[0],s[1]).add(s[0]),l=Ec);const u=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?f=s[(a+2)%r]:(wc.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=wc),this.curveType==="centripetal"||this.curveType==="chordal"){const h=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),h),v=Math.pow(u.distanceToSquared(p),h),m=Math.pow(p.distanceToSquared(f),h);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),jo.initNonuniformCatmullRom(l.x,u.x,p.x,f.x,g,v,m),ta.initNonuniformCatmullRom(l.y,u.y,p.y,f.y,g,v,m),ea.initNonuniformCatmullRom(l.z,u.z,p.z,f.z,g,v,m)}else this.curveType==="catmullrom"&&(jo.initCatmullRom(l.x,u.x,p.x,f.x,this.tension),ta.initCatmullRom(l.y,u.y,p.y,f.y,this.tension),ea.initCatmullRom(l.z,u.z,p.z,f.z,this.tension));return n.set(jo.calc(c),ta.calc(c),ea.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new $().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Tc(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Ad(i,t){const e=1-i;return e*e*t}function Rd(i,t){return 2*(1-i)*i*t}function Cd(i,t){return i*i*t}function js(i,t,e,n){return Ad(i,t)+Rd(i,e)+Cd(i,n)}function Pd(i,t){const e=1-i;return e*e*e*t}function Ld(i,t){const e=1-i;return 3*e*e*i*t}function Dd(i,t){return 3*(1-i)*i*i*t}function Id(i,t){return i*i*i*t}function tr(i,t,e,n,s){return Pd(i,t)+Ld(i,e)+Dd(i,n)+Id(i,s)}class Nd extends ai{constructor(t=new qt,e=new qt,n=new qt,s=new qt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new qt){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(tr(t,s.x,r.x,o.x,a.x),tr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ud extends ai{constructor(t=new $,e=new $,n=new $,s=new $){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new $){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(tr(t,s.x,r.x,o.x,a.x),tr(t,s.y,r.y,o.y,a.y),tr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Fd extends ai{constructor(t=new qt,e=new qt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new qt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new qt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Od extends ai{constructor(t=new $,e=new $){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new $){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new $){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Bd extends ai{constructor(t=new qt,e=new qt,n=new qt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new qt){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(js(t,s.x,r.x,o.x),js(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class jf extends ai{constructor(t=new $,e=new $,n=new $){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new $){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(js(t,s.x,r.x,o.x),js(t,s.y,r.y,o.y),js(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Rl extends ai{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new qt){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],f=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Tc(a,c.x,l.x,f.x,u.x),Tc(a,c.y,l.y,f.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new qt().fromArray(s))}return this}}var zd=Object.freeze({__proto__:null,ArcCurve:Td,CatmullRomCurve3:Qf,CubicBezierCurve:Nd,CubicBezierCurve3:Ud,EllipseCurve:$f,LineCurve:Fd,LineCurve3:Od,QuadraticBezierCurve:Bd,QuadraticBezierCurve3:jf,SplineCurve:Rl});class li extends dr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new li(t.radius,t.detail)}}class Cl extends Ue{constructor(t=[new qt(0,-.5),new qt(.5,0),new qt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ce(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],f=1/e,u=new $,p=new qt,h=new $,g=new $,v=new $;let m=0,d=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,d=t[_+1].y-t[_].y,h.x=d*1,h.y=-m,h.z=d*0,v.copy(h),h.normalize(),c.push(h.x,h.y,h.z);break;case t.length-1:v.normalize(),c.push(v.x,v.y,v.z);break;default:m=t[_+1].x-t[_].x,d=t[_+1].y-t[_].y,h.x=d*1,h.y=-m,h.z=d*0,g.copy(h),h.x+=v.x,h.y+=v.y,h.z+=v.z,h.normalize(),c.push(h.x,h.y,h.z),v.copy(g)}for(let _=0;_<=e;_++){const b=n+_*f*s,M=Math.sin(b),y=Math.cos(b);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*M,u.y=t[S].y,u.z=t[S].x*y,o.push(u.x,u.y,u.z),p.x=_/e,p.y=S/(t.length-1),a.push(p.x,p.y);const x=c[3*S+0]*M,T=c[3*S+1],I=c[3*S+0]*y;l.push(x,T,I)}}for(let _=0;_<e;_++)for(let b=0;b<t.length-1;b++){const M=b+_*t.length,y=M,S=M+t.length,x=M+t.length+1,T=M+1;r.push(y,S,T),r.push(x,T,S)}this.setIndex(r),this.setAttribute("position",new pe(o,3)),this.setAttribute("uv",new pe(a,2)),this.setAttribute("normal",new pe(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cl(t.points,t.segments,t.phiStart,t.phiLength)}}class me extends dr{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new me(t.radius,t.detail)}}class _i extends Ue{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,f=c+1,u=t/a,p=e/c,h=[],g=[],v=[],m=[];for(let d=0;d<f;d++){const _=d*p-o;for(let b=0;b<l;b++){const M=b*u-r;g.push(M,-_,0),v.push(0,0,1),m.push(b/a),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let _=0;_<a;_++){const b=_+l*d,M=_+l*(d+1),y=_+1+l*(d+1),S=_+1+l*d;h.push(b,M,S),h.push(M,y,S)}this.setIndex(h),this.setAttribute("position",new pe(g,3)),this.setAttribute("normal",new pe(v,3)),this.setAttribute("uv",new pe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _i(t.width,t.height,t.widthSegments,t.heightSegments)}}class Pl extends Ue{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],f=[];let u=t;const p=(e-t)/s,h=new $,g=new qt;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){const d=r+m/n*o;h.x=u*Math.cos(d),h.y=u*Math.sin(d),c.push(h.x,h.y,h.z),l.push(0,0,1),g.x=(h.x/e+1)/2,g.y=(h.y/e+1)/2,f.push(g.x,g.y)}u+=p}for(let v=0;v<s;v++){const m=v*(n+1);for(let d=0;d<n;d++){const _=d+m,b=_,M=_+n+1,y=_+n+2,S=_+1;a.push(b,M,S),a.push(M,y,S)}}this.setIndex(a),this.setAttribute("position",new pe(c,3)),this.setAttribute("normal",new pe(l,3)),this.setAttribute("uv",new pe(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pl(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ge extends Ue{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const f=[],u=new $,p=new $,h=[],g=[],v=[],m=[];for(let d=0;d<=n;d++){const _=[],b=d/n,M=o+b*a,y=t*Math.cos(M),S=Math.sqrt(t*t-y*y);let x=0;d===0&&o===0?x=.5/e:d===n&&c===Math.PI&&(x=-.5/e);for(let T=0;T<=e;T++){const I=T/e,w=s+I*r;u.x=-S*Math.cos(w),u.y=y,u.z=S*Math.sin(w),g.push(u.x,u.y,u.z),p.copy(u).normalize(),v.push(p.x,p.y,p.z),m.push(I+x,1-b),_.push(l++)}f.push(_)}for(let d=0;d<n;d++)for(let _=0;_<e;_++){const b=f[d][_+1],M=f[d][_],y=f[d+1][_],S=f[d+1][_+1];(d!==0||o>0)&&h.push(b,M,S),(d!==n-1||c<Math.PI)&&h.push(M,y,S)}this.setIndex(h),this.setAttribute("position",new pe(g,3)),this.setAttribute("normal",new pe(v,3)),this.setAttribute("uv",new pe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ge(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class we extends Ue{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);const c=[],l=[],f=[],u=[],p=new $,h=new $,g=new $;for(let v=0;v<=n;v++){const m=o+v/n*a;for(let d=0;d<=s;d++){const _=d/s*r;h.x=(t+e*Math.cos(m))*Math.cos(_),h.y=(t+e*Math.cos(m))*Math.sin(_),h.z=e*Math.sin(m),l.push(h.x,h.y,h.z),p.x=t*Math.cos(_),p.y=t*Math.sin(_),g.subVectors(h,p).normalize(),f.push(g.x,g.y,g.z),u.push(d/s),u.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){const d=(s+1)*v+m-1,_=(s+1)*(v-1)+m-1,b=(s+1)*(v-1)+m,M=(s+1)*v+m;c.push(d,_,M),c.push(_,b,M)}this.setIndex(c),this.setAttribute("position",new pe(l,3)),this.setAttribute("normal",new pe(f,3)),this.setAttribute("uv",new pe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new we(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class Ll extends Ue{constructor(t=new jf(new $(-1,-1,0),new $(-1,1,0),new $(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new $,c=new $,l=new qt;let f=new $;const u=[],p=[],h=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new pe(u,3)),this.setAttribute("normal",new pe(p,3)),this.setAttribute("uv",new pe(h,2));function v(){for(let b=0;b<e;b++)m(b);m(r===!1?e:0),_(),d()}function m(b){f=t.getPointAt(b/e,f);const M=o.normals[b],y=o.binormals[b];for(let S=0;S<=s;S++){const x=S/s*Math.PI*2,T=Math.sin(x),I=-Math.cos(x);c.x=I*M.x+T*y.x,c.y=I*M.y+T*y.y,c.z=I*M.z+T*y.z,c.normalize(),p.push(c.x,c.y,c.z),a.x=f.x+n*c.x,a.y=f.y+n*c.y,a.z=f.z+n*c.z,u.push(a.x,a.y,a.z)}}function d(){for(let b=1;b<=e;b++)for(let M=1;M<=s;M++){const y=(s+1)*(b-1)+(M-1),S=(s+1)*b+(M-1),x=(s+1)*b+M,T=(s+1)*(b-1)+M;g.push(y,S,T),g.push(S,x,T)}}function _(){for(let b=0;b<=e;b++)for(let M=0;M<=s;M++)l.x=b/e,l.y=M/s,h.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Ll(new zd[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function bs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];if(Ac(s))s.isRenderTargetTexture?(oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Ac(s[0])){const r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function on(i){const t={};for(let e=0;e<i.length;e++){const n=bs(i[e]);for(const s in n)t[s]=n[s]}return t}function Ac(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function kd(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function tu(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}const Gd={clone:bs,merge:on};var Hd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Nn extends Mi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hd,this.fragmentShader=Vd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=bs(t.uniforms),this.uniformsGroups=kd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ne().setHex(s.value);break;case"v2":this.uniforms[n].value=new qt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new $().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Pe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ae().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ye().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class Wd extends Nn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class fn extends Mi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uo,this.normalScale=new qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Xd extends fn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new qt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ne(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ne(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ne(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return ce(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Ln('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Ln('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class qd extends Mi{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new ne(16777215),this.specular=new ne(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uo,this.normalScale=new qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=fl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Yd extends Mi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ah,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Kd extends Mi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const na={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Rc(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Rc(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Rc(i){try{const t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}class Zd{constructor(t,e,n){const s=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,u){return l.push(f,u),this},this.removeHandler=function(f){const u=l.indexOf(f);return u!==-1&&l.splice(u,2),this},this.getHandler=function(f){for(let u=0,p=l.length;u<p;u+=2){const h=l[u],g=l[u+1];if(h.global&&(h.lastIndex=0),h.test(f))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Jd=new Zd;class Dl{constructor(t){this.manager=t!==void 0?t:Jd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}Dl.DEFAULT_MATERIAL_NAME="__DEFAULT";const ss=new WeakMap;class $d extends Dl{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=na.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=ss.get(o);u===void 0&&(u=[],ss.set(o,u)),u.push({onLoad:e,onError:s})}return o}const a=ar("img");function c(){f(),e&&e(this);const u=ss.get(this)||[];for(let p=0;p<u.length;p++){const h=u[p];h.onLoad&&h.onLoad(this)}ss.delete(this),r.manager.itemEnd(t)}function l(u){f(),s&&s(u),na.remove(`image:${t}`);const p=ss.get(this)||[];for(let h=0;h<p.length;h++){const g=p[h];g.onError&&g.onError(u)}ss.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function f(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),na.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}}class Qd extends Dl{constructor(t){super(t)}load(t,e,n,s){const r=new Ke,o=new $d(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class Il extends Ze{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ne(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class pr extends Il{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ne(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const ia=new ye,Cc=new $,Pc=new $;class eu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qt(512,512),this.mapType=xn,this.map=null,this.mapPass=null,this.matrix=new ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cr,this._frameExtents=new qt(1,1),this._viewportCount=1,this._viewports=[new Pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;Cc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Cc),Pc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Pc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){ia.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(ia,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===or||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(ia)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Xr=new $,qr=new Ts,Bn=new $;class nu extends Ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ye,this.projectionMatrix=new ye,this.projectionMatrixInverse=new ye,this.coordinateSystem=Pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Xr,qr,Bn),Bn.x===1&&Bn.y===1&&Bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xr,qr,Bn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){const s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Xr,qr,Bn),Bn.x===1&&Bn.y===1&&Bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xr,qr,Bn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const mi=new $,Lc=new qt,Dc=new qt;class an extends nu{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=lr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan($s*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return lr*2*Math.atan(Math.tan($s*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(mi.x,mi.y).multiplyScalar(-t/mi.z),mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(mi.x,mi.y).multiplyScalar(-t/mi.z)}getViewSize(t,e){return this.getViewBounds(t,Lc,Dc),e.subVectors(Dc,Lc)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan($s*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class jd extends eu{constructor(){super(new an(90,1,.5,500)),this.isPointLightShadow=!0}}class iu extends Il{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new jd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class Nl extends nu{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=f*this.view.offsetY,c=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class tp extends eu{constructor(){super(new Nl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ws extends Il{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.target=new Ze,this.shadow=new tp}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const rs=-90,os=1;class Ul extends Ze{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new an(rs,os,t,e);s.layers=this.layers,this.add(s);const r=new an(rs,os,t,e);r.layers=this.layers,this.add(r);const o=new an(rs,os,t,e);o.layers=this.layers,this.add(o);const a=new an(rs,os,t,e);a.layers=this.layers,this.add(a);const c=new an(rs,os,t,e);c.layers=this.layers,this.add(c);const l=new an(rs,os,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===Pn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===or)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,f]=this.children,u=t.getRenderTarget(),p=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(u,p,h),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class ep extends an{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}const Ic=new ye;class Fl{constructor(t,e,n=0,s=1/0){this.ray=new bl(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new yl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ve("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ic.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ic),this}intersectObject(t,e=!0,n=[]){return il(t,this,n,e),n.sort(Nc),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)il(t[s],this,n,e);return n.sort(Nc),n}}function Nc(i,t){return i.distance-t.distance}function il(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)il(r[o],t,e,!0)}}function Uc(i,t,e,n){const s=np(n);switch(e){case If:return i*t;case pl:return i*t/s.components*s.byteLength;case ml:return i*t/s.components*s.byteLength;case Bi:return i*t*2/s.components*s.byteLength;case gl:return i*t*2/s.components*s.byteLength;case Nf:return i*t*3/s.components*s.byteLength;case Vn:return i*t*4/s.components*s.byteLength;case xl:return i*t*4/s.components*s.byteLength;case eo:case no:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case io:case so:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Aa:case Ca:return Math.max(i,16)*Math.max(t,8)/4;case Ta:case Ra:return Math.max(i,8)*Math.max(t,8)/2;case Pa:case La:case Ia:case Na:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Da:case co:case Ua:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Oa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ba:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case za:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ka:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ga:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ha:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Va:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Wa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Xa:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case qa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ya:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ka:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Za:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ja:case $a:case Qa:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ja:case tl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case fo:case el:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function np(i){switch(i){case xn:case Cf:return{byteLength:1,components:1};case rr:case Pf:case Xn:return{byteLength:2,components:1};case hl:case dl:return{byteLength:2,components:4};case Wn:case ul:case _n:return{byteLength:4,components:1};case Lf:case Df:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:cl}}));typeof window<"u"&&(window.__THREE__?oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=cl);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function su(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function ip(i){const t=new WeakMap;function e(c,l){const f=c.array,u=c.usage,p=f.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,f,u),c.onUploadCallback();let g;if(f instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)g=i.HALF_FLOAT;else if(f instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)g=i.SHORT;else if(f instanceof Uint32Array)g=i.UNSIGNED_INT;else if(f instanceof Int32Array)g=i.INT;else if(f instanceof Int8Array)g=i.BYTE;else if(f instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:h,type:g,bytesPerElement:f.BYTES_PER_ELEMENT,version:c.version,size:p}}function n(c,l,f){const u=l.array,p=l.updateRanges;if(i.bindBuffer(f,c),p.length===0)i.bufferSubData(f,0,u);else{p.sort(s);let h=0;for(let g=1;g<p.length;g++){const v=p[h],m=p[g];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++h,p[h]=m)}p.length=h+1;for(let g=0,v=p.length;g<v;g++){const m=p[g];i.bufferSubData(f,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);const l=t.get(c);l&&(i.deleteBuffer(l.buffer),t.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){const u=t.get(c);(!u||u.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}const f=t.get(c);if(f===void 0)t.set(c,e(c,l));else if(f.version<c.version){if(f.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,c,l),f.version=c.version}}return{get:r,remove:o,update:a}}var sp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rp=`#ifdef USE_ALPHAHASH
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
#endif`,op=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ap=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fp=`#ifdef USE_AOMAP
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
#endif`,up=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hp=`#ifdef USE_BATCHING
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
#endif`,dp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xp=`#ifdef USE_IRIDESCENCE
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
#endif`,_p=`#ifdef USE_BUMPMAP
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
#endif`,vp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,wp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ep=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Tp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ap=`#define PI 3.141592653589793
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
} // validated`,Rp=`vec3 transformedNormal = objectNormal;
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
#endif`,Cp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ip="gl_FragColor = linearToOutputTexel( gl_FragColor );",Np=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Up=`#ifdef USE_ENVMAP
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
#endif`,Fp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Op=`#ifdef USE_ENVMAP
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
#endif`,Bp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zp=`#ifdef USE_ENVMAP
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
#endif`,kp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wp=`#ifdef USE_GRADIENTMAP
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
}`,Xp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Kp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Zp=`#ifdef USE_ANISOTROPY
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
#endif`,Jp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$p=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,t0=`PhysicalMaterial material;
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
#endif`,e0=`uniform sampler2D dfgLUT;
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
}`,n0=`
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
#endif`,i0=`#if defined( RE_IndirectDiffuse )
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
#endif`,s0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,r0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,o0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,a0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,l0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,c0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,f0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,u0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,h0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,d0=`#if defined( USE_POINTS_UV )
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
#endif`,p0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,m0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,g0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,x0=`#if defined( USE_MORPHCOLORS )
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
#endif`,_0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,v0=`#ifdef USE_MORPHTARGETS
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
#endif`,M0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,y0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,b0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,E0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,T0=`#ifdef USE_NORMALMAP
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
#endif`,A0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,R0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,C0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,P0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,L0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,D0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,I0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,N0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,U0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,F0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,O0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,B0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,z0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,k0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,G0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,H0=`float getShadowMask() {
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
}`,V0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,W0=`#ifdef USE_SKINNING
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
#endif`,X0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,q0=`#ifdef USE_SKINNING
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
#endif`,Y0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,K0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Z0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,J0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$0=`#ifdef USE_TRANSMISSION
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
#endif`,Q0=`#ifdef USE_TRANSMISSION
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
#endif`,j0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const im=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sm=`uniform sampler2D t2D;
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
}`,rm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,om=`uniform float backgroundBlurriness;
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
}`,am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cm=`#include <common>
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
}`,fm=`#if DEPTH_PACKING == 3200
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
}`,um=`#define DISTANCE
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
}`,hm=`#define DISTANCE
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
}`,dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mm=`uniform float scale;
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
}`,gm=`uniform vec3 diffuse;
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
}`,xm=`#include <common>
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
}`,_m=`uniform vec3 diffuse;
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
}`,vm=`#define LAMBERT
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
}`,Mm=`#define LAMBERT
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
}`,Sm=`#define MATCAP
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
}`,ym=`#define MATCAP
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
}`,bm=`#define NORMAL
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
}`,wm=`#define NORMAL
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
}`,Em=`#define PHONG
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
}`,Tm=`#define PHONG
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
}`,Am=`#define STANDARD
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
}`,Rm=`#define STANDARD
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
}`,Cm=`#define TOON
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
}`,Pm=`#define TOON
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
}`,Lm=`uniform float size;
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
}`,Dm=`uniform vec3 diffuse;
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
}`,Im=`#include <common>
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
}`,Nm=`uniform vec3 color;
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
}`,Um=`uniform float rotation;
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
}`,Fm=`uniform vec3 diffuse;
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
}`,ue={alphahash_fragment:sp,alphahash_pars_fragment:rp,alphamap_fragment:op,alphamap_pars_fragment:ap,alphatest_fragment:lp,alphatest_pars_fragment:cp,aomap_fragment:fp,aomap_pars_fragment:up,batching_pars_vertex:hp,batching_vertex:dp,begin_vertex:pp,beginnormal_vertex:mp,bsdfs:gp,iridescence_fragment:xp,bumpmap_pars_fragment:_p,clipping_planes_fragment:vp,clipping_planes_pars_fragment:Mp,clipping_planes_pars_vertex:Sp,clipping_planes_vertex:yp,color_fragment:bp,color_pars_fragment:wp,color_pars_vertex:Ep,color_vertex:Tp,common:Ap,defaultnormal_vertex:Rp,displacementmap_pars_vertex:Cp,displacementmap_vertex:Pp,emissivemap_fragment:Lp,emissivemap_pars_fragment:Dp,colorspace_fragment:Ip,colorspace_pars_fragment:Np,envmap_fragment:Up,envmap_common_pars_fragment:Fp,envmap_pars_fragment:Op,envmap_pars_vertex:Bp,envmap_physical_pars_fragment:Zp,envmap_vertex:zp,fog_vertex:kp,fog_pars_vertex:Gp,fog_fragment:Hp,fog_pars_fragment:Vp,gradientmap_pars_fragment:Wp,lightmap_pars_fragment:Xp,lights_lambert_fragment:qp,lights_lambert_pars_fragment:Yp,lights_pars_begin:Kp,lights_toon_fragment:Jp,lights_toon_pars_fragment:$p,lights_phong_fragment:Qp,lights_phong_pars_fragment:jp,lights_physical_fragment:t0,lights_physical_pars_fragment:e0,lights_fragment_begin:n0,lights_fragment_maps:i0,lights_fragment_end:s0,lightprobes_pars_fragment:r0,logdepthbuf_fragment:o0,logdepthbuf_pars_fragment:a0,logdepthbuf_pars_vertex:l0,logdepthbuf_vertex:c0,map_fragment:f0,map_pars_fragment:u0,map_particle_fragment:h0,map_particle_pars_fragment:d0,metalnessmap_fragment:p0,metalnessmap_pars_fragment:m0,morphinstance_vertex:g0,morphcolor_vertex:x0,morphnormal_vertex:_0,morphtarget_pars_vertex:v0,morphtarget_vertex:M0,normal_fragment_begin:S0,normal_fragment_maps:y0,normal_pars_fragment:b0,normal_pars_vertex:w0,normal_vertex:E0,normalmap_pars_fragment:T0,clearcoat_normal_fragment_begin:A0,clearcoat_normal_fragment_maps:R0,clearcoat_pars_fragment:C0,iridescence_pars_fragment:P0,opaque_fragment:L0,packing:D0,premultiplied_alpha_fragment:I0,project_vertex:N0,dithering_fragment:U0,dithering_pars_fragment:F0,roughnessmap_fragment:O0,roughnessmap_pars_fragment:B0,shadowmap_pars_fragment:z0,shadowmap_pars_vertex:k0,shadowmap_vertex:G0,shadowmask_pars_fragment:H0,skinbase_vertex:V0,skinning_pars_vertex:W0,skinning_vertex:X0,skinnormal_vertex:q0,specularmap_fragment:Y0,specularmap_pars_fragment:K0,tonemapping_fragment:Z0,tonemapping_pars_fragment:J0,transmission_fragment:$0,transmission_pars_fragment:Q0,uv_pars_fragment:j0,uv_pars_vertex:tm,uv_vertex:em,worldpos_vertex:nm,background_vert:im,background_frag:sm,backgroundCube_vert:rm,backgroundCube_frag:om,cube_vert:am,cube_frag:lm,depth_vert:cm,depth_frag:fm,distance_vert:um,distance_frag:hm,equirect_vert:dm,equirect_frag:pm,linedashed_vert:mm,linedashed_frag:gm,meshbasic_vert:xm,meshbasic_frag:_m,meshlambert_vert:vm,meshlambert_frag:Mm,meshmatcap_vert:Sm,meshmatcap_frag:ym,meshnormal_vert:bm,meshnormal_frag:wm,meshphong_vert:Em,meshphong_frag:Tm,meshphysical_vert:Am,meshphysical_frag:Rm,meshtoon_vert:Cm,meshtoon_frag:Pm,points_vert:Lm,points_frag:Dm,shadow_vert:Im,shadow_frag:Nm,sprite_vert:Um,sprite_frag:Fm};class Ol extends Dn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Kf(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new tn(5,5,5),r=new Nn({name:"CubemapFromEquirect",uniforms:bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:us});r.uniforms.tEquirect.value=e;const o=new le(s,r),a=e.minFilter;return e.minFilter===xs&&(e.minFilter=hn),new Ul(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class ru{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ul(1,10,null),this._boxMesh=new le(new tn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===xi||t.mapping===Oi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Oc(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Fc(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;const o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Oc(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fc(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function _o(i,t,e){return new Ol(i,{minFilter:xs,generateMipmaps:t,type:Xn,colorSpace:ho,depthBuffer:e})}function Cs(i,t,e){return new Nn({name:i,uniforms:t,vertexShader:ue.cube_vert,fragmentShader:e,side:cn,blending:us,depthTest:!1,depthWrite:!1})}function Fc(i){return Cs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Oc(i){return Cs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const Om=256,Bc=256,Bm=512;class zm{constructor(t){this._cubeMapGenerator=new ru(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){const s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(go(6/r),16),Om),a=Math.min(2*o,Bc),c=2/a,l=2/o,f=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=_o(o,!1,!1),n.texture.minFilter=hn);const u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=km());const p=this._blurMaterial.uniforms;return p.envMap.value=u.texture,p.falloff.value=-.5/(f*f),p.level.value=Math.log2(u.width/a),p.sourceSize.value=a,p.radius.value=o>16?Math.ceil(4*f/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){const e=t.image,s=t.mapping===xi||t.mapping===Oi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(go(s),Bc),Bm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=_o(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function km(){return Cs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const Kt={common:{diffuse:{value:new ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ae}},envmap:{envMap:{value:null},envMapRotation:{value:new ae},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ae},normalScale:{value:new qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ne(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0},uvTransform:{value:new ae}},sprite:{diffuse:{value:new ne(16777215)},opacity:{value:1},center:{value:new qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}}},Gn={basic:{uniforms:on([Kt.common,Kt.specularmap,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:on([Kt.common,Kt.specularmap,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.fog,Kt.lights,{emissive:{value:new ne(0)},envMapIntensity:{value:1}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:on([Kt.common,Kt.specularmap,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.fog,Kt.lights,{emissive:{value:new ne(0)},specular:{value:new ne(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:on([Kt.common,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.roughnessmap,Kt.metalnessmap,Kt.fog,Kt.lights,{emissive:{value:new ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:on([Kt.common,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.gradientmap,Kt.fog,Kt.lights,{emissive:{value:new ne(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:on([Kt.common,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:on([Kt.points,Kt.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:on([Kt.common,Kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:on([Kt.common,Kt.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:on([Kt.common,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:on([Kt.sprite,Kt.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ae}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distance:{uniforms:on([Kt.common,Kt.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distance_vert,fragmentShader:ue.distance_frag},shadow:{uniforms:on([Kt.lights,Kt.fog,{color:{value:new ne(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};Gn.physical={uniforms:on([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ae},clearcoatNormalScale:{value:new qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ae},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ae},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ae},sheen:{value:0},sheenColor:{value:new ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ae},transmissionSamplerSize:{value:new qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ae},attenuationDistance:{value:0},attenuationColor:{value:new ne(0)},specularColor:{value:new ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ae},anisotropyVector:{value:new qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ae}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};const Yr={r:0,b:0,g:0},Gm=new ye,ou=new ae;ou.set(-1,0,0,0,1,0,0,0,1);function Hm(i,t,e,n,s,r){const o=new ne(0);let a=s===!0?0:1,c,l,f=null,u=0,p=null,h=new WeakMap,g=null;function v(y){let S=y.isScene===!0?y.background:null;if(S&&S.isTexture){const x=S.mapping;(x===xi||x===Oi||x===jr||x===to)&&y.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(y):S=t.get(S)}return S}function m(y){const S=y.background;let x=h.get(y);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},h.set(y,x));const T=y.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==T){const I=S.image;if(!(I&&(S.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;g===null&&(g=new zm(i)),x.renderTarget=g.fromTexture(S,T,x.renderTarget),x.texture!==S&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),S.addEventListener("dispose",x.onTextureDispose),x.texture=S),x.version=S.pmremVersion,x.blurriness=T}return x.renderTarget.texture}function d(y){let S=!1;const x=v(y);x===null?b(o,a):x&&x.isColor&&(b(x,1),S=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(y,S){const x=v(S);x&&x.isCubeTexture?(l===void 0&&(l=new le(new tn(1,1,1),new Nn({name:"BackgroundCubeMaterial",uniforms:bs(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,I,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Gm.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ou),l.material.toneMapped=xe.getTransfer(x.colorSpace)!==Ee,(f!==x||u!==x.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,f=x,u=x.version,p=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new le(new _i(2,2),new Nn({name:"BackgroundMaterial",uniforms:bs(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:Fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=xe.getTransfer(x.colorSpace)!==Ee,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(f!==x||u!==x.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,f=x,u=x.version,p=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function b(y,S){y.getRGB(Yr,tu(i)),e.buffers.color.setClear(Yr.r,Yr.g,Yr.b,S,r)}function M(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),h=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(y,S=1){o.set(y),a=S,b(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,b(o,a)},render:d,addToRenderList:_,dispose:M}}function Vm(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null);let r=s,o=!1;function a(L,F,R,V,k){let N=!1;const z=u(L,V,R,F);r!==z&&(r=z,l(r.object)),N=h(L,V,R,k),N&&g(L,V,R,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,M(L,F,R,V),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function c(){return i.createVertexArray()}function l(L){return i.bindVertexArray(L)}function f(L){return i.deleteVertexArray(L)}function u(L,F,R,V){const k=V.wireframe===!0;let N=n[F.id];N===void 0&&(N={},n[F.id]=N);const z=L.isInstancedMesh===!0?L.id:0;let Y=N[z];Y===void 0&&(Y={},N[z]=Y);let P=Y[R.id];P===void 0&&(P={},Y[R.id]=P);let Z=P[k];return Z===void 0&&(Z=p(c()),P[k]=Z),Z}function p(L){const F=[],R=[],V=[];for(let k=0;k<e;k++)F[k]=0,R[k]=0,V[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:R,attributeDivisors:V,object:L,attributes:{},index:null}}function h(L,F,R,V){const k=r.attributes,N=F.attributes;let z=0;const Y=R.getAttributes();for(const P in Y)if(Y[P].location>=0){const dt=k[P];let Mt=N[P];if(Mt===void 0&&(P==="instanceMatrix"&&L.instanceMatrix&&(Mt=L.instanceMatrix),P==="instanceColor"&&L.instanceColor&&(Mt=L.instanceColor)),dt===void 0||dt.attribute!==Mt||Mt&&dt.data!==Mt.data)return!0;z++}return r.attributesNum!==z||r.index!==V}function g(L,F,R,V){const k={},N=F.attributes;let z=0;const Y=R.getAttributes();for(const P in Y)if(Y[P].location>=0){let dt=N[P];dt===void 0&&(P==="instanceMatrix"&&L.instanceMatrix&&(dt=L.instanceMatrix),P==="instanceColor"&&L.instanceColor&&(dt=L.instanceColor));const Mt={};Mt.attribute=dt,dt&&dt.data&&(Mt.data=dt.data),k[P]=Mt,z++}r.attributes=k,r.attributesNum=z,r.index=V}function v(){const L=r.newAttributes;for(let F=0,R=L.length;F<R;F++)L[F]=0}function m(L){d(L,0)}function d(L,F){const R=r.newAttributes,V=r.enabledAttributes,k=r.attributeDivisors;R[L]=1,V[L]===0&&(i.enableVertexAttribArray(L),V[L]=1),k[L]!==F&&(i.vertexAttribDivisor(L,F),k[L]=F)}function _(){const L=r.newAttributes,F=r.enabledAttributes;for(let R=0,V=F.length;R<V;R++)F[R]!==L[R]&&(i.disableVertexAttribArray(R),F[R]=0)}function b(L,F,R,V,k,N,z){z===!0?i.vertexAttribIPointer(L,F,R,k,N):i.vertexAttribPointer(L,F,R,V,k,N)}function M(L,F,R,V){v();const k=V.attributes,N=R.getAttributes(),z=F.defaultAttributeValues;for(const Y in N){const P=N[Y];if(P.location>=0){let Z=k[Y];if(Z===void 0&&(Y==="instanceMatrix"&&L.instanceMatrix&&(Z=L.instanceMatrix),Y==="instanceColor"&&L.instanceColor&&(Z=L.instanceColor)),Z!==void 0){const dt=Z.normalized,Mt=Z.itemSize,St=t.get(Z);if(St===void 0)continue;const at=St.buffer,it=St.type,Pt=St.bytesPerElement,et=it===i.INT||it===i.UNSIGNED_INT||Z.gpuType===ul;if(Z.isInterleavedBufferAttribute){const lt=Z.data,J=lt.isInterleavedBuffer===!0?lt.stride:lt.itemSize,xt=Z.offset;if(lt.isInstancedInterleavedBuffer||lt.isInstancedBufferAttribute){for(let K=0;K<P.locationSize;K++)d(P.location+K,lt.meshPerAttribute);L.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let K=0;K<P.locationSize;K++)m(P.location+K);i.bindBuffer(i.ARRAY_BUFFER,at);for(let K=0;K<P.locationSize;K++)b(P.location+K,Mt/P.locationSize,it,dt,J*Pt,(xt+Mt/P.locationSize*K)*Pt,et)}else{if(Z.isInstancedBufferAttribute){for(let lt=0;lt<P.locationSize;lt++)d(P.location+lt,Z.meshPerAttribute);L.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let lt=0;lt<P.locationSize;lt++)m(P.location+lt);i.bindBuffer(i.ARRAY_BUFFER,at);for(let lt=0;lt<P.locationSize;lt++)b(P.location+lt,Mt/P.locationSize,it,dt,Mt*Pt,Mt/P.locationSize*lt*Pt,et)}}else if(z!==void 0){const dt=z[Y];if(dt!==void 0)switch(dt.length){case 2:i.vertexAttrib2fv(P.location,dt);break;case 3:i.vertexAttrib3fv(P.location,dt);break;case 4:i.vertexAttrib4fv(P.location,dt);break;default:i.vertexAttrib1fv(P.location,dt)}}}}_()}function y(){I();for(const L in n){const F=n[L];for(const R in F){const V=F[R];for(const k in V){const N=V[k];for(const z in N)f(N[z].object),delete N[z];delete V[k]}}delete n[L]}}function S(L){if(n[L.id]===void 0)return;const F=n[L.id];for(const R in F){const V=F[R];for(const k in V){const N=V[k];for(const z in N)f(N[z].object),delete N[z];delete V[k]}}delete n[L.id]}function x(L){for(const F in n){const R=n[F];for(const V in R){const k=R[V];if(k[L.id]===void 0)continue;const N=k[L.id];for(const z in N)f(N[z].object),delete N[z];delete k[L.id]}}}function T(L){for(const F in n){const R=n[F],V=L.isInstancedMesh===!0?L.id:0,k=R[V];if(k!==void 0){for(const N in k){const z=k[N];for(const Y in z)f(z[Y].object),delete z[Y];delete k[N]}delete R[V],Object.keys(R).length===0&&delete n[F]}}}function I(){w(),o=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:w,dispose:y,releaseStatesOfGeometry:S,releaseStatesOfObject:T,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function Wm(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,f){f!==0&&(i.drawArraysInstanced(n,c,l,f),e.update(l,n,f))}function a(c,l,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,f);let p=0;for(let h=0;h<f;h++)p+=l[h];e.update(p,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Xm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Vn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){const T=x===Xn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==xn&&x!==_n&&!T&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const f=c(l);f!==l&&(oe("WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);const u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:p,reversedDepthBuffer:u,maxTextures:h,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:M,maxSamples:y,samples:S}}function qm(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new Rn,a=new ae,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){const h=u.length!==0||p||n!==0||s;return s=p,n=u.length,h},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){e=f(u,p,0)},this.setState=function(u,p,h){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,d=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?f(null):l();else{const _=r?0:n,b=_*4;let M=d.clippingState||null;c.value=M,M=f(g,p,b,h);for(let y=0;y!==b;++y)M[y]=e[y];d.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(u,p,h,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=c.value,g!==!0||m===null){const d=h+v*4,_=p.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<d)&&(m=new Float32Array(d));for(let b=0,M=h;b!==v;++b,M+=4)o.copy(u[b]).applyMatrix4(_,a),o.normal.toArray(m,M),m[M+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}const zc=256,Ym=3,Km=20,au=256,lu=16,Zm=3,Jm=new $,$m=new ne;class vo{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ru(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=Jm}=r,c=this._renderer;this._setSize(o);const l=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);const u=c.autoClear,p=c.autoClearColor,h=c.autoClearDepth,g=c.autoClearStencil,v=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(t.background=c.getClearColor($m));const m=new Ul(n,s,f);return m.position.copy(a),m.update(c,t),c.autoClear=u,c.autoClearColor=p,c.autoClearDepth=h,c.autoClearStencil=g,t.background=v,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(zc,go(t))}_fromTexture(t,e){t.mapping===xi||t.mapping===Oi?this._setSize(t.image.length===0?zc:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=_o(t,!1,!1),n=Math.log2(t)-Ym;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=_o(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Qm(),this._integrationMaterial=jm());const e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/lu);for(let o=0;o<=n;o++){const a=vo.lodToRoughness(o,n);if(o>n-Zm)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{const c=a>0?Math.log2(e)+.5*Math.log2(6/(au*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=tg());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}}function Qm(){return Cs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${au}u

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
	`)}function jm(){return Cs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:lu}},`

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
	`)}function tg(){return Cs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Km}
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
	`)}function eg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(p,h=!1){return p==null?null:h?o(p):r(p)}function r(p){if(p&&p.isTexture){const h=p.mapping;if(h===jr||h===to)if(t.has(p)){const g=t.get(p).texture;return a(g,p.mapping)}else{const g=p.image;if(g&&g.height>0){const v=new Ol(g.height);return v.fromEquirectangularTexture(i,p),t.set(p,v),p.addEventListener("dispose",l),a(v.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){const h=p.mapping,g=h===jr||h===to,v=h===xi||h===Oi;if(g||v){let m=e.get(p);const d=m!==void 0?m.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==d)return n===null&&(n=new vo(i)),m=g?n.fromEquirectangular(p,m):n.fromCubemap(p,m),m.texture.pmremVersion=p.pmremVersion,e.set(p,m),m.texture;if(m!==void 0)return m.texture;{const _=p.image;return g&&_&&_.height>0||v&&_&&c(_)?(n===null&&(n=new vo(i)),m=g?n.fromEquirectangular(p):n.fromCubemap(p),m.texture.pmremVersion=p.pmremVersion,e.set(p,m),p.addEventListener("dispose",f),m.texture):null}}}return p}function a(p,h){return h===jr?p.mapping=xi:h===to&&(p.mapping=Oi),p}function c(p){let h=0;const g=6;for(let v=0;v<g;v++)p[v]!==void 0&&h++;return h===g}function l(p){const h=p.target;h.removeEventListener("dispose",l);const g=t.get(h);g!==void 0&&(t.delete(h),g.dispose())}function f(p){const h=p.target;h.removeEventListener("dispose",f);const g=e.get(h);g!==void 0&&(e.delete(h),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function ng(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Ln("WebGLRenderer: "+n+" extension not supported."),s}}}function ig(i,t,e,n){const s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){c(g.target)}function c(g){g.index!==null&&t.remove(g.index);for(const m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);const v=r.get(g);v&&(t.remove(v),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function l(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function f(g){const v=g.attributes;for(const m in v)t.update(v[m],i.ARRAY_BUFFER)}function u(g){const v=g.index,m=g.attributes.position;let d=0;if(m===void 0)return;const _=v!==null?v.count:m.count-1,b=m.count>=65535?Vf:Hf,M=new b(Math.ceil(_/3)*6,1),y=M.array;if(v!==null){const x=v.array;d=v.version;for(let T=0,I=0;T<_;T+=3){const w=x[T+0],L=x[T+1],F=x[T+2];y[I++]=w,y[I++]=L,y[I++]=L,y[I++]=F,y[I++]=F,y[I++]=w}}else{d=m.version;for(let x=0,T=0;x<_;x+=3){const I=x+0,w=x+1,L=x+2;y[T++]=I,y[T++]=w,y[T++]=w,y[T++]=L,y[T++]=L,y[T++]=I}}M.version=d;const S=r.get(g);S&&t.remove(S),r.set(g,M)}function p(g){const v=r.get(g);if(v){const m=g.index;m!==null&&v.version<m.version&&u(g)}else u(g);return r.get(g)}function h(){for(const g in s){const v=s[g].deref();v!==void 0&&c(v)}}return{get:l,update:f,getWireframeAttribute:p,dispose:h}}function sg(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,p){i.drawElements(n,p,r,u*o),e.update(p,n,1)}function l(u,p,h){h!==0&&(i.drawElementsInstanced(n,p,r,u*o,h),e.update(p,n,h))}function f(u,p,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,u,0,h);let v=0;for(let m=0;m<h;m++)v+=p[m];e.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=f}function rg(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:ve("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function og(i,t,e){const n=new WeakMap,s=new Pe;function r(o,a,c){const l=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=f!==void 0?f.length:0;let p=n.get(a);if(p===void 0||p.count!==u){let I=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",I)};p!==void 0&&p.texture.dispose();const h=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let b=0;h===!0&&(b=1),g===!0&&(b=2),v===!0&&(b=3);let M=a.attributes.position.count*b,y=1;M>t.maxTextureSize&&(y=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const S=new Float32Array(M*y*4*u),x=new kf(S,M,y,u);x.type=_n,x.needsUpdate=!0;const T=b*4;for(let w=0;w<u;w++){const L=m[w],F=d[w],R=_[w],V=M*y*4*w;for(let k=0;k<L.count;k++){const N=k*T;h===!0&&(s.fromBufferAttribute(L,k),S[V+N+0]=s.x,S[V+N+1]=s.y,S[V+N+2]=s.z,S[V+N+3]=0),g===!0&&(s.fromBufferAttribute(F,k),S[V+N+4]=s.x,S[V+N+5]=s.y,S[V+N+6]=s.z,S[V+N+7]=0),v===!0&&(s.fromBufferAttribute(R,k),S[V+N+8]=s.x,S[V+N+9]=s.y,S[V+N+10]=s.z,S[V+N+11]=R.itemSize===4?s.w:1)}}p={count:u,texture:x,size:new qt(M,y)},n.set(a,p),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let h=0;for(let v=0;v<l.length;v++)h+=l[v];const g=a.morphTargetsRelative?1:1-h;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function ag(i,t,e,n,s){let r=new WeakMap;function o(l){const f=s.render.frame,u=l.geometry,p=t.get(l,u);if(r.get(p)!==f&&(t.update(p),r.set(p,f)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==f&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,f))),l.isSkinnedMesh){const h=l.skeleton;r.get(h)!==f&&(h.update(),r.set(h,f))}return p}function a(){r=new WeakMap}function c(l){const f=l.target;f.removeEventListener("dispose",c),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:o,dispose:a}}const lg={[Sf]:"LINEAR_TONE_MAPPING",[yf]:"REINHARD_TONE_MAPPING",[bf]:"CINEON_TONE_MAPPING",[wf]:"ACES_FILMIC_TONE_MAPPING",[Tf]:"AGX_TONE_MAPPING",[Af]:"NEUTRAL_TONE_MAPPING",[Ef]:"CUSTOM_TONE_MAPPING"};function cg(i,t,e,n,s,r){const o=new Dn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,c=null,l=null;const f=new Ue;f.setAttribute("position",new pe([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new pe([0,2,0,0,2,0],2));const u=new Wd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new le(f,u),h=new Nl(-1,1,1,-1,0,1);let g=null,v=null,m=!1,d,_=null,b=[],M=!1,y=performance.now();this.setSize=function(S,x){o.setSize(S,x),a!==null&&a.setSize(S,x),c!==null&&c.setSize(S,x);for(let T=0;T<b.length;T++){const I=b[T];I.setSize&&I.setSize(S,x)}},this.setEffects=function(S){b=S,M=b.length>0&&b[0].isRenderPass===!0;const x=o.width,T=o.height;b.length>0&&a===null&&(a=new Dn(x,T,{type:Xn,depthBuffer:!1,stencilBuffer:!1}),c=new Dn(x,T,{type:Xn,depthBuffer:!1,stencilBuffer:!1}));const I=s===!0&&b.some(w=>w.needsDepthTexture===!0);I!==(o.depthTexture!==null)&&(I===!0&&l===null&&(l=new Ss(x,T),r===!0&&(l.format=Qn,l.type=_s)),o.dispose(),o.depthTexture=I?l:null,o.resolveDepthBuffer=I,o.storeMultisampledDepthBuffer=I);for(let w=0;w<b.length;w++){const L=b[w];L.setSize&&L.setSize(x,T),I&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(l)}},this.begin=function(S,x){if(m||S.toneMapping===ni&&b.length===0)return!1;if(_=x,x!==null){const T=x.width,I=x.height;(o.width!==T||o.height!==I)&&this.setSize(T,I)}return M===!1&&S.setRenderTarget(o),d=S.toneMapping,S.toneMapping=ni,!0},this.hasRenderPass=function(){return M},this.end=function(S){S.toneMapping=d,m=!0;const x=performance.now(),T=(x-y)/1e3;y=x;let I=o,w=a;for(let L=0;L<b.length;L++){const F=b[L];F.enabled!==!1&&(F.render(S,w,I,T),F.needsSwap!==!1&&(I=w,w=w===a?c:a))}if(g!==S.outputColorSpace||v!==S.toneMapping){g=S.outputColorSpace,v=S.toneMapping,u.defines={},xe.getTransfer(g)===Ee&&(u.defines.SRGB_TRANSFER="");const L=lg[v];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=I.texture,S.setRenderTarget(_),S.render(p,h),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),f.dispose(),u.dispose()}}const cu=new Ke,fu=new Ss(1,1),uu=new Zf(1),hu=new kf,du=new rd,pu=new Kf,kc=[],Gc=[],Hc=new Float32Array(16),Vc=new Float32Array(9),Wc=new Float32Array(4);function Ps(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=kc[s];if(r===void 0&&(r=new Float32Array(s),kc[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function He(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ve(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function wo(i,t){let e=Gc[t];e===void 0&&(e=new Int32Array(t),Gc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function fg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function ug(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2fv(this.addr,t),Ve(e,t)}}function hg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(He(e,t))return;i.uniform3fv(this.addr,t),Ve(e,t)}}function dg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4fv(this.addr,t),Ve(e,t)}}function pg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,n))return;Wc.set(n),i.uniformMatrix2fv(this.addr,!1,Wc),Ve(e,n)}}function mg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,n))return;Vc.set(n),i.uniformMatrix3fv(this.addr,!1,Vc),Ve(e,n)}}function gg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,n))return;Hc.set(n),i.uniformMatrix4fv(this.addr,!1,Hc),Ve(e,n)}}function xg(i,t){const e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function _g(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2iv(this.addr,t),Ve(e,t)}}function vg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;i.uniform3iv(this.addr,t),Ve(e,t)}}function Mg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4iv(this.addr,t),Ve(e,t)}}function Sg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function yg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2uiv(this.addr,t),Ve(e,t)}}function bg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;i.uniform3uiv(this.addr,t),Ve(e,t)}}function wg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4uiv(this.addr,t),Ve(e,t)}}function Eo(i){return i.version===0&&(i.compareFunction=Of,i.needsUpdate=!0),i}function Eg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Eo(fu):r=cu,e.setTexture2D(t||r,s)}function Tg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||du,s)}function Ag(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Eo(uu):r=pu,e.setTextureCube(t||r,s)}function Rg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||hu,s)}function Cg(i){switch(i){case 5126:return fg;case 35664:return ug;case 35665:return hg;case 35666:return dg;case 35674:return pg;case 35675:return mg;case 35676:return gg;case 5124:case 35670:return xg;case 35667:case 35671:return _g;case 35668:case 35672:return vg;case 35669:case 35673:return Mg;case 5125:return Sg;case 36294:return yg;case 36295:return bg;case 36296:return wg;case 35678:case 36198:case 36298:case 36306:case 35682:return Eg;case 35679:case 36299:case 36307:return Tg;case 35680:case 36300:case 36308:case 36293:return Ag;case 36289:case 36303:case 36311:case 36292:return Rg}}function Pg(i,t){i.uniform1fv(this.addr,t)}function Lg(i,t){const e=Ps(t,this.size,2);i.uniform2fv(this.addr,e)}function Dg(i,t){const e=Ps(t,this.size,3);i.uniform3fv(this.addr,e)}function Ig(i,t){const e=Ps(t,this.size,4);i.uniform4fv(this.addr,e)}function Ng(i,t){const e=Ps(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Ug(i,t){const e=Ps(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Fg(i,t){const e=Ps(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Og(i,t){i.uniform1iv(this.addr,t)}function Bg(i,t){i.uniform2iv(this.addr,t)}function zg(i,t){i.uniform3iv(this.addr,t)}function kg(i,t){i.uniform4iv(this.addr,t)}function Gg(i,t){i.uniform1uiv(this.addr,t)}function Hg(i,t){i.uniform2uiv(this.addr,t)}function Vg(i,t){i.uniform3uiv(this.addr,t)}function Wg(i,t){i.uniform4uiv(this.addr,t)}function Xg(i,t,e){const n=this.cache,s=t.length,r=wo(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Eo(fu):o=cu;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function qg(i,t,e){const n=this.cache,s=t.length,r=wo(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||du,r[o])}function Yg(i,t,e){const n=this.cache,s=t.length,r=wo(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Eo(uu):o=pu;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Kg(i,t,e){const n=this.cache,s=t.length,r=wo(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||hu,r[o])}function Zg(i){switch(i){case 5126:return Pg;case 35664:return Lg;case 35665:return Dg;case 35666:return Ig;case 35674:return Ng;case 35675:return Ug;case 35676:return Fg;case 5124:case 35670:return Og;case 35667:case 35671:return Bg;case 35668:case 35672:return zg;case 35669:case 35673:return kg;case 5125:return Gg;case 36294:return Hg;case 36295:return Vg;case 36296:return Wg;case 35678:case 36198:case 36298:case 36306:case 35682:return Xg;case 35679:case 36299:case 36307:return qg;case 35680:case 36300:case 36308:case 36293:return Yg;case 36289:case 36303:case 36311:case 36292:return Kg}}class Jg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Cg(e.type)}}class $g{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Zg(e.type)}}class Qg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const sa=/(\w+)(\])?(\[|\.)?/g;function Xc(i,t){i.seq.push(t),i.map[t.id]=t}function jg(i,t,e){const n=i.name,s=n.length;for(sa.lastIndex=0;;){const r=sa.exec(n),o=sa.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Xc(e,l===void 0?new Jg(a,i,t):new $g(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Qg(a),Xc(e,u)),e=u}}}class ro{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);jg(a,c,this)}const s=[],r=[];for(const o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function qc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const tx=37297;let ex=0;function nx(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Yc=new ae;function ix(i){xe._getMatrix(Yc,xe.workingColorSpace,i);const t=`mat3( ${Yc.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(i)){case po:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return oe("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Kc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+nx(i.getShaderSource(t),a)}else return r}function sx(i,t){const e=ix(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const rx={[Sf]:"Linear",[yf]:"Reinhard",[bf]:"Cineon",[wf]:"ACESFilmic",[Tf]:"AgX",[Af]:"Neutral",[Ef]:"Custom"};function ox(i,t){const e=rx[t];return e===void 0?(oe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Kr=new $;function ax(){xe.getLuminanceCoefficients(Kr);const i=Kr.x.toFixed(4),t=Kr.y.toFixed(4),e=Kr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qs).join(`
`)}function cx(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function fx(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function qs(i){return i!==""}function Zc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Jc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const ux=/^[ \t]*#include +<([\w\d./]+)>/gm;function sl(i){return i.replace(ux,hx)}function hx(i,t){const e=ue[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return sl(e)}const dx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $c(i){return i.replace(dx,px)}function px(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Qc(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}const mx={[Zs]:"SHADOWMAP_TYPE_PCF",[Xs]:"SHADOWMAP_TYPE_VSM"};function gx(i){return mx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const xx={[Oi]:"ENVMAP_MODE_REFRACTION"};function _x(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":xx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const vx={[fl]:"ENVMAP_BLENDING_MULTIPLY",[wh]:"ENVMAP_BLENDING_MIX",[Eh]:"ENVMAP_BLENDING_ADD"};function Mx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":vx[i.combine]||"ENVMAP_BLENDING_NONE"}function Sx(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=gx(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=_x(e),u=Mx(e),p=lx(e),h=cx(r),g=s.createProgram();let v,m,d=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h].filter(qs).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h].filter(qs).join(`
`),m.length>0&&(m+=`
`)):(v=[Qc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qs).join(`
`),m=[Qc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+f:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ni?"#define TONE_MAPPING":"",e.toneMapping!==ni?ue.tonemapping_pars_fragment:"",e.toneMapping!==ni?ox("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,sx("linearToOutputTexel",e.outputColorSpace),ax(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(qs).join(`
`)),o=sl(o),o=Zc(o,e),o=Jc(o,e),a=sl(a),a=Zc(a,e),a=Jc(a,e),o=$c(o),a=$c(a),e.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,v=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===Zl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Zl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const _=d+v+o,b=d+m+a,M=qc(s,s.VERTEX_SHADER,_),y=qc(s,s.FRAGMENT_SHADER,b);s.attachShader(g,M),s.attachShader(g,y),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function S(w){if(i.debug.checkShaderErrors){const L=s.getProgramInfoLog(g)||"",F=s.getShaderInfoLog(M)||"",R=s.getShaderInfoLog(y)||"",V=L.trim(),k=F.trim(),N=R.trim();let z=!0,Y=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,M,y);else{const P=Kc(s,M,"vertex"),Z=Kc(s,y,"fragment");ve("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+V+`
`+P+`
`+Z)}else V!==""?oe("WebGLProgram: Program Info Log:",V):(k===""||N==="")&&(Y=!1);Y&&(w.diagnostics={runnable:z,programLog:V,vertexShader:{log:k,prefix:v},fragmentShader:{log:N,prefix:m}})}s.deleteShader(M),s.deleteShader(y),x=new ro(s,g),T=fx(s,g)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let T;this.getAttributes=function(){return T===void 0&&S(this),T};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(g,tx)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ex++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=y,this}let yx=0;class bx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new wx(t),e.set(t,n)),n}}class wx{constructor(t){this.id=yx++,this.code=t,this.usedTimes=0}}function Ex(i){return i===Bi||i===co||i===fo}function Tx(i,t,e,n,s,r){const o=new yl,a=new bx,c=new Set,l=[],f=new Map,u=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(x){return c.add(x),x===0?"uv":`uv${x}`}function g(x,T,I,w,L,F){const R=w.fog,V=L.geometry,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?w.environment:null,N=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,z=t.get(x.envMap||k,N),Y=p[x.type];let P=n.precision;x.precision!==null&&(P=n.getMaxPrecision(x.precision),P!==x.precision&&oe("WebGLProgram.getParameters:",x.precision,"not supported, using",P,"instead."));const Z=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,dt=Z!==void 0?Z.length:0;let Mt=0;V.morphAttributes.position!==void 0&&(Mt=1),V.morphAttributes.normal!==void 0&&(Mt=2),V.morphAttributes.color!==void 0&&(Mt=3);let St,at,it,Pt;if(Y){const Ut=Gn[Y];St=Ut.vertexShader,at=Ut.fragmentShader}else{St=x.vertexShader,at=x.fragmentShader;const Ut=a.getVertexShaderStage(x),te=a.getFragmentShaderStage(x);a.update(x,Ut,te),it=Ut.id,Pt=te.id}const et=i.getRenderTarget(),lt=i.state.buffers.depth.getReversed(),J=L.isInstancedMesh===!0,xt=L.isBatchedMesh===!0,K=!!x.map,tt=!!x.matcap,_t=!!z,vt=_t&&z.isPMREMTexture===!0,Et=!!x.aoMap,ht=!!x.lightMap,Ft=!!x.bumpMap&&x.wireframe===!1,bt=!!x.normalMap,Dt=!!x.displacementMap,At=!!x.emissiveMap,wt=!!x.metalnessMap,ct=!!x.roughnessMap,Tt=x.anisotropy>0,O=x.clearcoat>0,Vt=x.diffuseRoughness>0,Xt=x.dispersion>0,Wt=x.retroreflectivity>0,Rt=x.iridescence>0,ie=x.sheen>0,Zt=x.transmission>0,Yt=Tt&&!!x.anisotropyMap,U=O&&!!x.clearcoatMap,A=O&&!!x.clearcoatNormalMap,Q=O&&!!x.clearcoatRoughnessMap,Ct=Vt&&!!x.diffuseRoughnessMap,st=Rt&&!!x.iridescenceMap,ut=Rt&&!!x.iridescenceThicknessMap,H=ie&&!!x.sheenColorMap,X=ie&&!!x.sheenRoughnessMap,q=!!x.specularMap,ft=!!x.specularColorMap,mt=!!x.specularIntensityMap,D=Zt&&!!x.transmissionMap,ot=Zt&&!!x.thicknessMap,B=!!x.gradientMap,nt=!!x.alphaMap,pt=x.alphaTest>0,yt=!!x.alphaHash,Bt=!!x.extensions;let gt=ni;x.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(gt=i.toneMapping);const zt=vt?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,kt={shaderID:Y,shaderType:x.type,shaderName:x.name,vertexShader:St,fragmentShader:at,defines:x.defines,customVertexShaderID:it,customFragmentShaderID:Pt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:P,batching:xt,batchingColor:xt&&L._colorsTexture!==null,instancing:J,instancingColor:J&&L.instanceColor!==null,instancingMorph:J&&L.morphTexture!==null,outputColorSpace:et===null?i.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:xe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:K,matcap:tt,envMap:_t,envMapMode:_t&&z.mapping,envMapPMREM:vt,envMapMaxLod:vt?zt.length-1:null,envMapSize:vt?zt[0].width:null,aoMap:Et,lightMap:ht,bumpMap:Ft,normalMap:bt,displacementMap:Dt,emissiveMap:At,normalMapObjectSpace:bt&&x.normalMapType===Rh,normalMapTangentSpace:bt&&x.normalMapType===uo,packedNormalMap:bt&&x.normalMapType===uo&&Ex(x.normalMap.format),metalnessMap:wt,roughnessMap:ct,anisotropy:Tt,anisotropyMap:Yt,clearcoat:O,clearcoatMap:U,clearcoatNormalMap:A,clearcoatRoughnessMap:Q,diffuseRoughness:Vt,diffuseRoughnessMap:Ct,dispersion:Xt,retroreflection:Wt,iridescence:Rt,iridescenceMap:st,iridescenceThicknessMap:ut,sheen:ie,sheenColorMap:H,sheenRoughnessMap:X,specularMap:q,specularColorMap:ft,specularIntensityMap:mt,transmission:Zt,transmissionMap:D,thicknessMap:ot,gradientMap:B,opaque:x.transparent===!1&&x.blending===Js&&x.alphaToCoverage===!1,alphaMap:nt,alphaTest:pt,alphaHash:yt,combine:x.combine,mapUv:K&&h(x.map.channel),aoMapUv:Et&&h(x.aoMap.channel),lightMapUv:ht&&h(x.lightMap.channel),bumpMapUv:Ft&&h(x.bumpMap.channel),normalMapUv:bt&&h(x.normalMap.channel),displacementMapUv:Dt&&h(x.displacementMap.channel),emissiveMapUv:At&&h(x.emissiveMap.channel),metalnessMapUv:wt&&h(x.metalnessMap.channel),roughnessMapUv:ct&&h(x.roughnessMap.channel),anisotropyMapUv:Yt&&h(x.anisotropyMap.channel),clearcoatMapUv:U&&h(x.clearcoatMap.channel),clearcoatNormalMapUv:A&&h(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&h(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ct&&h(x.diffuseRoughnessMap.channel),iridescenceMapUv:st&&h(x.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&h(x.iridescenceThicknessMap.channel),sheenColorMapUv:H&&h(x.sheenColorMap.channel),sheenRoughnessMapUv:X&&h(x.sheenRoughnessMap.channel),specularMapUv:q&&h(x.specularMap.channel),specularColorMapUv:ft&&h(x.specularColorMap.channel),specularIntensityMapUv:mt&&h(x.specularIntensityMap.channel),transmissionMapUv:D&&h(x.transmissionMap.channel),thicknessMapUv:ot&&h(x.thicknessMap.channel),alphaMapUv:nt&&h(x.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(bt||Tt),vertexNormals:!!V.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!V.attributes.uv&&(K||nt),fog:!!R,useFog:x.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||V.attributes.normal===void 0&&bt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:lt,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:Mt,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(Ut=>Ut.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:gt,decodeVideoTexture:K&&x.map.isVideoTexture===!0&&xe.getTransfer(x.map.colorSpace)===Ee,decodeVideoTextureEmissive:At&&x.emissiveMap.isVideoTexture===!0&&xe.getTransfer(x.emissiveMap.colorSpace)===Ee,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Cn,flipSided:x.side===cn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Bt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&x.extensions.multiDraw===!0||xt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return kt.vertexUv1s=c.has(1),kt.vertexUv2s=c.has(2),kt.vertexUv3s=c.has(3),c.clear(),kt}function v(x){const T=[];if(x.shaderID?T.push(x.shaderID):(T.push(x.customVertexShaderID),T.push(x.customFragmentShaderID)),x.defines!==void 0)for(const I in x.defines)T.push(I),T.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(m(T,x),d(T,x)),T.push(x.customProgramCacheKey),T.join()}function m(x,T){x.push(T.precision),x.push(T.outputColorSpace),x.push(T.envMapMode),x.push(T.envMapPMREM),x.push(T.envMapMaxLod),x.push(T.envMapSize),x.push(T.mapUv),x.push(T.alphaMapUv),x.push(T.lightMapUv),x.push(T.aoMapUv),x.push(T.bumpMapUv),x.push(T.normalMapUv),x.push(T.displacementMapUv),x.push(T.emissiveMapUv),x.push(T.metalnessMapUv),x.push(T.roughnessMapUv),x.push(T.anisotropyMapUv),x.push(T.clearcoatMapUv),x.push(T.clearcoatNormalMapUv),x.push(T.clearcoatRoughnessMapUv),x.push(T.diffuseRoughnessMapUv),x.push(T.iridescenceMapUv),x.push(T.iridescenceThicknessMapUv),x.push(T.sheenColorMapUv),x.push(T.sheenRoughnessMapUv),x.push(T.specularMapUv),x.push(T.specularColorMapUv),x.push(T.specularIntensityMapUv),x.push(T.transmissionMapUv),x.push(T.thicknessMapUv),x.push(T.combine),x.push(T.fogExp2),x.push(T.sizeAttenuation),x.push(T.morphTargetsCount),x.push(T.numSunLights),x.push(T.numDirLights),x.push(T.numPointLights),x.push(T.numSpotLights),x.push(T.numSpotLightMaps),x.push(T.numHemiLights),x.push(T.numRectAreaLights),x.push(T.numSunLightShadows),x.push(T.numDirLightShadows),x.push(T.numPointLightShadows),x.push(T.numSpotLightShadows),x.push(T.numSpotLightShadowsWithMaps),x.push(T.numLightProbeGrids),x.push(T.shadowMapType),x.push(T.toneMapping),x.push(T.numClippingPlanes),x.push(T.numClipIntersection),x.push(T.depthPacking)}function d(x,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function _(x){const T=p[x.type];let I;if(T){const w=Gn[T];I=Gd.clone(w.uniforms)}else I=x.uniforms;return I}function b(x,T){let I=f.get(T);return I!==void 0?++I.usedTimes:(I=new Sx(i,T,x,s),l.push(I),f.set(T,I)),I}function M(x){if(--x.usedTimes===0){const T=l.indexOf(x);l[T]=l[l.length-1],l.pop(),f.delete(x.cacheKey),x.destroy()}}function y(x){a.remove(x)}function S(){a.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:_,acquireProgram:b,releaseProgram:M,releaseShaderCache:y,programs:l,dispose:S}}function Ax(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Rx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function jc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function tf(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(p){let h=0;return p.isInstancedMesh&&(h+=2),p.isSkinnedMesh&&(h+=1),h}function a(p,h,g,v,m,d){let _=i[t];return _===void 0?(_={id:p.id,object:p,geometry:h,material:g,materialVariant:o(p),groupOrder:v,renderOrder:p.renderOrder,z:m,group:d},i[t]=_):(_.id=p.id,_.object=p,_.geometry=h,_.material=g,_.materialVariant=o(p),_.groupOrder=v,_.renderOrder=p.renderOrder,_.z=m,_.group=d),t++,_}function c(p,h,g,v,m,d,_){_.reversedDepth===!0&&(m=-m);const b=a(p,h,g,v,m,d);g.transmission>0?n.push(b):g.transparent===!0?s.push(b):e.push(b)}function l(p,h,g,v,m,d){const _=a(p,h,g,v,m,d);g.transmission>0?n.unshift(_):g.transparent===!0?s.unshift(_):e.unshift(_)}function f(p,h){e.length>1&&e.sort(p||Rx),n.length>1&&n.sort(h||jc),s.length>1&&s.sort(h||jc)}function u(){for(let p=t,h=i.length;p<h;p++){const g=i[p];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:f}}function Cx(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new tf,i.set(n,[o])):s>=r.length?(o=new tf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Px(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new $,color:new ne};break;case"SpotLight":e={position:new $,direction:new $,color:new ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new $,color:new ne,distance:0,decay:0};break;case"HemisphereLight":e={direction:new $,skyColor:new ne,groundColor:new ne};break;case"RectAreaLight":e={color:new ne,position:new $,halfWidth:new $,halfHeight:new $};break}return i[t.id]=e,e}}}function Lx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Dx=0;function Ix(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Nx(i){const t=new Px,e=Lx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new $,r=new ye,o=new ye;function a(l){let f=0,u=0,p=0,h=0,g=0,v=0,m=0,d=0,_=0,b=0,M=0,y=0,S=0,x=0,T=0,I=0;l.sort(Ix);for(let L=0,F=l.length;L<F;L++){const R=l[L],V=R.color,k=R.intensity,N=R.distance;let z=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Bi?z=R.shadow.map.texture:z=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)f+=V.r*k,u+=V.g*k,p+=V.b*k;else if(R.isSunLight){const Y=t.get(R);if(Y.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const P=R.shadow,Z=e.get(R);Z.shadowIntensity=P.intensity,Z.shadowBias=P.bias,Z.shadowNormalBias=P.normalBias,Z.shadowRadius=P.radius,Z.shadowMapSize.copy(P.mapSize).multiply(P.getFrameExtents()),n.sunShadow[g]=Z,n.sunShadowMap[g]=z;const dt=P.getViewportCount();for(let Mt=0;Mt<dt;Mt++)n.sunShadowMatrix[v+Mt]=P.getMatrix(Mt),n.sunShadowCascade[v+Mt]=P._cascadeData[Mt];v+=dt,g++}n.sun[h]=Y,h++}else if(R.isDirectionalLight){const Y=t.get(R);if(Y.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const P=R.shadow,Z=e.get(R);Z.shadowIntensity=P.intensity,Z.shadowBias=P.bias,Z.shadowNormalBias=P.normalBias,Z.shadowRadius=P.radius,Z.shadowMapSize=P.mapSize,n.directionalShadow[m]=Z,n.directionalShadowMap[m]=z,n.directionalShadowMatrix[m]=R.shadow.matrix,y++}n.directional[m]=Y,m++}else if(R.isSpotLight){const Y=t.get(R);Y.position.setFromMatrixPosition(R.matrixWorld),Y.color.copy(V).multiplyScalar(k),Y.distance=N,Y.coneCos=Math.cos(R.angle),Y.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),Y.decay=R.decay,n.spot[_]=Y;const P=R.shadow;if(R.map&&(n.spotLightMap[T]=R.map,T++,P.updateMatrices(R),R.castShadow&&I++),n.spotLightMatrix[_]=P.matrix,R.castShadow){const Z=e.get(R);Z.shadowIntensity=P.intensity,Z.shadowBias=P.bias,Z.shadowNormalBias=P.normalBias,Z.shadowRadius=P.radius,Z.shadowMapSize=P.mapSize,n.spotShadow[_]=Z,n.spotShadowMap[_]=z,x++}_++}else if(R.isRectAreaLight){const Y=t.get(R);Y.color.copy(V).multiplyScalar(k),Y.halfWidth.set(R.width*.5,0,0),Y.halfHeight.set(0,R.height*.5,0),n.rectArea[b]=Y,b++}else if(R.isPointLight){const Y=t.get(R);if(Y.color.copy(R.color).multiplyScalar(R.intensity),Y.distance=R.distance,Y.decay=R.decay,R.castShadow){const P=R.shadow,Z=e.get(R);Z.shadowIntensity=P.intensity,Z.shadowBias=P.bias,Z.shadowNormalBias=P.normalBias,Z.shadowRadius=P.radius,Z.shadowMapSize=P.mapSize,Z.shadowCameraNear=P.camera.near,Z.shadowCameraFar=P.camera.far,n.pointShadow[d]=Z,n.pointShadowMap[d]=z,n.pointShadowMatrix[d]=R.shadow.matrix,S++}n.point[d]=Y,d++}else if(R.isHemisphereLight){const Y=t.get(R);Y.skyColor.copy(R.color).multiplyScalar(k),Y.groundColor.copy(R.groundColor).multiplyScalar(k),n.hemi[M]=Y,M++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Kt.LTC_FLOAT_1,n.rectAreaLTC2=Kt.LTC_FLOAT_2):(n.rectAreaLTC1=Kt.LTC_HALF_1,n.rectAreaLTC2=Kt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=u,n.ambient[2]=p;const w=n.hash;(w.sunLength!==h||w.directionalLength!==m||w.pointLength!==d||w.spotLength!==_||w.rectAreaLength!==b||w.hemiLength!==M||w.numSunShadows!==g||w.numDirectionalShadows!==y||w.numPointShadows!==S||w.numSpotShadows!==x||w.numSpotMaps!==T)&&(n.sun.length=h,n.directional.length=m,n.spot.length=_,n.rectArea.length=b,n.point.length=d,n.hemi.length=M,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.directionalShadowMatrix.length=y,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+T-I,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=I,w.sunLength=h,w.directionalLength=m,w.pointLength=d,w.spotLength=_,w.rectAreaLength=b,w.hemiLength=M,w.numSunShadows=g,w.numDirectionalShadows=y,w.numPointShadows=S,w.numSpotShadows=x,w.numSpotMaps=T,n.version=Dx++)}function c(l,f){let u=0,p=0,h=0,g=0,v=0,m=0;const d=f.matrixWorldInverse;for(let _=0,b=l.length;_<b;_++){const M=l[_];if(M.isSunLight){const y=n.sun[u];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(d),u++}else if(M.isDirectionalLight){const y=n.directional[p];y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(d),p++}else if(M.isSpotLight){const y=n.spot[g];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(d),y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(d),g++}else if(M.isRectAreaLight){const y=n.rectArea[v];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(d),o.identity(),r.copy(M.matrixWorld),r.premultiply(d),o.extractRotation(r),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),v++}else if(M.isPointLight){const y=n.point[h];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(d),h++}else if(M.isHemisphereLight){const y=n.hemi[m];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(d),m++}}}return{setup:a,setupView:c,state:n}}function ef(i){const t=new Nx(i),e=[],n=[],s=[];function r(u){f.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function c(){t.setup(e),s.sort((u,p)=>u.priority-p.priority||u.id-p.id)}function l(u){t.setupView(e,u)}const f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function Ux(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new ef(i),t.set(s,[a])):r>=o.length?(a=new ef(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Fx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ox=`uniform sampler2D shadow_pass;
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
}`,Bx=[new $(1,0,0),new $(-1,0,0),new $(0,1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1)],zx=[new $(0,-1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1),new $(0,-1,0),new $(0,-1,0)],nf=new ye,Gs=new $,ra=new $;function kx(i,t,e){let n=new cr;const s=new qt,r=new qt,o=new Pe,a=new Yd,c=new Kd,l={},f=e.maxTextureSize,u={[Fi]:cn,[cn]:Fi,[Cn]:Cn},p=new Nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qt},radius:{value:4}},vertexShader:Fx,fragmentShader:Ox}),h=p.clone();h.defines.HORIZONTAL_PASS=1;const g=new Ue;g.setAttribute("position",new In(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new le(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zs;let d=this.type;this.render=function(S,x,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===rh&&(oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Zs);const I=i.getRenderTarget(),w=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),F=i.state;F.setBlending(us),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const R=d!==this.type;R&&x.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(k=>k.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,k=S.length;V<k;V++){const N=S[V],z=N.shadow;if(z===void 0){oe("WebGLShadowMap:",N,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);const Y=z.getFrameExtents();s.multiply(Y),r.copy(z.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/Y.x),s.x=r.x*Y.x,z.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/Y.y),s.y=r.y*Y.y,z.mapSize.y=r.y));const P=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=P,z.map===null||R===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Xs){if(N.isPointLight){oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Dn(s.x,s.y,{format:Bi,type:Xn,minFilter:hn,magFilter:hn,generateMipmaps:!1}),z.map.texture.name=N.name+".shadowMap",z.map.depthTexture=new Ss(s.x,s.y,_n),z.map.depthTexture.name=N.name+".shadowMapDepth",z.map.depthTexture.format=ri,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Ne,z.map.depthTexture.magFilter=Ne}else N.isPointLight?(z.map=new Ol(s.x),z.map.depthTexture=new Zf(s.x,Wn)):(z.map=new Dn(s.x,s.y),z.map.depthTexture=new Ss(s.x,s.y,Wn)),z.map.depthTexture.name=N.name+".shadowMap",z.map.depthTexture.format=ri,this.type===Zs?(z.map.depthTexture.compareFunction=P?Ff:Uf,z.map.depthTexture.minFilter=hn,z.map.depthTexture.magFilter=hn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Ne,z.map.depthTexture.magFilter=Ne);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);const Z=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();N.isPointLight!==!0&&z.updateMatrices(N,T);const dt=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:T.layers;for(let Mt=0;Mt<Z;Mt++){const St=z.getCamera(Mt);if(N.isPointLight){const at=z.camera,it=z.matrix,Pt=N.distance||at.far;Pt!==at.far&&(at.far=Pt,at.updateProjectionMatrix()),Gs.setFromMatrixPosition(N.matrixWorld),at.position.copy(Gs),ra.copy(at.position),ra.add(Bx[Mt]),at.up.copy(zx[Mt]),at.lookAt(ra),at.updateMatrixWorld(),it.makeTranslation(-Gs.x,-Gs.y,-Gs.z),nf.multiplyMatrices(at.projectionMatrix,at.matrixWorldInverse),z._frustum.setFromProjectionMatrix(nf,at.coordinateSystem,at.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,Mt),i.clear();else{Mt===0&&(i.setRenderTarget(z.map),i.clear());const at=z.getViewport(Mt);o.set(r.x*at.x,r.y*at.y,r.x*at.z,r.y*at.w),F.viewport(o)}n=z.getFrustum(Mt),M(x,T,St,N,dt,this.type)}z.isPointLightShadow!==!0&&this.type===Xs&&_(z,T),z.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(I,w,L)};function _(S,x){const T=t.update(v);p.defines.VSM_SAMPLES!==S.blurSamples&&(p.defines.VSM_SAMPLES=S.blurSamples,h.defines.VSM_SAMPLES=S.blurSamples,p.needsUpdate=!0,h.needsUpdate=!0),S.mapPass===null?S.mapPass=new Dn(s.x,s.y,{format:Bi,type:Xn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),p.uniforms.shadow_pass.value=S.map.depthTexture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(x,null,T,p,v,null),h.uniforms.shadow_pass.value=S.mapPass.texture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(x,null,T,h,v,null)}function b(S,x,T,I){let w=null;const L=T.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(L!==void 0)w=L;else if(w=T.isPointLight===!0?c:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const F=w.uuid,R=x.uuid;let V=l[F];V===void 0&&(V={},l[F]=V);let k=V[R];k===void 0&&(k=w.clone(),V[R]=k,x.addEventListener("dispose",y)),w=k}if(w.visible=x.visible,w.wireframe=x.wireframe,I===Xs?w.side=x.shadowSide!==null?x.shadowSide:x.side:w.side=x.shadowSide!==null?x.shadowSide:u[x.side],w.alphaMap=x.alphaMap,w.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,w.map=x.map,w.clipShadows=x.clipShadows,w.clippingPlanes=x.clippingPlanes,w.clipIntersection=x.clipIntersection,w.displacementMap=x.displacementMap,w.displacementScale=x.displacementScale,w.displacementBias=x.displacementBias,w.wireframeLinewidth=x.wireframeLinewidth,w.linewidth=x.linewidth,T.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const F=i.properties.get(w);F.light=T}return w}function M(S,x,T,I,w,L){if(S.visible===!1)return;if(S.layers.test(w)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&L===Xs)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,S.matrixWorld);const V=t.update(S),k=S.material;if(Array.isArray(k)){const N=V.groups;for(let z=0,Y=N.length;z<Y;z++){const P=N[z],Z=k[P.materialIndex];if(Z&&Z.visible){const dt=b(S,Z,I,L);S.onBeforeShadow(i,S,x,T,V,dt,P),i.renderBufferDirect(T,null,V,dt,S,P),S.onAfterShadow(i,S,x,T,V,dt,P)}}}else if(k.visible){const N=b(S,k,I,L);S.onBeforeShadow(i,S,x,T,V,N,null),i.renderBufferDirect(T,null,V,N,S,null),S.onAfterShadow(i,S,x,T,V,N,null)}}const R=S.children;for(let V=0,k=R.length;V<k;V++)M(R[V],x,T,I,w,L)}function y(S){S.target.removeEventListener("dispose",y);for(const T in l){const I=l[T],w=S.target.uuid;w in I&&(I[w].dispose(),delete I[w])}}}function Gx(i,t){function e(){let D=!1;const ot=new Pe;let B=null;const nt=new Pe(0,0,0,0);return{setMask:function(pt){B!==pt&&!D&&(i.colorMask(pt,pt,pt,pt),B=pt)},setLocked:function(pt){D=pt},setClear:function(pt,yt,Bt,gt,zt){zt===!0&&(pt*=gt,yt*=gt,Bt*=gt),ot.set(pt,yt,Bt,gt),nt.equals(ot)===!1&&(i.clearColor(pt,yt,Bt,gt),nt.copy(ot))},reset:function(){D=!1,B=null,nt.set(-1,0,0,0)}}}function n(){let D=!1,ot=!1,B=null,nt=null,pt=null;return{setReversed:function(yt){if(ot!==yt){const Bt=t.get("EXT_clip_control");yt?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT),ot=yt;const gt=pt;pt=null,this.setClear(gt)}},getReversed:function(){return ot},setTest:function(yt){yt?lt(i.DEPTH_TEST):J(i.DEPTH_TEST)},setMask:function(yt){B!==yt&&!D&&(i.depthMask(yt),B=yt)},setFunc:function(yt){if(ot&&(yt=Bh[yt]),nt!==yt){switch(yt){case xa:i.depthFunc(i.NEVER);break;case _a:i.depthFunc(i.ALWAYS);break;case va:i.depthFunc(i.LESS);break;case sr:i.depthFunc(i.LEQUAL);break;case Ma:i.depthFunc(i.EQUAL);break;case Sa:i.depthFunc(i.GEQUAL);break;case ya:i.depthFunc(i.GREATER);break;case ba:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}nt=yt}},setLocked:function(yt){D=yt},setClear:function(yt){pt!==yt&&(pt=yt,ot&&(yt=1-yt),i.clearDepth(yt))},reset:function(){D=!1,B=null,nt=null,pt=null,ot=!1}}}function s(){let D=!1,ot=null,B=null,nt=null,pt=null,yt=null,Bt=null,gt=null,zt=null;return{setTest:function(kt){D||(kt?lt(i.STENCIL_TEST):J(i.STENCIL_TEST))},setMask:function(kt){ot!==kt&&!D&&(i.stencilMask(kt),ot=kt)},setFunc:function(kt,Ut,te){(B!==kt||nt!==Ut||pt!==te)&&(i.stencilFunc(kt,Ut,te),B=kt,nt=Ut,pt=te)},setOp:function(kt,Ut,te){(yt!==kt||Bt!==Ut||gt!==te)&&(i.stencilOp(kt,Ut,te),yt=kt,Bt=Ut,gt=te)},setLocked:function(kt){D=kt},setClear:function(kt){zt!==kt&&(i.clearStencil(kt),zt=kt)},reset:function(){D=!1,ot=null,B=null,nt=null,pt=null,yt=null,Bt=null,gt=null,zt=null}}}const r=new e,o=new n,a=new s;let c={};const l=new WeakMap;let f={},u={},p={},h=new WeakMap,g=[],v=null,m=!1,d=null,_=null,b=null,M=null,y=null,S=null,x=null,T=new ne(0,0,0),I=0,w=!1,L=null,F=null,R=null,V=null,k=null;const N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,Y=0;const P=i.getParameter(i.VERSION);P.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(P)[1]),z=Y>=1):P.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),z=Y>=2);let Z=null,dt={};const Mt=i.getParameter(i.SCISSOR_BOX),St=i.getParameter(i.VIEWPORT),at=new Pe().fromArray(Mt),it=new Pe().fromArray(St);function Pt(D,ot,B,nt){const pt=new Uint8Array(4),yt=i.createTexture();i.bindTexture(D,yt),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Bt=0;Bt<B;Bt++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(ot,0,i.RGBA,1,1,nt,0,i.RGBA,i.UNSIGNED_BYTE,pt):i.texImage2D(ot+Bt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pt);return yt}const et={};et[i.TEXTURE_2D]=Pt(i.TEXTURE_2D,i.TEXTURE_2D,1),et[i.TEXTURE_CUBE_MAP]=Pt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),et[i.TEXTURE_2D_ARRAY]=Pt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),et[i.TEXTURE_3D]=Pt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),lt(i.DEPTH_TEST),o.setFunc(sr),bt(!1),Dt(Xl),lt(i.CULL_FACE),ht(us);function lt(D){f[D]!==!0&&(i.enable(D),f[D]=!0)}function J(D){f[D]!==!1&&(i.disable(D),f[D]=!1)}function xt(D,ot){return D===i.FRAMEBUFFER?p[i.DRAW_FRAMEBUFFER]===ot&&p[i.READ_FRAMEBUFFER]===ot?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ot),p[i.DRAW_FRAMEBUFFER]=ot,p[i.READ_FRAMEBUFFER]=ot,!0):p[D]===ot?!1:(i.bindFramebuffer(D,ot),p[D]=ot,!0)}function K(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),p[D]||null}function tt(D,ot){let B=g,nt=!1;if(D){B=h.get(ot),B===void 0&&(B=[],h.set(ot,B));const pt=D.textures;if(B.length!==pt.length||B[0]!==i.COLOR_ATTACHMENT0){for(let yt=0,Bt=pt.length;yt<Bt;yt++)B[yt]=i.COLOR_ATTACHMENT0+yt;B.length=pt.length,nt=!0}}else B[0]!==i.BACK&&(B[0]=i.BACK,nt=!0);nt&&i.drawBuffers(B)}function _t(D){return v!==D?(i.useProgram(D),v=D,!0):!1}const vt={[ls]:i.FUNC_ADD,[ah]:i.FUNC_SUBTRACT,[lh]:i.FUNC_REVERSE_SUBTRACT};vt[ch]=i.MIN,vt[fh]=i.MAX;const Et={[uh]:i.ZERO,[hh]:i.ONE,[dh]:i.SRC_COLOR,[vf]:i.SRC_ALPHA,[vh]:i.SRC_ALPHA_SATURATE,[xh]:i.DST_COLOR,[mh]:i.DST_ALPHA,[ph]:i.ONE_MINUS_SRC_COLOR,[Mf]:i.ONE_MINUS_SRC_ALPHA,[_h]:i.ONE_MINUS_DST_COLOR,[gh]:i.ONE_MINUS_DST_ALPHA,[Mh]:i.CONSTANT_COLOR,[Sh]:i.ONE_MINUS_CONSTANT_COLOR,[yh]:i.CONSTANT_ALPHA,[bh]:i.ONE_MINUS_CONSTANT_ALPHA};function ht(D,ot,B,nt,pt,yt,Bt,gt,zt,kt){if(D===us){m===!0&&(J(i.BLEND),m=!1);return}if(m===!1&&(lt(i.BLEND),m=!0),D!==oh){if(D!==d||kt!==w){if((_!==ls||y!==ls)&&(i.blendEquation(i.FUNC_ADD),_=ls,y=ls),kt)switch(D){case Js:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ir:i.blendFunc(i.ONE,i.ONE);break;case ql:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Yl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ve("WebGLState: Invalid blending: ",D);break}else switch(D){case Js:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ir:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ql:ve("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yl:ve("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ve("WebGLState: Invalid blending: ",D);break}b=null,M=null,S=null,x=null,T.set(0,0,0),I=0,d=D,w=kt}return}pt=pt||ot,yt=yt||B,Bt=Bt||nt,(ot!==_||pt!==y)&&(i.blendEquationSeparate(vt[ot],vt[pt]),_=ot,y=pt),(B!==b||nt!==M||yt!==S||Bt!==x)&&(i.blendFuncSeparate(Et[B],Et[nt],Et[yt],Et[Bt]),b=B,M=nt,S=yt,x=Bt),(gt.equals(T)===!1||zt!==I)&&(i.blendColor(gt.r,gt.g,gt.b,zt),T.copy(gt),I=zt),d=D,w=!1}function Ft(D,ot){D.side===Cn?J(i.CULL_FACE):lt(i.CULL_FACE);let B=D.side===cn;ot&&(B=!B),bt(B),D.blending===Js&&D.transparent===!1?ht(us):ht(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);const nt=D.stencilWrite;a.setTest(nt),nt&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),wt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?lt(i.SAMPLE_ALPHA_TO_COVERAGE):J(i.SAMPLE_ALPHA_TO_COVERAGE)}function bt(D){L!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),L=D)}function Dt(D){D!==ih?(lt(i.CULL_FACE),D!==F&&(D===Xl?i.cullFace(i.BACK):D===sh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):J(i.CULL_FACE),F=D}function At(D){D!==R&&(z&&i.lineWidth(D),R=D)}function wt(D,ot,B){D?(lt(i.POLYGON_OFFSET_FILL),(V!==ot||k!==B)&&(V=ot,k=B,o.getReversed()&&(ot=-ot,B=-B),i.polygonOffset(ot,B))):J(i.POLYGON_OFFSET_FILL)}function ct(D){D?lt(i.SCISSOR_TEST):J(i.SCISSOR_TEST)}function Tt(D){D===void 0&&(D=i.TEXTURE0+N-1),Z!==D&&(i.activeTexture(D),Z=D)}function O(D,ot,B){B===void 0&&(Z===null?B=i.TEXTURE0+N-1:B=Z);let nt=dt[B];nt===void 0&&(nt={type:void 0,texture:void 0},dt[B]=nt),(nt.type!==D||nt.texture!==ot)&&(Z!==B&&(i.activeTexture(B),Z=B),i.bindTexture(D,ot||et[D]),nt.type=D,nt.texture=ot)}function Vt(){const D=dt[Z];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Xt(){try{i.compressedTexImage2D(...arguments)}catch(D){ve("WebGLState:",D)}}function Wt(){try{i.compressedTexImage3D(...arguments)}catch(D){ve("WebGLState:",D)}}function Rt(){try{i.texSubImage2D(...arguments)}catch(D){ve("WebGLState:",D)}}function ie(){try{i.texSubImage3D(...arguments)}catch(D){ve("WebGLState:",D)}}function Zt(){try{i.compressedTexSubImage2D(...arguments)}catch(D){ve("WebGLState:",D)}}function Yt(){try{i.compressedTexSubImage3D(...arguments)}catch(D){ve("WebGLState:",D)}}function U(){try{i.texStorage2D(...arguments)}catch(D){ve("WebGLState:",D)}}function A(){try{i.texStorage3D(...arguments)}catch(D){ve("WebGLState:",D)}}function Q(){try{i.texImage2D(...arguments)}catch(D){ve("WebGLState:",D)}}function Ct(){try{i.texImage3D(...arguments)}catch(D){ve("WebGLState:",D)}}function st(D){return u[D]!==void 0?u[D]:i.getParameter(D)}function ut(D,ot){u[D]!==ot&&(i.pixelStorei(D,ot),u[D]=ot)}function H(D){at.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),at.copy(D))}function X(D){it.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),it.copy(D))}function q(D,ot){let B=l.get(ot);B===void 0&&(B=new WeakMap,l.set(ot,B));let nt=B.get(D);nt===void 0&&(nt=i.getUniformBlockIndex(ot,D.name),i.uniformBlockBinding(ot,nt,nt),B.set(D,nt))}function ft(D,ot,B){const pt=l.get(ot).get(D);c[pt]!==B&&(i.bindBufferBase(i.UNIFORM_BUFFER,pt,B),c[pt]=B)}function mt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},u={},Z=null,dt={},p={},c={},h=new WeakMap,g=[],v=null,m=!1,d=null,_=null,b=null,M=null,y=null,S=null,x=null,T=new ne(0,0,0),I=0,w=!1,L=null,F=null,R=null,V=null,k=null,at.set(0,0,i.canvas.width,i.canvas.height),it.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:lt,disable:J,bindFramebuffer:xt,getBoundFramebuffer:K,drawBuffers:tt,useProgram:_t,setBlending:ht,setMaterial:Ft,setFlipSided:bt,setCullFace:Dt,setLineWidth:At,setPolygonOffset:wt,setScissorTest:ct,activeTexture:Tt,bindTexture:O,unbindTexture:Vt,compressedTexImage2D:Xt,compressedTexImage3D:Wt,texImage2D:Q,texImage3D:Ct,pixelStorei:ut,getParameter:st,updateUBOMapping:q,uniformBlockBinding:ft,texStorage2D:U,texStorage3D:A,texSubImage2D:Rt,texSubImage3D:ie,compressedTexSubImage2D:Zt,compressedTexSubImage3D:Yt,scissor:H,viewport:X,reset:mt}}function Hx(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new qt,f=new WeakMap,u=new Set;let p;const h=new WeakMap,g=new Set,v=new FinalizationRegistry(U=>g.delete(U));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(U,A){return m?new OffscreenCanvas(U,A):ar("canvas")}function _(U,A,Q){let Ct=1;const st=Yt(U);if((st.width>Q||st.height>Q)&&(Ct=Q/Math.max(st.width,st.height)),Ct<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const ut=Math.floor(Ct*st.width),H=Math.floor(Ct*st.height);p===void 0&&(p=d(ut,H));const X=A?d(ut,H):p;return X.width=ut,X.height=H,X.getContext("2d").drawImage(U,0,0,ut,H),oe("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+ut+"x"+H+")."),X}else return"data"in U&&oe("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),U;return U}function b(U){return U.type===_n&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:U.generateMipmaps}function M(U){i.generateMipmap(U)}function y(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(U,A,Q,Ct,st,ut=!1){if(U!==null){if(i[U]!==void 0)return i[U];oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let H;Ct&&(H=t.get("EXT_texture_norm16"),H||oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let X=A;if(A===i.RED&&(Q===i.FLOAT&&(X=i.R32F),Q===i.HALF_FLOAT&&(X=i.R16F),Q===i.UNSIGNED_BYTE&&(X=i.R8),Q===i.UNSIGNED_SHORT&&H&&(X=H.R16_EXT),Q===i.SHORT&&H&&(X=H.R16_SNORM_EXT)),A===i.RED_INTEGER&&(Q===i.UNSIGNED_BYTE&&(X=i.R8UI),Q===i.UNSIGNED_SHORT&&(X=i.R16UI),Q===i.UNSIGNED_INT&&(X=i.R32UI),Q===i.BYTE&&(X=i.R8I),Q===i.SHORT&&(X=i.R16I),Q===i.INT&&(X=i.R32I)),A===i.RG&&(Q===i.FLOAT&&(X=i.RG32F),Q===i.HALF_FLOAT&&(X=i.RG16F),Q===i.UNSIGNED_BYTE&&(X=i.RG8),Q===i.UNSIGNED_SHORT&&H&&(X=H.RG16_EXT),Q===i.SHORT&&H&&(X=H.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(Q===i.UNSIGNED_BYTE&&(X=i.RG8UI),Q===i.UNSIGNED_SHORT&&(X=i.RG16UI),Q===i.UNSIGNED_INT&&(X=i.RG32UI),Q===i.BYTE&&(X=i.RG8I),Q===i.SHORT&&(X=i.RG16I),Q===i.INT&&(X=i.RG32I)),A===i.RGB_INTEGER&&(Q===i.UNSIGNED_BYTE&&(X=i.RGB8UI),Q===i.UNSIGNED_SHORT&&(X=i.RGB16UI),Q===i.UNSIGNED_INT&&(X=i.RGB32UI),Q===i.BYTE&&(X=i.RGB8I),Q===i.SHORT&&(X=i.RGB16I),Q===i.INT&&(X=i.RGB32I)),A===i.RGBA_INTEGER&&(Q===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),Q===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),Q===i.UNSIGNED_INT&&(X=i.RGBA32UI),Q===i.BYTE&&(X=i.RGBA8I),Q===i.SHORT&&(X=i.RGBA16I),Q===i.INT&&(X=i.RGBA32I)),A===i.RGB&&(Q===i.UNSIGNED_SHORT&&H&&(X=H.RGB16_EXT),Q===i.SHORT&&H&&(X=H.RGB16_SNORM_EXT),Q===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),Q===i.UNSIGNED_INT_10F_11F_11F_REV&&(X=i.R11F_G11F_B10F)),A===i.RGBA){const q=ut?po:xe.getTransfer(st);Q===i.FLOAT&&(X=i.RGBA32F),Q===i.HALF_FLOAT&&(X=i.RGBA16F),Q===i.UNSIGNED_BYTE&&(X=q===Ee?i.SRGB8_ALPHA8:i.RGBA8),Q===i.UNSIGNED_SHORT&&H&&(X=H.RGBA16_EXT),Q===i.SHORT&&H&&(X=H.RGBA16_SNORM_EXT),Q===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),Q===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function x(U,A){let Q;return U?A===null||A===Wn||A===_s?Q=i.DEPTH24_STENCIL8:A===_n?Q=i.DEPTH32F_STENCIL8:A===rr&&(Q=i.DEPTH24_STENCIL8,oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Wn||A===_s?Q=i.DEPTH_COMPONENT24:A===_n?Q=i.DEPTH_COMPONENT32F:A===rr&&(Q=i.DEPTH_COMPONENT16),Q}function T(U,A){return b(U)===!0||U.isFramebufferTexture&&U.minFilter!==Ne&&U.minFilter!==hn?Math.log2(Math.max(A.width,A.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?A.mipmaps.length:1}function I(U){const A=new WeakRef(U);n.get(U).__ref=A,g.add(A),v.register(U,A,A)}function w(U){const A=n.get(U).__ref;A!==void 0&&(g.delete(A),v.unregister(A))}function L(U){R(U.target)}function F(U){V(U.target)}function R(U){U.removeEventListener("dispose",L),w(U),N(U),U.isVideoTexture&&f.delete(U),U.isHTMLTexture&&u.delete(U)}function V(U){U.removeEventListener("dispose",F),w(U),Y(U)}function k(){for(const U of g){const A=U.deref();A!==void 0&&(A.isRenderTarget===!0?V(A):R(A))}g.clear(),u.clear()}function N(U){const A=n.get(U);if(A.__webglInit===void 0)return;const Q=U.source,Ct=h.get(Q);if(Ct){const st=Ct[A.__cacheKey];st.usedTimes--,st.usedTimes===0&&z(U),Object.keys(Ct).length===0&&h.delete(Q)}n.remove(U)}function z(U){const A=n.get(U);i.deleteTexture(A.__webglTexture);const Q=U.source,Ct=h.get(Q);delete Ct[A.__cacheKey],o.memory.textures--}function Y(U){const A=n.get(U);A.__depthDisposeCallback&&A.__depthDisposeCallback();const Q=U.depthTexture;if(Q&&Q.renderTarget===U&&R(Q),U.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(A.__webglFramebuffer[st]))for(let ut=0;ut<A.__webglFramebuffer[st].length;ut++)i.deleteFramebuffer(A.__webglFramebuffer[st][ut]);else i.deleteFramebuffer(A.__webglFramebuffer[st]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[st])}else{if(Array.isArray(A.__webglFramebuffer))for(let st=0;st<A.__webglFramebuffer.length;st++)i.deleteFramebuffer(A.__webglFramebuffer[st]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let st=0;st<A.__webglColorRenderbuffer.length;st++)A.__webglColorRenderbuffer[st]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[st]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const Ct=U.textures;for(let st=0,ut=Ct.length;st<ut;st++){const H=n.get(Ct[st]);H.__webglTexture&&(i.deleteTexture(H.__webglTexture),o.memory.textures--),n.remove(Ct[st])}n.remove(U)}let P=0;function Z(){P=0}function dt(){return P}function Mt(U){P=U}function St(){const U=P;return U>=s.maxTextures&&oe("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+s.maxTextures),P+=1,U}function at(U){const A=[];return A.push(U.wrapS),A.push(U.wrapT),A.push(U.wrapR||0),A.push(U.magFilter),A.push(U.minFilter),A.push(U.anisotropy),A.push(U.internalFormat),A.push(U.format),A.push(U.type),A.push(U.generateMipmaps),A.push(U.mipmapsAutoUpdate),A.push(U.premultiplyAlpha),A.push(U.flipY),A.push(U.unpackAlignment),A.push(U.colorSpace),A.join()}function it(U,A){const Q=n.get(U);if(U.isVideoTexture&&ie(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&Q.__version!==U.version){const Ct=U.image;if(Ct===null)oe("WebGLRenderer: Texture marked for update but no image data found.");else if(Ct.complete===!1)oe("WebGLRenderer: Texture marked for update but image is incomplete");else{ht(Q,U,A);return}}else U.isExternalTexture&&(Q.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Q.__webglTexture,i.TEXTURE0+A)}function Pt(U,A){const Q=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&Q.__version!==U.version){ht(Q,U,A);return}else U.isExternalTexture&&(Q.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Q.__webglTexture,i.TEXTURE0+A)}function et(U,A){const Q=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&Q.__version!==U.version){ht(Q,U,A);return}e.bindTexture(i.TEXTURE_3D,Q.__webglTexture,i.TEXTURE0+A)}function lt(U,A){const Q=n.get(U);if(U.version>0&&Q.__version!==U.version){Ft(Q,U,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture,i.TEXTURE0+A)}const J={[wa]:i.REPEAT,[ei]:i.CLAMP_TO_EDGE,[Ea]:i.MIRRORED_REPEAT},xt={[Ne]:i.NEAREST,[Ro]:i.NEAREST_MIPMAP_NEAREST,[Kl]:i.NEAREST_MIPMAP_LINEAR,[hn]:i.LINEAR,[Th]:i.LINEAR_MIPMAP_NEAREST,[xs]:i.LINEAR_MIPMAP_LINEAR},K={[Ph]:i.NEVER,[Of]:i.ALWAYS,[Lh]:i.LESS,[Uf]:i.LEQUAL,[Dh]:i.EQUAL,[Ff]:i.GEQUAL,[Ih]:i.GREATER,[Nh]:i.NOTEQUAL};function tt(U,A){let Q=A.magFilter,Ct=A.minFilter;if(A.type===_n&&A.format!==ri&&A.format!==Qn&&t.has("OES_texture_float_linear")===!1&&((Q!==Ne||Ct!==Ne&&Ct!==Ro)&&Ln("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Q=Ne,Ct=Ct!==Ne&&Ct!==hn&&A.mipmaps.length>0?Ro:Ne),i.texParameteri(U,i.TEXTURE_WRAP_S,J[A.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,J[A.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,J[A.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,xt[Q]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,xt[Ct]),A.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,K[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Ne||A.minFilter!==Kl&&A.minFilter!==xs||A.type===_n&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){const st=t.get("EXT_texture_filter_anisotropic");i.texParameterf(U,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function _t(U,A){let Q=!1;U.__webglInit===void 0&&(U.__webglInit=!0,A.addEventListener("dispose",L),I(A));const Ct=A.source;let st=h.get(Ct);st===void 0&&(st={},h.set(Ct,st));const ut=at(A);if(ut!==U.__cacheKey){st[ut]===void 0&&(st[ut]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Q=!0),st[ut].usedTimes++;const H=st[U.__cacheKey];H!==void 0&&(st[U.__cacheKey].usedTimes--,H.usedTimes===0&&z(A)),U.__cacheKey=ut,U.__webglTexture=st[ut].texture}return Q}function vt(U,A,Q){return Math.floor(Math.floor(U/Q)/A)}function Et(U,A,Q,Ct){const ut=U.updateRanges;if(ut.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,Q,Ct,A.data);else{ut.sort((mt,D)=>mt.start-D.start);let H=0;for(let mt=1;mt<ut.length;mt++){const D=ut[H],ot=ut[mt],B=D.start+D.count,nt=vt(ot.start,A.width,4),pt=vt(D.start,A.width,4);ot.start<=B+1&&nt===pt&&vt(ot.start+ot.count-1,A.width,4)===nt?D.count=Math.max(D.count,ot.start+ot.count-D.start):(++H,ut[H]=ot)}ut.length=H+1;const X=e.getParameter(i.UNPACK_ROW_LENGTH),q=e.getParameter(i.UNPACK_SKIP_PIXELS),ft=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let mt=0,D=ut.length;mt<D;mt++){const ot=ut[mt],B=Math.floor(ot.start/4),nt=Math.ceil(ot.count/4),pt=B%A.width,yt=Math.floor(B/A.width),Bt=nt,gt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,pt),e.pixelStorei(i.UNPACK_SKIP_ROWS,yt),e.texSubImage2D(i.TEXTURE_2D,0,pt,yt,Bt,gt,Q,Ct,A.data)}U.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,X),e.pixelStorei(i.UNPACK_SKIP_PIXELS,q),e.pixelStorei(i.UNPACK_SKIP_ROWS,ft)}}function ht(U,A,Q){let Ct=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Ct=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Ct=i.TEXTURE_3D);const st=_t(U,A),ut=A.source;e.bindTexture(Ct,U.__webglTexture,i.TEXTURE0+Q);const H=n.get(ut);if(ut.version!==H.__version||st===!0){if(e.activeTexture(i.TEXTURE0+Q),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){const gt=xe.getPrimaries(xe.workingColorSpace),zt=A.colorSpace===gi?null:xe.getPrimaries(A.colorSpace),kt=A.colorSpace===gi||gt===zt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt)}e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let q=_(A.image,!1,s.maxTextureSize);q=Zt(A,q);const ft=r.convert(A.format,A.colorSpace),mt=r.convert(A.type);let D=S(A.internalFormat,ft,mt,A.normalized,A.colorSpace,A.isVideoTexture);tt(Ct,A);let ot;const B=A.mipmaps,nt=A.isVideoTexture!==!0,pt=H.__version===void 0||st===!0,yt=ut.dataReady,Bt=T(A,q);if(A.isDepthTexture)D=x(A.format===Qn,A.type),pt&&(nt?e.texStorage2D(i.TEXTURE_2D,1,D,q.width,q.height):e.texImage2D(i.TEXTURE_2D,0,D,q.width,q.height,0,ft,mt,null));else if(A.isDataTexture)if(B.length>0){nt&&pt&&e.texStorage2D(i.TEXTURE_2D,Bt,D,B[0].width,B[0].height);for(let gt=0,zt=B.length;gt<zt;gt++)ot=B[gt],nt?yt&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,ot.width,ot.height,ft,mt,ot.data):e.texImage2D(i.TEXTURE_2D,gt,D,ot.width,ot.height,0,ft,mt,ot.data);A.generateMipmaps=!1}else nt?(pt&&e.texStorage2D(i.TEXTURE_2D,Bt,D,q.width,q.height),yt&&Et(A,q,ft,mt)):e.texImage2D(i.TEXTURE_2D,0,D,q.width,q.height,0,ft,mt,q.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){nt&&pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Bt,D,B[0].width,B[0].height,q.depth);for(let gt=0,zt=B.length;gt<zt;gt++)if(ot=B[gt],A.format!==Vn)if(ft!==null)if(nt){if(yt)if(A.layerUpdates.size>0){const kt=Uc(ot.width,ot.height,A.format,A.type);for(const Ut of A.layerUpdates){const te=ot.data.subarray(Ut*kt/ot.data.BYTES_PER_ELEMENT,(Ut+1)*kt/ot.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,Ut,ot.width,ot.height,1,ft,te)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,0,ot.width,ot.height,q.depth,ft,ot.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,gt,D,ot.width,ot.height,q.depth,0,ot.data,0,0);else oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else nt?yt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,0,ot.width,ot.height,q.depth,ft,mt,ot.data):e.texImage3D(i.TEXTURE_2D_ARRAY,gt,D,ot.width,ot.height,q.depth,0,ft,mt,ot.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{nt&&pt&&e.texStorage2D(i.TEXTURE_2D,Bt,D,B[0].width,B[0].height);for(let gt=0,zt=B.length;gt<zt;gt++)ot=B[gt],A.format!==Vn?ft!==null?nt?yt&&e.compressedTexSubImage2D(i.TEXTURE_2D,gt,0,0,ot.width,ot.height,ft,ot.data):e.compressedTexImage2D(i.TEXTURE_2D,gt,D,ot.width,ot.height,0,ot.data):oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):nt?yt&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,ot.width,ot.height,ft,mt,ot.data):e.texImage2D(i.TEXTURE_2D,gt,D,ot.width,ot.height,0,ft,mt,ot.data)}else if(A.isDataArrayTexture)if(nt){if(pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Bt,D,q.width,q.height,q.depth),yt)if(A.layerUpdates.size>0){const gt=Uc(q.width,q.height,A.format,A.type);for(const zt of A.layerUpdates){const kt=q.data.subarray(zt*gt/q.data.BYTES_PER_ELEMENT,(zt+1)*gt/q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,zt,q.width,q.height,1,ft,mt,kt)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,q.width,q.height,q.depth,ft,mt,q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,D,q.width,q.height,q.depth,0,ft,mt,q.data);else if(A.isData3DTexture)nt?(pt&&e.texStorage3D(i.TEXTURE_3D,Bt,D,q.width,q.height,q.depth),yt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,q.width,q.height,q.depth,ft,mt,q.data)):e.texImage3D(i.TEXTURE_3D,0,D,q.width,q.height,q.depth,0,ft,mt,q.data);else if(A.isFramebufferTexture){if(pt)if(nt)e.texStorage2D(i.TEXTURE_2D,Bt,D,q.width,q.height);else{let gt=q.width,zt=q.height;for(let kt=0;kt<Bt;kt++)e.texImage2D(i.TEXTURE_2D,kt,D,gt,zt,0,ft,mt,null),gt>>=1,zt>>=1}}else if(A.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){const gt=i.canvas;if(gt.getAttribute("content")!=="drawable"&&gt.setAttribute("content","drawable"),q.hasAttribute("drawable")||q.setAttribute("drawable",""),q.parentNode!==gt){gt.appendChild(q),u.add(A),gt.onpaint=te=>{const Jt=te.changedElements;for(const Me of u)Jt.includes(Me.image)&&(Me.needsUpdate=!0)},gt.requestPaint();return}let zt;try{zt=gt.getElementImageDefaultSize(q)}catch(te){if(te.name!=="InvalidStateError")throw te;gt.requestPaint();return}const kt=Math.ceil(zt.width),Ut=Math.ceil(zt.height);if(kt===0||Ut===0)return;(pt||U.__width!==kt||U.__height!==Ut)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,kt,Ut,0,i.RGBA,i.UNSIGNED_BYTE,null),U.__width=kt,U.__height=Ut),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,q,{width:kt,height:Ut}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(B.length>0){if(nt&&pt){const gt=Yt(B[0]);e.texStorage2D(i.TEXTURE_2D,Bt,D,gt.width,gt.height)}for(let gt=0,zt=B.length;gt<zt;gt++)ot=B[gt],nt?yt&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,ft,mt,ot):e.texImage2D(i.TEXTURE_2D,gt,D,ft,mt,ot);A.generateMipmaps=!1}else if(nt){if(pt){const gt=Yt(q);e.texStorage2D(i.TEXTURE_2D,Bt,D,gt.width,gt.height)}yt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ft,mt,q)}else e.texImage2D(i.TEXTURE_2D,0,D,ft,mt,q);b(A)&&A.mipmapsAutoUpdate===!0&&M(Ct),H.__version=ut.version,A.onUpdate&&A.onUpdate(A)}U.__version=A.version}function Ft(U,A,Q){if(A.image.length!==6)return;const Ct=_t(U,A),st=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+Q);const ut=n.get(st);if(st.version!==ut.__version||Ct===!0){e.activeTexture(i.TEXTURE0+Q);const H=xe.getPrimaries(xe.workingColorSpace),X=A.colorSpace===gi?null:xe.getPrimaries(A.colorSpace),q=A.colorSpace===gi||H===X?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,q);const ft=A.isCompressedTexture||A.image[0].isCompressedTexture,mt=A.image[0]&&A.image[0].isDataTexture,D=[];for(let Ut=0;Ut<6;Ut++)!ft&&!mt?D[Ut]=_(A.image[Ut],!0,s.maxCubemapSize):D[Ut]=mt?A.image[Ut].image:A.image[Ut],D[Ut]=Zt(A,D[Ut]);const ot=D[0],B=r.convert(A.format,A.colorSpace),nt=r.convert(A.type);let pt=S(A.internalFormat,B,nt,A.normalized,A.colorSpace);const yt=A.isVideoTexture!==!0,Bt=ut.__version===void 0||Ct===!0,gt=st.dataReady;let zt=T(A,ot);tt(i.TEXTURE_CUBE_MAP,A);let kt;if(A.isDepthTexture){if(pt=x(A.format===Qn,A.type),Bt)if(yt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,pt,ot.width,ot.height);else for(let Ut=0;Ut<6;Ut++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,pt,ot.width,ot.height,0,B,nt,null)}else if(ft){yt&&Bt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,zt,pt,ot.width,ot.height);for(let Ut=0;Ut<6;Ut++){kt=D[Ut].mipmaps;for(let te=0;te<kt.length;te++){const Jt=kt[te];A.format!==Vn?B!==null?yt?gt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,te,0,0,Jt.width,Jt.height,B,Jt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,te,pt,Jt.width,Jt.height,0,Jt.data):oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):yt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,te,0,0,Jt.width,Jt.height,B,nt,Jt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,te,pt,Jt.width,Jt.height,0,B,nt,Jt.data)}}}else{if(kt=A.mipmaps,yt&&Bt){kt.length>0&&zt++;const Ut=Yt(D[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,zt,pt,Ut.width,Ut.height)}for(let Ut=0;Ut<6;Ut++)if(mt){yt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,0,0,D[Ut].width,D[Ut].height,B,nt,D[Ut].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,pt,D[Ut].width,D[Ut].height,0,B,nt,D[Ut].data);for(let te=0;te<kt.length;te++){const Me=kt[te].image[Ut].image;yt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,te+1,0,0,Me.width,Me.height,B,nt,Me.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,te+1,pt,Me.width,Me.height,0,B,nt,Me.data)}}else{yt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,0,0,B,nt,D[Ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,pt,B,nt,D[Ut]);for(let te=0;te<kt.length;te++){const Jt=kt[te];yt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,te+1,0,0,B,nt,Jt.image[Ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,te+1,pt,B,nt,Jt.image[Ut])}}}b(A)&&A.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),ut.__version=st.version,A.onUpdate&&A.onUpdate(A)}U.__version=A.version}function bt(U,A,Q,Ct,st,ut){const H=r.convert(Q.format,Q.colorSpace),X=r.convert(Q.type),q=S(Q.internalFormat,H,X,Q.normalized,Q.colorSpace),ft=n.get(A),mt=n.get(Q);if(mt.__renderTarget=A,!ft.__hasExternalTextures){const D=Math.max(1,A.width>>ut),ot=Math.max(1,A.height>>ut);st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?e.texImage3D(st,ut,q,D,ot,A.depth,0,H,X,null):e.texImage2D(st,ut,q,D,ot,0,H,X,null)}e.bindFramebuffer(i.FRAMEBUFFER,U),Rt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ct,st,mt.__webglTexture,0,Wt(A)):(st===i.TEXTURE_2D||st>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Ct,st,mt.__webglTexture,ut),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Dt(U,A,Q){if(i.bindRenderbuffer(i.RENDERBUFFER,U),A.depthBuffer){const Ct=A.depthTexture,st=Ct&&Ct.isDepthTexture?Ct.type:null,ut=x(A.stencilBuffer,st),H=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Rt(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Wt(A),ut,A.width,A.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Wt(A),ut,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,ut,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,H,i.RENDERBUFFER,U)}else{const Ct=A.textures;for(let st=0;st<Ct.length;st++){const ut=Ct[st],H=r.convert(ut.format,ut.colorSpace),X=r.convert(ut.type),q=S(ut.internalFormat,H,X,ut.normalized,ut.colorSpace);Rt(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Wt(A),q,A.width,A.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Wt(A),q,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,q,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function At(U,A,Q){const Ct=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,U),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const st=n.get(A.depthTexture);st.__renderTarget=A;const ut=Ct?A.depthTexture.image[0]:A.depthTexture.image;(!st.__webglTexture||ut.width!==A.width||ut.height!==A.height)&&(ut.width=A.width,ut.height=A.height,A.depthTexture.needsUpdate=!0),Ct?lt(A.depthTexture,0):it(A.depthTexture,0);const H=st.__webglTexture,X=Wt(A),q=Ct?i.TEXTURE_CUBE_MAP_POSITIVE_X+Q:i.TEXTURE_2D,ft=A.depthTexture.format===Qn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===ri)Rt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,q,H,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,ft,q,H,0);else if(A.depthTexture.format===Qn)Rt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,q,H,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,ft,q,H,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function wt(U){const A=n.get(U),Q=U.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==U.depthTexture){const Ct=U.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),Ct){const st=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,Ct.removeEventListener("dispose",st)};Ct.addEventListener("dispose",st),A.__depthDisposeCallback=st}A.__boundDepthTexture=Ct}if(U.depthTexture&&!A.__autoAllocateDepthBuffer)if(Q)for(let Ct=0;Ct<6;Ct++)At(A.__webglFramebuffer[Ct],U,Ct);else U.texture.mipmaps.length>0?At(A.__webglFramebuffer[0],U,0):At(A.__webglFramebuffer,U,0);else if(Q){A.__webglDepthbuffer=[];for(let Ct=0;Ct<6;Ct++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[Ct]),A.__webglDepthbuffer[Ct]===void 0)A.__webglDepthbuffer[Ct]=i.createRenderbuffer(),Dt(A.__webglDepthbuffer[Ct],U,!1);else{const st=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=A.__webglDepthbuffer[Ct];i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,ut)}}else if(U.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),Dt(A.__webglDepthbuffer,U,!1);else{const st=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,ut)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ct(U,A,Q){const Ct=n.get(U);A!==void 0&&bt(Ct.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Q!==void 0&&wt(U)}function Tt(U){const A=U.texture,Q=n.get(U),Ct=n.get(A);U.addEventListener("dispose",F),I(U);const st=U.textures,ut=U.isWebGLCubeRenderTarget===!0,H=st.length>1;if(H||(Ct.__webglTexture===void 0&&(Ct.__webglTexture=i.createTexture()),Ct.__version=A.version,o.memory.textures++),ut){Q.__webglFramebuffer=[];for(let X=0;X<6;X++)if(A.mipmaps.length>0){Q.__webglFramebuffer[X]=[];for(let q=0;q<A.mipmaps.length;q++)Q.__webglFramebuffer[X][q]=i.createFramebuffer()}else Q.__webglFramebuffer[X]=i.createFramebuffer()}else{if(A.mipmaps.length>0){Q.__webglFramebuffer=[];for(let X=0;X<A.mipmaps.length;X++)Q.__webglFramebuffer[X]=i.createFramebuffer()}else Q.__webglFramebuffer=i.createFramebuffer();if(H)for(let X=0,q=st.length;X<q;X++){const ft=n.get(st[X]);ft.__webglTexture===void 0&&(ft.__webglTexture=i.createTexture(),o.memory.textures++)}if(U.samples>0&&Rt(U)===!1){Q.__webglMultisampledFramebuffer=i.createFramebuffer(),Q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let X=0;X<st.length;X++){const q=st[X];Q.__webglColorRenderbuffer[X]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Q.__webglColorRenderbuffer[X]);const ft=r.convert(q.format,q.colorSpace),mt=r.convert(q.type),D=S(q.internalFormat,ft,mt,q.normalized,q.colorSpace,U.isXRRenderTarget===!0),ot=Wt(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,ot,D,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+X,i.RENDERBUFFER,Q.__webglColorRenderbuffer[X])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(Q.__webglDepthRenderbuffer=i.createRenderbuffer(),Dt(Q.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ut){e.bindTexture(i.TEXTURE_CUBE_MAP,Ct.__webglTexture),tt(i.TEXTURE_CUBE_MAP,A);for(let X=0;X<6;X++)if(A.mipmaps.length>0)for(let q=0;q<A.mipmaps.length;q++)bt(Q.__webglFramebuffer[X][q],U,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,q);else bt(Q.__webglFramebuffer[X],U,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);b(A)?M(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(H){for(let X=0,q=st.length;X<q;X++){const ft=st[X],mt=n.get(ft);let D=i.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(D=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(D,mt.__webglTexture),tt(D,ft),bt(Q.__webglFramebuffer,U,ft,i.COLOR_ATTACHMENT0+X,D,0),b(ft)&&M(D)}e.unbindTexture()}else{let X=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(X=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(X,Ct.__webglTexture),tt(X,A),A.mipmaps.length>0)for(let q=0;q<A.mipmaps.length;q++)bt(Q.__webglFramebuffer[q],U,A,i.COLOR_ATTACHMENT0,X,q);else bt(Q.__webglFramebuffer,U,A,i.COLOR_ATTACHMENT0,X,0);b(A)?M(X):A.mipmaps.length>0&&i.texParameteri(X,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}U.depthBuffer&&wt(U)}function O(U){const A=U.textures;for(let Q=0,Ct=A.length;Q<Ct;Q++){const st=A[Q];if(b(st)&&st.mipmapsAutoUpdate===!0){const ut=y(U),H=n.get(st).__webglTexture;e.bindTexture(ut,H),M(ut),e.unbindTexture()}}}const Vt=[];function Xt(U){if(U.samples>0){if(Rt(U)===!1){const A=U.textures,Q=U.width,Ct=U.height;let st=i.COLOR_BUFFER_BIT;const ut=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,H=n.get(U),X=A.length>1;if(X)for(let ft=0;ft<A.length;ft++)e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,H.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,H.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,H.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,H.__webglFramebuffer);for(let ft=0;ft<A.length;ft++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(st|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(st|=i.STENCIL_BUFFER_BIT)),X){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,H.__webglColorRenderbuffer[ft]);const mt=n.get(A[ft]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,mt,0)}i.blitFramebuffer(0,0,Q,Ct,0,0,Q,Ct,st,i.NEAREST),c===!0&&(Vt.length=0,Vt.push(i.COLOR_ATTACHMENT0+ft),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&Vt.push(ut),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Vt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),X)for(let ft=0;ft<A.length;ft++){e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,H.__webglColorRenderbuffer[ft]);const mt=n.get(A[ft]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,H.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,mt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,H.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&c){const A=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function Wt(U){return Math.min(s.maxSamples,U.samples)}function Rt(U){const A=n.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function ie(U){const A=o.render.frame;f.get(U)!==A&&(f.set(U,A),U.update())}function Zt(U,A){const Q=U.colorSpace,Ct=U.format,st=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||Q!==ho&&Q!==gi&&(xe.getTransfer(Q)===Ee?(Ct!==Vn||st!==xn)&&oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ve("WebGLTextures: Unsupported texture color space:",Q)),A}function Yt(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(l.width=U.naturalWidth||U.width,l.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(l.width=U.displayWidth,l.height=U.displayHeight):(l.width=U.width,l.height=U.height),l}this.allocateTextureUnit=St,this.resetTextureUnits=Z,this.getTextureUnits=dt,this.setTextureUnits=Mt,this.setTexture2D=it,this.setTexture2DArray=Pt,this.setTexture3D=et,this.setTextureCube=lt,this.rebindTextures=ct,this.setupRenderTarget=Tt,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Xt,this.setupDepthRenderbuffer=wt,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=Rt,this.dispose=k}function Vx(i,t){function e(n,s=gi){let r;const o=xe.getTransfer(s);if(n===xn)return i.UNSIGNED_BYTE;if(n===hl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===dl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Lf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Df)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Cf)return i.BYTE;if(n===Pf)return i.SHORT;if(n===rr)return i.UNSIGNED_SHORT;if(n===ul)return i.INT;if(n===Wn)return i.UNSIGNED_INT;if(n===_n)return i.FLOAT;if(n===Xn)return i.HALF_FLOAT;if(n===If)return i.ALPHA;if(n===Nf)return i.RGB;if(n===Vn)return i.RGBA;if(n===ri)return i.DEPTH_COMPONENT;if(n===Qn)return i.DEPTH_STENCIL;if(n===pl)return i.RED;if(n===ml)return i.RED_INTEGER;if(n===Bi)return i.RG;if(n===gl)return i.RG_INTEGER;if(n===xl)return i.RGBA_INTEGER;if(n===eo||n===no||n===io||n===so)if(o===Ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===eo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===eo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===so)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ta||n===Aa||n===Ra||n===Ca)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ta)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Aa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ra)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ca)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Pa||n===La||n===Da||n===Ia||n===Na||n===co||n===Ua)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Pa||n===La)return o===Ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Da)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ia)return r.COMPRESSED_R11_EAC;if(n===Na)return r.COMPRESSED_SIGNED_R11_EAC;if(n===co)return r.COMPRESSED_RG11_EAC;if(n===Ua)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Fa||n===Oa||n===Ba||n===za||n===ka||n===Ga||n===Ha||n===Va||n===Wa||n===Xa||n===qa||n===Ya||n===Ka||n===Za)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Fa)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Oa)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ba)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===za)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ka)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ga)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ha)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Va)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wa)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xa)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===qa)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ya)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ka)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Za)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ja||n===$a||n===Qa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ja)return o===Ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===$a)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Qa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ja||n===tl||n===fo||n===el)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ja)return r.COMPRESSED_RED_RGTC1_EXT;if(n===tl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===el)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_s?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Wx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Xx=`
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

}`;class qx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Jf(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Nn({vertexShader:Wx,fragmentShader:Xx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new le(new _i(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Yx extends zi{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,f=null,u=null,p=null,h=null,g=null;const v=typeof XRWebGLBinding<"u",m=new qx,d={},_=e.getContextAttributes();let b=null,M=null;const y=[],S=[],x=new qt;let T=null,I=null;const w=new an;w.viewport=new Pe;const L=new an;L.viewport=new Pe;const F=[w,L],R=new ep;let V=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(at){let it=y[at];return it===void 0&&(it=new Oo,y[at]=it),it.getTargetRaySpace()},this.getControllerGrip=function(at){let it=y[at];return it===void 0&&(it=new Oo,y[at]=it),it.getGripSpace()},this.getHand=function(at){let it=y[at];return it===void 0&&(it=new Oo,y[at]=it),it.getHandSpace()};function N(at){const it=S.indexOf(at.inputSource);if(it===-1)return;const Pt=y[it];Pt!==void 0&&(Pt.update(at.inputSource,at.frame,l||o),Pt.dispatchEvent({type:at.type,data:at.inputSource}))}function z(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",Y);for(let at=0;at<y.length;at++){const it=S[at];it!==null&&(S[at]=null,y[at].disconnect(it))}V=null,k=null,m.reset();for(const at in d)delete d[at];if(t.setRenderTarget(b),h=null,p=null,u=null,s=null,M=null,St.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(x.width,x.height,!1),I!==null){const at=I.camera;at.fov=I.fov,at.zoom=I.zoom,at.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(at){r=at,n.isPresenting===!0&&oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(at){a=at,n.isPresenting===!0&&oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(at){l=at},this.getBaseLayer=function(){return p!==null?p:h},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(at){if(s=at,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",z),s.addEventListener("inputsourceschange",Y),_.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pt=null,et=null,lt=null;_.depth&&(lt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Pt=_.stencil?Qn:ri,et=_.stencil?_s:Wn);const J={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};u=this.getBinding(),p=u.createProjectionLayer(J),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),M=new Dn(p.textureWidth,p.textureHeight,{format:Vn,type:xn,depthTexture:new Ss(p.textureWidth,p.textureHeight,et,void 0,void 0,void 0,void 0,void 0,void 0,Pt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{const Pt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,e,Pt),s.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),M=new Dn(h.framebufferWidth,h.framebufferHeight,{format:Vn,type:xn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),St.setContext(s),St.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Y(at){for(let it=0;it<at.removed.length;it++){const Pt=at.removed[it],et=S.indexOf(Pt);et>=0&&(S[et]=null,y[et].disconnect(Pt))}for(let it=0;it<at.added.length;it++){const Pt=at.added[it];let et=S.indexOf(Pt);if(et===-1){for(let J=0;J<y.length;J++)if(J>=S.length){S.push(Pt),et=J;break}else if(S[J]===null){S[J]=Pt,et=J;break}if(et===-1)break}const lt=y[et];lt&&lt.connect(Pt)}}function P(at,it){it===null?at.matrixWorld.copy(at.matrix):at.matrixWorld.multiplyMatrices(it.matrixWorld,at.matrix),at.matrixWorldInverse.copy(at.matrixWorld).invert()}this.updateCamera=function(at){if(s===null)return;let it=at.near,Pt=at.far;m.texture!==null&&(m.depthNear>0&&(it=m.depthNear),m.depthFar>0&&(Pt=m.depthFar)),R.near=L.near=w.near=it,R.far=L.far=w.far=Pt,(V!==R.near||k!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),V=R.near,k=R.far),R.layers.mask=at.layers.mask|6,w.layers.mask=R.layers.mask&-5,L.layers.mask=R.layers.mask&-3;const et=at.parent,lt=R.cameras;P(R,et);for(let J=0;J<lt.length;J++)P(lt[J],et);R.projectionMatrix.copy(w.projectionMatrix),R.projectionMatrixInverse.copy(w.projectionMatrixInverse),I===null&&at.isPerspectiveCamera&&(I={camera:at,fov:at.fov,zoom:at.zoom}),Z(at,R,et)};function Z(at,it,Pt){Pt===null?at.matrix.copy(it.matrixWorld):(at.matrix.copy(Pt.matrixWorld),at.matrix.invert(),at.matrix.multiply(it.matrixWorld)),at.matrix.decompose(at.position,at.quaternion,at.scale),at.updateMatrixWorld(!0),at.projectionMatrix.copy(it.projectionMatrix),at.projectionMatrixInverse.copy(it.projectionMatrixInverse),at.isPerspectiveCamera&&(at.fov=lr*2*Math.atan(1/at.projectionMatrix.elements[5]),at.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(p===null&&h===null))return c},this.setFoveation=function(at){c=at,p!==null&&(p.fixedFoveation=at),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=at)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(R)},this.getCameraTexture=function(at){return d[at]};let dt=null;function Mt(at,it){if(f=it.getViewerPose(l||o),g=it,f!==null){const Pt=f.views;h!==null&&(t.setRenderTargetFramebuffer(M,h.framebuffer),t.setRenderTarget(M));let et=!1;Pt.length!==R.cameras.length&&(R.cameras.length=0,et=!0);for(let K=0;K<Pt.length;K++){const tt=Pt[K];let _t=null;if(h!==null)_t=h.getViewport(tt);else{const Et=u.getViewSubImage(p,tt);_t=Et.viewport,K===0&&(t.setRenderTargetTextures(M,Et.colorTexture,Et.depthStencilTexture),t.setRenderTarget(M))}let vt=F[K];vt===void 0&&(vt=new an,vt.layers.enable(K),vt.viewport=new Pe,F[K]=vt),vt.matrix.fromArray(tt.transform.matrix),vt.matrix.decompose(vt.position,vt.quaternion,vt.scale),vt.projectionMatrix.fromArray(tt.projectionMatrix),vt.projectionMatrixInverse.copy(vt.projectionMatrix).invert(),vt.viewport.set(_t.x,_t.y,_t.width,_t.height),K===0&&(R.matrix.copy(vt.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),et===!0&&R.cameras.push(vt)}const lt=s.enabledFeatures;if(lt&&lt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();const K=u.getDepthInformation(Pt[0]);K&&K.isValid&&K.texture&&m.init(K,s.renderState)}if(lt&&lt.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let K=0;K<Pt.length;K++){const tt=Pt[K].camera;if(tt){let _t=d[tt];_t||(_t=new Jf,d[tt]=_t);const vt=u.getCameraImage(tt);_t.sourceTexture=vt}}}}for(let Pt=0;Pt<y.length;Pt++){const et=S[Pt],lt=y[Pt];et!==null&&lt!==void 0&&lt.update(et,it,l||o)}dt&&dt(at,it),it.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:it}),g=null}const St=new su;St.setAnimationLoop(Mt),this.setAnimationLoop=function(at){dt=at},this.dispose=function(){}}}const Kx=new ye,mu=new ae;mu.set(-1,0,0,0,1,0,0,0,1);function Zx(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,tu(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,_,b,M){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(m,d):d.isMeshLambertMaterial?(r(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),f(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(m,d),p(m,d),d.isMeshPhysicalMaterial&&h(m,d,M)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),v(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?c(m,d,_,b):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===cn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===cn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const _=t.get(d),b=_.envMap,M=_.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(Kx.makeRotationFromEuler(M)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(mu),m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,_,b){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*_,m.scale.value=b*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function f(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function p(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function h(m,d,_){m.ior.value=d.ior,d.diffuseRoughness>0&&(m.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=d.diffuseRoughnessMap,e(d.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===cn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.retroreflectivity>0&&(m.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function v(m,d){const _=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Jx(i,t,e,n){let s={},r={};function o(_,b){const M=b.program;n.uniformBlockBinding(_,M,s[_.id])}function a(_,b){let M=s[_.id];M===void 0&&(g(_),M=c(_),s[_.id]=M,_.addEventListener("dispose",m));const y=b.program;n.updateUBOMapping(_,y);const S=t.render.frame;r[_.id]!==S&&(l(_),r[_.id]=S)}function c(_){const b=i.createBuffer(),M=_.__size,y=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,M,y),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function l(_){const b=s[_.id],M=_.uniforms,y=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let S=0,x=M.length;S<x;S++){const T=M[S];if(Array.isArray(T))for(let I=0,w=T.length;I<w;I++)f(T[I],S,I,y);else f(T,S,0,y)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(_,b,M,y){if(p(_,b,M,y)===!0){const S=_.__offset,x=_.value;if(Array.isArray(x)){let T=0;for(let I=0;I<x.length;I++){const w=x[I],L=v(w,!0);u(w,_.__data,T),T+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,_.__data)}}function u(_,b,M){typeof _=="number"||typeof _=="boolean"?b[M]=_:_.isMatrix3?(b[M]=_.elements[0],b[M+1]=_.elements[1],b[M+2]=_.elements[2],b[M+3]=0,b[M+4]=_.elements[3],b[M+5]=_.elements[4],b[M+6]=_.elements[5],b[M+7]=0,b[M+8]=_.elements[6],b[M+9]=_.elements[7],b[M+10]=_.elements[8],b[M+11]=0):ArrayBuffer.isView(_)?b.set(_.subarray(0,b.length-M),M):_.toArray(b,M)}function p(_,b,M,y){const S=_.value,x=b+"_"+M;if(Array.isArray(S)){y[x]===void 0&&(y[x]=[]);const T=y[x];let I=!1;for(let w=0;w<S.length;w++)h(S[w],T,w)===!0&&(I=!0);return I}return h(S,y,x)}function h(_,b,M){if(b[M]===void 0)return typeof _=="number"||typeof _=="boolean"?b[M]=_:ArrayBuffer.isView(_)?b[M]=_.slice():b[M]=_.clone(),!0;{const y=b[M];if(typeof _=="number"||typeof _=="boolean"){if(y!==_)return b[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(y.equals(_)===!1)return y.copy(_),!0}}return!1}function g(_){const b=_.uniforms;let M=0;const y=16;for(let x=0,T=b.length;x<T;x++){const I=Array.isArray(b[x])?b[x]:[b[x]];for(let w=0,L=I.length;w<L;w++){const F=I[w],R=Array.isArray(F.value)?F.value:[F.value],V=Array.isArray(b[x])||Array.isArray(F.value);let k=M;for(let z=0,Y=R.length;z<Y;z++){const P=R[z],Z=v(P,V),dt=M%y,Mt=dt%Z.boundary,St=dt+Mt;M+=Mt,St!==0&&y-St<Z.storage&&(M+=y-St),z===0&&(k=M),M+=Z.storage}const N=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new N((M-k)/Float32Array.BYTES_PER_ELEMENT),F.__offset=k}}const S=M%y;return S>0&&(M+=y-S),_.__size=M,_.__cache={},this}function v(_,b){const M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):oe("WebGLRenderer: Unsupported uniform value type.",_),b===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(_){const b=_.target;b.removeEventListener("dispose",m),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function d(){for(const _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:d}}const $x=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let zn=null;function Qx(){return zn===null&&(zn=new qf($x,16,16,Bi,Xn),zn.name="DFG_LUT",zn.minFilter=hn,zn.magFilter=hn,zn.wrapS=ei,zn.wrapT=ei,zn.generateMipmaps=!1,zn.needsUpdate=!0),zn}class jx{constructor(t={}){const{canvas:e=Fh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1,outputBufferType:h=xn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;const v=h,m=new Set([xl,gl,ml]),d=new Set([xn,Wn,rr,_s,hl,dl]),_=new Uint32Array(4),b=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]};let y=null,S=null;const x=[],T=[];let I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const w=this;let L=!1,F=null,R=null,V=null,k=null;this._outputColorSpace=gn;let N=0,z=0,Y=null,P=-1,Z=null;const dt=new Pe,Mt=new Pe;let St=null;const at=new ne(0);let it=0,Pt=e.width,et=e.height,lt=1,J=null,xt=null;const K=new Pe(0,0,Pt,et),tt=new Pe(0,0,Pt,et);let _t=!1;const vt=new cr,Et=new wl;let ht=!1,Ft=!1;const bt=new ye,Dt=new $,At=new Pe,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ct=!1;function Tt(){return Y===null?lt:1}let O=n;function Vt(C,rt){return e.getContext(C,rt)}let Xt,Wt,Rt,ie,Zt,Yt,U,A,Q,Ct,st,ut,H,X,q,ft,mt,D,ot,B,nt,pt,yt;try{const C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${cl}`),e.addEventListener("webglcontextlost",zt,!1),e.addEventListener("webglcontextrestored",kt,!1),e.addEventListener("webglcontextcreationerror",Ut,!1),O===null){const rt="webgl2";if(O=Vt(rt,C),O===null)throw Vt(rt)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Bt()}catch(C){throw e.removeEventListener("webglcontextlost",zt,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",Ut,!1),ve("WebGLRenderer: "+C.message),C}function Bt(){Xt=new ng(O),Xt.init(),nt=new Vx(O,Xt),Wt=new Xm(O,Xt,t,nt),Rt=new Gx(O,Xt),Wt.reversedDepthBuffer&&p&&Rt.buffers.depth.setReversed(!0),R=O.createFramebuffer(),V=O.createFramebuffer(),k=O.createFramebuffer(),ie=new rg(O),Zt=new Ax,Yt=new Hx(O,Xt,Rt,Zt,Wt,nt,ie),U=new eg(w),A=new ip(O),pt=new Vm(O,A),Q=new ig(O,A,ie,pt),Ct=new ag(O,Q,A,pt,ie),D=new og(O,Wt,Yt),q=new qm(Zt),st=new Tx(w,U,Xt,Wt,pt,q),ut=new Zx(w,Zt),H=new Cx,X=new Ux(Xt),mt=new Hm(w,U,Rt,Ct,g,c),ft=new kx(w,Ct,Wt),yt=new Jx(O,ie,Wt,Rt),ot=new Wm(O,Xt,ie),B=new sg(O,Xt,ie),ie.programs=st.programs,w.capabilities=Wt,w.extensions=Xt,w.properties=Zt,w.renderLists=H,w.shadowMap=ft,w.state=Rt,w.info=ie}v!==xn&&(I=new cg(v,e.width,e.height,a,s,r));const gt=new Yx(w,O);this.xr=gt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const C=Xt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=Xt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return lt},this.setPixelRatio=function(C){C===void 0||C===lt||(lt=C,this.setSize(Pt,et,!1))},this.getSize=function(C){return C.set(Pt,et)},this.setSize=function(C,rt,W=!0){if(gt.isPresenting){oe("WebGLRenderer: Can't change size while VR device is presenting.");return}Pt=C,et=rt,e.width=Math.floor(C*lt),e.height=Math.floor(rt*lt),W===!0&&(e.style.width=C+"px",e.style.height=rt+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,C,rt)},this.getDrawingBufferSize=function(C){return C.set(Pt*lt,et*lt).floor()},this.setDrawingBufferSize=function(C,rt,W){Pt=C,et=rt,lt=W,e.width=Math.floor(C*W),e.height=Math.floor(rt*W),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,C,rt)},this.setEffects=function(C){if(v===xn){ve("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let rt=0;rt<C.length;rt++)if(C[rt].isOutputPass===!0){oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(dt)},this.getViewport=function(C){return C.copy(K)},this.setViewport=function(C,rt,W,G){C.isVector4?K.set(C.x,C.y,C.z,C.w):K.set(C,rt,W,G),Rt.viewport(dt.copy(K).multiplyScalar(Tt()).round())},this.getScissor=function(C){return C.copy(tt)},this.setScissor=function(C,rt,W,G){C.isVector4?tt.set(C.x,C.y,C.z,C.w):tt.set(C,rt,W,G),Rt.scissor(Mt.copy(tt).multiplyScalar(Tt()).round())},this.getScissorTest=function(){return _t},this.setScissorTest=function(C){Rt.setScissorTest(_t=C)},this.setOpaqueSort=function(C){J=C},this.setTransparentSort=function(C){xt=C},this.getClearColor=function(C){return C.copy(mt.getClearColor())},this.setClearColor=function(){mt.setClearColor(...arguments)},this.getClearAlpha=function(){return mt.getClearAlpha()},this.setClearAlpha=function(){mt.setClearAlpha(...arguments)},this.clear=function(C=!0,rt=!0,W=!0){let G=0;if(C){let j=!1;if(Y!==null){const Lt=Y.texture.format;j=m.has(Lt)}if(j){const Lt=Y.texture.type,Nt=d.has(Lt),It=mt.getClearColor(),Gt=mt.getClearAlpha(),Qt=It.r,Ot=It.g,$t=It.b;Nt?(_[0]=Qt,_[1]=Ot,_[2]=$t,_[3]=Gt,O.clearBufferuiv(O.COLOR,0,_)):(b[0]=Qt,b[1]=Ot,b[2]=$t,b[3]=Gt,O.clearBufferiv(O.COLOR,0,b))}else G|=O.COLOR_BUFFER_BIT}rt&&(G|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(G|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&O.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),F=C},this.dispose=function(){e.removeEventListener("webglcontextlost",zt,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",Ut,!1),I!==null&&I.dispose(),mt.dispose(),H.dispose(),X.dispose(),Yt.dispose(),Zt.dispose(),U.dispose(),Ct.dispose(),Q.dispose(),pt.dispose(),yt.dispose(),st.dispose(),gt.dispose(),gt.removeEventListener("sessionstart",Xe),gt.removeEventListener("sessionend",re),Be.stop()};function zt(C){C.preventDefault(),mo("WebGLRenderer: Context Lost."),L=!0}function kt(){mo("WebGLRenderer: Context Restored."),L=!1;const C=ie.autoReset,rt=ft.enabled,W=ft.autoUpdate,G=ft.needsUpdate,j=ft.type;Bt(),ie.autoReset=C,ft.enabled=rt,ft.autoUpdate=W,ft.needsUpdate=G,ft.type=j}function Ut(C){ve("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function te(C){const rt=C.target;rt.removeEventListener("dispose",te),Jt(rt)}function Jt(C){Me(C),Zt.remove(C)}function Me(C){const rt=Zt.get(C).programs;rt!==void 0&&(rt.forEach(function(W){st.releaseProgram(W)}),(C.isShaderMaterial||C.isNodeMaterial)&&st.releaseShaderCache(C))}this.renderBufferDirect=function(C,rt,W,G,j,Lt){rt===null&&(rt=wt);const Nt=j.isMesh&&j.matrixWorld.determinantAffine()<0,It=mr(C,rt,W,G,j);Rt.setMaterial(G,Nt);let Gt=W.index,Qt=1;if(G.wireframe===!0){if(Gt=Q.getWireframeAttribute(W),Gt===void 0)return;Qt=2}const Ot=W.drawRange,$t=W.attributes.position;let Ht=Ot.start*Qt,jt=(Ot.start+Ot.count)*Qt;Lt!==null&&(Ht=Math.max(Ht,Lt.start*Qt),jt=Math.min(jt,(Lt.start+Lt.count)*Qt)),Gt!==null?(Ht=Math.max(Ht,0),jt=Math.min(jt,Gt.count)):$t!=null&&(Ht=Math.max(Ht,0),jt=Math.min(jt,$t.count));const de=jt-Ht;if(de<0||de===1/0)return;pt.setup(j,G,It,W,Gt);let Se,Te=ot;if(Gt!==null&&(Se=A.get(Gt),Te=B,Te.setIndex(Se)),j.isMesh)G.wireframe===!0?(Rt.setLineWidth(G.wireframeLinewidth*Tt()),Te.setMode(O.LINES)):Te.setMode(O.TRIANGLES);else if(j.isLine){let Je=G.linewidth;Je===void 0&&(Je=1),Rt.setLineWidth(Je*Tt()),j.isLineSegments?Te.setMode(O.LINES):j.isLineLoop?Te.setMode(O.LINE_LOOP):Te.setMode(O.LINE_STRIP)}else j.isPoints?Te.setMode(O.POINTS):j.isSprite&&Te.setMode(O.TRIANGLES);if(j.isBatchedMesh)if(Xt.get("WEBGL_multi_draw"))Te.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{const Je=j._multiDrawStarts,ee=j._multiDrawCounts,sn=j._multiDrawCount,be=Gt?A.get(Gt).bytesPerElement:1,bi=Zt.get(G).currentProgram.getUniforms();for(let $e=0;$e<sn;$e++)bi.setValue(O,"_gl_DrawID",$e),Te.render(Je[$e]/be,ee[$e])}else if(j.isInstancedMesh)Te.renderInstances(Ht,de,j.count);else if(W.isInstancedBufferGeometry){const Je=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,ee=Math.min(W.instanceCount,Je);Te.renderInstances(Ht,de,ee)}else Te.render(Ht,de)};function se(C,rt,W,G){F!==null&&C.isNodeMaterial&&F.setObject(G,C),ht===!0&&q.setState(C,W,!1),C.transparent===!0&&C.side===Cn&&C.forceSinglePass===!1?(C.side=cn,C.needsUpdate=!0,Un(C,rt,G),C.side=Fi,C.needsUpdate=!0,Un(C,rt,G),C.side=Cn):Un(C,rt,G)}this.compile=function(C,rt,W=null){W===null&&(W=C),F!==null&&F.renderStart(C,rt,W),S=X.get(W),S.init(rt),T.push(S),W.traverseVisible(function(j){j.isLight&&j.layers.test(rt.layers)&&(S.pushLight(j),j.castShadow&&S.pushShadow(j))}),C!==W&&C.traverseVisible(function(j){j.isLight&&j.layers.test(rt.layers)&&(S.pushLight(j),j.castShadow&&S.pushShadow(j))}),S.setupLights(),F!==null&&F.updateLights(S.state.lightsArray),Ft=this.localClippingEnabled,ht=q.init(this.clippingPlanes,Ft),ht===!0&&q.setGlobalState(this.clippingPlanes,rt),F!==null&&ft.render(S.state.shadowsArray,W,rt);const G=new Set;return C.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;const Lt=j.material;if(Lt)if(Array.isArray(Lt))for(let Nt=0;Nt<Lt.length;Nt++){const It=Lt[Nt];se(It,W,rt,j),G.add(It)}else se(Lt,W,rt,j),G.add(Lt)}),S=T.pop(),F!==null&&F.renderEnd(),G},this.compileAsync=function(C,rt,W=null){const G=this.compile(C,rt,W);return new Promise(j=>{function Lt(){if(G.forEach(function(Nt){const Gt=Zt.get(Nt).currentProgram;(Gt===void 0||Gt.isReady())&&G.delete(Nt)}),G.size===0){j(C);return}setTimeout(Lt,10)}Xt.get("KHR_parallel_shader_compile")!==null?Lt():setTimeout(Lt,10)})};let fe=null;function dn(C){fe&&fe(C)}function Xe(){Be.stop()}function re(){Be.start()}const Be=new su;Be.setAnimationLoop(dn),typeof self<"u"&&Be.setContext(self),this.setAnimationLoop=function(C){fe=C,gt.setAnimationLoop(C),C===null?Be.stop():Be.start()},gt.addEventListener("sessionstart",Xe),gt.addEventListener("sessionend",re),this.render=function(C,rt){if(rt!==void 0&&rt.isCamera!==!0){ve("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;F!==null&&F.renderStart(C,rt);const W=gt.enabled===!0&&gt.isPresenting===!0,G=I!==null&&(Y===null||W)&&I.begin(w,Y);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),rt.parent===null&&rt.matrixWorldAutoUpdate===!0&&rt.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(rt),rt=gt.getCamera()),C.isScene===!0&&C.onBeforeRender(w,C,rt,Y),S=X.get(C,T.length),S.init(rt),S.state.textureUnits=Yt.getTextureUnits(),T.push(S),bt.multiplyMatrices(rt.projectionMatrix,rt.matrixWorldInverse),rt.isArrayCamera?Et.setFromArrayCamera(rt):vt.setFromProjectionMatrix(bt,Pn,rt.reversedDepth),Ft=this.localClippingEnabled,ht=q.init(this.clippingPlanes,Ft),y=H.get(C,x.length),y.init(),x.push(y),this.info.render.frame++,gt.enabled===!0&&gt.isPresenting===!0){const Nt=w.xr.getDepthSensingMesh();Nt!==null&&Fe(Nt,rt,-1/0,w.sortObjects)}Fe(C,rt,0,w.sortObjects),y.finish(),F!==null&&F.updateLights(S.state.lightsArray),w.sortObjects===!0&&y.sort(J,xt),ct=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1,ct&&mt.addToRenderList(y,C),this.info.autoReset===!0&&this.info.reset(),ht===!0&&q.beginShadows();const j=S.state.shadowsArray;if(ft.render(j,C,rt),ht===!0&&q.endShadows(),(G&&I.hasRenderPass())===!1){const Nt=y.opaque,It=y.transmissive;if(S.setupLights(),rt.isArrayCamera){const Gt=rt.cameras;if(It.length>0)for(let Qt=0,Ot=Gt.length;Qt<Ot;Qt++){const $t=Gt[Qt];ze(Nt,It,C,$t)}ct&&mt.render(C);for(let Qt=0,Ot=Gt.length;Qt<Ot;Qt++){const $t=Gt[Qt];nn(y,C,$t,$t.viewport)}}else It.length>0&&ze(Nt,It,C,rt),ct&&mt.render(C),nn(y,C,rt)}Y!==null&&z===0&&(Yt.updateMultisampleRenderTarget(Y),Yt.updateRenderTargetMipmap(Y)),G&&I.end(w),C.isScene===!0&&C.onAfterRender(w,C,rt),pt.resetDefaultState(),P=-1,Z=null,T.pop(),T.length>0?(S=T[T.length-1],Yt.setTextureUnits(S.state.textureUnits),ht===!0&&q.setGlobalState(w.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?y=x[x.length-1]:y=null,F!==null&&F.renderEnd()};function Fe(C,rt,W,G){if(C.visible===!1)return;if(C.layers.test(rt.layers)){if(C.isGroup)W=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(rt);else if(C.isLight)S.pushLight(C),C.castShadow&&S.pushShadow(C);else if(C.isSprite){const Nt=rt.isArrayCamera?Et:vt;if(!C.frustumCulled||C.intersectsFrustum(Nt)){G&&At.setFromMatrixPosition(C.matrixWorld).applyMatrix4(bt);const It=Ct.update(C),Gt=C.material;Gt.visible&&y.push(C,It,Gt,W,At.z,null,rt)}}else if(C.isMesh||C.isLine||C.isPoints){const Nt=rt.isArrayCamera?Et:vt;if(!C.frustumCulled||C.intersectsFrustum(Nt)){const It=Ct.update(C),Gt=C.material;if(G&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),At.copy(C.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),At.copy(It.boundingSphere.center)),At.applyMatrix4(C.matrixWorld).applyMatrix4(bt)),Array.isArray(Gt)){const Qt=It.groups;for(let Ot=0,$t=Qt.length;Ot<$t;Ot++){const Ht=Qt[Ot],jt=Gt[Ht.materialIndex];jt&&jt.visible&&y.push(C,It,jt,W,At.z,Ht,rt)}}else Gt.visible&&y.push(C,It,Gt,W,At.z,null,rt)}}}const Lt=C.children;for(let Nt=0,It=Lt.length;Nt<It;Nt++)Fe(Lt[Nt],rt,W,G)}function nn(C,rt,W,G){const{opaque:j,transmissive:Lt,transparent:Nt}=C;S.setupLightsView(W),ht===!0&&q.setGlobalState(w.clippingPlanes,W),G&&Rt.viewport(dt.copy(G)),j.length>0&&un(j,rt,W),Lt.length>0&&un(Lt,rt,W),Nt.length>0&&un(Nt,rt,W),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function ze(C,rt,W,G){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[G.id]===void 0){const Ht=Xt.has("EXT_color_buffer_half_float")||Xt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[G.id]=new Dn(1,1,{generateMipmaps:!0,type:Ht?Xn:xn,minFilter:xs,samples:Math.max(4,Wt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xe.workingColorSpace})}const Lt=S.state.transmissionRenderTarget[G.id],Nt=G.viewport||dt;Lt.setSize(Nt.z*w.transmissionResolutionScale,Nt.w*w.transmissionResolutionScale);const It=w.getRenderTarget(),Gt=w.getActiveCubeFace(),Qt=w.getActiveMipmapLevel();w.setRenderTarget(Lt),w.getClearColor(at),it=w.getClearAlpha(),it<1&&w.setClearColor(16777215,.5),w.clear(),ct&&mt.render(W);const Ot=w.toneMapping;w.toneMapping=ni;const $t=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),S.setupLightsView(G),ht===!0&&q.setGlobalState(w.clippingPlanes,G),un(C,W,G),Yt.updateMultisampleRenderTarget(Lt),Yt.updateRenderTargetMipmap(Lt),Xt.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let jt=0,de=rt.length;jt<de;jt++){const Se=rt[jt],{object:Te,geometry:Je,material:ee,group:sn}=Se;if(ee.side===Cn&&Te.layers.test(G.layers)){const be=ee.side;ee.side=cn,ee.needsUpdate=!0,ci(Te,W,G,Je,ee,sn),ee.side=be,ee.needsUpdate=!0,Ht=!0}}Ht===!0&&(Yt.updateMultisampleRenderTarget(Lt),Yt.updateRenderTargetMipmap(Lt))}w.setRenderTarget(It,Gt,Qt),w.setClearColor(at,it),$t!==void 0&&(G.viewport=$t),w.toneMapping=Ot}function un(C,rt,W){const G=rt.isScene===!0?rt.overrideMaterial:null;for(let j=0,Lt=C.length;j<Lt;j++){const Nt=C[j],{object:It,geometry:Gt,group:Qt}=Nt;let Ot=Nt.material;Ot.allowOverride===!0&&G!==null&&(Ot=G),It.layers.test(W.layers)&&ci(It,rt,W,Gt,Ot,Qt)}}function ci(C,rt,W,G,j,Lt){F!==null&&j.isNodeMaterial&&F.setObject(C,j),C.onBeforeRender(w,rt,W,G,j,Lt),C.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),j.onBeforeRender(w,rt,W,G,C,Lt),j.transparent===!0&&j.side===Cn&&j.forceSinglePass===!1?(j.side=cn,j.needsUpdate=!0,w.renderBufferDirect(W,rt,G,j,C,Lt),j.side=Fi,j.needsUpdate=!0,w.renderBufferDirect(W,rt,G,j,C,Lt),j.side=Cn):w.renderBufferDirect(W,rt,G,j,C,Lt),C.onAfterRender(w,rt,W,G,j,Lt)}function fi(C){let rt=0;for(const W of C)W.texture!==null&&rt++;return rt}function Un(C,rt,W){rt.isScene!==!0&&(rt=wt);const G=Zt.get(C),j=S.state.lights,Lt=S.state.shadowsArray,Nt=j.state.version,It=st.getParameters(C,j.state,Lt,rt,W,S.state.lightProbeGridArray),Gt=st.getProgramCacheKey(It);let Qt=G.programs;G.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?rt.environment:null,G.fog=rt.fog;const Ot=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;G.envMap=U.get(C.envMap||G.environment,Ot),G.envMapRotation=G.environment!==null&&C.envMap===null?rt.environmentRotation:C.envMapRotation,Qt===void 0&&(C.addEventListener("dispose",te),Qt=new Map,G.programs=Qt,G.programVariants=new Map);let $t=Qt.get(Gt);if($t!==void 0){if(G.currentProgram===$t&&G.lightsStateVersion===Nt)return he(C,It),$t}else It.uniforms=st.getUniforms(C),F!==null&&C.isNodeMaterial&&F.build(C,W,It),C.onBeforeCompile(It,w),$t=st.acquireProgram(It,Gt),Qt.set(Gt,$t),G.uniforms=It.uniforms;const Ht=G.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ht.clippingPlanes=q.uniform),he(C,It),G.needsLights=gr(C),G.lightsStateVersion=Nt,G.needsLights&&(Ht.ambientLightColor.value=j.state.ambient,Ht.sunLights.value=j.state.sun,Ht.sunLightShadows.value=j.state.sunShadow,Ht.directionalLights.value=j.state.directional,Ht.directionalLightShadows.value=j.state.directionalShadow,Ht.spotLights.value=j.state.spot,Ht.spotLightShadows.value=j.state.spotShadow,Ht.rectAreaLights.value=j.state.rectArea,Ht.ltc_1.value=j.state.rectAreaLTC1,Ht.ltc_2.value=j.state.rectAreaLTC2,Ht.pointLights.value=j.state.point,Ht.pointLightShadows.value=j.state.pointShadow,Ht.hemisphereLights.value=j.state.hemi,Ht.sunShadowMatrix.value=j.state.sunShadowMatrix,Ht.sunShadowCascade.value=j.state.sunShadowCascade,Ht.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Ht.spotLightMatrix.value=j.state.spotLightMatrix,Ht.spotLightMap.value=j.state.spotLightMap,Ht.pointShadowMatrix.value=j.state.pointShadowMatrix),G.numLightProbeGrids=fi(S.state.lightProbeGridArray),G.currentProgram=$t,G.uniformsList=null,$t}function Si(C,rt,W,G,j){const Lt=Zt.get(C),Nt=Lt.currentProgram.id+","+G+","+j;let It=Lt.programVariants.get(Nt);return It===void 0?(It=Un(C,rt,W),Lt.programVariants.set(Nt,It)):(Lt.currentProgram=It,Lt.uniformsList=null,Lt.outputColorSpace=G,Lt.toneMapping=j),It}function Gi(C){if(C.uniformsList===null){const rt=C.currentProgram.getUniforms();C.uniformsList=ro.seqWithValue(rt.seq,C.uniforms)}return C.uniformsList}function he(C,rt){const W=Zt.get(C);W.outputColorSpace=rt.outputColorSpace,W.batching=rt.batching,W.batchingColor=rt.batchingColor,W.instancing=rt.instancing,W.instancingColor=rt.instancingColor,W.instancingMorph=rt.instancingMorph,W.skinning=rt.skinning,W.morphTargets=rt.morphTargets,W.morphNormals=rt.morphNormals,W.morphColors=rt.morphColors,W.morphTargetsCount=rt.morphTargetsCount,W.numClippingPlanes=rt.numClippingPlanes,W.numIntersection=rt.numClipIntersection,W.vertexAlphas=rt.vertexAlphas,W.vertexTangents=rt.vertexTangents,W.toneMapping=rt.toneMapping}function mr(C,rt,W,G,j){rt.isScene!==!0&&(rt=wt),Yt.resetTextureUnits();const Lt=rt.fog,Nt=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?rt.environment:null,It=Y===null?w.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:xe.workingColorSpace,Gt=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Qt=U.get(G.envMap||Nt,Gt),Ot=G.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,$t=!!W.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ht=!!W.morphAttributes.position,jt=!!W.morphAttributes.normal,de=!!W.morphAttributes.color;let Se=ni;G.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Se=w.toneMapping);const Te=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Je=Te!==void 0?Te.length:0,ee=Zt.get(G),sn=S.state.lights;if(ht===!0&&(Ft===!0||C!==Z)){const Ce=C===Z&&G.id===P;q.setState(G,C,Ce)}let be=!1,bi=!1;G.version===ee.__version?ee.needsLights&&ee.lightsStateVersion!==sn.state.version||j.isBatchedMesh&&ee.batching===!1||!j.isBatchedMesh&&ee.batching===!0||j.isBatchedMesh&&ee.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&ee.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&ee.instancing===!1||!j.isInstancedMesh&&ee.instancing===!0||j.isSkinnedMesh&&ee.skinning===!1||!j.isSkinnedMesh&&ee.skinning===!0||j.isInstancedMesh&&ee.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&ee.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&ee.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&ee.instancingMorph===!1&&j.morphTexture!==null||ee.envMap!==Qt||G.fog===!0&&ee.fog!==Lt||ee.numClippingPlanes!==void 0&&(ee.numClippingPlanes!==q.numPlanes||ee.numIntersection!==q.numIntersection)||ee.vertexAlphas!==Ot||ee.vertexTangents!==$t||ee.morphTargets!==Ht||ee.morphNormals!==jt||ee.morphColors!==de||ee.morphTargetsCount!==Je||ee.numLightProbeGrids!==fi(S.state.lightProbeGridArray)?be=!0:(ee.outputColorSpace!==It||ee.toneMapping!==Se)&&(bi=!0):(be=!0,ee.__version=G.version);let $e=ee.currentProgram;(be===!0||bi===!0)&&($e=bi===!0?Si(G,rt,j,It,Se):Un(G,rt,j),F&&G.isNodeMaterial&&F.onUpdateProgram(G,$e,ee));let xr=!1,ui=!1,wi=!1;const _e=$e.getUniforms(),We=ee.uniforms;if(Rt.useProgram($e.program)&&(xr=!0,ui=!0,wi=!0),G.id!==P&&(P=G.id,ui=!0),xr||Z!==C){Rt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),_e.setValue(O,"projectionMatrix",C.projectionMatrix),_e.setValue(O,"viewMatrix",C.matrixWorldInverse);const ke=_e.map.cameraPosition;ke!==void 0&&ke.setValue(O,Dt.setFromMatrixPosition(C.matrixWorld)),Wt.logarithmicDepthBuffer&&_e.setValue(O,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&_e.setValue(O,"isOrthographic",C.isOrthographicCamera===!0),Z!==C&&(Z=C,ui=!0,wi=!0)}if(ee.needsLights&&(sn.state.sunShadowMap.length>0&&_e.setValue(O,"sunShadowMap",sn.state.sunShadowMap,Yt),sn.state.directionalShadowMap.length>0&&_e.setValue(O,"directionalShadowMap",sn.state.directionalShadowMap,Yt),sn.state.spotShadowMap.length>0&&_e.setValue(O,"spotShadowMap",sn.state.spotShadowMap,Yt),sn.state.pointShadowMap.length>0&&_e.setValue(O,"pointShadowMap",sn.state.pointShadowMap,Yt)),j.isSkinnedMesh){_e.setOptional(O,j,"bindMatrix"),_e.setOptional(O,j,"bindMatrixInverse");const Ce=j.skeleton;Ce&&(Ce.boneTexture===null&&Ce.computeBoneTexture(),_e.setValue(O,"boneTexture",Ce.boneTexture,Yt))}j.isBatchedMesh&&(_e.setOptional(O,j,"batchingTexture"),_e.setValue(O,"batchingTexture",j._matricesTexture,Yt),_e.setOptional(O,j,"batchingIdTexture"),_e.setValue(O,"batchingIdTexture",j._indirectTexture,Yt),_e.setOptional(O,j,"batchingColorTexture"),j._colorsTexture!==null&&_e.setValue(O,"batchingColorTexture",j._colorsTexture,Yt));const bn=W.morphAttributes;if((bn.position!==void 0||bn.normal!==void 0||bn.color!==void 0)&&D.update(j,W,$e),(ui||ee.receiveShadow!==j.receiveShadow)&&(ee.receiveShadow=j.receiveShadow,_e.setValue(O,"receiveShadow",j.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&rt.environment!==null&&(We.envMapIntensity.value=rt.environmentIntensity),We.dfgLUT!==void 0&&(We.dfgLUT.value=Qx()),ui){if(_e.setValue(O,"toneMappingExposure",w.toneMappingExposure),ee.needsLights&&yi(We,wi),Lt&&G.fog===!0&&ut.refreshFogUniforms(We,Lt),ut.refreshMaterialUniforms(We,G,lt,et,S.state.transmissionRenderTarget[C.id]),ee.needsLights&&ee.numLightProbeGrids>0){const Ce=M;let ke=0;for(const Fn of S.state.lightProbeGridArray)Fn.texture!==null&&(Ce.textures[ke]=Fn.texture,Ce.min[ke]=Fn.boundingBox.min,Ce.max[ke]=Fn.boundingBox.max,Ce.resolution[ke]=Fn.resolution,Ce.intensity[ke]=Fn.intensity,ke++);for(const Fn in Ce)Ce[Fn].length=ke;We.probesSH.value=Ce.textures,We.probesMin.value=Ce.min,We.probesMax.value=Ce.max,We.probesResolution.value=Ce.resolution,We.probesIntensity.value=Ce.intensity}ro.upload(O,Gi(ee),We,Yt)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(ro.upload(O,Gi(ee),We,Yt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&_e.setValue(O,"center",j.center),_e.setValue(O,"modelViewMatrix",j.modelViewMatrix),_e.setValue(O,"normalMatrix",j.normalMatrix),_e.setValue(O,"modelMatrix",j.matrixWorld),G.uniformsGroups!==void 0){const Ce=G.uniformsGroups;for(let ke=0,Fn=Ce.length;ke<Fn;ke++){const Hl=Ce[ke];yt.update(Hl,$e),yt.bind(Hl,$e)}}return $e}function yi(C,rt){C.ambientLightColor.needsUpdate=rt,C.sunLights.needsUpdate=rt,C.sunLightShadows.needsUpdate=rt,C.directionalLights.needsUpdate=rt,C.directionalLightShadows.needsUpdate=rt,C.pointLights.needsUpdate=rt,C.pointLightShadows.needsUpdate=rt,C.spotLights.needsUpdate=rt,C.spotLightShadows.needsUpdate=rt,C.rectAreaLights.needsUpdate=rt,C.hemisphereLights.needsUpdate=rt}function gr(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(C,rt,W){const G=Zt.get(C);G.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Zt.get(C.texture).__webglTexture=rt,Zt.get(C.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:W,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,rt){const W=Zt.get(C);W.__webglFramebuffer=rt,W.__useDefaultFramebuffer=rt===void 0},this.setRenderTarget=function(C,rt=0,W=0){Y=C,N=rt,z=W;let G=null,j=!1,Lt=!1;if(C){const It=Zt.get(C);if(It.__useDefaultFramebuffer!==void 0){Rt.bindFramebuffer(O.FRAMEBUFFER,It.__webglFramebuffer),dt.copy(C.viewport),Mt.copy(C.scissor),St=C.scissorTest,Rt.viewport(dt),Rt.scissor(Mt),Rt.setScissorTest(St),P=-1;return}else if(It.__webglFramebuffer===void 0)Yt.setupRenderTarget(C);else if(It.__hasExternalTextures)Yt.rebindTextures(C,Zt.get(C.texture).__webglTexture,Zt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Ot=C.depthTexture;if(It.__boundDepthTexture!==Ot){if(Ot!==null&&Zt.has(Ot)&&(C.width!==Ot.image.width||C.height!==Ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Yt.setupDepthRenderbuffer(C)}}const Gt=C.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(Lt=!0);const Qt=Zt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Qt[rt])?G=Qt[rt][W]:G=Qt[rt],j=!0):C.samples>0&&Yt.useMultisampledRTT(C)===!1?G=Zt.get(C).__webglMultisampledFramebuffer:Array.isArray(Qt)?G=Qt[W]:G=Qt,dt.copy(C.viewport),Mt.copy(C.scissor),St=C.scissorTest}else dt.copy(K).multiplyScalar(lt).round(),Mt.copy(tt).multiplyScalar(lt).round(),St=_t;if(W!==0&&(G=R),Rt.bindFramebuffer(O.FRAMEBUFFER,G)&&Rt.drawBuffers(C,G),Rt.viewport(dt),Rt.scissor(Mt),Rt.setScissorTest(St),j){const It=Zt.get(C.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+rt,It.__webglTexture,W)}else if(Lt){const It=rt;for(let Gt=0;Gt<C.textures.length;Gt++){const Qt=Zt.get(C.textures[Gt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Gt,Qt.__webglTexture,W,It)}}else if(C!==null&&W!==0){const It=Zt.get(C.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,It.__webglTexture,W)}P=-1};function Ls(C){const rt=Zt.get(C);return(rt.__readFormat!==C.format||rt.__readType!==C.type)&&(rt.__readFormat=C.format,rt.__readType=C.type,rt.__formatReadable=Wt.textureFormatReadable(C.format),rt.__typeReadable=Wt.textureTypeReadable(C.type)),rt}this.readRenderTargetPixels=function(C,rt,W,G,j,Lt,Nt,It=0){if(!(C&&C.isWebGLRenderTarget)){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Gt=Zt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Nt!==void 0&&(Gt=Gt[Nt]),Array.isArray(Gt)&&(Gt=Gt[0]),Gt){const Qt=Rt.getBoundFramebuffer(O.READ_FRAMEBUFFER);Rt.bindFramebuffer(O.READ_FRAMEBUFFER,Gt);try{const Ot=C.textures[It],$t=Ot.format,Ht=Ot.type;C.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+It);const jt=Ls(Ot);if(jt.__formatReadable===!1){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(jt.__typeReadable===!1){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}rt>=0&&rt<=C.width-G&&W>=0&&W<=C.height-j&&O.readPixels(rt,W,G,j,nt.convert($t),nt.convert(Ht),Lt)}finally{Rt.bindFramebuffer(O.READ_FRAMEBUFFER,Qt)}}},this.readRenderTargetPixelsAsync=async function(C,rt,W,G,j,Lt,Nt,It=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Gt=Zt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Nt!==void 0&&(Gt=Gt[Nt]),Array.isArray(Gt)&&(Gt=Gt[0]),Gt)if(rt>=0&&rt<=C.width-G&&W>=0&&W<=C.height-j){const Qt=Rt.getBoundFramebuffer(O.READ_FRAMEBUFFER);Rt.bindFramebuffer(O.READ_FRAMEBUFFER,Gt);const Ot=C.textures[It],$t=Ot.format,Ht=Ot.type;C.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+It);const jt=Ls(Ot);if(jt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(jt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const de=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,de),O.bufferData(O.PIXEL_PACK_BUFFER,Lt.byteLength,O.STREAM_READ),O.readPixels(rt,W,G,j,nt.convert($t),nt.convert(Ht),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),Rt.bindFramebuffer(O.READ_FRAMEBUFFER,Qt);const Se=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Oh(O,Se,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,de),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Lt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(de),O.deleteSync(Se),Lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,rt=null,W=0){const G=Math.pow(2,-W),j=Math.floor(C.image.width*G),Lt=Math.floor(C.image.height*G),Nt=rt!==null?rt.x:0,It=rt!==null?rt.y:0;Yt.setTexture2D(C,0),Rt.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,W,0,0,Nt,It,j,Lt),Rt.unbindTexture()},this.copyTextureToTexture=function(C,rt,W=null,G=null,j=0,Lt=0){let Nt,It,Gt,Qt,Ot,$t,Ht,jt,de;const Se=C.isCompressedTexture?C.mipmaps[Lt]:C.image;if(W!==null)Nt=W.max.x-W.min.x,It=W.max.y-W.min.y,Gt=W.isBox3?W.max.z-W.min.z:1,Qt=W.min.x,Ot=W.min.y,$t=W.isBox3?W.min.z:0;else{const _e=Math.pow(2,-j);Nt=Math.floor(C.width*_e),It=Math.floor(C.height*_e),C.isDataArrayTexture?Gt=Se.depth:C.isData3DTexture?Gt=Math.floor(Se.depth*_e):Gt=1,Qt=0,Ot=0,$t=0}G!==null?(Ht=G.x,jt=G.y,de=G.z):(Ht=0,jt=0,de=0);const Te=nt.convert(rt.format),Je=nt.convert(rt.type);let ee;rt.isData3DTexture?(Yt.setTexture3D(rt,0),ee=O.TEXTURE_3D):rt.isDataArrayTexture||rt.isCompressedArrayTexture?(Yt.setTexture2DArray(rt,0),ee=O.TEXTURE_2D_ARRAY):(Yt.setTexture2D(rt,0),ee=O.TEXTURE_2D),Rt.activeTexture(O.TEXTURE0),Rt.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,rt.flipY),Rt.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,rt.premultiplyAlpha),Rt.pixelStorei(O.UNPACK_ALIGNMENT,rt.unpackAlignment);const sn=Rt.getParameter(O.UNPACK_ROW_LENGTH),be=Rt.getParameter(O.UNPACK_IMAGE_HEIGHT),bi=Rt.getParameter(O.UNPACK_SKIP_PIXELS),$e=Rt.getParameter(O.UNPACK_SKIP_ROWS),xr=Rt.getParameter(O.UNPACK_SKIP_IMAGES);Rt.pixelStorei(O.UNPACK_ROW_LENGTH,Se.width),Rt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Se.height),Rt.pixelStorei(O.UNPACK_SKIP_PIXELS,Qt),Rt.pixelStorei(O.UNPACK_SKIP_ROWS,Ot),Rt.pixelStorei(O.UNPACK_SKIP_IMAGES,$t);const ui=C.isDataArrayTexture||C.isData3DTexture,wi=rt.isDataArrayTexture||rt.isData3DTexture;if(C.isDepthTexture){const _e=Zt.get(C),We=Zt.get(rt),bn=Zt.get(_e.__renderTarget),Ce=Zt.get(We.__renderTarget);Rt.bindFramebuffer(O.READ_FRAMEBUFFER,bn.__webglFramebuffer),Rt.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let ke=0;ke<Gt;ke++)ui&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Zt.get(C).__webglTexture,j,$t+ke),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Zt.get(rt).__webglTexture,Lt,de+ke)),O.blitFramebuffer(Qt,Ot,Qt+Nt,Ot+It,Ht,jt,Ht+Nt,jt+It,O.DEPTH_BUFFER_BIT,O.NEAREST);Rt.bindFramebuffer(O.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(j!==0||C.isRenderTargetTexture||Zt.has(C)){const _e=Zt.get(C),We=Zt.get(rt);Rt.bindFramebuffer(O.READ_FRAMEBUFFER,V),Rt.bindFramebuffer(O.DRAW_FRAMEBUFFER,k);for(let bn=0;bn<Gt;bn++)ui?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,_e.__webglTexture,j,$t+bn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,_e.__webglTexture,j),wi?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,We.__webglTexture,Lt,de+bn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,We.__webglTexture,Lt),j!==0?O.blitFramebuffer(Qt,Ot,Qt+Nt,Ot+It,Ht,jt,Ht+Nt,jt+It,O.COLOR_BUFFER_BIT,O.NEAREST):wi?O.copyTexSubImage3D(ee,Lt,Ht,jt,de+bn,Qt,Ot,Nt,It):O.copyTexSubImage2D(ee,Lt,Ht,jt,Qt,Ot,Nt,It);Rt.bindFramebuffer(O.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else wi?C.isDataTexture||C.isData3DTexture?O.texSubImage3D(ee,Lt,Ht,jt,de,Nt,It,Gt,Te,Je,Se.data):rt.isCompressedArrayTexture?O.compressedTexSubImage3D(ee,Lt,Ht,jt,de,Se.width,Se.height,Gt,Te,Se.data):O.texSubImage3D(ee,Lt,Ht,jt,de,Nt,It,Gt,Te,Je,Se):C.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Lt,Ht,jt,Nt,It,Te,Je,Se.data):C.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Lt,Ht,jt,Se.width,Se.height,Te,Se.data):O.texSubImage2D(O.TEXTURE_2D,Lt,Ht,jt,Nt,It,Te,Je,Se);Rt.pixelStorei(O.UNPACK_ROW_LENGTH,sn),Rt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,be),Rt.pixelStorei(O.UNPACK_SKIP_PIXELS,bi),Rt.pixelStorei(O.UNPACK_SKIP_ROWS,$e),Rt.pixelStorei(O.UNPACK_SKIP_IMAGES,xr),Lt===0&&rt.generateMipmaps===!0&&rt.mipmapsAutoUpdate===!0&&O.generateMipmap(ee),Rt.unbindTexture()},this.initRenderTarget=function(C){Zt.get(C).__webglFramebuffer===void 0&&Yt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Yt.setTextureCube(C,0):C.isData3DTexture?Yt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Yt.setTexture2DArray(C,0):Yt.setTexture2D(C,0),Rt.unbindTexture()},this.resetState=function(){N=0,z=0,Y=null,Rt.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}}const ds=[{name:["天空之城","Sky City"],boss:["风翼狮鹫","Wind griffin"],story:["狮鹫把城里最后一阵风藏在钥匙中。钟声响起，沉睡百年的浮岛终于再次起航。","The griffin hid the last wind inside the key. As the bells ring, the city sails again after a century asleep."],colors:[9549805,8551332,14600089,16768393,15723519],signs:["☀","☾","✦"]},{name:["海底遗迹","Sunken Ruins"],boss:["潮汐水母","Tide medusa"],story:["钥匙是一枚鲸歌音叉。水母点亮珊瑚，失散的鲸群循着歌声找到了回家的路。","The key hums like a whale. The medusa lights the coral, and a lost pod follows the song home."],colors:[342360,1267047,3115401,7208946,16748214],signs:["≈","◇","☾"]},{name:["魔法森林","Enchanted Grove"],boss:["古树鹿灵","Elder stag"],story:["鹿灵用钥匙打开树洞，里面藏着每个离家孩子的笑声。风吹过时，整片森林都笑了。","The stag unlocks a hollow full of laughter left by children who grew up. A breeze sets the whole forest laughing."],colors:[1262142,2380359,5804118,14286733,16753883],signs:["♧","✿","☀"]},{name:["冰雪城堡","Ice Castle"],boss:["霜晶王后","Frost queen"],story:["王后把最后一场春雨冻成了钥匙。你们把它捧暖，城堡的每一扇窗都开出了花。","The queen froze the last spring rain into a key. Warmed in your hands, it makes flowers bloom in every castle window."],colors:[3491457,5732268,10081789,12255231,13347839],signs:["❄","♢","✦"]},{name:["永夜星环","Midnight Halo"],boss:["终焉守护者 · 织夜","Nightweaver"],story:["星匣里是织夜守护的第一场梦：四座小岛第一次点灯。","Inside lies the first dream Nightweaver kept. Four islands light their lamps for the first time."],colors:[2298947,4732014,16760689,7733215,15052287],signs:["☀","☾","✦"]}];function t_(i,t){if(i===4){const n=Array.from({length:4},(o,a)=>(t+a*(t%2?1:3))%4),s=["羽","珠","种","钥"].map((o,a)=>E(o,["Wind","Tide","Seed","Key"][a]));let r=0;return{view:()=>[E("逆流星轨","Rewind")+" "+r+"/4",E("从右向左触碰信物 ","Tap right to left ")+n.map(o=>s[o]).join(" · "),s],press(o){return r=o===n[3-r]?r+1:0,r===4}}}if(i===1){let n=0,s=0;const r=t%2?4:2;return{view:()=>[E("潮汐池","Tide pools")+" "+n+"/3 · "+s+"/5",E("让右池恰好有 "+r+" 格水。倒水直到满或空。","Leave "+r+" units on the right. Pour until full or empty."),[E("满左","Fill L"),E("满右","Fill R"),"→","←",E("清左","Drain L"),E("清右","Drain R")]],press(o){if(o===0&&(n=3),o===1&&(s=5),o===2){const a=Math.min(n,5-s);n-=a,s+=a}if(o===3){const a=Math.min(s,3-n);s-=a,n+=a}return o===4&&(n=0),o===5&&(s=0),s===r}}}if(i===2){const n=[0,1,2,3],s=["✿","♧","❀","✾"];for(let o=3;o>0;o--){const a=t%(o+1);[n[a],n[o]]=[n[o],n[a]],t=Math.floor(t/2)}let r=0;return{view:()=>[E("花径 ","Bloom ")+r+"/4",E("按花瓣数从少到多授粉，点错重来。","Pollinate from fewest petals to most. Mistakes reset."),n.map((o,a)=>s[a]+" "+(o+3))],press(o){return r=n[o]===r?r+1:0,r===4}}}const e=[1+t%3,t%4,(t+1)%4];return{view:()=>[E("冰轮 ","Ice dials ")+e.map(n=>"↑→↓←"[n]).join("　"),E("全部转向上。转一格，右邻也会转。","Point all arrows up. Each dial turns its right neighbor too."),["1 ↻","2 ↻","3 ↻"]],press(n){for(let s=n;s<Math.min(3,n+2);s++)e[s]=(e[s]+1)%4;return e.every(s=>s===0)}}}function e_(i,t,e){return(t+[2,0,1,e%2?2:0,[2,0,1][e%3]][i])%3}function n_(i,t,e,n,s){const[r,o,a,c,l]=ds[i].colors,f=new li(1,0),u=new yn(1,1,8),p=new De(1,1,1,8),h=new we(1,.07,5,24),g=new Map;function v(d,_,b,M,y,S,x,T=s,I=!1,w=0){const L=e(t,d,_,b,M,y,S,x,T,I);L.rotation.z=w;const F=T.uuid+L.material.uuid;g.has(F)||g.set(F,[]),g.get(F).push(L)}function m(d,_,b,M){v(d,b/2,_,M,b,M,o,p);for(const y of[.5,b-.42,b])v(d,y,_,M*1.16,.18,M*1.16,a,p);v(d,b+M,_,M*1.15,M*2,M*1.15,i===3?c:l,u),v(d,b+M*2+.25,_,.14,.42,.14,c,n,!0);for(let y=0;y<6;y++)v(d+Math.sin(y*1.047)*M*.95,b*.65,_+Math.cos(y*1.047)*M*.95,.14,.75,.14,c,s,!0)}for(let d=0;d<32;d++){const _=d*Math.PI/16,b=19+3*(d%3),M=b*Math.sin(_),y=b*Math.cos(_),S=3+d%6;if(i===4)v(M,S,y,2,2,2,a,h,!0),v(M,S,y,.8,1.65,.8,d%2?c:l,n,!0),v(M,S-4,y,1.15,2,1.15,o,n);else if(i===0)m(M,y,S,1.35),v(M,-1,y,3.6,1.1,2.3,16512767,f),v(M-1.8,-.65,y,1.8,1.5,1.6,16512767,f);else if(i===1){v(M,S/2,y,.72,S,.72,a,p),v(M,S,y,2,.42,2,o);for(let x=-2;x<=2;x++)v(M+x*.46,1.1,y+1.4,.14,2.8-Math.abs(x)*.5,.14,l,p,!1,-x*.32);for(let x=0;x<3;x++)v(M+.44*x,S+x*.8,y,.17,.17,.17,c,f,!0)}else if(i===2){v(M,2,y,.74,5,.74,5452871,p);for(let x=-1;x<=1;x++)v(M+x*1.3,S*.7+1-Math.abs(x),y,2.6,2,2.6,x===0?a:o,f);v(M,2.3,y+1,.32,.52,.32,l,n,!0)}else m(M,y,S+2,1.9),v(M,0,y,3.7,2,3.7,15268607,f)}for(let d=0;d<36;d++){const _=d%6*4-12,b=Math.floor(d/6)*4-12;if(i===0)v(_,2.1,b,.48,.08,.48,c,p),d%3===0&&v(_,2.47,b,.56,.56,.56,c,h,!0);else if(i===1){for(let M=-1;M<=1;M++)v(_+M*.2,1.96,b,.065,.86-Math.abs(M)*.18,.065,l,p,!1,-M*.58);v(_,2.52,b,.085,.085,.085,c,f,!0)}else if(i===2){v(_,1.78,b,.68,.37,.68,a,f),v(_,2.08,b,.26,.26,.26,l,f,!0);for(let M=0;M<3;M++)v(_+.3+M*.34,.17,b+.46,.16,.22,.16,M%2?c:l,f)}else for(let M=-1;M<=1;M++)v(_+.24*M,1.94,b,.24,1.65-Math.abs(M)*.7,.24,M?l:c,u,!1,-M*.36)}for(let d=-10;d<=10;d+=4)for(let _=-10;_<=10;_+=4){const b=(_+d)%8===0?1:-1,M=_+b*1.4,y=d-1.38;if(i===0){for(let S=0;S<3;S++)v(M+S*.22,.3+S*.16,y,.34,.17,.32,16773091,f);v(M,.83,y,.29,.29,.29,c,h,!0)}else if(i===1){for(let S=0;S<4;S++)v(M+.18*Math.cos(S*3),.33+S*.34,y,.1,.1,.1,c,h,!0);for(let S=-1;S<=1;S++)v(M+S*.17,.25,y+.22,.08,.54,.08,l,p,!1,-S*.44)}else if(i===2){v(M,.38,y,.13,.83,.13,16766622,p),v(M,.79,y,.45,.28,.45,l,f);for(let S=-1;S<=1;S++)v(M+S*.19,.99-Math.abs(S)*.055,y,.056,.056,.056,c,f,!0)}else for(let S=-1;S<=1;S++)v(M+S*.2,.52,y,.16,.78-Math.abs(S)*.25,.16,S?l:c,n,!1,-S*.43)}for(const d of g.values()){const _=new Ms(d[0].geometry,d[0].material,d.length);d.forEach((b,M)=>{b.updateMatrix(),_.setMatrixAt(M,b.matrix),t.remove(b)}),t.add(_)}}function i_(i,t,e,n){const[,s,r,o,a]=ds[i].colors,c=new li(1,1),l=(f,u,p,h,g,v,m,d=c,_=0)=>{const b=e(t,f,u,p,h,g,v,m,d,m===o);b.rotation.z=_};l(0,1.62,0,.79,i===1?.55:.97,.74,i===1?a:s);for(const f of[-1,1])if(l(.32*f,1.72,.68,.105,.17,.085,o,n),i===4){l(f*.95,1.85,-.2,1,1.7,1,r,new we(1,.05,5,28),-f*.48);for(let u=0;u<4;u++)l(f*(1+u*.34),2.7-u*.44,-.2,.24,.55,.24,u%2?o:a,n,-f*.8)}else if(i===0){l(0,1.42,.85,.23,.26,.36,r,n);for(let u=0;u<5;u++)l(f*(.85+u*.21),1.7+u*.12,0,.24,.95-u*.08,.14,u%2?o:a,n,-f*.6)}else if(i===1)for(let u=0;u<4;u++)l(f*(.11+u*.18),.88,0,.055,.63+u*.025,.055,u%2?o:r,c,f*.16);else if(i===2){l(f*.65,2.65,0,.085,.84,.095,r,c,-f*.44);for(let u=0;u<3;u++)l(f*(.76+u*.23),2.54+u*.3,0,.065,.36,.065,o,n,-f*.72)}else{l(f*.6,1.12,0,.47,.98,.47,r,n,f*.55);for(let u=0;u<3;u++)l(f*u*.22,2.55,0,.16,.64-u*.1,.16,o,n,-f*u*.25)}}function Es(i,t,e,n,s){let r=7;for(const _ of i)r=r*31+_.charCodeAt(0)>>>0;const o=new Le;t.add(o);const a=new ne().setHSL(r%360/360,.83,.73),c=s.form;c&&a.lerp(new ne(c.color),.72);const l=s.skin;l&&a.setHex({winter:11333631,spring:16750285,summer:4521915,fall:16746786,eclipse:12747263,aegis:16760180,plume0:10481663,plume1:16755928,plume2:5832676,plume3:16759396,rose:16749254,aqua:6220543,star:11901439}[l]);const f=new fn({color:a,emissive:a,emissiveIntensity:.47,roughness:.18}),u=new Ae({color:16770471}),p=new Ae({color:1188675}),h=new Ge(1,14,10);function g(_,b,M,y,S,x,T,I=h){const w=new le(I,_);return w.position.set(b,M,y),w.scale.set(S,x,T),o.add(w),w}if(["winter","spring","summer","fall"].includes(l)&&(g(f,0,.23,0,1,1,1,new we(.24,.014,5,24)).rotation.x=1.25),s.ascended||l==="eclipse"){const _=new me;for(let b=0;b<7;b++){const M=(b-3)*.38;g(b%2?u:f,.29*Math.sin(M),.32*Math.cos(M),-.08,.026,.069,.026,_).rotation.z=-M}if(s.ascended)for(const b of[-1,1])g(f,b*.27,.08,-.08,.054,.21,.06,_).rotation.z=-b*.83}if(i==="织夜"){const _=new we(.19,.009,5,24);for(const b of[-1,1])g(u,0,.06,-.085,1,1.45,1,_).rotation.z=.65*b;g(f,0,.31,0,.034,.062,.034,new me)}g(f,0,0,0,.155,.142,.14);const v=[];for(const _ of[-1,1])g(p,_*.054,0,.13,.013,.023,.012),v.push(g(u,_*.182,.035,-.022,.111,.035,.046)),/狐|猫|兔|狗|鹿/.test(i)&&(g(f,_*.095,.128,0,.062,/兔/.test(i)?.225:.124,.055,new yn(1,1,6)).rotation.z=-_*.24);g(u,0,.238,0,1,1,1,new we(.12,.009,6,26)).rotation.x=1.3;const m=new Le;if(o.add(m),c){const _=new me(1);for(let b=0;b<6;b++){const M=b*Math.PI/3;if(c.id==="wind"){const y=b%2?1:-1,S=Math.floor(b/2);g(f,y*(.26-S*.025),.1-S*.06,-.04,.165-S*.02,.028,.03,_).rotation.z=y*(.65-S*.32)}else{const y=c.id==="bloom",S=g(b%2?u:f,Math.cos(M)*.19,y?.22:Math.sin(M)*.24,y?Math.sin(M)*.19:-.08,.04,y?.074:.038,.035,_);m.add(S)}}c.id==="moon"&&m.add(g(u,0,0,-.08,1,1,1,new we(.24,.007,5,32))),s.master&&g(u,0,.36,0,.05,.085,.05,_)}if(l!=null&&l.startsWith("plume")||/霜铃兔|樱羽雀|潮汐鲸|枫灯狐/.test(i))for(const _ of[-1,1])for(let b=0;b<4;b++){const M=g(b===3?u:f,_*(.16+b*.034),.13-b*.042,-.09,.034,.15-b*.014,.035,new me(1));M.rotation.z=-_*(.55+b*.24)}if(l==="aqua")for(const _ of[-1,1])for(let b=0;b<3;b++){const M=g(f,_*(.21+b*.017),.105-b*.065,-.06,.165,.036,.02);M.rotation.z=_*(.6-b*.33)}if(l==="rose")for(let _=0;_<8;_++){const b=_*Math.PI/4;g(_%2?u:f,Math.cos(b)*.15,.155,Math.sin(b)*.15,.048,.06,.038,new me(1))}if(l==="star"){const _=g(f,0,-.09,0,1,1,1,new we(.235,.012,6,32));_.rotation.x=1.2;for(let b=-2;b<=2;b++)g(u,.075*b,-.18-.03*(2-Math.abs(b)),-.07,.025,.06,.025,new me(1))}if(l==="aegis"){for(let _=-2;_<=2;_++)g(u,_*.067,.22+.024*(2-Math.abs(_)),.09,.044,.085,.035,new me(1));g(f,0,.31,.11,.035,.07,.035,new me(1))}if(n(o,a,1.24,0,.67),!e)return o;const d=e.register(o,i);return d.spirit=!0,(_,b,M,y,S,x=1)=>{const T=x*(innerWidth<620?.48:1.28);o.position.set(_.x+T*Math.cos(b)-2.15*Math.sin(b),_.y+.36+.09*Math.sin(M*2),_.z-T*Math.sin(b)-2.15*Math.cos(b)),y&&o.position.lerp(S,.22),f.emissiveIntensity=y?1.2+.4*Math.sin(M*7):.47,m.rotation[(c==null?void 0:c.id)==="moon"?"z":"y"]=M*.7,o.rotation.y=b-x*.22,v.forEach((I,w)=>I.rotation.z=(w?1:-1)*(.45+.53*Math.sin(M*6)))}}function s_({room:i,renderer:t,glow:e,sparks:n,keys:s,joy:r,reset:o,exit:a,chart:c,id:l,swap:f,hard:u,still:p,ping:h}){var C,rt;const g=u==="endless",v=g?ga(vn().run):null;g&&(u=!1,l=v.theme);const m=ms(),d=ds[l],[_,b,M,y]=d.colors,S=g?v.map:u?Qu(vn().saga.night.seed,l):lo(m.week+l*7919),x=ps();!g&&!u&&l===4&&S.strikes.push((S.strikes[1]+1)%3,(S.strikes[0]+2)%3);let T=en(W=>{const G=ku(W);return df(W)||G})||vn(),I=nr(T),w=g?T.run:u?T.saga.night.rooms[l]:pa(T,m.week,l);const L=[...new Set([...u?["织夜"]:[],...ur(x),...Object.keys(x.friends).filter(W=>ln(W,x).unlocked)])];(C=T.saga)!=null&&C.reward&&!L.includes("织夜")&&L.push("织夜");const{elite:F,legend:R}=g?Ui(w):{elite:-1,legend:-1},V=g&&w.party.some(W=>Ii(W)==="swift"),k=(((rt=T.run)==null?void 0:rt.party)||L).slice(0,2),N=new hr,z=new an(68,innerWidth/innerHeight,.04,125);N.background=new ne(_),N.fog=new As(_,.035),N.add(new pr(16772351,9924257,1.8));const Y=new ws(16770732,2.3);Y.position.set(-8,14,6),N.add(Y);const P=n(N,innerWidth<900?g?320:480:980,44,20,y,.18),Z=W=>new $((W%qe-2.5)*4,0,(Math.floor(W/qe)-2.5)*4),dt=W=>Math.floor((W.z+12)/4)*qe+Math.floor((W.x+12)/4),Mt=new tn(1,1,1),St=new me(1),at=new Map;function it(W,G,j,Lt,Nt,It,Gt,Qt,Ot=Mt,$t=!1){const Ht=Qt+":"+$t;at.has(Ht)||at.set(Ht,$t?new Ae({color:Qt}):new fn({color:Qt,flatShading:!0}));const jt=new le(Ot,at.get(Ht));return W.add(jt),jt.position.set(G,j,Lt),jt.scale.set(Nt,It,Gt),jt}it(N,0,-1,0,19,1.9,19,3289173,new De(1,.77,1,18)),it(N,0,-.23,0,18,.3,18,b,new De(1,1,1,18)),it(N,0,-2.5,0,120,.1,120,1656427);const Pt=it(N,-10,11,-27,3,3,3,16770988,new Ge(1,24,16),!0);e(Pt,16767634,4,0,.6),n_(l,N,it,St,Mt);const et=it(N,0,-2.42,0,22,22,22,y,new we(1,.001,4,64),!0);et.rotation.x=Math.PI/2;const lt=[],J=[];function xt(W,G,j){const Lt=j?4.22:.28,Nt=j?.28:4.22;lt.push([W,G,Lt/2+.235,Nt/2+.235]),J.push(it(N,W,.61,G,Lt,1.22,Nt,b),it(N,W,1.25,G,Lt+.04,.09,Nt+.04,M),it(N,W,.96,G,Lt+.02,.038,Nt+.02,y,Mt,!0))}for(let W=0;W<qe*qe;W++){const{x:G,z:j}=Z(W);J.push(it(N,G,-.09,j,3.98,.18,3.98,W%2?b:_));for(const Lt of S.links[W]){const Nt=Z(Lt).sub(Z(W)).normalize();for(let It=0;It<3;It++){const Gt=.7+It*.48;J.push(it(N,G+Nt.x*Gt,.012,j+Nt.z*Gt,.13,.018,.13,9156794))}}if(W%3===1){const Lt=it(N,G-1.6,.45,j-1.6,.08,.36,.08,16768902,St,!0);e(Lt,16756050,7,0,.52)}S.links[W].includes(W+1)||xt(G+2,j,!1),S.links[W].includes(W+qe)||xt(G,j+2,!0),W%qe===0&&xt(G-2,j,!1),W<qe&&xt(G,j-2,!0),J.push(it(N,G-2,.8,j-2,.48,1.65,.48,3748703),it(N,G-2,1.84,j-2,.16,.29,.16,y,St,!0))}for(const W of at.values()){const G=J.filter(Lt=>Lt.material===W);if(!G.length)continue;const j=new Ms(G[0].geometry,W,G.length);G.forEach((Lt,Nt)=>{Lt.updateMatrix(),j.setMatrixAt(Nt,Lt.matrix),N.remove(Lt)}),N.add(j)}const K=W=>{const G=new Le;return G.position.copy(Z(W)),N.add(G),G},tt=S.locks.map(W=>{const G=K(W);it(G,0,.22,0,.72,.44,.72,4338519,new De(1,1,1,8));const j=it(G,0,1.1,0,.44,.65,.44,16759410,St,!0);return e(G,16760420,3,1,.85),j}),_t=K(S.secret);it(_t,0,.36,0,1.36,.72,.87,11687235);for(const W of[-.48,.48])it(_t,W,.4,0,.12,.86,.99,16762717);it(_t,0,.85,0,1.45,.18,.96,16702322),e(_t,16761960,3,1,.8);const vt=K(S.guardian);if(i_(R>=0?[0,4,3][R]:(v==null?void 0:v.boss)??l,vt,it,St),R>=0){const W=[16749398,11501823,10027001][R];vt.scale.setScalar(1.14);for(const G of[-1,1])if(R===0)it(vt,G*.51,2.62,.18,.14,.82,.18,W,St,!0).rotation.z=-G*.46,it(vt,G*.17,1.42,.92,.18,.09,.26,W,St,!0);else if(R===1)for(let j=0;j<3;j++)it(vt,G*(.55+j*.18),.7,-.1,.065,.73,.08,W,St,!0).rotation.z=G*(.2+j*.22);else it(vt,G*1.22,1.86,.12,.38,.78,.11,W,St,!0);it(vt,0,1.9,-.65,1.9,1.9,1.9,W,new we(1,.04,6,32),!0);for(let G=0;G<8;G++){const j=G*Math.PI/4;it(vt,1.92*Math.sin(j),1.9+1.92*Math.cos(j),-.55,.18,.42,.2,W,St,!0).rotation.z=-j}}let Et;function ht(){if(!Et){Et=new Le,N.add(Et),Et.position.x=80,it(Et,0,-.25,0,15,.5,16,b),it(Et,0,3,-4,16,8,.4,b);for(const W of[-1,1]){it(Et,W*4,3,0,.4,8,12,b);for(let G=0;G<3;G++)it(Et,W*3,3,G*3-3,.56,6,.56,M),it(Et,W*2.8,2,G*3-3,.24,1,.24,y,St,!0)}it(Et,0,2,-2.9,2.3,2.3,1,y,new we(1,.045,5,40),!0),it(Et,0,.6,0,2,1.2,2,M),it(Et,0,2.2,0,.78,1,.78,16764776,St,!0),e(Et,16759123,4,2.2,.2)}}const Ft=g?S.locks.map((W,G)=>{const j=K(W),Lt=v.enemies[G],Nt=[16741724,9565075,8966143,12418303][Lt];if(G===F){j.scale.setScalar(1.2);for(let It=-1;It<=1;It++)it(j,.36*It,2.38,.1,.16,.4,.16,16760900,St,!0)}it(j,0,1.35,0,.83,1,.68,Nt,St);for(const It of[-1,1]){it(j,.24*It,1.45,.4,.09,.16,.09,16774314,St,!0);for(let Gt=0;Gt<=Lt;Gt++)it(j,It*(.67+.11*Gt),1.45-.22*Gt,0,.25+.1*Lt,.61,.19,Nt,St,Gt===0).rotation.z=-It*(Lt+1)*.32}return j}):[];let bt=2;function Dt(W){Q=W,o(),Yt=[],he()}e(vt,y,5,1.5,.6);const At=Z(fs),wt=new Le;N.add(wt),it(wt,0,.45,0,.24,.39,.24,16772004,St,!0),e(wt,16762209,1.15,.47,.76);const ct=new iu(16763522,5,6);ct.position.y=1.55,wt.add(ct);const Tt=n(N,400,17,3,16768392,.14),O=new Map;let Vt,Xt,Wt,Rt=0,ie=.4,Zt=performance.now(),Yt=[],U=-1,A=-1,Q="",Ct=0,st=!1,ut=!1,H=!1,X=0;const q=[...S.lamps],ft=q.map((W,G)=>t_((v==null?void 0:v.locks[G])??l,W+G));let mt,D,ot=0;const B=[],nt=n(N,100,1.6,2,y,.28);nt.visible=!1;const pt=document.createElement("div");pt.id="ruins",i.append(pt),i.classList.add("islandWalk","inRuins");const yt=(W,G,j,Lt)=>{const Nt=document.createElement(G);return Nt.textContent=j,Lt&&(Nt.onclick=Lt),W.append(Nt),Nt},Bt=yt(pt,"div","");Bt.className="rBar",yt(Bt,"button",E("回馆","Exit"),a),g||yt(Bt,"button",E("海图","Chart"),c);const gt=yt(Bt,"button",E("换岛","Islands"),()=>f((l+1)%(u?Math.min(5,Di(T)+1):I.every(Boolean)?5:4)));function zt(){Q=g?"stats":"saga",o(),Yt=[],he()}const kt=yt(Bt,"button","",zt);kt.id="sagaOpen",gt.id="swapIsland",gt.hidden=g;const Ut=yt(Bt,"button","",()=>g||u?zt():Be((L.indexOf(Vt)+1)%L.length)),te=yt(pt,"canvas","");te.width=te.height=264,te.id="rMap";const Jt=te.getContext("2d"),Me=yt(pt,"div","");Me.className="rPanel";const se=yt(Me,"strong",""),fe=yt(Me,"div",""),dn=yt(Me,"div","");fe.setAttribute("aria-live","polite");const Xe=yt(pt,"output","");Xe.hidden=!0;function re(W,G,j){const Lt=yt(dn,"button",G,j);return Lt.dataset.ruin=W,Lt}function Be(W){if(Vt=g?w.party[0]:L[W],D&&(D.visible=!1),mt=g?w.party[1]:u?L[1]:L.length>1?L[(W+1)%L.length]:null,mt&&!O.has(mt)){const G=Es(mt,N,null,e,ln(mt,x));G.scale.setScalar(2),O.set(mt,G)}if(D=O.get(mt),D&&(D.visible=!0),Wt=Ii(Vt||""),Xt&&Xt!==D&&(Xt.visible=!1),!O.has(Vt)){const G=Vt?Es(Vt,N,null,e,ln(Vt,x)):new Le;Vt||(N.add(G),e(G,y,1,0,1)),G.scale.setScalar(2),O.set(Vt,G)}Xt=O.get(Vt),Xt.visible=!0,Ut.textContent=(Vt?ge(Vt):E("萤火","Firefly"))+" · "+{ward:E("守护","Shield"),track:E("寻宝","Scout"),insight:E("解锁","Insight"),swift:E("疾行","Dash")}[Wt]+(L.length>1?" ↻":""),mt&&(Ut.textContent=ge(Vt)+" × "+ge(mt)+" ↻"),Ut.disabled=!u&&L.length<2,u&&(Ut.textContent=ge("织夜")+" ✦ "+Di(T)+"/5"),(Wt==="track"||Si()||g&&w.party.some(G=>Ii(G)==="track"))&&(ut=!0),Q==="boss"&&Wt!=="ward"&&(st=!1),Fe(),he()}function Fe(){Jt.fillStyle="#071533e6",Jt.fillRect(0,0,264,264),Jt.strokeStyle="#a1bde2",Jt.lineWidth=4;for(const[G,j,Lt,Nt]of lt)Jt.beginPath(),Jt.moveTo(132+10*(G-(Lt>Nt?2:0)),132+10*(j-(Lt<Nt?2:0))),Jt.lineTo(132+10*(G+(Lt>Nt?2:0)),132+10*(j+(Lt<Nt?2:0))),Jt.stroke();Jt.lineWidth=3,Jt.strokeStyle="#91ffe7",Jt.beginPath(),Jt.moveTo(132+At.x*10,132+At.z*10);for(const G of Yt)Jt.lineTo(132+G.x*10,132+G.z*10);Jt.stroke();function W(G,j,Lt){const Nt=Z(G);Jt.fillStyle=Lt,Jt.font="bold 28px system-ui",Jt.textAlign="center",Jt.fillText(j,132+Nt.x*10,142+Nt.z*10)}S.locks.forEach((G,j)=>W(G,w.lit.includes(j)?"✓":String(j+1),"#ffdd87")),W(S.guardian,"♛","#ff97ca"),(ut||w.chest)&&W(S.secret,"◆","#9bfdea"),Jt.save(),Jt.translate(132+At.x*10,132+At.z*10),Jt.rotate(-Rt),Jt.fillStyle="white",Jt.beginPath(),Jt.moveTo(0,-12),Jt.lineTo(-9,10),Jt.lineTo(9,10),Jt.fill(),Jt.restore()}const nn=W=>{Q||H||(Yt=[Z(dt(At)),...S.path(dt(At),W).map(Z)],he(),Fe())};te.onclick=W=>{const G=te.getBoundingClientRect(),j=Lt=>Math.max(0,Math.min(5,Math.floor((Lt*26.4-1.2)/4)));nn(j((W.clientX-G.left)/G.width)+6*j((W.clientY-G.top)/G.height))};function ze(W){const G=en(j=>g?Zu(j,w,W):u?th(j,l,W):zu(j,m.week,W,Date.now(),l));return G?(g&&!w.picked&&(v.battles=ga(G.run).battles),T=G,I=nr(G),w=g?G.run:u?G.saga.night.rooms[l]:pa(G,m.week,l),h(880),Fe(),!0):(he(E("请重新进岛，检查存档或活动时间。","Re-enter and check storage or the week.")),!1)}const un=d.signs;function ci(W){return performance.now()<ot&&B.includes(W)}let fi=0,Un=!1;function Si(){return Vt==="织夜"||mt==="织夜"}function Gi(){var W;Q="boss",Ct=0,fi=Number(Si())*((Di(T)>=4?2:1)+ +!!((W=T.saga)!=null&&W.ascended))+(g?w.skills[2]+Number(w.party.some(G=>Ii(G)==="insight")):0),g&&gs(w)[3]&&(fi*=2),g&&(S.strikes=v.battles[bt].map(G=>G[0])),st=g?w.shield:u?+(Di(T)>=2)+ +(w.choice==="guard"):Wt==="ward"||performance.now()<ot||Si()&&Di(T)>=2,o(),Yt=[],he()}function he(W=""){var Qt;if(dn.replaceChildren(),Me.scrollTop=0,_t.visible=!w.chest&&(ut||A===S.secret),vt.visible=!w.won,tt.forEach((Ot,$t)=>{g&&(Ft[$t].visible=!w.defeated.includes($t)),Ot.visible=!w.lit.includes($t)&&(!g||!Ft[$t].visible)}),Ut.disabled=!g&&!u&&L.length<2||Q==="boss",Me.classList.toggle("expanded",!!Q),H){se.textContent=E("新一周已开启","A new week begins"),fe.textContent=E("回馆后重新登岛。","Exit and re-enter.");return}const G=I.filter(Boolean).length;kt.disabled=Q==="boss",kt.textContent=E("主线 ","Saga ")+G+"/4";const j=T.saga||{};function Lt(){Un=!1,Q="choice",he()}const Nt=Di(T),It=u?nh[w.event]:null;u&&(Ut.textContent=ge("织夜")+" ✦ "+Nt+"/5"),u&&(kt.textContent=E("夜巡 ","NG+ ")+Nt+"/5"),g&&(kt.textContent="∞ "+w.floor+" · ♥"+w.hp+" ♢"+w.shield,Ut.textContent=w.party.map(Ot=>ge(Ot)).join(" × "),Q!=="party"&&(Q=w.hp?w.won?"cleared":w.picked?Q:"draft":"lost"),Me.classList.toggle("expanded",!!Q));function Gt(){j.reward&&re("tower",E("∞ 无尽梦境","∞ Endless"),()=>Dt("tower")),_f(j)&&re("dawn",E("✦ 真结局","✦ True ending"),()=>{if(!j.dawn){const Ot=en(eh);if(!Ot)return he(E("请重新进岛","Please re-enter"));T=Ot}Q="dawn",he()}),j.reward&&re("night",E("二周目 · 织夜","NG+ · Nightweaver")+" "+Nt+"/5",()=>{if(!j.night){const Ot=en($u);if(!Ot)return he(E("请重新进岛","Please re-enter"));T=Ot}f(Math.min(Nt,4),!0)})}if((Q==="vault"||Q==="shop")&&ht(),Et&&(Et.visible=Q==="vault"||Q==="shop"),["talents","fortune","vault","shop","tower","stats","draft","party","lost","cleared"].includes(Q))Ju({title:se,hint:fe,button:re,mode:Q,archive:T,roster:L,selected:k,go:Dt,swap:f,save:ze,r:w,plan:v});else if(Q==="dawn")se.textContent=E("真结局 · 天亮以后","True ending · After sunrise"),fe.textContent=E("四条时间线在海边相遇。你认出一直替自己守夜的，是每一个不肯忘记伙伴的你。织夜吹熄星灯，第一次陪你看见了日出。获得传说家具「晨曦之心」。","Four timelines meet on the shore. The keeper in each was you, refusing to forget a friend. Nightweaver blows out the lamp. For the first time you share a sunrise. Legendary dawn heart unlocked.");else if(u&&Q==="saga")se.textContent=E("织夜 · 夜巡","Nightweaver · Night watch")+" "+Nt+"/5",fe.textContent=E("依次攻克五岛，手动解开机关。织夜能追踪暗箱，每战可预知一次。胜两岛增加护盾，四岛可预知两次，五岛获得传说织星仪。","Clear five islands in order. Solve seals by hand. Nightweaver tracks caches and reveals one move per duel. Win twice for a shield, four times for two reveals and five for the legendary star loom."),re("normal",E("返回一周目","Normal mode"),()=>f(0,!1)),re("resume",E("继续夜巡","Continue NG+"),()=>f(Math.min(Nt,4),!0));else if(Q==="event"){se.textContent=E(It[0],It[1]),fe.textContent=E(It[2],It[3]);for(const[Ot,$t]of[["listen",E("倾听 · 秘闻","Listen · Lore")],["guard",E("封印 · 护盾","Seal · Shield")]])re(Ot,$t,()=>{ze(Ot)&&(Q="echo",he())})}else if(Q==="echo")se.textContent=E(It[0],It[1]),fe.textContent=w.choice==="listen"?E(It[4],It[5]):E("织夜将回声织成一层护盾。","Nightweaver turns the echo into a shield."),re("fight",E("开始挑战","Begin duel"),Gi);else if(Q==="saga")Gt(),se.textContent=E("消失的第五岛","The lost fifth island")+" · "+G+"/4",fe.textContent=G===4?E("四枚信物拼成星门。去永夜星环唤醒织夜。","Four seals form a gate. Wake Nightweaver in Midnight Halo."):E("四岛曾共守一场梦。战胜各岛守护者，找回四枚永久信物。","Four islands shared one dream. Defeat their guardians to recover four permanent seals."),da.forEach(([Ot,$t,Ht,jt],de)=>{re("chapter"+de,(I[de]?"✦ ":"◇ ")+E(...ds[de].name)+" · "+E(Ot,$t),()=>{I[de]?fe.textContent=E(Ht,jt):l!==de?f(de):(Q="",he())})}),G===4&&l!==4&&re("portal",E("进入永夜星环","Enter Midnight Halo"),()=>f(4)),j.victory&&re("replay",E("重选结局","Revisit ending")+" "+(((Qt=j.endings)==null?void 0:Qt.length)||0)+"/4",Lt);else if(Q==="choice"){const Ot=Un?0:[Vt,mt].filter(Boolean).reduce(($t,Ht)=>{var jt,de;return $t+ln(Ht,x).score+(((de=(jt=T.life)==null?void 0:jt.thanks)==null?void 0:de[Ht])||0)},0);se.textContent=E("织夜 · 谁来守梦？","Nightweaver · Who will watch?"),fe.textContent=W||E("队伍羁绊 "+Ot+" · 一起经历梦境或完成心愿，满 5 点伙伴就会参与抉择。","Party bond "+Ot+" · Share dreams or grant wishes. At 5 points your friends join the decision."),!Un&&Ot>=5&&re("solo",E("独自决定","Decide alone"),()=>{Un=!0,he()}),[E("接过星灯","Take the lamp"),E("放归旧梦","Free the dreams")].forEach(($t,Ht)=>re("path"+Ht,$t,()=>{const jt=en(de=>Fu(de,Ht,Ot));if(!jt)return he(E("存档失败，请重试","Could not save. Retry."));T=jt,Q="ending",h(1175),he()}))}else if(Q==="ending"){const[Ot,$t,Ht,jt]=Uu[j.last];se.textContent=E(Ot,$t)+" · "+j.endings.length+"/4",fe.textContent=E(Ht,jt)+E(" 首通：传说伙伴织夜、300 月币。每个新结局赠 10 星砂。"," First clear: legendary Nightweaver and 300 coins. Each new ending grants 10 dust."),Gt(),re("replay",E("重选结局","Revisit ending"),Lt)}else if(Q==="lock"&&((v==null?void 0:v.locks[U])??l)){const Ot=ft[U],[$t,Ht,jt]=Ot.view();se.textContent=$t,fe.textContent=Ht,jt.forEach((de,Se)=>re("lamp"+Se,de,()=>{h(380+Se*50),Ot.press(Se)&&ze(U)&&(Q=""),he()})),!g&&!u&&(Wt==="insight"||ci("insight"))&&re("solve",E("星灵解锁","Unlock"),()=>{ze(U)&&(Q="",he())})}else if(Q==="lock")se.textContent=E("共鸣机关 · ","Resonance · ")+q[U].toString(2).padStart(4,"0").split("").reverse().map(Ot=>Ot==="1"?"●":"○").join(" "),fe.textContent=E("点击会翻转自身和相邻灯。让四盏灯全亮。","Flip a lamp and its neighbors. Light all four."),Bu.forEach((Ot,$t)=>re("lamp"+$t,String($t+1),()=>{q[U]^=Ot,h(430+$t*85),q[U]===15&&ze(U)?(Q="",he(E("机关解开了！","Seal released!"))):he()})),!g&&!u&&(Wt==="insight"||ci("insight"))&&re("solve",E("星灵解锁","Unlock"),()=>{ze(U)&&(Q="",he())});else if(Q==="boss"){se.textContent=(g&&bt===F?E("精英 ","Elite "):g&&bt===2&&R>=0?E("传说 ","Legend "):"")+(g?E(...bt===2?R>=0?Gu[R]:ds[v.boss].boss:Yu[v.enemies[bt]]):E(...d.boss))+" · "+(Ct+1)+"/"+S.strikes.length+"　"+un[S.strikes[Ct]]+(st?" ♡":"");const Ot=[E("☀ 克 ☾，☾ 克 ✦，✦ 克 ☀","☀ beats ☾, ☾ beats ✦, ✦ beats ☀"),E("模仿水母的潮汐符号。","Match the medusa’s sign."),E("跟随下一季：♧ → ✿ → ☀ → ♧","Next season: ♧ → ✿ → ☀ → ♧"),Ct%2?E("退一格：❄ ← ♢ ← ✦ ← ❄","Step back in ❄ → ♢ → ✦ → ❄"):E("镜像：选择相同符号。","Mirror the same sign.")];fe.textContent=(W||"")+" "+(l===4?[Ot[0],E("选择相同符号","Match the sign"),E("下一符号：☀ → ☾ → ✦ → ☀","Next: ☀ → ☾ → ✦ → ☀")][Ct%3]:Ot[l]);const $t=g?v.battles[bt][Ct][1]:ju(w,Ct),Ht=u||g?(S.strikes[Ct]+$t)%3:e_(l,S.strikes[Ct],Ct);if(u||g){const jt=[E("同符号","Match"),E("向右一格","Next"),E("向左一格","Previous")];fe.textContent=(W||"")+" "+jt[$t]+" · "+un.join(" → ")+" → "+un[0]}g&&bt===2&&R>=0&&Ct>=S.strikes.length-6&&(fe.textContent=E("终焉阶段 · ","Final phase · ")+fe.textContent),un.forEach((jt,de)=>re("counter"+de,jt,()=>{if(de===Ht){if(Ct===S.strikes.length-1){if(g&&bt!==2){ze("mob"+bt)&&Dt("lock");return}ze("won")&&(Q="story",he());return}Ct++,h(650),he()}else if(g){const Se=w.shield;ze("hit")&&(st=w.shield,he(Se?E("护盾抵挡","Blocked"):E("失去一心","Lost a heart")))}else st?(st=Number(st)-1,he(E("伙伴替你挡住了反击！","Your friend blocked the strike!"))):(Ct=0,he(E("重新挑战。","Retry.")))})),(Si()||g)&&fi&&re("reveal",E("预知","Foresight")+" ×"+fi,()=>{fi--,he(E("选 ","Pick ")+un[Ht]+" · ")})}else if(Q==="story"&&u)se.textContent=E("夜巡胜利","Night watch")+" · "+Nt+"/5",fe.textContent=E("获得 100 月币。","100 coins earned. ")+(w.choice==="listen"||w.chest?E(It[4],It[5]):E("开启暗箱可找回秘闻。","Open the cache for lost lore."))+(l===4?E(" 传说织星仪已送到家园。"," Legendary star loom delivered."):Nt===2?E(" 织夜领悟星盾。"," Star shield unlocked."):Nt===4?E(" 预知次数升至两次。"," Two reveals unlocked."):""),l<4?re("advance",E("下一岛","Next island"),()=>f(l+1)):re("normal",E("返回一周目","Normal mode"),()=>f(0,!1));else if(Q==="story")if(se.textContent=E("守护者的誓言","The keeper’s oath"),fe.textContent=(w.chest?E(...d.story)+" ✦ "+E(...Hn["totem"+l]):E("「我在等一把钥匙。」去迷宫尽头的岔路找隐藏宝箱。","“I await a key.” Search a dead end for a hidden chest."))+E(" 已获守望星冠和 60 月币。"," Keeper crown and 60 coins earned."),l===4)re("decide",E("决定织夜的命运","Decide their fate"),Lt);else{const[Ot,$t,Ht,jt]=da[l];se.textContent="✦ "+E(Ot,$t)+" · "+G+"/4",fe.textContent=E(Ht,jt)+" "+fe.textContent,re("next",G===4?E("进入永夜星环","Enter Midnight Halo"):E("下一枚信物","Next seal"),()=>f(G===4?4:I.indexOf(!1)))}else{const Ot=S.locks.indexOf(A),$t=S.locks.find((Ht,jt)=>!w.lit.includes(jt))??S.guardian;se.textContent=E(...d.name)+" · "+E("机关 ","Seals ")+w.lit.length+"/2",fe.textContent=W||(Yt.length?E("正在寻路，移动可中断","Following trail. Move to stop."):E("拖动环顾，点地图行走。","Drag to look. Tap map to walk.")),g&&A===S.secret&&w.chest&&re("vault",E("进入隐室","Hidden vault"),()=>Dt("vault")),A===S.secret&&!w.chest?re("cache",E("开启暗箱","Open cache"),()=>{if(ze("chest")){if(g){Dt("vault");return}Q=w.won?"story":"",he(g?E("生命 +1 · 星砂 +5","Heart +1 · Dust +5"):u?E("星砂 ×15","15 dust"):E("古钥匙、星砂 ×5 和秘钥座！","Key, 5 dust and a key shrine!"))}}):Ot>=0&&!w.lit.includes(Ot)?re("lock",g&&!w.defeated.includes(Ot)?E("击退梦魇","Battle"):E("解机关","Puzzle"),()=>{if(U=Ot,g&&!w.defeated.includes(Ot)){bt=Ot,Gi();return}Q="lock",o(),Yt=[],he()}):A===S.guardian&&w.lit.length===2&&!w.won?re("duel",E("挑战守护者","Challenge"),()=>{bt=2,u&&!w.choice?(Q="event",o(),Yt=[],he()):Gi()}):w.won?re("story",E("重读誓言","Story"),()=>{Q="story",he()}):re("guide",$t===S.guardian?E("去守护者","Guardian"):E("去机关","Find seal"),()=>nn($t)),!w.chest&&A!==S.secret&&re("seek",E("寻宝","Treasure"),()=>{if(g||ut||Si()||Wt==="track"||ci("track"))nn(S.secret);else{const Ht=Z(S.secret),jt=(Ht.z<0?E("北","north"):E("南","south"))+(Ht.x<0?E("西","west"):E("东","east"));fe.textContent=E("暗箱藏在"+(Ht.x<0?"西":"东")+(Ht.z<0?"北":"南")+"方的岔路尽头。","Search the "+jt+" dead ends.")}})}if(g&&!Q&&re("shop",E("商店","Shop")+" "+(w.shards??3),()=>Dt("shop")),g&&Q==="lock"&&w.skills[4]&&re("key",E("星钥","Key")+" ×"+w.skills[4],()=>{ze("skip"+U)&&Dt("")}),!g&&!u&&mt&&!w.won&&!Q&&!H){const Ot=[Wt,Ii(mt)],$t=Ot.includes("track")?E("双星寻宝","Twin trail"):Ot.includes("insight")?E("共鸣解锁","Twin key"):E("星盾疾行","Star rush"),Ht=re("combo",$t,()=>{B.splice(0,2,...Ot),ot=performance.now()+15e3,Ot.includes("track")&&(ut=!0),h(1046),Fe(),he(E("合击 15 秒，疾行和护盾","15s dash + shield")+(Ot.includes("insight")?E("、解锁"," + unlock"):""))});Ht.disabled=performance.now()<ot}Q&&!["draft","lost","cleared"].includes(Q)&&re("close","×",()=>{Q="",he()})}A=fs,Be(0);const mr=(W,G)=>!lt.some(([j,Lt,Nt,It])=>Math.abs(W-j)<Nt&&Math.abs(G-Lt)<It),yi=new $;let gr=0,Ls=0;return{start(){},finish(){},tap(){},move(W,G,j){Q||(Rt-=G*.006,ie=vs.clamp(ie+j*.005,.25,1.18))},frame(W){const G=Math.max(0,Math.min(.075,(W-Zt)/1e3));if(Zt=W,W>X&&(X=W+1500,!g&&!u&&!H&&ms().week!==m.week&&(H=!0,Q="",Yt=[],he())),Q&&innerWidth<900&&W-Ls<50)return;if(Ls=W,!Q&&!H){const Nt=r.x+Number(s.has("KeyD"))-Number(s.has("KeyA")),It=r.y+Number(s.has("KeyS"))-Number(s.has("KeyW"));Rt+=G*2*(Number(s.has("ArrowLeft"))-Number(s.has("ArrowRight")));const Gt=W<ot?10:Wt==="swift"||V?7:4.6;if(Nt||It)Yt=[],yi.set(Nt*Math.cos(Rt)+It*Math.sin(Rt),0,It*Math.cos(Rt)-Nt*Math.sin(Rt)).clampLength(0,1).multiplyScalar(G*Gt),mr(At.x+yi.x,At.z)&&(At.x+=yi.x),mr(At.x,At.z+yi.z)&&(At.z+=yi.z);else if(Yt.length){const Qt=Yt[0],Ot=At.distanceTo(Qt);At.lerp(Qt,p||Ot<.04?1:Math.min(1,G*Gt/Ot)),At.distanceTo(Qt)<.03&&(Yt.shift(),Yt.length||he())}dt(At)!==A&&(A=dt(At),he())}if(wt.position.copy(At),Xt.position.set(At.x+.52*Math.cos(Rt),.94+(p?0:.13*Math.sin(W*.003)),At.z-.52*Math.sin(Rt)),Xt.rotation.y=Rt,D&&(D.position.set(At.x-.56*Math.cos(Rt),.88+(p?0:.1*Math.cos(W*.004)),At.z+.56*Math.sin(Rt)),D.rotation.y=Rt),nt.visible=W<ot,p||(nt.rotation.y=W*.004),Xe.hidden=!nt.visible,nt.visible){const Nt="✦ "+Math.ceil((ot-W)/1e3)+"s";Xe.textContent!==Nt&&(Xe.textContent=Nt)}nt.position.copy(At),ot&&W>=ot&&(ot=0,he()),vt.rotation.y=Math.atan2(At.x-vt.position.x,At.z-vt.position.z);const j=innerHeight>innerWidth?8.2:7.5,Lt=Math.cos(ie)*j;if(z.aspect!==innerWidth/innerHeight&&(z.aspect=innerWidth/innerHeight,z.updateProjectionMatrix()),z.position.set(At.x+Lt*Math.sin(Rt),1.15+Math.sin(ie)*j,At.z+Lt*Math.cos(Rt)),Et!=null&&Et.visible)z.position.set(80,3.1,z.aspect<1?6.8:5.3),z.lookAt(80,z.aspect<1?1.5:.65,0);else if(["boss","event","echo"].includes(Q)){const Nt=g&&bt!==2?Ft[bt]:vt,{x:It,z:Gt}=Nt.position,Qt=Math.atan2(-It,-Gt);Nt.rotation.y=Qt;const Ot=R>=0&&bt===2?z.aspect<1?9:6:z.aspect<1?6.8:4.6;z.position.set(It+Math.sin(Qt)*Ot,4.5,Gt+Math.cos(Qt)*Ot),z.lookAt(It,z.aspect<1?1.35:.55,Gt)}else z.lookAt(At.x,.62,At.z);p||(Tt.rotation.y=W*7e-5),p||(P.rotation.y=W*25e-6,vt.position.y=.2*Math.sin(W*.002),tt.forEach(Nt=>Nt.rotation.y=W*.001)),!Q&&W-gr>(innerWidth<900?110:75)&&(Fe(),gr=W),t.render(N,z)},dispose(){i.classList.remove("islandWalk","inRuins"),pt.remove(),N.traverse(W=>{var G,j;W.isInstancedMesh&&W.dispose(),(G=W.geometry)==null||G.dispose(),(j=W.material)==null||j.dispose()})}}}function r_({room:i,chart:t,renderer:e,glow:n,sparks:s,keys:r,exit:o,still:a,ping:c}){const l=ms(),f=ll[l.season],u=f[6],p=["☾","✦","◇","☀"];let h=yo(vn(),l.week);const g=ps(),v=ur(g)[0]||Object.keys(g.friends).find(wt=>ln(wt,g).unlocked),m=v?ge(v):E("引路萤火","Firefly"),d=new hr,_=new Nl(-7,7,7,-7,.1,80);_.position.set(0,15,13),_.lookAt(0,0,0);const b=new Le;d.add(b,new pr(16772863,5461126,2.1));const M=new ws(16772305,2.2);M.position.set(-6,10,4),d.add(M);const y=s(d,360,10,6,u,.18),S=[E("从左往右 ","Left to right "),E("从右往左 ","Right to left "),E("先两端后中间 ","Outer pair first "),E("先中间后两端 ","Inner pair first ")],x=[[0,1,2,3],[3,2,1,0],[0,3,1,2],[1,2,0,3]][l.pattern],T=[];x.forEach((wt,ct)=>T[wt]=l.order[ct]);function I(wt,ct,Tt,O,Vt,Xt=!1){const Wt=new le(wt,Xt?new Ae({color:ct}):new fn({color:ct,flatShading:!0}));return b.add(Wt),Wt.position.set(Tt,O,Vt),Wt}const w=(wt,ct,Tt,O,Vt,Xt)=>I(new De(wt,wt*.91,ct,12),Xt,Tt,O,Vt);w(5.35,1.4,0,-.96,0,3421273);const L=w(5.2,.36,0,-.33,0,f[7]);w(5.12,.04,0,-.54,0,u);for(let wt=0;wt<3;wt++){const ct=I(new we(5.6+wt*.55,.016,4,72),wt===0?u:5462158,0,-1.15,0,!0);ct.rotation.x=Math.PI/2}for(let wt=0;wt<26;wt++){const ct=wt*2.4+l.angle,Tt=4.7+wt%4*.12,O=Tt*Math.sin(ct),Vt=Tt*Math.cos(ct);wt%4===0?(w(.08,.7,O,.18,Vt,5519705),I(l.season===0?new yn(.5,1.35,6):new li(.49,0),u,O,.83,Vt)):I(new me(.16+wt%3*.06),wt%3?f[7]:u,O,.04,Vt).scale.y=1+wt%4*.5}const F=v?Es(v,d,null,n,ln(v,g)):new Le;v||(d.add(F),n(F,16768902,1,0,1)),F.scale.setScalar(2.3),F.position.set(0,.8,1.35);const R=new Le;d.add(R);const V=new le(new Ge(.19,14,10),new Ae({color:16772546}));R.add(V),n(R,16760156,1.4,0,.94),R.position.set(0,.34,1.5);const k=document.createElement("div");k.id="voyage",i.append(k);const N=(wt,ct,Tt,O)=>{const Vt=document.createElement(ct);return Vt.textContent=Tt,O&&(Vt.onclick=O),wt.append(Vt),Vt},z=N(k,"div","");z.className="vTop",N(z,"strong",E(f[0],f[1])+" · "+E("至 ","Until ")+l.end),N(z,"button",E("迷宫","Maze"),t),N(z,"button",E("回馆","Exit"),o);const Y=N(k,"div","");Y.className="vInfo";const P=N(Y,"strong",""),Z=N(Y,"div","");Z.setAttribute("aria-live","polite");const dt=N(Y,"div",""),Mt=N(dt,"button",m+" · "+E("引路","Guide"),Et),St=N(dt,"button","",()=>{const wt=[4,5,6].find(ct=>!h.petals.includes(ct));wt&&vt(wt)}),at=new Map;I(new tn(1.25,.67,.85),12086321,0,.2,0);const it=I(new tn(1.32,.18,.93),16767618,0,.61,0,!0);for(const wt of[-.46,.46])I(new tn(.11,.86,.98),16761187,wt,.28,0);I(new tn(.28,.31,.15),16765569,0,.35,.44,!0),I(new me(.113),u,0,.35,.55,!0);for(let wt=0;wt<2;wt++){const ct=I(new we(1.16+wt*.22,.022,4,48),u,0,-.11,0,!0);ct.rotation.x=Math.PI/2}const Pt=[];let et=null,lt=null,J=0,xt=performance.now(),K=0,tt=!1;function _t(wt,ct,Tt,O){const Vt=new $(ct,.34,Tt),Xt=N(k,"button",O,()=>vt(wt));Xt.className="vMark",Xt.dataset.rune=wt;const Wt=I(new me(wt<4?.43:.24),wt<4?16768420:u,ct,.52,Tt,!0);n(Wt,u,1.5,0,.65),at.set(wt,{pos:Vt,b:Xt,stone:Wt})}for(let wt=0;wt<4;wt++){const ct=wt*Math.PI/2+l.angle,Tt=3.4*Math.cos(ct),O=3.4*Math.sin(ct);w(.76,.4,Tt,.02,O,4340325),w(.64,.07,Tt,.25,O,u),_t(l.layout[wt],Tt,O,p[l.layout[wt]]);const Vt=I(new tn(1.65,.04,.085),u,Tt*.58,-.085,O*.58,!0);Vt.rotation.y=-ct,Pt[l.layout[wt]]=Vt;for(const Xt of[-.32,.32]){const Wt=I(new tn(.32,.055,.28),9999799,Tt*.58+Xt*Math.cos(ct),-.09,O*.58+Xt*Math.sin(ct));Wt.rotation.y=-ct}}for(let wt=0;wt<3;wt++){const ct=(wt+l.week%4+.5)*Math.PI/2+l.angle;_t(wt+4,3.35*Math.cos(ct),3.35*Math.sin(ct),f[8])}_t("chest",0,0,"✧");function vt(wt){tt||(h.chest&&wt<4&&J&&(J=0,ht()),lt=wt,et=at.get(wt).pos.clone())}function Et(){if(!tt){if(h.chest&&h.echo<5){J=performance.now()+4e3,ht();return}h.chest||vt(h.lit===4?"chest":l.order[h.lit])}}function ht(wt=""){const ct=h.chest&&h.echo<5;L.material.color.setHex(ct?5320819:f[7]),y.material.color.setHex(ct?16761087:u),d.background=new ne(ct?2298946:664647);for(const[O,{b:Vt,stone:Xt}]of at){Vt.hidden=O==="chest"?h.lit!==4||h.chest:O>=4?h.petals.includes(O):h.echo===5,Xt.visible=!Vt.hidden&&O!=="chest";const Wt=typeof O=="number"&&O<4&&!h.chest&&l.order.slice(0,h.lit).includes(O);O<4&&Pt[O].material.color.setHex((ct?l.echo.slice(0,h.echo).includes(O):Wt||h.chest)?16771729:3222614),Vt.classList.toggle("lit",Wt),Vt.disabled=Wt||tt}it.rotation.x=h.chest?-1:0,it.position.y=h.chest?.93:.61,Mt.hidden=h.echo===5,Mt.textContent=ct?E("重看星序","Reveal code"):m+" · "+E("引路","Guide"),St.textContent=f[8]+" "+h.petals.length+"/3 · "+ge(f[2]),St.disabled=h.petals.length===3;const Tt=ct?l.echo:T;P.textContent=h.echo===5?E("秘境通过 · ","Vault cleared · ")+E(f[4],f[5]):ct?E("回声秘境 ","Echo vault ")+h.echo+"/5　"+Tt.map((O,Vt)=>J>performance.now()||Vt<h.echo?p[O]:"·").join(" "):h.lit===4?E("✧ 打开中央宝箱","✧ Open the chest"):S[l.pattern]+Tt.map(O=>p[O]).join(" "),Z.textContent=wt||(ct?E("记住星序后依次点亮，解锁限定外观。","Repeat the code to unlock a look."):h.echo===5?E("在伙伴收藏册换装。","Equip in Collections → Friends."):E("按线索点石碑，收集三枚季节印记。","Tap runes in order. Gather 3 seasonal seals."))}function Ft(wt){const ct=en(O=>Ou(O,l.week,wt));if(!ct){ht(E("进度已变化，请返回重进或检查存储。","Reopen the island or check storage."));return}h=ct.voyage;let Tt="";wt==="chest"?(J=performance.now()+4800,Tt="✦ "+E(...Hn["beacon"+l.season])+E(" +20 月币 · 记住星序！"," +20 coins · Memorize!")):wt>=4?Tt=h.petals.length===3?ge(f[2])+E(" 已入住！ +3 星砂"," joined! +3 dust"):E("季节印记 +1","Seasonal seal +1"):h.echo===5?Tt=E("外观已解锁 · 35 月币","Look unlocked · 35 coins"):(h.chest?h.echo:h.lit)===0&&(Tt=E("顺序不对，重新开始。","Wrong rune. Start again.")),c(Tt?520:760),ht(Tt)}function bt(){const wt=innerWidth>innerHeight*1.4,ct=Math.min(innerWidth*(wt?.6:.96),innerHeight-(wt?40:212)),Tt=Math.max(7,ct/10.7),O=wt?innerWidth*.32:innerWidth*.5,Vt=wt?innerHeight*.52:(innerHeight-60)*.5;_.left=-O/Tt,_.right=(innerWidth-O)/Tt,_.top=Vt/Tt,_.bottom=-(innerHeight-Vt)/Tt,_.updateProjectionMatrix(),_.updateMatrixWorld();for(const{pos:Xt,b:Wt}of at.values()){const Rt=Xt.clone().project(_);Wt.style.left=(Rt.x+1)*50+"%",Wt.style.top=(1-Rt.y)*50+"%"}}bt(),h.chest&&h.echo<5&&(J=performance.now()+4e3),ht(),window.addEventListener("resize",bt);const Dt=new Fl,At=new Rn(new $(0,1,0),-.34);return{start(){},move(){},finish(){},tap(wt){Dt.setFromCamera(new qt(wt.clientX/innerWidth*2-1,1-wt.clientY/innerHeight*2),_);const ct=Dt.ray.intersectPlane(At,new $);ct&&Math.hypot(ct.x,ct.z)<5&&(lt=null,et=ct)},frame(wt){const ct=Math.max(0,Math.min(.08,(wt-xt)/1e3));xt=wt,wt>K&&(K=wt+1500,!tt&&ms().week!==l.week&&(tt=!0,J=0,et=null,ht(E("新岛已开放，请回馆重新出发。","A new island awaits. Exit and re-enter.")),Mt.disabled=St.disabled=!0)),J&&wt>=J&&(J=0,h.echo<5&&ht());const Tt=Number(r.has("KeyD"))-Number(r.has("KeyA")),O=Number(r.has("KeyS"))-Number(r.has("KeyW"));if((Tt||O)&&(et=null,R.position.x+=Tt*ct*4,R.position.z+=O*ct*4,R.position.clampLength(0,5),R.position.y=.34),et){const Vt=R.position.distanceTo(et);R.position.lerp(et,a||Vt<.04?1:Math.min(1,ct*7/Vt)),R.position.distanceTo(et)<.04&&(et=null,lt!==null&&Ft(lt),lt=null)}if(F.position.lerp(R.position.clone().add(new $(.58,.53+Math.sin(a?0:wt*.003)*.11,.3)),a?1:.13),!a){y.rotation.y+=ct*.03;for(const{stone:Vt}of at.values())Vt.rotation.y+=ct}e.render(d,_)},dispose(){window.removeEventListener("resize",bt),k.remove(),d.traverse(wt=>{var ct,Tt;(ct=wt.geometry)==null||ct.dispose(),(Tt=wt.material)==null||Tt.dispose()})}}}const gu=[["#48dbff","潮汐来信","海浪","Waves"],["#63f6bc","林间秘语","森林","Forest"],["#c4a1ff","失重漫游","飞翔","Flight"],["#909cff","午夜迷宫","迷路","Getting lost"],["#ff9dbb","旧日放映厅","家人","Family"],["#ffcc72","奇遇手记","沙漠","Desert"],["#ffa7d0","樱雨回廊","樱花","Cherry blossoms"],["#a3eaff","雪灯夜话","雪村","Snow village"],["#64dcff","守灯人的海","灯塔","Lighthouse"],["#ff995f","风的信笺","风车","Windmill"]],Mo=["tank","clock","spring","summer","fall","winter"],Hs={...ma,eclipse:["蚀月羽冠","Eclipse crest"],aegis:["守望星冠","Keeper crown"],plume0:["霜羽","Frost plume"],plume1:["花羽","Bloom plume"],plume2:["海羽","Tide plume"],plume3:["枫羽","Maple plume"],aqua:["潮光羽","Tide wings"],rose:["绯樱冠","Petal crown"],star:["星环斗篷","Orbit mantle"]};function o_(i){!i.id||i.id==="SKY"||en(t=>{const e=t.album??(t.album={}),n=e.seen??(e.seen=[]);return n.includes(i.id)?!1:(n.push(i.id),!0)})}function rl(i,t,e){var h,g;const n=i.album||{},s=Object.keys(e.friends).map(v=>ln(v,e)),r=new Set([...n.seen||[],...Object.keys(i.claims||{}).map(v=>v.split(".")[0]),...s.flatMap(v=>v.memories.map(m=>m.id)),...t.filter(v=>v.adventure).map(v=>v.id)]),o=i.plots[0].flatMap(v=>(v==null?void 0:v.room)||[]).filter(Boolean),a=Mo.filter(v=>{var m,d,_,b,M;return((m=i.life)==null?void 0:m.stock[v])>0||o.some(y=>y.id===v)||((d=i.keepsakes)==null?void 0:d.includes(v))||((b=(_=i.life)==null?void 0:_.festivals)==null?void 0:b.some(y=>y.startsWith(v)))||v==="clock"&&((M=i.week)==null?void 0:M.paid.includes(6))}),c=t.filter(v=>r.has(v.id)),l=new Set(c.map(v=>v.hue)),f=gu.filter(([v])=>l.has(v)).length,u=s.reduce((v,m)=>v+m.score,0),p=[["first","点灯人","Lamplighter","探索梦境","Explore dreams",c.length,1],["sea","逐浪者","Wave rider","探索不同主题","Explore themes",f,3,"aqua"],["week","月湾居民","Bay resident","领取七日成长奖励","Claim journey rewards",((h=i.week)==null?void 0:h.paid.length)||0,7,"orrery"],["friends","知心旅伴","Kindred soul","累计伙伴好感","Earn hearts",u,15,"rose"],["tales","藏星人","Star keeper","解锁小岛奇遇","Discover island tales",i.events.length,3,"tree"],["rare","寻宝家","Treasure hunter","集齐不同珍藏","Collect rare items",a.length,3,"star"],["worlds","梦境绘图师","Dream cartographer","探索不同主题","Explore themes",f,10],["evolve","星契导师","Spirit mentor","进化伙伴","Evolve spirits",s.filter(v=>v.form).length,3],["library","百梦馆长","Grand archivist","探索不同梦瓶","Explore bottles",c.length,100],["master","星灵守护者","Spirit guardian","培养大师伙伴","Master spirits",s.filter(v=>v.master).length,3],["seasons","四季拾光者","Season collector","集齐四季灯","Collect seasonal lamps",a.filter(v=>Mo.indexOf(v)>1).length,4],["month","守夜人","Night watch","累计签到","Check in",((g=i.week)==null?void 0:g.count)||0,30]];return{a:n,friends:s,visited:r,found:a,tasks:p,n:f}}function a_(i,t,e,n){const s=rl(i,t,e).tasks.find(a=>a[0]===n);if(!s||s[5]<s[6])return!1;const r=i.album??(i.album={}),o=r.paid??(r.paid=[]);return o.includes(n)?!1:(o.push(n),r.title=n,Hn[s[7]]&&(Ye(i,Date.now()),Re(i,s[7],1)),!0)}function l_(i,t,e){const n=(a,c,l,f)=>{const u=document.createElement(c);return u.textContent=l,f&&(u.onclick=f),a.append(u),u},s=n(i,"button","",o);s.id="albumOpen";function r(){try{const{a,tasks:c}=rl(vn(),t,ps()),l=c.find(u=>u[0]===a.title),f=c.filter(u=>{var p;return u[5]>=u[6]&&!((p=a.paid)!=null&&p.includes(u[0]))}).length;s.textContent=(l?"✧ "+E(l[1],l[2])+" · ":"")+E("成就与图鉴","Collections")+(f?"  ✦ "+f:"")}catch{s.hidden=!0}}r();function o(){const a=n(document.body,"dialog","");a.id="album",a.ariaLabel=E("成就与图鉴","Collections");const c=n(a,"div","");c.className="albumTop";const l=n(c,"strong","");n(c,"button","×",()=>a.close()).ariaLabel=E("关闭","Close");const f=n(a,"div","");f.className="albumTabs";const u=n(a,"small","");u.setAttribute("role","status");const p=n(a,"div","");p.className="albumGrid";let h=0;const g=[E("成就","Awards"),E("梦境","Dreams"),E("伙伴","Friends"),E("珍藏","Rare")].map((m,d)=>n(f,"button",m,()=>{h=d,v(),p.scrollTop=0}));function v(m=""){var R,V,k,N,z;const d=p.scrollTop,_=ps(),b=vn(),{tasks:M,visited:y,found:S,friends:x,a:T,n:I}=rl(b,t,_),w=T.paid||[],L=(Y,P)=>{const Z=n(p,"div","");return n(Z,"strong",Y),n(Z,"small",P),Z};function F(Y,P){const Z=en(Y);r(),v(Z?P:E("未保存，请重试","Could not save. Try again."))}if(g.forEach((Y,P)=>Y.setAttribute("aria-pressed",String(h===P))),p.replaceChildren(),l.textContent=[E("终身成就","Lifetime awards")+" · "+w.length+"/"+M.length,E("梦境图鉴","Dream atlas")+" · "+I+"/10",E("伙伴收藏册","Companions")+" · "+x.length,E("珍藏","Rare finds")+" · "+(S.length+(((R=b.beacons)==null?void 0:R.length)||0)+(((V=T.plumes)==null?void 0:V.length)||0)+(((k=b.visitors)==null?void 0:k.filter(Y=>Y!=="织夜").length)||0))+"/18"][h],u.textContent=m||[E("领奖后自动佩戴称号，可随时更换。","Claim a title to wear it. Switch anytime."),E("进入梦瓶点亮主题，试飞不计入。","Visit a personal dream to light its theme."),E("在梦里交谈结识伙伴。外观会随伙伴登岛、入梦。","Meet friends in dreams. Looks travel with them."),E("已获得的物品放置或出售后仍会留在图鉴。","Placed or sold items stay in your collection.")][h],h===0){const Y=P=>w.includes(P[0])?2:P[5]>=P[6]?0:1;for(const[P,Z,dt,Mt,St,at,it,Pt]of M.sort((et,lt)=>Y(et)-Y(lt))){const et=Hs[Pt]?E("外观 · ","Look · ")+E(...Hs[Pt]):Pt?E("家具 · ","Decor · ")+E(...Hn[Pt]):"",lt=L("✧ "+E(Z,dt),E(Mt,St)+"  "+Math.min(at,it)+"/"+it),J=n(lt,"progress","");J.max=it,J.value=at,et&&n(lt,"small",et);const xt=w.includes(P);if(xt||at>=it){const K=n(lt,"button",T.title===P?E("佩戴中","Wearing"):xt?E("佩戴","Wear"):E("领取","Claim"),()=>F(tt=>{var _t;return xt?(_t=tt.album)!=null&&_t.paid.includes(P)?(tt.album.title=P,!0):!1:a_(tt,t,_,P)},E("已佩戴 · ","Wearing · ")+E(Z,dt)+(Pt&&!xt?Hs[Pt]?E(" · 在伙伴页换装"," · Dress up in Friends"):E(" · 进屋摆放家具"," · Place inside a house"):"")));K.disabled=T.title===P,K.dataset.award=P}}}else if(h===1){const Y=new Map;t.forEach((P,Z)=>{Y.has(P.hue)||Y.set(P.hue,[]),Y.get(P.hue).push(Z)});for(const[P,Z,dt,Mt]of gu){const St=Y.get(P)||[],at=St.filter(Pt=>y.has(t[Pt].id)).length,it=L((at?"✦ ":"◇ ")+ge(Z),St.length?E("已探索 ","Visited ")+at+"/"+St.length:E("线索 · ","Hint · ")+E(dt,Mt));if(it.style.borderLeftColor=P,St.length){let Pt=St.find(J=>!y.has(t[J].id))??St[0];const et=()=>y.has(t[Pt].id)?E("重温","Replay"):E("探索","Explore");if(St.length>1){const J=n(it,"select","");J.ariaLabel=ge(Z);for(const xt of St){const K=t[xt];n(J,"option",(y.has(K.id)?"✦ ":"◇ ")+K.date+" · "+K.symbols).value=xt}J.value=Pt,J.onchange=()=>{Pt=Number(J.value),lt.textContent=et()}}else n(it,"small",t[Pt].date+" · "+t[Pt].symbols);const lt=n(it,"button",et(),()=>{a.close(),e(Pt)})}}}else if(h===2){const Y=M.filter(P=>w.includes(P[0])&&Hs[P[7]]).map(P=>P[7]);T.aegis&&Y.push("aegis"),T.eclipse&&Y.push("eclipse"),Y.push(...T.mantles||[]),Y.push(...(T.plumes||[]).map(P=>"plume"+P));for(const P of x){const Z=L(ge(P.id)+(ur(_).includes(P.id)?E(" · 在队"," · Team"):""),"♥ "+P.score+" · "+P.memories.length+E(" 场梦"," dreams")+" · "+ge(P.nature));if(n(Z,"small",P.form?ge(P.form.name):P.unlocked?E("已结契","Bonded"):E("2 场梦和 5 ♥ 后可组队","Team up at 2 dreams and 5 ♥")),Y.length)for(const dt of["",...Y]){const Mt=n(Z,"button",dt?E(...Hs[dt]):E("原貌","Original"),()=>F(St=>{var it;const at=(it=St.album).skins??(it.skins={});return at[P.id]=dt,!0},E("换装成功，下次见面生效","Equipped for your next meeting")));Mt.disabled=(((N=T.skins)==null?void 0:N[P.id])||"")===dt,Mt.dataset.skin=dt}}for(const P of["白狐狸","白鹿","猫头鹰","鲸鱼","兔子"])_.friends[P]||L("◇ "+ge(P),E("试着梦见它，再和它说说话。","Dream of this friend and say hello."))}else{ds.forEach((Y,P)=>{var dt;const Z=(dt=T.chapters)==null?void 0:dt.includes(P);L((Z?"✦ ":"◇ ")+E(...Y.name)+" · "+E(...Hn["totem"+P]),Z?E(...Y.story):E("同一周打开暗箱并击败守护者。","Open the cache and defeat the keeper in one week."))}),T.lore&&!((z=T.chapters)!=null&&z.length)&&L(E("✦ 守护者的誓言","✦ The keeper’s oath"),E("第一只迷路的伙伴把钥匙藏在岔路尽头，自己留下来为后来者点灯。","The first lost companion hid the key in a dead end and stayed to light the way.")),ll.forEach((Y,P)=>{var St,at,it;const Z=[(St=b.visitors)==null?void 0:St.includes(Y[2]),(at=b.beacons)==null?void 0:at.includes(P),(it=T.plumes)==null?void 0:it.includes(P)],dt=[ge(Y[2]),E(...Hn["beacon"+P]),E(Y[4],Y[5])],Mt=L(Y[8]+" "+E(Y[0],Y[1])+" · "+Z.filter(Boolean).length+"/3",E("每周探险 · 印记 / 宝箱 / 秘境","Weekly · Seals / Chest / Vault"));dt.forEach((Pt,et)=>n(Mt,"small",(Z[et]?"✦ ":"◇ ")+Pt))});for(const Y of Mo)L((S.includes(Y)?"✦ ":"◇ ")+Sn(Y),S.includes(Y)?E("已收藏","Collected"):Mo.indexOf(Y)<2?E("在小岛「生活」制作","Craft in Island Life"):E("在对应季节的活动中兑换","Redeem at the seasonal festival"))}p.scrollTop=d}v(),a.onclose=()=>a.remove(),a.showModal()}return r}const ol=[{wood:2},{dew:2},{dust:2},{wood:3,dew:2},{fish:2},{ore:3},{coin:30}],xu=[{coin:8},{wood:3},{dust:3},{dew:4},{coin:15},{wood:4,dust:2},{clock:1,coin:50}],kn=[["窗边的信","Window Letter","用建房礼包建一间小屋，再邀我入住吧。","Build a lodge with your kit and invite me in.","home"],["瓶中寻星","Starlight","点梦瓶进入自己的梦，跟着光收集一枚碎片。没有梦瓶就先记梦吧。","Enter your own bottle and follow the light to a fragment. Write a dream first if needed.","dream"],["月湾采集","Gather","在「生活」钓鱼或采矿，成功两次就好。","Catch fish or mine twice in Life.","gather"],["新岸线","New shores","攒齐 4 星木、2 月露、2 星砂，和我扩建小岛。","Gather 4 wood, 2 dew and 2 dust to grow our island.","expand"],["花间访客","Garden Visitor","种花浇水，花开后别急着收，留在岛上等我带来萤火虫。","Water a flower. Leave it in bloom and stay on the island until I visit.","plant"],["小小心愿","Make a wish","去「生活」看看伙伴的心愿，送出一份礼物。","Visit Wishes in Life and give a friend a gift.","wish"],["月湾合奏","Moon Bay Duet","在两场梦中与另一位伙伴攒够 5 ♥。放一件装饰，留在岛上等两位居民相聚。","Earn 5 ♥ with another friend across two dreams. Place decor and stay for two residents to meet.","decor"]];function er(i,t=Date.now()){var c;const e=i.week||{count:0,paid:[]},n=[0,1,2].map(l=>i.events.some(f=>f.which===l)),s=i.gathers||0,r=[n[0],Object.keys(i.claims||{}).some(l=>l.includes(".piece")),s>=2,!!i.level,n[1],Object.values(((c=i.life)==null?void 0:c.thanks)||{}).some(Boolean),n[2]],o=r.map((l,f)=>f<e.count&&l&&!e.paid.includes(f)),a=si(t).serial;return{w:e,today:a,can:e.last==null||a>e.last,done:r,ready:o,n:s}}function c_(i,t,e=Date.now()){const{w:n,today:s,can:r,ready:o}=er(i,e);let a;if(t===-1){if(!r)return;a=ol[n.count%7],n.count++,n.last=s}else{if(!Number.isInteger(t)||!o[t])return;n.paid.push(t),a=xu[t]}i.week=n,Ye(i,e);for(const[c,l]of Object.entries(a))Re(i,c,l);return a}const Zr=i=>Object.entries(i).map(([t,e])=>Sn(t)+" ×"+e).join(" · ");function _u(i,t){return!i.starter&&[0,4,5,6].includes(t)?E("先领一位伙伴，带它登岛吧。","Adopt a companion and visit the island together."):E(kn[t][2],kn[t][3])}function f_(i){var a;if(!((a=i.starter)!=null&&a.paid))return"";const{w:t,ready:e,can:n,done:s}=er(i),r=kn.findIndex((c,l)=>l<t.count&&!s[l]),o=e.some(Boolean)?E("礼物准备好啦，点领奖吧！","Your gift is ready. Tap Claim!"):r>=0?_u(i,r):n?E("今天的签到礼物还在等你！","Your check-in gift is waiting!"):"";return o?ge(i.starter.name)+" · "+o:""}function vu(i,t,e=()=>{}){const n=document.createElement("button");n.className="weekBtn",i.prepend(n);function s(r){var a;const o=er(r);if(n.textContent=o.can?E("✦ 签到","✦ Check in"):o.ready.some(Boolean)?E("✦ 领奖","✦ Claim"):E("七日成长","Journey"),i.tagName==="SECTION"&&((a=r.starter)!=null&&a.name)){const c=kn.findIndex((l,f)=>f<o.w.count&&!o.done[f]);n.textContent=ge(r.starter.name)+" · "+(!o.can&&!o.ready.some(Boolean)&&c>=0?E(kn[c][0],kn[c][1])+" ›":n.textContent)}}try{s(vn())}catch{n.hidden=!0}return n.onclick=()=>{const r=document.createElement("dialog");r.id="weekBook",r.setAttribute("aria-label",E("七日成长","Seven-day journey")),document.body.append(r);const o=setInterval(()=>{var l;r.open&&er(vn()).can&&((l=r.querySelector("#dailyCheck"))!=null&&l.disabled)&&c()},3e4);r.onclose=()=>{clearInterval(o),r.remove()};const a=(l,f,u,p)=>{const h=document.createElement(f);return h.textContent=u,l.append(h),p&&(h.onclick=p),h};function c(l=""){var x,T;const f=vn(),{w:u,can:p,done:h,ready:g,n:v}=er(f);s(f),r.replaceChildren(),r.scrollTop=0;const m=a(r,"header","");a(m,"strong",E("七日成长","Seven-day journey")+" · "+Math.min(7,u.count)+"/7"),a(m,"button","×",()=>r.close()).ariaLabel=E("关闭","Close"),a(r,"small",l||E("每天签到解锁一项，漏签不重置。每签到七次循环发奖。","Check in to unlock a step. Missed days won’t reset progress. Gifts repeat every 7 visits.")).setAttribute("role","status");function _(I){let w;const L=en(F=>!!(w=c_(F,I)));L&&e(L),c(L?"✦ +"+Zr(w):L===!1?E("存储空间不足","Check storage"):E("进度已更新","Progress updated"))}const b=a(r,"button",p?E("今日签到 · ","Check in · ")+Zr(ol[u.count%7]):E("✓ 已签到 · 明日 ","✓ Checked in · Next ")+Zr(ol[u.count%7]),()=>_(-1));b.disabled=!p,b.id="dailyCheck";const M=g.indexOf(!0)>=0?g.indexOf(!0):kn.findIndex((I,w)=>!u.paid.includes(w)&&!h[w]&&w<u.count),y=((x=f.starter)==null?void 0:x.name)||Object.keys(((T=f.life)==null?void 0:T.jobs)||{})[0],S=a(r,"p",(y?ge(y):E("守梦人","Dream keeper"))+" · "+(M<0?u.paid.length===7?E("七段旅程都完成了！明天再一起看海吧。","All seven complete! Meet me by the sea tomorrow."):E("明天再来找我吧。","See you tomorrow."):g[M]?E("做到了！快收下礼物吧。","You did it! Claim your gift."):_u(f,M)));p&&M<0&&u.count<7&&(S.textContent=(y?ge(y):E("守梦人","Dream keeper"))+" · "+E("签到后和我一起出发吧！","Check in and join me!")),kn.forEach(([I,w,,,L],F)=>{const R=a(r,"div",""),V=a(R,"div",F+1+" · "+E(I,w)+(F===2?" "+Math.min(v,2)+"/2":""));a(V,"small",Zr(xu[F]));const k=u.paid.includes(F),N=F>=u.count,z=a(R,"button",k?"✓":N?E("未解锁","Locked"):g[F]?E("领取","Claim"):E("前往","Go"),()=>{if(g[F])return _(F);r.close(),t(L,E(kn[F][2],kn[F][3]))});z.disabled=k||N,z.dataset.day=F+1,F===M&&(R.className="current")})}c(),r.showModal()},s}const Mu=["白狐狸","白鹿","猫头鹰"];function sf(){var i;try{return(i=vn().starter)==null?void 0:i.name}catch{return null}}function u_(i,t){return i.starter||!Mu.includes(t)?!1:(i.starter={name:t},i.bag[1]+=2,!0)}function oo(i){return!i.starter||i.starter.paid?-1:i.events.some(t=>t.which===0)?2:i.plots[0].some(Boolean)?1:0}function h_(i,t){return oo(i)!==t?!1:t===0?(i.starter.kitUsed||(Ws.cottage[3].forEach((e,n)=>i.bag[n]+=e),i.starter.kitUsed=!0),la(i,0,0,"cottage")):t===1?ff(i,0,[i.starter.name]):t!==2?!1:(i.starter.paid=!0,Ye(i,Date.now()).stock.coin+=20,i.bag[2]+=3,!0)}function d_(i,t){var e;return[(e=t.starter)!=null&&e.kitUsed?E("重新放置松果屋","Restore lodge"):E("✦ 1/3  用礼包建松果屋","✦ 1/3  Build free lodge"),E("✦ 2/3  邀伙伴入住，找彩蛋","✦ 2/3  Welcome your friend"),E("✦ 3/3  拆信领 20 月币和 3 星砂","✦ 3/3  Read letter · +20 coins +3 dust")][i]}const rf="bublaxy:museum-tour:v1";function p_(i,t,e){const n=document.createElement("div");n.id="tourBar";const s=document.createElement("button");s.id="tourOpen",s.textContent=E("✧ 导览","✧ Guide");const r=document.createElement("div");r.id="tourCard",r.hidden=!0,r.innerHTML='<strong></strong><p aria-live="polite"></p><div><button id="tourSkip"></button><button id="tourGo"></button><button id="tourNext"></button></div>',n.append(t,s,r),i.append(n);const o=[[E("瓶中的梦","Dreams in bottles"),e?E("拖动环顾，轻点发光的梦瓶走近它，再点一次重温梦境。","Drag to look around. Tap a glowing bottle to approach, then tap again to enter."):E("记下一场梦，它就会变成发光的梦瓶。点梦瓶可以回到梦里。","Write a dream to light your first bottle. Tap it to return to that world."),e?E("找梦瓶","Find bottle"):E("记梦","Write"),()=>i.querySelector("#focusDream").click()],[E("伙伴家园 · 梦境小岛","Companion island"),E("从「伙伴家园」登岛，在「生活」里钓鱼、做饭。在两场梦里结识同一位伙伴，攒够 5 ♥ 就能邀它入住。","Open Spirit haven to visit your island. Tap Life to fish or cook. Meet a friend in two dreams and earn 5 ♥ to have them move in."),E("去小岛","Visit"),()=>t.click()],[E("隐藏彩蛋 · 窗边的信","Secret · Window Letter"),E("在岛上建一间小屋，等伙伴回来休息。打开「奇遇」还能找到另外两条线索。","Build a cottage and wait for a resident to rest. Open Tales for two more clues."),E("看奇遇","Tales"),()=>{var M;t.click(),(M=i.querySelector('[data-action="tab3"]'))==null||M.click()}]],a=ps(),c=Mu.filter(M=>!ln(M,a).unlocked),l=document.createElement("div");l.id="starterChoices",r.querySelector("p").after(l);let f=c[0];function u(M){f=M,Array.from(l.children).forEach((y,S)=>y.setAttribute("aria-pressed",String(c[S]===M)))}for(const M of c){const y=document.createElement("button");y.textContent=ge(M),y.onclick=()=>u(M),l.append(y)}u(f);const p=()=>f&&!sf();function h(){s.textContent=p()&&r.hidden?E("✦ 领伙伴","✦ Adopt"):E("✧ 导览","✧ Guide")}h();let g=0;const v=r.querySelector("#tourSkip"),m=r.querySelector("#tourNext"),d=r.querySelector("#tourGo");function _(){if(!r.hidden){r.hidden=!0,h(),s.setAttribute("aria-expanded","false");try{localStorage.setItem(rf,"1")}catch{}}}function b(M){g=M;const[y,S,x]=o[M];r.hidden=!1,h(),s.setAttribute("aria-expanded","true"),r.querySelector("strong").textContent="✦ "+(M+1)+" / 3　"+y,r.querySelector("p").textContent=S,v.textContent=M?E("上一步","Back"):E("跳过","Skip"),d.textContent=x,m.textContent=M===2?E("完成","Done"):E("下一步","Next"),l.hidden=!!M||!p(),l.hidden||(r.querySelector("strong").textContent=E("✦ 选择你的第一位伙伴","✦ Choose a companion"),r.querySelector("p").textContent=E("限选一只，陪你登岛。赠松果屋礼包和 2 月露。","Pick one for your island. Includes a free lodge kit and 2 dew."),d.textContent=E("领取并登岛","Adopt & visit")),r.scrollTop=0}return s.onclick=()=>r.hidden?b(0):_(),v.onclick=()=>g?b(g-1):_(),m.onclick=()=>g===2?_():b(g+1),d.onclick=()=>{if(!l.hidden){if(!en(S=>u_(S,f))&&!sf()){r.querySelector("p").textContent=E("无法保存，请检查浏览器存储空间。","Check storage and try again.");return}_(),t.click();return}const M=o[g][3];_(),M()},{close:_,invite(){return p()?(b(0),!0):!1},start(){try{if(localStorage.getItem(rf))return}catch{}b(0)}}}const Jr=i=>Object.entries(i).map(([t,e])=>Sn(t)+" ×"+e).join(" · "),of=i=>i==="fish"?E("渔夫","Fisher"):i==="ore"?E("矿工","Miner"):E("伐木工","Woodcutter"),m_=[["采集","Gather"],["厨房","Cook"],["制作","Craft"],["商店","Shop"],["心愿","Wishes"],["日历","Events"]],g_={fish:["钓到鱼","Catch a fish"],ore:["开采星矿","Mine ore"],cook:["烹饪一次","Cook a meal"],craft:["制作家具","Craft furniture"],sell:["卖出物品","Sell an item"]};function x_({ui:i,garden:t,world:e,names:n,ping:s,reset:r,still:o,note:a}){const c=document.createElement("dialog");c.id="islandLife",document.body.append(c);function l(et,lt,J,xt){const K=document.createElement(lt);return xt&&(K.className=xt),K.textContent=J,et.append(K),K}function f(et,lt,J,xt,K=!1){const tt=l(et,"button",J);return tt.dataset.life=lt,tt.disabled=K,tt.onclick=xt,tt}const u=f(i.querySelector("#islandTools"),"open",E("生活","Life"),()=>V(0)),p=l(c,"div","","lifeHead");l(p,"strong",E("月湾 · 岛上生活","Moon Bay · Island Life")),f(p,"close","×",()=>c.close()).ariaLabel=E("关闭","Close");const h=l(c,"div","","wallet"),g=l(c,"nav",""),v=m_.map((et,lt)=>f(g,"tab"+lt,E(...et),()=>V(lt))),m=l(c,"div","","lifeContent"),d=l(c,"div","","lifeStatus");d.setAttribute("role","status");let _,b=0,M,y,S="",x=0,T,I=0;const w=performance.now(),L=E("保存失败，请检查浏览器存储空间","Check browser storage to save"),F=et=>Ni(_,et);function R(et){let lt=[];const J=en(xt=>(lt=Iu(xt,n,et),!0));if(!J){u.disabled=!0,a.textContent=L;return}_=J,T=_.life.day,y=T.serial,x=Math.min(...n.map(xt=>_.life.jobs[xt].since+9e4)),lt.length&&(S=lt.map(xt=>ge(xt.who)+" +"+Jr({[xt.id]:xt.n})).join(" · "),c.open||(a.textContent=S))}R(Date.now());function V(et){_&&(r(),clearTimeout(M),b=et,c.open||(R(Date.now()),c.showModal()),Z(),d.textContent=S||E("所有物品自动保存在此浏览器","Items are saved in this browser."),S="",m.scrollTop=0)}c.onclose=()=>{var et;clearTimeout(M),_&&((et=t.refresh)==null||et.call(t,vn())),r()};function k(et,lt){clearTimeout(M);let J;const xt=en(tt=>(J=Nu(tt,et,lt,n),!!J));if(!xt){d.textContent=xt===!1?L:E("材料不足或奖励已领取","Missing supplies or already claimed");return}_=xt,T=_.life.day,y=T.serial,s(830);const K=m.scrollTop;Z(),m.scrollTop=K,d.textContent=et==="eat"?E("下一轮采集加成 ×","Extra yield for ")+_.life.boost+E(" 次"," gathers"):(et==="wish"?ge(lt)+E("很开心！ "," is delighted! "):"")+"✦ +"+Jr(J)}const N=et=>l(m,"p",et);function z(et,lt){const J=l(m,"div","","lifeRow"),xt=l(J,"div","");return l(xt,"strong",et),l(xt,"small",lt),J}function Y(){const et=l(m,"div","","activityScene");et.innerHTML='<svg viewBox="0 0 340 124" aria-hidden="true"><circle cx="84" cy="38" r="21" fill="#ffe6b5"/><path d="M0 75L54 42L104 72L193 19L248 59L309 25L340 57V124H0Z" fill="#475982"/><path d="M0 71Q93 59 195 71T340 74V124H0Z" fill="#206888"/><path d="M0 101L39 68L71 65L130 87L76 89L66 124H0Z" fill="#3e928e"/><path d="M204 124L260 46L280 72L310 48L340 91V124Z" fill="#332d5a"/><path d="M258 95L247 67L254 56L269 83L281 61L287 81L273 98Z" fill="#8fe7fa"/><path d="M88 83H159M114 84V100M146 84V98" stroke="#e5a76d" stroke-width="6"/><path d="M35 110H55M126 117H185M175 90H213M66 78H98" stroke="#9ee9eb" stroke-width="2"/><g class="bobber"><path d="M128 78L171 44L189 96" fill="none" stroke="#ffdaa1" stroke-width="2"/><circle cx="189" cy="96" r="5" fill="#ff9868"/></g></svg>';const lt=l(m,"div","","lifeActions"),J=f(lt,"fish",E("抛竿","Cast line"),()=>{xt.disabled=!0,J.disabled=!0,et.classList.add("cast"),d.textContent=E("等待浮漂下沉…","Wait for the float to dip…"),M=setTimeout(()=>{s(670),J.disabled=!1,et.classList.add("bite"),J.textContent=E("收竿！","Reel in!"),d.textContent=E("上钩了，快收竿！","A bite! Reel it in."),J.onclick=()=>k("catch","fish"),M=setTimeout(()=>{Z(),d.textContent=E("鱼游走了，再试一次吧","It got away. Try again.")},o?12e3:4600)},900+Math.random()*1500)}),xt=f(lt,"mine",E("采矿","Mine"),()=>{lt.replaceChildren(),et.remove();const K=l(m,"div","","oreGrid");m.prepend(K);let tt=0,_t=-1;function vt(){let Et=(_t+1+Math.floor(Math.random()*8))%9;_t<0&&(Et=Math.floor(Math.random()*9)),_t=Et,K.replaceChildren(),d.textContent=E("点击发光的晶簇","Tap the glowing crystal")+" · "+tt+"/3";for(let ht=0;ht<9;ht++){const Ft=f(K,ht===Et?"vein":"rock",ht===Et?"✦":"◆",()=>{if(ht!==Et){d.textContent=E("这是岩石，找亮起的星星","Look for the bright star.");return}s(430+tt*118),++tt===3?k("catch","ore"):vt()});Ft.ariaLabel=ht===Et?E("晶簇","Crystal"):E("岩石","Rock")}}vt()});N(E("钓鱼等浮漂下沉再收竿。采矿连续点亮三颗星。","Reel in when the float dips. Strike three glowing crystals to mine.")),n.length&&N(n.map(K=>ge(K)+" · "+of(Ks(K,y))).join(" / ")),_.life.boost&&N(E("料理加成剩余 ","Meal bonus left: ")+_.life.boost)}function P(){h.replaceChildren();for(const et of["coin","fish","ore","wood","dew","dust"])l(h,"span",Sn(et)+" "+F(et))}function Z(){if(clearTimeout(M),m.replaceChildren(),P(),v.forEach((et,lt)=>et.setAttribute("aria-pressed",String(lt===b))),b===0)return Y();if(b===1||b===2){N(b===1?E("吃下料理可让每次采集多得一份，效果不能叠加。","Eat for +1 per gather. Finish one meal bonus before the next."):E("进屋选择空位摆放。收起时家具会退回背包。","Choose an empty spot inside a home. Removed pieces return to your bag."));for(const[et,lt]of Object.entries(ua)){if(b===1!==["stew","grill"].includes(et))continue;const J=z(Sn(et)+" ×"+F(et),Jr(lt));f(J,et,E("制作","Make"),()=>k("make",et),!ha(_,lt)),b===1&&f(J,"eat"+et,E("吃","Eat")+" ×"+(et==="stew"?3:5),()=>k("eat",et),!F(et)||!!_.life.boost)}if(b===1&&_.life.boost&&N(E("加成剩余 ","Boost left: ")+_.life.boost),b===2)for(const[et]of Object.entries(ti))!ti[et][2]&&!ti[et][3]&&et!=="coin"&&F(et)&&N(Sn(et)+" ×"+F(et))}else if(b===3){N(E("价格单位为月币，每次交易一件。","Prices in coins. Trade one item at a time."));for(const[et,[,,lt,J]]of Object.entries(ti)){if(!J)continue;const xt=z(Sn(et)+" ×"+F(et),"");lt&&f(xt,"buy"+et,E("买 ","Buy ")+lt,()=>k("buy",et),F("coin")<lt),f(xt,"sell"+et,E("卖 ","Sell ")+J,()=>k("sell",et),!F(et))}}else if(b===4){n.length?N(E("每 90 秒工作一次，离线最多积累 6 轮。渔夫和矿工帮你额外采集一份。每实现 3 个心愿，产量 +1，最高 3。","Residents work every 90 s, up to 6 rounds away. Fishers and miners add one to matching gathers. Each 3 wishes raise work yield by one, up to 3.")):N(E("与同一伙伴相遇两场梦并达到 5 ♥，即可入住。","Reach 5 ♥ with a friend in two dreams to welcome them home."));for(const et of n){const lt=hf(et,y),J=T.wishes.includes(et),xt=z(ge(et)+" · "+of(Ks(et,y))+"　♡ "+(_.life.thanks[et]||0),J?E("谢谢你的礼物！","Thanks for the gift!"):E("今天我想要","Today I’d love ")+Sn(lt)+" ×1");f(xt,"wish-"+et,J?"✓":E("赠送","Give"),()=>k("wish",et),J||!F(lt))}}else{const{tasks:et,season:lt,festival:J}=si(Date.now()),[xt,K,tt,_t]=lt,vt=_.life.festivals.includes(J),Et=z("✧ "+E(K,tt),Jr(_t)+" → "+Sn(xt)+" +15 "+Sn("coin"));f(Et,"festival",vt?"✓":E("兑换","Redeem"),()=>k("season",J),vt||!ha(_,_t)),N(E("每年 3、6、9、12 月换季，限定灯可在室内摆放。每日任务于本地午夜刷新。","Seasons change in March, June, September and December. Place the special lamp indoors. Daily tasks reset at local midnight."));for(const ht of et){const Ft=T.claimed.includes(ht),bt=z(E(...g_[ht]),"+6 "+Sn("coin")+" · +1 "+Sn("wood"));f(bt,"claim"+ht,Ft?"✓":E("领取","Claim"),()=>k("daily",ht),Ft||!T.progress[ht])}}}const dt=new Le;e.add(dt);const Mt=new Le,St=new Le;dt.add(Mt,St);function at(et,lt,J,xt,K,tt,_t=!1){const vt=new le(lt,_t?new Ae({color:J}):new fn({color:J}));return vt.position.set(xt,K,tt),et.add(vt),vt}for(let et=0;et<6;et++)at(Mt,new tn(1,.12,.3),et%2?12028526:8477012,0,.04,et*.32-.4);for(const et of[-.41,.41])at(Mt,new De(.06,.07,1.4,8),8409159,et,.06,.92),at(Mt,new Ge(.105,9,7),16768904,et,.78,.92,!0);for(let et=0;et<7;et++){const lt=et*2.39,J=at(St,new me(.22+et*.024),et%2?7859967:6576263,.41*Math.cos(lt),.31,.4*Math.sin(lt),et%2);J.scale.y=1.7,J.rotation.z=Math.cos(lt)*.34}function it(){var J,xt;const et=Date.now();if(_&&!u.disabled&&et>=I&&(I=et+1e3,et>=x||si(et).serial!==y)&&!((J=t.drag)!=null&&J.active)){const K=y;R(et),c.open&&K!==y?V(b):c.open?(P(),b!==0&&Z(),d.textContent=S):_&&((xt=t.refresh)==null||xt.call(t,_))}dt.visible=t.inside<0;const lt=t.radius;Mt.position.set(-lt*.69,0,lt*.67),Mt.rotation.y=-.78,St.position.set(lt*.78,0,lt*.56)}function Pt(et,lt){if(!_||t.inside>=0||Math.floor((lt-w)/1e3)%18<13)return;const J=Ks(et,y),xt=J==="fish"?Mt.position:St.position;return J==="wood"?[0,1,-t.radius*.84]:[xt.x*.9,1.18,xt.z*.9]}return{tap(et){if(!dt.visible||u.disabled)return!1;const lt=et.intersectObjects(dt.children,!0)[0];return lt?(V(0),c.querySelector(lt.object.parent===Mt?"[data-life=fish]":"[data-life=mine]").click(),!0):!1},get active(){return c.open},show:V,update:it,target:Pt,dispose(){clearTimeout(M),c.onclose=null,c.remove()}}}function __({world:i,cam:t,ui:e,room:n,keys:s,joy:r,reset:o,garden:a,sun:c,stars:l,still:f,terrain:u,rim:p,woods:h,moon:g,make:v,note:m}){const d=document.createElement("div");d.id="islandTools",e.querySelector("output").after(d);const _=["walk","sky","weather"].map(tt=>{const _t=document.createElement("button");return _t.dataset.action=tt,d.append(_t),_t}),[b,M,y]=_;M.title=E("切换时段，↻ 表示自动","Change time · ↻ means automatic"),y.title=E("切换天气，↻ 表示自动","Change weather · ↻ means automatic"),b.disabled=!a.walk;const S=new $(0,1.37,3.55),x=new $,T=new $(0,1,0);let I=0,w=-.15,L=performance.now(),F=-1,R=-1,V="",k=0,N=0;const z=()=>Math.floor(Date.now()/6e4)%4,Y=[E("晨曦","Dawn"),E("白昼","Day"),E("黄昏","Dusk"),E("夜晚","Night")],P=[15645074,8441582,10971810,1381440].map(tt=>new ne(tt)),Z=[E("晴","Clear"),E("雨","Rain"),E("雪","Snow")],dt=v(new ys(36,64),2251143,0,-.56,0);dt.rotation.x=-Math.PI/2;const Mt=[];for(let tt=0;tt<4;tt++){const _t=v(new Pl(1,1.008,96),8781814,0,-.535,0,!0);_t.rotation.x=-Math.PI/2,_t.material.transparent=!0,Mt.push(_t)}const St=new Float32Array(540);for(let tt=0;tt<St.length;tt++)St[tt]=Math.random()*18-9;const at=new Ue;at.setAttribute("position",new In(St,3));const it=new Yf(at,new El({color:15137279,size:.056,transparent:!0,opacity:.78}));i.add(it);const Pt=new Ms(new Ge(1,10,7),new Ae({color:16772572,transparent:!0,opacity:.52,depthWrite:!1}),48),et=new ye;for(let tt=0;tt<48;tt++){const _t=Math.floor(tt/4),vt=_t*2.4,Et=15+_t%3*2,ht=tt%4;Pt.setMatrixAt(tt,et.makeScale(1.9,.36+ht%3*.32,1.1).setPosition(Math.sin(vt)*Et+ht*.97,2+_t%5*.82,Math.cos(vt)*Et))}const lt=new Ms(new _i(1,1),new Ae({color:11335167,transparent:!0,opacity:.49}),380);for(let tt=0;tt<380;tt++){const _t=4.55+tt*17%83/5;lt.setMatrixAt(tt,et.makeRotationX(-Math.PI/2).scale(new $(.08+tt%8*.08,.028,1)).setPosition(Math.sin(tt*2.4)*_t,-.51,Math.cos(tt*2.4)*_t))}i.add(Pt,lt);const J=[dt,...Mt,it,Pt,lt],xt=i.children.find(tt=>tt.isHemisphereLight);b.onclick=()=>{o(),a.walk(),a.walking&&(I=0,w=-.12,S.set(0,1.35,a.radius-.41),a.blocked(S.x,S.z)&&S.set(0,1.35,0)),m.textContent=a.walking?E("摇杆或 WASD 移动 · 拖动环顾 · 点房屋进入","Stick or WASD to move · Drag to look · Tap a home"):E("直接拖动物件 · 点选旋转","Drag items to move · Tap to rotate")},M.onclick=()=>{F=F===-1?(k+1)%4:F===z()?-1:(F+1)%4},y.onclick=()=>{R=R===-1?(N+1)%3:R===Math.floor(Date.now()/9e4)%3?-1:(R+1)%3};function K(tt){const _t=Math.min(.08,(tt-L)/1e3);L=tt;const vt=a.inside>=0,Et=a.walking;k=F<0?z():F,N=R<0?Math.floor(Date.now()/9e4)%3:R;const ht=[vt,Et,k,N,F,R,a.radius].join("/");if(ht!==V){V=ht,n.classList.toggle("islandWalk",Et),e.classList.toggle("roaming",Et),b.textContent=Et?E("俯视","Overview"):E("漫游","Walk"),M.textContent=(F<0?"↻ ":"")+Y[k],y.textContent=(R<0?"↻ ":"")+Z[N],d.hidden=vt,e.querySelector("h2").textContent="✧ "+(vt?a.cabin.id==="cottage"?E("松果屋","Pine Lodge"):E("观星塔","Star Tower"):E("月湾小岛","Moon Bay Island"))+" ✧",dt.material.color.set([5020602,3515050,5925023,1520745][k]),Pt.material.color.set([16769206,16775152,16162230,5722765][k]);for(const Dt of[...u,...J])Dt.visible=!vt;it.visible=!vt&&N>0,it.material.size=N===1?.042:.091,l.visible=!vt&&k!==1;const bt=a.radius/4.3;p.forEach(Dt=>Dt.scale.set(bt,Dt.geometry.type==="TorusGeometry"?bt:1,bt)),h.forEach(Dt=>{var At;(At=Dt.userData).original??(At.original=Dt.position.clone()),Dt.position.x=Dt.userData.original.x*bt*1.09,Dt.position.z=Dt.userData.original.z*bt*1.09}),c.intensity=vt?2.6:[1.9,2.45,1.7,1.32][k],c.color.set(vt?16770748:[16766362,16775135,16755846,10466815][k]),xt.intensity=vt?2:N?1.48:1.9,g.material.color.set(k===1?16772511:16770762),i.fog.density=vt?.007:(N===1?.033:.016)*(Et?1:1/bt);for(const Dt of u)(Dt===g||Dt.userData.celestial)&&(Dt.position.z=-a.radius-2.2)}i.background.lerp(vt?P[3]:P[k],f?1:1-Math.exp(-_t*2.5)),i.fog.color.copy(i.background);const Ft=f?0:tt/1e3;if(!Et&&!vt&&!a.editing){const bt=f?0:Math.sin(tt/9500)*.085;g.rotation.y=bt}if(Pt.rotation.y=Ft*.009,lt.rotation.y=Ft*.012,lt.material.opacity=.33+.15*Math.sin(Ft*1.93),Mt.forEach((bt,Dt)=>{const At=(Ft*.17+Dt*.25)%1;bt.scale.setScalar(a.radius+.2+At*3),bt.material.opacity=.5*(1-At)}),it.visible&&!f){for(let bt=1;bt<St.length;bt+=3)St[bt]-=_t*(N===1?7:1.2),St[bt]<-.5&&(St[bt]+=9);at.attributes.position.needsUpdate=!0,it.rotation.y=Ft*(N===1?.04:.12)}if(t.aspect=innerWidth/innerHeight,t.clearViewOffset(),t.fov=Et?71:42,Et){const bt=Dt=>Number(s.has(Dt));I+=_t*1.85*(bt("ArrowLeft")-bt("ArrowRight")),x.set(r.x+bt("KeyD")-bt("KeyA"),0,r.y+bt("KeyS")-bt("KeyW")+bt("ArrowDown")-bt("ArrowUp")).clampLength(0,1).applyAxisAngle(T,I).multiplyScalar(_t*2.7);for(const Dt of["x","z"])S[Dt]+=x[Dt],(Math.hypot(S.x,S.z)>a.radius-.16||a.blocked(S.x,S.z))&&(S[Dt]-=x[Dt]);t.position.copy(S),t.rotation.set(w,I,0,"YXZ")}else{const bt=vt||a.editing,Dt=vt?3.6:a.radius+.23,At=bt?Math.max(2*Dt/(.66*t.aspect),Dt*5.5):Math.max(10,8.65/t.aspect)*a.radius/4.3,wt=bt?1.045:.39;t.position.set(0,(bt?.55:1)+At*Math.sin(wt),At*Math.cos(wt)),t.lookAt(0,bt?.55:1,0),innerHeight<=550&&t.aspect>1?t.setViewOffset(innerWidth,innerHeight,innerWidth*.21,0,innerWidth,innerHeight):bt&&t.setViewOffset(innerWidth,innerHeight,0,innerHeight*.055,innerWidth,innerHeight)}t.updateProjectionMatrix(),t.updateMatrixWorld()}return{frame:K,look(tt,_t){I-=tt*.005,w=vs.clamp(w-_t*.005,-1.1,1.15)},activity(tt,_t){var vt;return a.inside>=0?((vt=a.cabin.room)==null?void 0:vt.find(ht=>(ht==null?void 0:ht.id)===(k===3?"bed":k===1?"desk":"seat")))?k===3?E("在云朵床上打盹","is napping on the cloud bed"):k===1?E("正在绘制星图","is charting the stars"):E("在贝壳椅上休息","is resting in the shell chair"):E("正在房间里探险","is exploring the room"):N===1?E("在听雨声","is listening to the rain"):N===2?E("在追逐小雪花","is chasing snowflakes"):k===3?E("在数星星","is counting stars"):tt%2?E("正在海边散步","is strolling by the sea"):E("在寻找今天的第一束花","is looking for flowers")},routine(tt,_t){var vt;if(a.inside>=0){const Et=((vt=a.cabin.room)==null?void 0:vt.filter(Boolean))||[],ht=Et.find(Ft=>Ft.id===(k===3?"bed":k===1?"desk":"seat"))||Et[tt%Et.length];return ht?[ht.pos[0]+(tt%2?.34:-.34)+Math.sin((ht.angle||0)*Math.PI/4)*.43,k===3?.82:1.14,ht.pos[1]+Math.cos((ht.angle||0)*Math.PI/4)*.43+tt%3*.39]:[Math.sin(tt*2.4)*1.67,.92,Math.cos(tt*2.4)*1.5]}if(N===2&&Math.floor(_t/6e3)%4===3){const Et=tt*2.4+(f?0:_t/1800);return[Math.sin(Et)*a.radius*.65,1.3+.24*Math.sin(Et*3),Math.cos(Et)*a.radius*.65]}if(a.plots&&(k===3||N===1)&&Math.floor((_t+tt*750)/6e3)%4!==1){const Et=a.plots[0].flatMap((ht,Ft)=>ht?[Ft]:[]);if(Et.length){const[ht,Ft]=$r({plots:a.plots},0,Et[tt%Et.length]),Dt=(a.plots[0][Et[tt%Et.length]].angle||0)*Math.PI/4;return[ht+Math.sin(Dt)*.96+(tt%2?.42:-.42),.54,Ft+Math.cos(Dt)*.96]}}},dispose(){n.classList.remove("islandWalk"),o()}}}function af(i,t){const e=(o,a,c,l,f,u,p,h=!1)=>{const g=new le(new tn(l,f,u),h?new Ae({color:p}):new fn({color:p,roughness:.6}));return i.add(g),g.position.set(o,a,c),g};if(t==="room"||t==="tower"){for(let a=0;a<12;a++)e(0,-.09,a*.5-2.75,6,.18,.49,a%2?9791323:8937812);const o=t==="tower"?3557748:7030879;for(const a of[-2,2])e(a,1.42,-3,2,2.84,.12,o);for(const a of[.4,2.62])e(0,a,-3,2,a<1?.8:.42,.1,o);e(0,1.6,-3.08,2,1.64,.05,t==="tower"?7912959:16760455,!0);for(const a of[-1,1]){const c=t==="tower"?4343428:12341871;for(let l=0;l<3;l++)e(a*(1.01+l*.112),1.54,-2.85,.145,1.95-l*.08,.11,c).rotation.z=a*.065;e(a*1.13,1.22,-2.75,.41,.08,.09,16435324),e(a*2,1.72,-2.85,.24,.47,.19,16766064,!0);for(const l of[1.47,1.98])e(a*2,l,-2.85,.33,.08,.28,16435324);e(a*2,2.36,-2.84,.032,.72,.035,16435324);for(let l=0;l<5;l++)e(1.4*a,.038,-.45+l*.43,.18,.03,.055,15052704)}e(0,.81,-2.87,2.65,.11,.35,8867659);for(const a of[-1,0,1])e(a,1.62,-2.99,.07,1.7,.12,16435324);e(0,1.6,-3,2,.06,.13,16435324);for(const a of[-3,3])e(a,.32,0,.1,.64,6,o),e(a,.68,0,.16,.07,6,16435324),e(a,1.42,-3,.17,2.86,.19,8867659);e(0,2.87,-3,6.2,.13,.2,16435324),e(0,.012,.4,2.75,.022,2.3,4279684);for(const a of[-1,1])e(a*1.28,.03,.4,.035,.01,2.2,16435324)}else if(t.startsWith("totem")){const o=Number(t.at(-1)),a=[16764265,7929343,16745419,8764927,13800191,6946788,16750974][o];if(e(0,.15,0,.78,.3,.72,4337745),e(0,.33,0,.84,.08,.78,16435324),o>=5){for(const l of[-1,1]){const f=new le(new we(.4,.025,6,28),new Ae({color:16435324}));f.position.y=.92,f.rotation.y=l*.7,f.rotation.x=l*.55,i.add(f)}const c=new le(o===5?new me(.27):new li(.25,1),new Ae({color:a}));c.position.y=.92,i.add(c)}else if(o===3){e(0,.89,-.31,.78,1.1,.14,a);for(let c=-2;c<=2;c++)e(c*.16,1.4-Math.abs(c)*.08,-.31,.11,.6,.11,a,!0);for(const c of[-.34,.34])e(c,.55,0,.12,.36,.72,16435324)}else{const c=new le(new Ge(.28,16,12),new Ae({color:a}));c.position.y=1,i.add(c);for(let l=0;l<8;l++){const f=l*Math.PI/4;o===0?e(.32*Math.sin(f),.7,.32*Math.cos(f),.05,.5+l*.04,.05,16435324):e(.3*Math.sin(f),.66,.3*Math.cos(f),.15,.63,.15,o===4?16435324:o===1?8379370:9630871).rotation.z=-.65*Math.sin(f)}}}else if(t==="relic"){e(0,.12,0,.7,.24,.7,4337745),e(0,.29,0,.55,.1,.55,16435324),e(0,.84,0,.09,.95,.09,16435324,!0);for(const a of[.51,.7])e(.1,a,0,.25,.09,.09,16435324,!0);const o=new le(new we(.24,.055,8,22),new Ae({color:16768895}));o.position.y=1.49,i.add(o),e(0,1.49,0,.14,.14,.14,8387327,!0).rotation.z=.785}else if(t==="orrery"||t==="tree"){e(0,.08,0,.55,.16,.55,4337745),e(0,.19,0,.45,.08,.45,16435324),e(0,.57,0,.09,.76,.09,16435324);const o=(a,c,l,f,u)=>{const p=new le(a,new Ae({color:c}));return p.position.set(l,f,u),i.add(p),p};if(t==="orrery"){o(new Ge(.15,16,10),16771764,0,.95,0);for(let a=0;a<3;a++){const c=.26+a*.09,l=o(new we(c,.014,6,36),16435324,0,.95,0);l.rotation.set(.45+a*.52,a*.84,a*.3);const f=o(new Ge(.052,10,8),[16751055,8253183,10983935][a],0,0,0);l.add(f),f.position.set(c*Math.cos(a*2),c*Math.sin(a*2),0)}}else for(let a=0;a<14;a++){const c=a*2.4,l=.4-a*.023,f=.68+a*.061,u=e(0,f-.1,0,.034,.034,.034,16435324),p=new $(Math.cos(c)*l,f-.65,Math.sin(c)*l);u.position.copy(p).multiplyScalar(.5),u.position.y+=.65,u.scale.y=p.length()/.034,u.quaternion.setFromUnitVectors(new $(0,1,0),p.clone().normalize()),o(new me(.12),[8388590,13020415,16763114][a%3],p.x,f,p.z).scale.y=1.65}}else if(t.startsWith("beacon")){const o=[10481663,16755928,5832676,16759396][Number(t.slice(-1))];for(let c=0;c<5;c++){const l=.66-c*.07;e(0,.13+.23*c,0,l,.23,l,c%2?4337745:15325103)}e(0,1.17,0,.68,.1,.68,16435324),e(0,1.42,0,.38,.4,.38,o,!0);for(const c of[-.23,.23])for(const l of[-.23,.23])e(c,1.42,l,.055,.4,.055,16435324);const a=new le(new yn(.49,.42,6),new fn({color:4337745}));a.position.y=1.82,i.add(a),e(0,2.08,0,.1,.15,.1,o,!0)}else if(t==="tank"){e(0,.27,0,1.12,.54,.59,4337745),e(0,.84,0,1.08,.61,.52,1674665,!0);for(const o of[.54,1.16])e(0,o,0,1.14,.06,.61,16435324);for(const o of[-.52,.52])e(o,.84,.27,.045,.61,.045,16435324);for(let o=0;o<3;o++){const a=o*.29-.26,c=.78+.13*Math.sin(o*3.8);e(a,c,.278,.18,.09,.025,16767879,!0),e(a-.11,c,.28,.062,.062,.026,16748169,!0).rotation.z=.78}}else if(t==="clock"){e(0,.7,0,.61,1.4,.47,8867659),e(0,.4,.24,.26,.52,.04,4337745),e(0,.46,.28,.022,.43,.02,16435324),e(0,.29,.28,.13,.13,.03,16435324).rotation.z=.78,e(0,1.43,0,.71,.11,.52,16435324);const o=new le(new ys(.246,24),new Ae({color:16770493}));o.position.set(0,1.04,.25),i.add(o),e(0,1.11,.27,.033,.16,.02,4337745),e(.06,1.04,.27,.145,.033,.02,4337745)}else if(t==="bed")e(0,.22,0,1.04,.4,1.35,8867659),e(0,.49,0,1.08,.2,1.36,16773338),e(0,.64,.19,1.1,.15,.9,8094669),e(0,.65,-.46,.77,.18,.32,16767715),e(0,.52,-.68,1.12,.92,.09,16435324);else if(t==="desk"){e(0,.69,0,1.09,.12,.77,8867659);for(const o of[-.44,.44])for(const a of[-.3,.3])e(o,.35,a,.09,.7,.09,16435324);e(0,.76,0,.73,.025,.45,16768409),e(.17,.78,0,.27,.018,.28,5204372).rotation.y=.55}else if(t==="shelf"){e(0,.88,-.17,1.19,1.76,.13,4337745);for(const o of[-.61,.61])e(o,.88,0,.08,1.76,.41,8867659);for(let o=0;o<4;o++)if(e(0,.1+o*.53,0,1.32,.09,.42,16435324),o<3)for(let a=0;a<6;a++)e(-.47+.18*a,.34+o*.53,.05,.157,.33+a%3*.05,.28,[10016712,13260656,4351896][(o+a)%3])}else if(t==="seat"){e(0,.24,0,.69,.46,.62,4337745),e(0,.51,0,.7,.14,.62,16030632);for(let o=-2;o<=2;o++)e(.14*o,.77,-.29,.145,.66-.06*Math.abs(o),.16,16760753).rotation.z=-o*.095}else{e(0,.07,0,.42,.14,.42,8867659),e(0,.59,0,.08,1.16,.08,16435324);const o=new le(new Ge(.29,18,12),new Ae({color:16770469}));if(t!=="light"){const c={winter:10678271,spring:16752076,summer:4386748,fall:16745545}[t];o.material.color.setHex(c);for(let l=0;l<6;l++)e(.27*Math.cos(l*1.047),1.22+.27*Math.sin(l*1.047),0,.124,.124,.11,c,!0).rotation.z=.78}o.position.y=1.22,i.add(o);const a=new le(new we(.36,.025,6,24),new Ae({color:16435324}));a.position.y=1.22,a.rotation.x=1.1,i.add(a)}}function v_(i,t,e,n){let s;function r(c,l){const f=c.intersectObjects(i.children,!0).find(g=>{var v;return(v=g.object.parent)==null?void 0:v.userData.handle});if(!f)return;const u=f.object.parent,[p,h]=u.userData.handle;s={group:u,row:p,i:h,inside:l,plane:new Rn(new $(0,1,0),-f.point.y),offset:u.position.clone().sub(f.point),origin:u.position.clone()}}function o(c,l){if(!s)return;const f=c.ray.intersectPlane(s.plane,new $);if(!f)return;f.add(s.offset);const u=[f.x,f.z].map(p=>Math.round(p*100)/100);s.valid=ao(l,s.row,s.i,u,s.inside),s.group.position.set(u[0],s.valid?0:.24,u[1]),s.to=u,t(s.valid?E("松开放置","Release to place"):E("此处放不下，松开撤回","No space here. Release to undo."))}function a(c){if(!s)return!1;const{row:l,i:f,group:u,inside:p,to:h,origin:g,valid:v}=s;return u.position.copy(g),s=null,!c&&v?(n(l,f),e(m=>{if(!ao(m,l,f,h,p))return!1;const d=p<0?m.plots[l][f]:m.plots[0][p].room[f];return d?(d.pos=h,!0):!1},E("已移动","Moved"))):c||t(E("已放回原位","Returned to the original spot")),!0}return{start:r,move:o,finish:a,get active(){return!!s}}}function M_({ui:i,note:t,world:e,make:n,orb:s,glow:r,dispose:o,ping:a,pets:c,routeWeek:l}){const f=i.querySelector("section"),u=document.createElement("output");u.id="supplies",i.querySelector("div").after(u);const p=document.createElement("div"),h=document.createElement("div");p.id="projects",h.id="workbench",f.prepend(p,h);const g=[E("建屋","Build"),E("花圃","Plant"),E("装饰","Decor"),E("奇遇","Tales")];let v=-1,m=0,d,_=!1,b=-1,M=-1,y=-1,S=!1;const x=()=>v>=0&&v<3||y>=0,T=new Le;e.add(T);const I=E("收集梦境碎片、穿越星门或完成剧情，带回更多材料。","Collect fragments, cross gates or finish a dream for supplies."),w=E("无法保存，请检查浏览器存储空间。","Check your browser storage to save."),L=K=>t.textContent=K;try{d=vn()}catch{_=!0,L(w)}const F=(K,tt,_t,vt)=>{const Et=document.createElement("button");return Et.textContent=tt,Et.onclick=_t,vt&&(Et.dataset.action=vt),K.append(Et),Et},R=g.map((K,tt)=>F(p,K,()=>{v=v===tt?-1:tt,m=0,v>=0&&v<3&&(m=Math.max(0,d.plots[v].findIndex(_t=>!_t))),at(),it()},"tab"+tt));if(_)return p.hidden=!0,d={level:0},{update(){},target(){},tap(){},feast(){},inside:-1,radius:4.3};const V=document.createElement("button");V.id="starterTask",f.prepend(V);const k=vu(f,l,K=>{d=K,at()}),N=f.querySelector(".weekBtn"),z=f_(d);z&&L(z),V.onclick=()=>{const K=oo(d);K<0||(K===2&&(v=3,m=0),St(tt=>h_(tt,K),[E("松果屋建好了！","Your lodge is ready!"),E("窗台上多了一封信。","A letter appeared on the sill."),E("已领取 20 月币和 3 星砂！","Received 20 coins and 3 dust!")][K]))};const Y=v_(T,L,St,(K,tt)=>{v=K,m=tt}),P=F(p,"",()=>{v=v===4?-1:4,at(),it()},"expand"),Z=K=>{y=K,v=0,m=0,S=!1,at(),it(),L(E("拖动家具摆放，点击选中","Drag furniture to place it. Tap to select."))};function dt(){y=-1,v=-1,S=!1,at(),it(),L(E("返回小岛","Back on the island"))}const Mt=K=>E(Ws[K][1],Ws[K][2]);function St(K,tt){const _t=en(K);if(!_t){L(_t===!1?w:I);return}d=_t,a(784),L(tt),at(),it()}function at(){var At,wt;Y.finish(!0);const K=oo(d);if(N.hidden=K>=0||y>=0||v>=0,N.hidden||k(d),V.hidden=y>=0||v>=0||K<0,K>=0&&(V.textContent=d_(K,d)),p.hidden=y>=0,i.classList.toggle("interior",y>=0),P.textContent=E("扩建","Grow"),u.textContent=Su.map((ct,Tt)=>["♧","◊","✧"][Tt]+" "+E(...ct)+" "+d.bag[Tt]).join("　"),R.forEach((ct,Tt)=>ct.setAttribute("aria-pressed",String(Tt===v))),R[3].textContent=g[3]+" "+d.events.length+"/3",h.replaceChildren(),h.hidden=v<0,f.classList.toggle("working",v>=0),v<0)return;const tt=document.createElement("div");h.append(tt);function _t(ct){m=(m+ct+vt)%vt,at(),it()}const vt=y>=0?Vl.length:v===4?1:v===3?To.length:d.plots[v].length;F(tt,"‹",()=>_t(-1),"prev").ariaLabel=E("上一个","Previous");const Et=document.createElement("strong");tt.append(Et),Et.textContent=v===4?E("岛屿","Island")+" Lv."+(1+(d.level||0)):(y>=0?E("家具","Furniture"):g[v])+"　"+(m+1)+" / "+vt,F(tt,"›",()=>_t(1),"next").ariaLabel=E("下一个","Next"),F(tt,"×",()=>{if(y>=0)return dt();v=-1,at(),it()},"close").ariaLabel=E("关闭","Close");const ht=document.createElement("small");if(h.append(ht),v===4){tt.querySelectorAll("button").forEach((Tt,O)=>Tt.hidden=O<2);const ct=yu[d.level||0];ht.textContent=ct?E("增加一栋房屋、一块花圃和一件装饰的空间","Adds space for a home, a garden bed and a decoration."):E("已扩建到最大面积","Your island is fully expanded."),ct&&(F(h,E("扩建 · ","Expand · ")+Hi(ct),()=>St(wu,E("新岸线升起了！","A new shoreline rises!")),"grow").disabled=ct.some((Tt,O)=>Tt>d.bag[O]));return}const Ft=()=>F(h,E("↻ 旋转","↻ Rotate"),()=>St(ct=>{const Tt=y>=0?ct.plots[0][y].room[m]:ct.plots[v][m];return Tt?(Tt.angle=((Tt.angle||0)+1)%8,!0):!1},E("已旋转 45°","Rotated 45°")),"rotate");if(y>=0){const ct=d.plots[0][y],Tt=(At=ct.room)==null?void 0:At[m];if(ht.textContent=Mt(ct.id)+" · "+(Tt?E(...Hn[Tt.id]):E("选择家具后拖动摆放","Choose a piece, then drag to place.")),Tt)Ft(),F(h,E("收起","Remove"),()=>St(O=>{const Vt=O.plots[0][y].room[m];return Vt?(Hn[Vt.id][3]&&Re(O,Vt.id,1),O.plots[0][y].room[m]=null,!0):!1},E("已收起","Removed")),"remove");else for(const[O,Vt]of Object.entries(Hn))Vt[3]&&!Ni(d,O)||F(h,E(...Vt),()=>St(Xt=>{var ie;const Wt=(ie=Xt.plots[0][y]).room??(ie.room=Array(Vl.length).fill(null)),Rt=Eu(Xt,0,m,y,O);if(Wt[m]||!Rt)return!1;if(Vt[3]){if(!Ni(Xt,O))return!1;Re(Xt,O,-1)}return Wt[m]={id:O,pos:Rt},!0},E("已摆放","Placed")),O);F(h,E("出门","Outside"),dt,"outside");return}if(v===3){const ct=d.events.find(Vt=>Vt.which===m),Tt=To[m],O=[E("建好房屋，等伙伴回家休息。","Build a home and wait for a resident to rest."),E("留一朵盛开的花，等伙伴来访。","Leave a flower in bloom for a visitor."),E("摆放装饰，等两位伙伴相聚。","Place a decoration and let two friends meet.")];ht.textContent=ct?ct.actors.map(ge).join(" × ")+" · "+E(Tt[0],Tt[1])+" — "+E(Tt[2],Tt[3])+" +"+Hi(Tt[4]):"◇ "+O[m];return}const bt=d.plots[v][m];function Dt(ct,Tt,O){return F(h,Tt,()=>St(Vt=>la(Vt,v,m,ct),O),ct)}if(bt)if(v===1){ht.id="growing";const ct=Ei(bt);ht.textContent=Mt(bt.id)+" · "+(ct?E("盛开","In bloom"):Math.ceil((bt.due-Date.now())/1e3)+" s")+(bt.tended?E(" · 伙伴照料 −15 秒"," · Tended −15 s"):"");const Tt="+"+Hi(bt.id==="lily"?[0,3,1]:[2,1,1]);ct?Dt("harvest",E("收获 ","Harvest ")+Tt,Tt):Dt("water",bt.water?E("已浇水","Watered"):E("浇水 −30 秒","Water −30 s"),E("嫩芽舒展开了。","The leaves unfurl.")).disabled=!!bt.water}else{const ct=Hi(Ws[bt.id][3]);if(ht.textContent=Mt(bt.id)+" · "+E("拖动或点空地移动","Drag or tap empty ground"),Ft(),v===0&&F(h,E("进屋","Enter"),()=>Z(m),"enter"),(wt=bt.room)!=null&&wt.some(Boolean)){ht.textContent+=E(" · 拆除前请收起家具"," · Remove furniture before reclaiming");return}Dt("store",E("拆回材料 ","Reclaim ")+ct,"+"+ct)}else{ht.textContent=I;for(const[ct,[Tt,,,O]]of Object.entries(Ws)){if(Tt!==v)continue;const Vt=Dt(ct,Mt(ct)+" · "+Hi(O),Mt(ct)+" ✧ "+E("已放置","Placed"));Vt.disabled=O.some((Xt,Wt)=>d.bag[Wt]<Xt)}}}function it(){var Ft;if(o(T),T.clear(),y>=0){const bt=d.plots[0][y],Dt=new Le;T.add(Dt),af(Dt,bt.id==="cottage"?"room":"tower");for(const At of[-2,2])r(Dt,16758384,1.7,1.68,.74).position.set(At,1.68,-2.72);(Ft=bt.room)==null||Ft.forEach((At,wt)=>{if(!At)return;const ct=new Le;if(T.add(ct),ct.position.set(At.pos[0],0,At.pos[1]),ct.rotation.y=(At.angle||0)*Math.PI/4,ct.userData.handle=[0,wt],af(ct,At.id),At.id==="light"&&r(ct,16764800,1.6,1.2,.76),wt===m){const Tt=new le(new we(Hn[At.id][2],.025,6,32),new Ae({color:7929855}));Tt.rotation.x=Math.PI/2,Tt.position.y=.065,ct.add(Tt)}});return}let K,tt=null;const _t=bt=>(bt.userData.plot=tt,K?(bt.position.sub(K.position),K.add(bt)):T.add(bt),bt),vt=(...bt)=>_t(s(...bt)),Et=(bt,Dt,At,wt,ct,Tt)=>_t(n(new De(wt,wt*1.15,ct,10),Tt,bt,Dt,At)),ht=16763765;d.plots.forEach((bt,Dt)=>bt.forEach((At,wt)=>{const[ct,Tt]=$r(d,Dt,wt);K=new Le,T.add(K),K.position.set(ct,0,Tt),K.rotation.y=((At==null?void 0:At.angle)||0)*Math.PI/4,At&&(K.userData.handle=[Dt,wt]),tt=[Dt,wt];const O=d.plots[Dt][wt],Vt=Dt===v&&wt===m;if((Vt||!O&&v===Dt)&&(_t(n(new we([.87,.53,.52][Dt],Vt?.045:.015,5,32),Vt?8454143:ht,ct,.09,Tt,!0)).rotation.x=Math.PI/2),!!O)if(Dt===0){const Xt=O.id==="observatory",Wt=Xt?1.82:1.16;Et(ct,Wt/2,Tt,.64,Wt,Xt?5334686:11693157);for(const ie of[.1,Wt])Et(ct,ie,Tt,.71,.085,ht);if(Xt)vt(.71,3575219,ct,Wt,Tt).scale.y=1.03,_t(n(new we(.53,.035,6,28),ht,ct,Wt+.69,Tt,!0)).rotation.z=.5;else for(let ie=0;ie<3;ie++)_t(n(new yn(1-.2*ie,.86,10),[4732788,8474777,13137308][ie],ct,Wt+.39+ie*.33,Tt));vt(.095,ht,ct,Wt+1.51,Tt,!0);const Rt=vt(.3,ht,ct,.38,Tt+.62,!0);Rt.scale.set(.8,1.55,.4),r(Rt,ht,1.9,0,.8);for(const ie of[-.46,.46])vt(.11,ht,ct+ie,Wt-.29,Tt+.46,!0)}else if(Dt===1){Et(ct,.08,Tt,.44,.17,9918068);const Xt=Ei(O),Wt=O.id==="lily",Rt=Xt?.77:O.water?.52:.33;Et(ct,Rt/2,Tt,.04,Rt,6344864);for(const Yt of[-1,1])vt(.19,5952660,ct+Yt*.15,.28,Tt).scale.set(1,.4,.52);const ie=Wt?16756191:8584683;if(Xt)for(let Yt=0;Yt<6;Yt++){const U=Yt*Math.PI/3,A=vt(.138,ie,ct+Math.cos(U)*.21,Rt+Math.sin(U)*.19,Tt,!0);A.scale.set(Wt?1.45:1,Wt?.72:1.55,.8),A.rotation.z=U}const Zt=vt(.14,Xt?ht:ie,ct,Rt,Tt+.06,!0);Xt&&r(Zt,ie,1.7,0,.8)}else{const Xt=O.id==="crystal";if(Et(ct,.54,Tt,.045,1.08,ht),vt(.08,16764531,ct,.64,Tt+.16,!0).scale.set(.6,1.25,1.65),O.id==="chime"){Et(ct,1.16,Tt,.39,.09,ht);for(let Rt=-1;Rt<=1;Rt++)Et(ct+Rt*.23,.85,Tt,.034,.65-.17*Math.abs(Rt),8519679)}else{const Rt=Xt?7728895:ht,ie=_t(n(Xt?new me(.37):new Ge(.253,12,8),Rt,ct,1.13,Tt,!0));ie.scale.y=1.37,r(ie,Rt,2.25,0,.94)}}})),K=null,tt=null;for(const bt of d.events)if(bt.which===2&&(_t(n(new we(.72,.032,6,40),ht,0,1.19,0,!0)).rotation.x=1.2),bt.which===1)for(let Dt=0;Dt<9;Dt++)vt(.044,16449400,Math.sin(Dt*2.4)*1.94,.6+.54*Math.sin(Dt),1.6+.5*Math.cos(Dt),!0);M=d.plots[1].map(bt=>+Ei(bt)).join("")}at(),it();const Pt=performance.now();function et(K){var Et;const tt=K.intersectObjects(T.children,!0).find(ht=>{var Ft;return((Ft=ht.object.parent)==null?void 0:Ft.userData.handle)||ht.object.userData.plot});if(!tt){if(!x()||!(y>=0?(Et=d.plots[0][y].room)==null?void 0:Et[m]:d.plots[v][m]))return;const Ft=K.ray.intersectPlane(new Rn(new $(0,1,0),0),new $);if(!Ft)return;const bt=[Ft.x,Ft.z];if(!ao(d,v,m,bt,y)){L(E("这里没有足够的空间","Not enough space here"));return}St(Dt=>{var wt;const At=y>=0?(wt=Dt.plots[0][y].room)==null?void 0:wt[m]:Dt.plots[v][m];return!At||!ao(Dt,v,m,bt,y)?!1:(At.pos=bt,!0)},E("已移动","Moved"));return}const[_t,vt]=tt.object.parent.userData.handle||tt.object.userData.plot;if(S&&_t===0)return Z(vt);S=!1,v=_t,m=vt,at(),it()}function lt(){const K=new Date().toDateString();if(!d.plots[0].some(Boolean)||d.daily===K||!c().length)return;const tt=c()[0].name,_t=en(vt=>vt.daily===K||!vt.plots[0].some(Boolean)?!1:(vt.daily=K,vt.bag[1]++,vt.bag[2]++,!0));_t?(d=_t,at(),L(ge(tt)+E("分享星果，送来今日礼物 · 月露 +1 · 星砂 +1"," shared star fruit. Daily gift · Dew +1 · Dust +1"))):_t===!1&&L(w)}function J(K,tt){const _t=Math.floor(Math.max(0,K-Pt)/6e3)%4;if(_t===3)return;const vt=d.plots[_t],Et=vt.flatMap((At,wt)=>At?[wt]:[]);if(!Et.length)return;const ht=Et[(_t===2?Math.floor(tt/2):tt)%Et.length],[Ft,bt]=$r(d,_t,ht),Dt=(vt[ht].angle||0)*Math.PI/4;return _t===0?[Ft+Math.sin(Dt)*1.1+(tt%2?1:-1)*.42,.6,bt+Math.cos(Dt)*1.1]:[Ft+(tt%2?1:-1)*(.47+.2*Math.floor(tt/2)),_t===0?.62:1.3,bt+(_t===0?1.03:.35)]}function xt(K,tt){if(Y.active||y>=0)return;const _t=Math.floor(K/1e3);if(_t===b)return;b=_t;const vt=Math.max(0,K-Pt),Et=c().map(Dt=>Dt.name),ht=Math.floor(vt/6e3)%4;if(!tt&&Et.length&&vt%6e3>1900&&ht<3){const Dt=d.plots[1].findIndex(At=>At&&!At.tended&&!Ei(At));if(ht===1&&Dt>=0&&St(At=>la(At,1,Dt,"tend"),ge(Et[0])+E("帮花圃浇了水。"," watered the garden.")),!(ht===0&&vt<24e3&&oo(d)===1)&&!d.events.some(At=>At.which===ht)&&d.plots[ht].some(At=>At&&(ht!==1||Ei(At)))&&(ht!==2||Et.length>=2)){const At=To[ht];St(wt=>ff(wt,ht,Et),"✧ "+E(At[0],At[1])+" · "+E(At[2],At[3])+" +"+Hi(At[4]))}}M!==d.plots[1].map(Dt=>+Ei(Dt)).join("")&&(it(),at());const Ft=h.querySelector("#growing"),bt=d.plots[1][m];Ft&&bt&&!Ei(bt)&&(Ft.textContent=Ft.textContent.replace(/\d+ s/,Math.ceil((bt.due-Date.now())/1e3)+" s"))}return{target:J,update:xt,tap:et,feast:lt,drag:Y,move(K){Y.move(K,d)},refresh(K){d=K,at()},get editing(){return x()},get inside(){return y},get walking(){return S},get radius(){return bu(d)},get plots(){return d.plots},get cabin(){return d.plots[0][y]},walk(){S=!S,v=-1,at(),it()},blocked(K,tt){return d.plots[0].some((_t,vt)=>{if(!_t)return!1;const[Et,ht]=$r(d,0,vt);return Math.hypot(K-Et,tt-ht)<.88})}}}function S_(i,t,e,n,s,r,o,a,c,l,f){const u=new hr,p=new an(42,1,.1,80);u.background=new ne(1381440),u.fog=new As(3154003,.036),u.add(new pr(16772863,8939770,2));const h=new ws(16772016,2.3);h.position.set(-4,7,4),u.add(h);const g=(J,xt,K,tt,_t,vt=!1)=>{const Et=new le(J,vt?new Ae({color:xt}):new fn({color:xt}));return Et.position.set(K,tt,_t),u.add(Et),Et},v=(J,xt,K)=>g(new De(J,J*.92,.22,64),K,0,xt,0),m=(J,xt,K,tt,_t,vt)=>g(new Ge(J,20,12),xt,K,tt,_t,vt),d=16766615;v(4.4,-.32,5720451),v(4.3,-.15,3372407);for(const J of[1.05,4.29])g(new we(J,.035,6,80),d,0,.01,0,!0).rotation.x=Math.PI/2;const _=[u.children[2],u.children[3],u.children[5]];v(1,.01,3775424);const b=m(1.12,16770748,0,3,-5,!0);e(b,d,7,0,.88);for(const J of[1.45,1.58])g(new we(J,.014,6,80),d,0,3,-5,!0);for(const J of u.children.slice(u.children.indexOf(b)))J.userData.celestial=!0;const M=n(u,950,9,8,16769195,.08);for(let J=0;J<13;J++){const xt=J*.31-.3,K=Math.cos(xt)*3.82,tt=-Math.sin(xt)*3.82,_t=.6+J*7%5*.19;g(new De(.045,.11,_t),7753847,K,_t/2,tt),m(.55,J%2?9788065:3438978,K,_t,tt).scale.y=1.3,m(.34,14323112,K-.28,_t+.32,tt+.15)}const y=u.children.slice(u.children.indexOf(M)+1),S=m(.15,16756067,0,.65,0,!0);e(S,d,1.7,0,.95);for(let J=0;J<8;J++){const xt=J*Math.PI/4,K=m(.15,16754887,.38*Math.sin(xt),.29,.38*Math.cos(xt));K.scale.set(.85,.45,1.85),K.rotation.order="YXZ",K.rotation.y=xt,K.rotation.x=-.28}const x=new Ms(new me(.065),new Ae,160);u.add(x);for(let J=0;J<x.count;J++){const xt=3.15+.88*Math.abs(Math.sin(J*7));x.setMatrixAt(J,new ye().makeTranslation(xt*Math.cos(J*2.4),.1+.09*Math.sin(J),xt*Math.sin(J*2.4))),x.setColorAt(J,new ne([16756703,16769689,9108462][J%3]))}const T=u.children.slice(2);_.push(x);const I=document.createElement("div");I.id="haven",I.innerHTML='<h2>✧　月湾家园　✧</h2><div></div><section style="position:static;transform:none"><p aria-live="polite"></p><button>召集</button><button>星契组队</button><button>下一组</button><button>回馆</button></section>',i.append(I);const[w,L,F,R]=I.querySelectorAll("button"),V=I.querySelector("p"),k=ps(),N=ur(k),z=[...new Set([...N,...Object.keys(k.friends).filter(J=>ln(J,k).unlocked)])];let Y=0,P=[],Z=0;const dt=J=>J.traverse(xt=>{var K,tt;xt.isInstancedMesh&&xt.dispose(),(K=xt.geometry)==null||K.dispose(),(tt=xt.material)==null||tt.dispose()});function Mt(){for(const xt of P)u.remove(xt),dt(xt);P=z.slice(Y,Y+6).map(xt=>{const K=Es(xt,u,null,e,ln(xt,k));return K.name=xt,K.scale.setScalar(2.3),K});const J=ca(N,k);I.querySelector("div").textContent=z.length+" 位居民　"+(J?N.join(" × ")+" · "+J.rank:"轻触星灵，听听它的心事"),V.textContent=P.length?P.map(xt=>xt.name).join("　"):"在两场梦里结识同一位伙伴，积累 5 ♥ 后入住",F.hidden=z.length<=6,w.hidden=!P.length,Qr(I)}Mt();const St=M_({ui:I,note:V,world:u,make:g,orb:m,glow:e,dispose:dt,ping:r,pets:()=>P,routeWeek:f}),at=__({world:u,cam:p,ui:I,room:i,keys:a,joy:c,reset:l,garden:St,sun:h,stars:M,still:s,terrain:T,rim:_,woods:y,moon:b,make:g,note:V}),it=x_({ui:I,garden:St,world:u,names:z,ping:r,reset:l,still:s,note:V});F.onclick=()=>{Y=Y+6>=z.length?0:Y+6,Mt()},w.onclick=()=>{Z=performance.now()+6500,r(784),V.textContent=P.map(J=>J.name).join("、")+"围在月泉边分享星果。",Qr(V),St.feast()},L.onclick=()=>{o(),Tu()},R.onclick=o;const Pt=new Fl,et=new $;function lt(J){return Pt.setFromCamera(new qt(J.clientX/innerWidth*2-1,1-J.clientY/innerHeight*2),p),Pt}return{start(J){var xt;St.walking||(xt=St.drag)==null||xt.start(lt(J),St.inside)},move(J,xt,K,tt){var _t;St.walking?at.look(xt,K):tt>=6&&((_t=St.move)==null||_t.call(St,lt(J)))},finish(J){var xt;(xt=St.drag)==null||xt.finish(J)},tap(J){if(Pt.setFromCamera(new qt(J.clientX/innerWidth*2-1,1-J.clientY/innerHeight*2),p),St.editing&&St.inside<0)return St.tap(Pt);const xt=Pt.intersectObjects(P,!0)[0];if(!xt)return it.tap(Pt)||St.tap(Pt);let K=xt.object;for(;K.parent!==u;)K=K.parent;K.userData.happy=performance.now()+2e3,r(660);const tt=P.find(vt=>vt!==K),_t=tt&&ca([K.name,tt.name],k);V.textContent=_t!=null&&_t.count?K.name+"「和"+tt.name+"一起走过 "+_t.count+" 场梦了。下次去"+_t.site+"吧！」":K.name+"「"+ln(K.name,k).voice+"」",Qr(V),(St.inside>=0||St.walking)&&(V.textContent=ge(K.name)+" · "+at.activity(P.indexOf(K),performance.now())),tt&&(tt.userData.happy=performance.now()+1500)},frame(J){it.update(),it.active||St.update(J,J<Z),at.frame(J);const xt=s?0:J*.001;S.position.y=.64+.08*Math.sin(xt*2),S.scale.setScalar(J<Z?1.8:1),M.rotation.y=xt*.035,P.forEach((K,tt)=>{const _t=J<Z&&St.inside<0,vt=J<K.userData.happy,Et=tt*6.283/P.length+1.57+xt*.36,ht=(xt+tt*.28)%24,Ft=ht>18&&!_t,bt=ht>11&&!Ft&&!_t,Dt=Ft?(tt%2?2:-2)+(Math.floor(tt/2)-1)*.55:bt?tt%2?.57:-.57:Math.sin(Et)*(_t?1.28:2.32),At=Ft?-.72+Math.floor(tt/2)*.44:bt?1.7-Math.floor(tt/2)*1.48:Math.cos(Et)*(_t?1.28:2),wt=(Ft?.42:1.02)+(vt?.65:0)+Math.sin(xt*(bt?6:2)+tt)*.12,ct=!_t&&(it.target(K.name,J)||at.routine(tt,J)||St.target(J,tt));K.scale.setScalar(St.inside>=0?1.57:2.3),ct&&St.inside>=0&&(ct[0]=vs.clamp(ct[0],-2.6,2.6),ct[2]=vs.clamp(ct[2],-2.6,2.6)),K.position.lerp(ct?et.set(ct[0],ct[1]+(vt?.65:0)+Math.sin(xt*2)*.08,ct[2]):et.set(Dt,wt,At),s||!K.userData.ready?1:.055),K.userData.ready=!0,K.rotation.y=bt||_t?-Math.sign(Dt)*1.12:Math.sin(Et)*.36,ct&&(K.rotation.y=tt%2?-1:1),K.rotation.z=(ct?ct[1]<1:Ft)?1.02:Math.sin(xt*3+tt)*.13}),t.render(u,p)},dispose(){it.dispose(),at.dispose(),dt(u),I.remove()}}}function y_(i,t,e,n){const s=document.createElement("div");s.id="quest",s.innerHTML='<div class="chapter"></div><button id="journey"></button><div id="choice" hidden><button>Keep</button><button>Release</button></div><div id="reply" role="status"></div>',i.append(s);const[r,o,a,c]=s.children,l=document.createElement("div");l.id="seal";const f=document.createElement("div");l.append(f);for(const m of t.symbols){const d=document.createElement("button");d.textContent=m,d.onclick=()=>{t.rune(m,e),v()},l.append(d)}const u=document.createElement("button");u.id="cast",u.onclick=()=>{n(),t.cast(e),v()},c.before(l,u);const p=(m,d)=>{d=ge(d),m.textContent!==d&&(m.textContent=d)},h=document.createElement("div");h.id="conversation",h.setAttribute("role","dialog"),i.append(h),h.hidden=!0;let g=null;const v=()=>{var b,M,y;const m=t.talk.current;if(m!==g&&(g=m,h.hidden=!m,i.classList.toggle("talking",!!m),h.replaceChildren(),m)){n(),t.stop();const S=document.createElement("strong"),x=document.createElement("p");S.textContent="✧　"+m.name+(m.rank?"　"+m.rank:""),x.textContent=m.line,h.append(S,x),m.options.forEach(([T],I)=>{const w=document.createElement("button");w.textContent=T,w.onclick=()=>{t.talk.current===m&&(e(620+I*100),t.talk.choose(I),v())},h.append(w)}),Qr(h),h.scrollTop=0,h.querySelector("button").focus({preventScroll:!0})}if(m)return;const d=t.step;p(r,"✧ "+t.title+"　"+Math.min(t.index+1,t.steps.length)+" / "+t.steps.length);const _=t.talk.partner;if(u.hidden=!_||!d||t.nearby&&!t.locked||!t.locked&&t.guide,u.hidden||p(u,t.talk.pair?"♢ "+t.talk.pair.names.join(" × ")+" · "+(t.talk.pair.count>=3?"三术合一":t.talk.pair.name):"✧ "+t.talk.visitor+" · "+(t.locked?((b=_.form)==null?void 0:b.id)==="moon"?"月读解印":"点亮一纹":((M=_.form)==null?void 0:M.id)==="wind"?"乘风追踪":((y=_.form)==null?void 0:y.id)==="bloom"?"花域寻踪":"星术引路")),l.hidden=!t.locked,t.locked&&p(f,"Tap in order　"+t.code.map((S,x)=>x<t.progress?"✓":S).join("  ")),o.hidden=!d||t.locked,a.hidden=!!d||!!t.answer,d){const S=d.prompt;p(o,t.nearby?"✦ "+S+" · Act":t.guide?"Stop · "+S:"Go to "+d.label+"　"+t.distance),o.classList.toggle("ready",t.nearby)}p(c,t.message||(!d&&!t.answer?"Where should the starlight go?":"")),s.hidden=!!t.answer&&!t.message};return o.onclick=()=>{n(),t.act(e),v()},a.children[0].onclick=()=>{t.finish("keep",e),v()},a.children[1].onclick=()=>{t.finish("release",e),v()},{update:v,activate:()=>{o.hidden||o.click()}}}const b_=/小魔女|魔法师|巫师|女巫|星术师|王子|公主|女王|国王|小精灵|精灵|旅人|探险家|水手|妈妈|爸爸|奶奶|爷爷|朋友|同学|姐姐|妹妹|哥哥|弟弟|陌生人|小女孩|小男孩|老师|外婆|外公|伙伴|小孩|孩子/g,w_=/[黑白橙橘金灰]?(?:色的?|小)?(?:狐狸|猫咪|猫(?!头鹰)|狗狗|狗|兔子|兔)/g,E_=/猫头鹰|夜枭|白鹿|小鹿|梅花鹿|鹿|鲸鱼|鲸|海豚/g,T_=/跳舞|起舞|旋转|挥手|招手|奔跑|跑步|追赶|追逐|逃跑|跳跃|蹦跳|跳起来|鞠躬|低头|哭泣|哭了|睡着|睡觉|打盹|躲藏|带路|跟随|点头|唱歌|飞翔|飞舞|飞行|飞起来/g,A_=/(?:没有|并没有|并未|并不|不会|没|别|不再|从未|不是|不想|不敢|无法|不能|不)(?:一只|一个|在|再|任何|看到|看见|正在|了|地)*$/,al=i=>{var t;return((t=i.match(/猫头鹰|狐狸|猫|狗|兔|鹿|鲸|海豚/))==null?void 0:t[0])||i};function R_(i){var v,m;const t=i.replace(/(?:没有|没|并无|不存在|未曾)(?:看见|看到|遇到|遇见|出现)?(?:一只|一个|任何|了)?(?:猫头鹰|白鹿|小鹿|鹿|白狐狸|狐狸|小猫|猫|狗|兔子|鲸鱼|灯塔|城堡|木屋|神社|下雨|下雪|妈妈|爸爸|妹妹|哥哥)/g,""),e=[...new Set(t.match(b_)||[])].slice(0,4),n=[...new Set(t.match(w_)||[])].slice(0,3),s=[...e,...n,...t.match(E_)||[]].sort((d,_)=>_.length-d.length),r=new RegExp([...s,"我们","我","她","他","它"].join("|"),"g"),o=new Map;let a=[],c,l;for(const d of t.split(/[，。！？、；,!?\n]|然后|接着|后来|最后|随后/)){const _=[...d.matchAll(r),...d.matchAll(T_)].sort((M,y)=>M.index-y.index);let b=-1;for(const M of _){const y=M[0],S=d.slice(0,M.index);if(!A_.test(S))if(s.includes(y)||/^(我|我们|他|她|它)$/.test(y)){let x=y;if(y==="它"&&(x=l),(y==="他"||y==="她")&&(x=c),e.includes(x)?c=x:s.includes(x)&&(l=x),y==="我们"){a=e;continue}if(!x)continue;a=b>=0&&/^(和|与|跟|还有)$/.test(d.slice(b,M.index))?[...a,x]:[x],b=M.index+y.length}else for(const x of a){if(x==="我")continue;const T=al(x);o.has(T)||o.set(T,[]),o.get(T).push(y)}}}const f=/丢失|遗失|弄丢|丢了|找不到|寻找|找回|搜寻|藏着|藏起/.test(t),u=/迷路|受伤|走散|被困|害怕|哭泣|救出|救了|救下/.test(t),p=(v=t.match(/钥匙|项链|花束|戒指|贝壳|羽毛|信封|[一封]信(?!号)|宝石|星星|月亮|灯笼|提灯|愿灯|水晶|铃铛|蝴蝶|花瓣/))==null?void 0:v[0],h=p!=null&&p.endsWith("信")?"信笺":p||(u?"暖光":"星砂"),g=(m=t.match(/(?:交给|还给|送给|递给|送到|给了)(?:了)?([^，。！？]{1,12})/))==null?void 0:m[1];return{text:t,people:e,animals:n,actions:o,action:d=>{var _;return((_=o.get(al(d)))==null?void 0:_.join(" "))||""},lost:f,rescue:u,item:h,gift:p,recipient:g}}const oa={星角鹿:/白鹿|小鹿|鹿/,月光猫头鹰:/猫头鹰|夜枭/,星鲸:/鲸鱼|鲸|海豚|鱼/,朱砂鸟居:/神社|鸟居|古寺|寺庙|樱花/,引航灯塔:/灯塔|海岸|海边|海岛|航海/,松林小屋:/木屋|雪夜|雪村|小屋|山村|风车/,星塔:/城堡|宫殿|塔楼|城市|小镇/,愿灯:/提灯|灯笼|愿灯|一盏/,星瓶:/星瓶|花瓶|魔法瓶/};function C_(i,t,e){var v,m;const{text:n,item:s,lost:r,rescue:o,recipient:a}=i,c=[],l=[],f=new Set;for(const d of t){const{name:_}=d;if(f.has(_))continue;f.add(_);const b=n.search(oa[_]||_);if(b<0)continue;const M=/鸟居|灯塔|小屋|星塔|愿灯|星瓶/.test(_),y=_==="松林小屋"?((v=n.match(/小屋|木屋|风车/))==null?void 0:v[0])||"木屋":_==="引航灯塔"?"灯塔":_==="朱砂鸟居"?n.includes("神社")?"神社":"鸟居":oa[_]?n.match(oa[_])[0]:_,S=i.action(_),x=M?/灯|塔/.test(_)?"点亮":y==="风车"?"转动":/小屋/.test(_)?"敲门":"唤醒":o?"安抚":/睡/.test(S)?"轻唤":/跳舞|起舞/.test(S)?"共舞":/挥手|招手/.test(S)?"挥手":"结伴",T={at:b,target:d,label:y,verb:x,kind:M?"place":"meet"};(M?l:c).push(T)}c.sort((d,_)=>d.at-_.at),l.sort((d,_)=>d.at-_.at);const u=a&&c.find(d=>a.includes(d.label)||a.includes(al(d.label))),p=c.filter(d=>d!==u).slice(0,2),h={kind:"collect",label:s,verb:r?"找回":"拾取",at:i.gift?n.indexOf(i.gift):1/0};if(p.push(h),l.length&&p.push(...l.slice(0,2)),p.sort((d,_)=>d.at-_.at),o&&l.length&&c.length&&!u){const d=l[l.length-1],_=p.indexOf(d);_>=0&&p.splice(_,1),p.push({...d,verb:"护送至"})}u?p.push({...u,kind:"give",verb:"交给"}):r&&c.length&&!o&&p.push({...c[0],kind:"give",verb:"归还"}),(p.length===1||s==="钥匙"||e||/穿过|追逐|带路|跟着|逃离/.test(n))&&p.splice(p.at(-1).kind==="give"?p.length-1:p.length,0,{kind:"cross",label:e?"云上星环":"回声之门",verb:s==="钥匙"?"解锁":"穿过"});const g=u?s+"的归途":o?"迷途相遇":r?"失落的"+s:e?"逐风之旅":l.length?l[0].label+"之约":c.length?c[0].label+"的邀请":"拾光之旅";for(const d of p){const{verb:_,label:b}=d;d.prompt={归还:"把"+s+"还给"+b,共舞:"与"+b+"共舞",结伴:"邀请"+b+"同行",挥手:"向"+b+"挥手",敲门:"敲响"+b+"的门",护送至:"护送"+((m=c[0])==null?void 0:m.label)+"到"+b}[_]||_+b}return{title:g,steps:p}}function P_(i,t,e){var z,Y;const{text:n,item:s}=t,o=((z=e.find(P=>P.kind==="place"))==null?void 0:z.label)||(/海|鲸/.test(n)?"潮汐深处":/森林|树/.test(n)?"林间":"夜空"),[a,c,l]=/雪|冬/.test(n)?["雪中火种","积雪下面，有一团火一直没有熄灭。","❄"]:/海|船|鲸/.test(n)?["潮汐贝壳","退潮的时候，有只贝壳叫了你的名字。","≈"]:/花|神社|鹿/.test(n)?["月下花种","有一颗种子只在月光下发芽。","❀"]:["迷途星核","有颗星星一直找不到回家的路。","✦"],f=((Y=e.find(P=>P.kind==="meet"||P.kind==="give"))==null?void 0:Y.label)||"守梦人";function u(P){return/狐/.test(P)?"嘘，听听我尾巴上的铃声。":/鹿/.test(P)?"我角上的光，能照见藏起来的路。":/猫头鹰/.test(P)?"咕，我在树梢看见了另一条路。":/猫/.test(P)?"喵，月亮把秘密藏在了爪印里。":/狗/.test(P)?"汪！我闻到一条熟悉的小路。":/兔/.test(P)?"我的耳朵听见了地下的回声。":/鲸/.test(P)?"跟着我的歌声，别怕深水。":/奶奶|外婆|妈妈/.test(P)?"慢些走，我还记得你小时候的愿望。":/妹妹|弟弟/.test(P)?"你终于来了！我想给你看个秘密。":"我在"+o+"等你很久了。"}const p=t.rescue?"我一路走到这里，却找不到回去的路。":t.lost?"我知道"+s+"掉在哪里了。":/伤心|难过|孤独|哭/.test(n)?"你不用一个人走完这段路。":"你也听见那阵回声了吗？",h=e.find(P=>["meet","give"].includes(P.kind))||e[0],g=[],v=new Set,m=Au(i),d=m?ca(ur()):null,_=e.filter(P=>P.kind==="meet"||P.kind==="give").map(P=>P.label).find(P=>{var Z;return(Z=Ao(i,P))==null?void 0:Z.memories.some(dt=>dt.id!==i.id)}),b=m||_,M=b&&Ao(i,b),y=M==null?void 0:M.memories.find(P=>P.id!==i.id),S=m?M??ln(m):null,x=S==null?void 0:S.form,T=m&&y;function I(P,Z){const dt=Ao(i,P);return dt?dt.line+" "+Z:Z}let w="direct",L=null;function F(P,Z,dt){const Mt=ln(P);L={name:P,line:Z,options:dt,rank:i.id==="SKY"||P==="守梦人"?"":Mt.rank+" ♥ "+Mt.score}}function R(P,Z){const dt=P.label;if(P===h)F(f,I(f,u(f)+p),[["一起继续走",Z],["问起另一条路",()=>{F(f,c+" 如果绕道去找它，你愿意吗？",[["去找"+a,()=>{w="detour",e.splice(e.indexOf(P)+1,0,{kind:"secret",label:a,verb:"探查",prompt:"探查"+a}),Z()}],["先完成约定",Z]])}]]),y&&L.options.push([T?"✦ 与"+b+"缔结星契":"✧ 追寻"+b+"的旧梦",()=>{F(b,M.line+" 那场梦留下了一盏灯。我们把它带来吧。",[["接起两场梦",()=>{w=T?"pact":"memory",e.splice(e.indexOf(P)+1,0,{kind:"beacon",label:"旧梦之灯",prompt:"唤回《"+y.title+"》",memory:!0}),Z()}],["留在此刻",Z]])}]),x&&L.options.push(["✦ "+b+" · "+x.site,()=>{e.splice(e.indexOf(P)+1,0,{kind:"beacon",trial:!0,label:x.site,prompt:"与"+b+"探查"+x.site}),Z()}]),d!=null&&d.count&&L.options.push(["♢ 双人秘境 · "+d.site,()=>{e.splice(e.indexOf(P)+1,0,{kind:"beacon",duo:!0,label:d.site,prompt:d.action}),Z()}]);else if(P.duo)F(m,d.line,[["听听"+d.names[1]+"的想法",()=>F(d.names[1],d.reply,[[d.action,()=>{w="duet",Z()}],["留待下次",Z]])]]);else if(P.trial){const Mt=()=>F(b,S.voice+" 《"+y.title+"》的光落在这里。"+x.story,[[x.answers[0],()=>{w="trial",Z()}],[x.answers[1],()=>F(b,"光慢慢暗了下去。要不要再试一次？",[["再试一次",Mt],["让它安睡",Z]])]]);Mt()}else if(P.memory)F(b,(y.gift?"你送的"+y.gift:"那束星光")+"还在。要把它带到下一场梦吗？",[["一起守护它",Z],["把光送回过去",()=>{w=T?"homecoming":"echo",Z()}]]);else if(P.kind==="secret")F(f,"它在你手心里发亮。你想把这点光留给谁？",[["送给"+f,()=>{w="bond",Ys(i,f,"gift",a),Z()}],["让它照亮"+o,()=>{w="beacon",e.splice(e.indexOf(P)+1,0,{kind:"beacon",label:"许愿台",prompt:"在许愿台点灯"}),Z()}]]);else if(P.kind==="meet"||P.kind==="give"){const Mt=P.kind==="give";F(dt,Mt?"这是给我的"+s+"吗？我还以为再也见不到它了。":u(dt)+"要我陪你走一段吗？",[[Mt?"把它交给你":"请跟我来",Z],["说起"+f,()=>F(dt,(w==="bond"?"我认得那束光。":"原来你们遇见了。")+"我会在这里留一盏灯。",[["点亮约定之灯",()=>{e.splice(e.indexOf(P)+1,0,{kind:"beacon",label:"约定之灯",prompt:"点亮约定之灯"}),Z()}]])]])}else Z()}function V(P,Z){L||F(P,I(P,u(P)),[["下一步去哪儿？",()=>F(P,Z?"去找"+Z.label+"吧。青色星芒会指路。":"你的故事已经走到尽头，下次也许会不同。",[["谢谢你",()=>{}]])],["晚点见",()=>{}]])}function k(P){const Z=L==null?void 0:L.options[P];if(!Z)return;const dt=Cu(L.name);Ys(i,dt,"choice",Z[0]),L.main&&v.add(dt),L.main&&g.push(L.name+" · "+Z[0]),L=null,Z[1]()}function N(P){if(w==="duet")return{named:d.ends[P?0:1],ending:d.names.join("和")+"在"+d.site+"一同"+d.action+"。"+(P?"你把这段回忆带回了伙伴家园。":"它化作星光，为后来的人指路。"),choices:g.slice()};if(w==="trial")return{named:(S.master?"星耀 · ":"")+x.ending[P?0:1],ending:b+"与你唤醒了"+x.site+"。"+x.result[P?0:1]+(S.master?" 从此，两场梦之间多了一扇只有你们能打开的星门。":""),choices:g.slice()};if(y&&["memory","pact","homecoming","echo"].includes(w))return{named:{memory:["昨日来信","隔梦相望"],echo:["回声邮局","逆流的星"],pact:["双梦守望者","并翼星河"],homecoming:["归途灯塔","穿梦信使"]}[w][P?0:1],ending:b+(["homecoming","echo"].includes(w)?"把灯送回了《"+y.title+"》。":"把《"+y.title+"》的灯带到了这里。")+(P?"两场梦在瓶中相连。":"天上多了一道星桥。"),choices:g.slice(),source:y.id};const Z=w==="bond"?P?"掌心的约定":"两颗同行星":w==="beacon"?P?"不灭的灯":"星河归途":P?"瓶底留光":"夜空来信",dt=w==="bond"?f+"收下了"+a+"，"+(P?"把一半光藏进了你的口袋。":"你们的影子化作并肩的双星。"):w==="beacon"?o+(P?"从此有了一盏永不熄灭的灯。":"亮起了一条通向银河的小路。"):f+(P?"在瓶底留下一枚印记。":"抬头看着光点飞回星空。");return{named:Z,ending:dt,choices:g.slice()}}return{visitor:m,pair:d,partner:S,complete(P){var dt;const Z=[];if(m&&v.add(m),d){v.add(d.names[1]);const Mt=Ru(d,i);Z.push(Mt?"双人同行 "+Mt+" 场 · "+d.site:"小队羁绊未保存")}for(const Mt of v){if(Mt==="守梦人"||i.id==="SKY")continue;if(!Ys(i,Mt,"finish",P.named)){Z.push("羁绊未保存");continue}const St=ln(Mt);Z.push(Mt+" ♥ "+St.score+(St.unlocked?Mt===m||Mt===(d==null?void 0:d.names[1])?" · "+St.stage+(((dt=St.form)==null?void 0:dt.name)||""):" · 可邀请同行":""))}return Z.join("　")},get current(){return L},get branch(){return w},sign:l,begin(P,Z){R(P,Z),L&&P!==h&&["give","meet"].includes(P.kind)&&(L.line=I(L.name,L.line)),L&&(L.main=!0)},chat:V,choose(P){const Z=L==null?void 0:L.main;k(P),Z&&L&&(L.main=!0)},ending:N}}const Vs=Math.PI*2;function L_({d:i,story:t,art:e,scene:n,group:s,put:r,shape:o,glow:a,sparks:c,heights:l,flying:f,gold:u,white:p,burst:h}){const{title:g,steps:v}=C_(t,e.targets,f),m=P_(i,t,v),d=m.visitor?Es(m.visitor,n,e,a,m.partner):null,_=m.pair,b=_==null?void 0:_.names[1],M=b&&ln(b),y=b&&Es(b,n,e,a,M),S=(st,ut)=>{var H,X,q;return((X=(H=m.partner)==null?void 0:H.form)==null?void 0:X.id)===st||((q=M==null?void 0:M.form)==null?void 0:q.id)===st||(_==null?void 0:_.index)===ut||(_==null?void 0:_.count)>=3},x=S("wind",0),T=S("moon",1),I=S("bloom",2);let w=null;function L(st){if(!(!d||!O()||m.current)){if(w=O(),Ys(i,m.visitor,"skill",!0),b&&Ys(i,b,"skill",!0),st(880),Rt){const ut=T?Xt.length:1;for(let H=0;H<ut&&Rt;H++)Zt(Xt[Wt],st);return}wt=!Et,Ft=_?_.names.join(" × ")+" · "+_.name+" · "+(_.count>=3?"三术合一":_.power):m.visitor+"「"+m.partner.voice+"」",bt=Dt+2300}}const F=new Ae({color:8911615}),R=s(n),V=s(n),k=s(n),N=(st,ut,H,X)=>r(st,new le(new we(ut,H,6,40),X)),z=new me(1),Y=new tn,{item:P}=t;if(P==="钥匙"){N(R,.16,.037,u).position.y=.2,o(R,Y,u,0,-.16,0,.052,.46,.052);for(const st of[-.34,-.21])o(R,Y,u,.078,st,0,.15,.044,.052);R.rotation.z=-.54}else if(/信/.test(P)){o(R,Y,p,0,0,0,.65,.4,.06);for(const st of[-1,1])o(R,Y,u,st*.152,.082,.04,.364,.019,.014).rotation.z=st*.58;o(R,z,F,0,0,.06,.091)}else if(/星|光|砂/.test(P))for(let st=0;st<5;st++){const ut=Vs*st/5;o(R,z,u,.149*Math.sin(ut),.149*Math.cos(ut),0,.14,.24,.116).rotation.z=-ut}else if(/花|蝶|贝壳|羽毛/.test(P)){const st=new Ae({color:16759271});for(let ut=0;ut<7;ut++){const H=Vs*ut/7;o(R,z,st,.15*Math.sin(H),.15*Math.cos(H),0,.109,.192,.074).rotation.z=-H}o(R,z,u,0,0,.07,.133)}else N(R,.31,.019,u),o(R,z,F,0,0,0,.18,.28,.18);a(R,5372666,1.83,0,.94),N(V,1.46,.037,F),N(V,1.56,.018,u);for(let st=0;st<10;st++){const ut=Vs*st/10;o(V,z,p,Math.sin(ut)*1.51,Math.cos(ut)*1.51,0,.064,.143,.064).rotation.z=-ut}const Z=o(k,z,F,0,.35,0,.12,.24,.12);a(k,6160375,1.4,.35,.91),N(k,.42,.017,F).rotation.x=Math.PI/2;let dt=123;for(const st of i.id+i.text)dt=Math.imul(dt,31)+st.codePointAt(0)>>>0;const Mt=()=>(dt=Math.imul(dt,1664525)+1013904223>>>0)/4294967296,St=c(n,165,2.25,4.5,10027007,.14,Mt);St.visible=!1;const at=Mt()>.5?1:-1;R.position.set(at*(1.1+Mt()*1.45),0,-3-Mt()*5),V.position.set(-at*(1.3+Mt()*1.3),0,-8-Mt()*4),V.rotation.y=at*.22;const it=(st,ut)=>f?ut:l(st.x,st.z)+1.42,Pt=it(R.position,6+Mt()*3);V.position.y=it(V.position,8+Mt()*4);const et=s(n),lt=s(et),J=new Ae({color:16750543});for(let st=0;st<8;st++){const ut=st*Vs/8;o(lt,z,st%2?J:u,.27*Math.sin(ut),.27*Math.cos(ut),0,.125,.29,.093).rotation.z=-ut}a(lt,16751324,2.5,0,.89);const xt=s(et);N(xt,.39,.024,u),o(xt,z,p,0,0,0,.22,.46,.22),a(xt,16764528,3,0,.93);const K=new $,tt=new $,_t=new $;let vt=0,Et=!1,ht="",Ft="",bt=0,Dt=0,At,wt=!1,ct=0;const Tt=new $,O=()=>v[vt],Vt=["☾","✦","❀"],Xt=Array.from({length:3},()=>Vt[Math.floor(Mt()*3)]);let Wt=0,Rt=!1;const ie=s(V);N(ie,.62,.043,u),o(ie,new Ge(.174,20,12),u,0,.12,0,1),o(ie,Y,u,0,-.11,0,.16,.41,.13),ie.visible=P==="钥匙";function Zt(st,ut){if(!(!Rt||!Et)){if(st!==Xt[Wt]){if(I&&w===O()){Ft="花冠护住了已点亮的星纹",bt=Dt+1800,ut(440);return}Wt=0,Ft="星纹熄灭了，按顺序再试一次",bt=Dt+1600,ut(262);return}Wt++,ut(540+Wt*112),Ft="",bt=0,Wt===Xt.length&&(Rt=!1,ie.visible=!1,Yt(ut))}}function Yt(st){const ut=O();if(!(!ut||m.current)){if(!Et){wt=!wt;return}if(wt=!1,ut.kind==="cross"&&P==="钥匙"&&Wt<Xt.length){Rt=!0,Ft="",bt=0;return}m.begin(ut,()=>U(ut,st))}}function U(st,ut){const H=st.target;H&&(H.reaction=Dt+2250),st.kind==="meet"?(At&&At!==H&&(At.arrived=Tt.clone()),At=H,Tt.copy(H.p.position),Ft=st.verb==="安抚"?st.label+"放松下来，跟上了你":st.label+"回应了你，与你同行"):st.kind==="secret"?(Ft=m.branch==="bond"?"伙伴接住了光，身边亮起一圈星尘。":"远处浮现了一座许愿台。",At&&m.branch==="bond"&&a(At.p,16751057,2.8,1,.85)):st.kind==="beacon"?(Ft="暖光穿过了整片夜空。",a(n,16758872,8,0,.9).position.copy(K)):st.kind==="give"?(Ft=st.label+"接过了"+P+"，向你点头",At===H&&(At=null)):st.kind==="collect"?Ft="你拾起了"+P:st.kind==="cross"?Ft="门后传来你自己的回声":(Ft=st.verb==="护送至"?"暖光照亮了归途，伙伴平安到家了":st.label+"亮起了引路的光",st.verb==="护送至"&&At&&(At.arrived=K.clone(),At.arrived.z+=1.45,At=null)),h(K,Dt),ut(550+vt*82),bt=Dt+2100,Et=!1,vt++,et.visible=k.visible=R.visible=V.visible=!1}function A(st,ut){if(ht||O())return;ht=st==="keep"?"收藏":"放飞";const H={title:g,answer:ht,...m.ending(st==="keep"),route:v.map(mt=>mt.prompt)},{ending:X}=H;function q(mt){const D=mt.endings||[mt.adventure].filter(Boolean);mt.endings=[H,...D.filter(ot=>(ot.named||ot.answer)!==H.named)],mt.adventure=H}q(i);let ft=!1;try{const mt="dream.v1."+i.id,D=localStorage.getItem(mt);if(D){const ot=JSON.parse(D);ot.text===i.text&&(q(ot),i.endings=ot.endings,localStorage.setItem(mt,JSON.stringify(ot)),ft=!0)}}catch{}Ft=[fa(i,"end"),X+(ft?" 已写入档案 ":"")+m.complete(H)].filter(Boolean).join("　"),bt=Dt+6500,ct=Dt,ut(1174),St.position.copy(tt),St.position.y-=1.3,St.visible=!0}function Q(st,ut,H,X){Dt=H,y==null||y(ut,X,st,!!O()&&w===O(),K,-1),d==null||d(ut,X,st,!!O()&&w===O(),K),tt.copy(ut);const q=O();for(const nt of e.targets)if(nt.arrived){const{x:pt,z:yt}=nt.arrived;nt.p.position.set(pt,l(pt,yt),yt),nt.p.rotation.y=.12*Math.sin(st)}if(At&&(q==null?void 0:q.kind)==="give"&&q.target===At&&(At.arrived=Tt.clone(),At=null),At){const nt=innerWidth<600,pt=nt?.75:1.1,yt=nt?3.6:2.4,Bt=_t.set(ut.x-pt*Math.cos(X)-yt*Math.sin(X),0,ut.z+pt*Math.sin(X)-yt*Math.cos(X)),gt=st>0,zt=gt?Math.min(1,(H-(At.last||H))*.004):1;At.last=H,Tt.lerp(Bt,zt);const kt=At.p,Ut=/鲸|猫头鹰/.test(At.name);kt.position.set(Tt.x,(f?ut.y-(Ut?-.32:1.08):l(Tt.x,Tt.z)+(Ut?2.24:0))+(gt?.08*Math.abs(Math.sin(st*6)):0),Tt.z),kt.rotation.y=X+.34*Math.sin(st*2),Ut&&/鲸/.test(At.name)&&kt.scale.setScalar(.37)}if(St.visible){const nt=(H-ct)/4400;St.rotation.y=st*.85,St.material.opacity=Math.max(0,1-nt),ht==="放飞"&&st?St.position.y=tt.y-1.3+5*nt:St.scale.setScalar(1-.68*Math.min(nt,1)),nt>=1&&(St.visible=!1)}if(k.visible=!!q,R.visible=(q==null?void 0:q.kind)==="collect",V.visible=(q==null?void 0:q.kind)==="cross",et.visible=(q==null?void 0:q.kind)==="secret"||(q==null?void 0:q.kind)==="beacon",!q)return;if(et.visible){const nt=q.kind==="secret";lt.visible=nt,xt.visible=!nt,et.position.set(nt?-at*4:at*5,0,nt?6:-5),et.position.y=it(et.position,nt?7:5)+.13*Math.sin(st*2),et.rotation.y=Math.atan2(ut.x-et.position.x,ut.z-et.position.z),lt.rotation.z=st*.55,K.copy(et.position)}else if(R.visible)R.position.y=Pt+.15*Math.sin(st*1.8),R.rotation.y=.76*Math.sin(st),K.copy(R.position);else if(V.visible)K.copy(V.position);else{const nt=q.target;K.copy(nt.p.position),q.kind==="place"?(K.y=it(K,4.8),/星塔|灯塔|小屋/.test(nt.name)&&(K.z+=2.3)):/鲸|猫头鹰/.test(nt.name)||(K.y+=1.25)}k.position.copy(K),k.position.y+=q.kind==="cross"?1.86:R.visible?.66:.95,Z.position.y=.35+.11*Math.sin(st*3),k.rotation.y=st;const ft=K.x-ut.x,mt=K.z-ut.z,D=Math.hypot(ft,mt,f?K.y-ut.y:0);Et=D<Ct.stopDistance+.46,V.visible&&P==="钥匙"&&(V.rotation.y=Math.atan2(-ft,-mt)),Et?wt=!1:Rt=!1;const ot=Math.atan2(ft,-mt)+X,B="↑↗→↘↓↙←↖"[(Math.round(ot*8/Vs)%8+8)%8];Ct.distance=B+" "+Math.ceil(D)+" m"}const Ct={talk:m,frameSpeaker(st){var mt,D;k.visible=!1;const ut=(mt=m.current)==null?void 0:mt.name,H=e.targets.find(ot=>ot.name===ut)||((D=v.find(ot=>ot.label===ut))==null?void 0:D.target);if(!H)return;const X=H.p.position.clone();X.y+=H.spirit||/猫头鹰|鲸/.test(H.name)?0:/鹿/.test(H.name)?1.35:/猫|狗|兔|狐/.test(H.name)?1.05:1.35;const q=H.spirit?1.15:/鲸/.test(H.name)?6:st.aspect<.7?2.9:2.45,ft=/鲸/.test(H.name)?new $().subVectors(st.position,X):new $(0,0,1).applyQuaternion(H.p.quaternion);ft.y=0,ft.lengthSq()<.001&&(ft.z=1),ft.setLength(q),st.position.copy(X).add(ft),st.position.y+=.24,X.y-=q*.13,st.lookAt(X)},cast:L,get boost(){return wt&&w===O()?x?(_==null?void 0:_.index)===0||(_==null?void 0:_.count)>=3?3:2:1.35:1},get stopDistance(){var st,ut;return I&&w===O()&&((st=O())==null?void 0:st.kind)!=="cross"?4:((ut=O())==null?void 0:ut.kind)==="cross"?P==="钥匙"?3.65:.65:2},title:g,steps:v,code:Xt,symbols:Vt,rune:Zt,get locked(){return Rt},get progress(){return Wt},update:Q,act:Yt,finish:A,get destination(){return wt?K:null},get guide(){return wt},stop(){wt=!1},get nearby(){return Et},get step(){return O()},get index(){return vt},get answer(){return ht},get message(){return Dt<bt?Ft:""}};return Ct}const aa=Math.PI*2;function D_({scene:i,group:t,shape:e,ball:n,box:s,cone:r,ink:o,gold:a,white:c,heights:l,material:f,lit:u,glow:p,moving:h,rng:g,text:v,art:m,compact:d,batch:_,flying:b}){const M=R=>R.test(v),y=f(8009282),S=f(12987942),x=f(16772561),T=f(2184310),I=(R,V)=>t(i,R,l(R,V),V),w=(R,V,k,N,z,Y,P,Z)=>e(R,s,V,k,N,z,Y,P,Z),L=(R,V,k,N,z)=>{const Y=new $(...k),P=new $(...N),Z=P.clone().sub(Y),dt=Y.lerp(P,.5);e(R,new De(.64,1,1,7),V,dt.x,dt.y,dt.z,z,Z.length(),z).quaternion.setFromUnitVectors(new $(0,1,0),Z.normalize())},F=M(/狐狸|猫咪|小狗|兔子/)?1.65:0;if(M(/鹿/)){const R=I(F,-1.45),V=m.register(R,"星角鹿"),k=f(M(/白鹿|雪鹿/)?16773858:13138759);e(R,n,k,0,.88,0,.34,.38,.61),e(R,n,k,0,1.19,.33,.235,.47,.233).rotation.x=.27;const N=t(R,0,1.57,.46);e(N,n,k,0,0,0,.33,.32,.34),e(N,n,x,0,-.108,.235,.207,.154,.183),e(N,n,o,0,-.066,.402,.076,.048,.04);for(const z of[-1,1]){e(N,n,k,z*.353,.154,0,.091,.205,.081).rotation.z=-z*.86,e(N,n,o,z*.168,.024,.282,.047,.067,.035),e(N,n,c,z*.16,.045,.31,.014);for(const Z of[-.33,.31])L(R,k,[.16*z,.07,Z],[.196*z,.88,Z],.069),e(R,n,o,z*.16,.066,Z,.075,.071,.09);for(let Z=0;Z<5;Z++)e(R,n,c,z*(.25+.056*Math.sin(Z*.79)),1+Z%2*.081,Z*.122-.26,.03);const Y=[[z*.13,.2,0],[z*.23,.51,-.06],[z*.45,.68,-.1],[z*.52,.88,-.08]];for(let Z=1;Z<Y.length;Z++)L(N,a,Y[Z-1],Y[Z],.046-Z*.006);L(N,a,Y[1],[z*.17,.76,-.1],.023),L(N,a,Y[2],[z*.36,.93,-.08],.021);const P=e(N,new me(.048),a,...Y[3],1,1.53,1);p(P,16761975,.61,0,.83)}h.push(z=>{R.rotation.y=-.42+.18*Math.sin(z),N.rotation.x=Math.sin(z*.82)*.11+V.energy*.48,N.rotation.z=.09*Math.sin(z*1.44),b&&(R.position.y=4+.2*Math.sin(z))})}if(M(/猫头鹰|夜枭/)){const R=t(i),V=m.register(R,"月光猫头鹰");e(R,n,y,0,0,0,.34,.435,.28),e(R,n,x,0,-.12,.1,.26,.29,.22);for(const k of[-1,1]){e(R,r,y,k*.205,.374,0,.139,.228,.13).rotation.z=-k*.33;for(const[z,Y,P]of[[x,.194,.184],[a,.312,.109],[o,.365,.084],[c,.44,.019]])e(R,n,z,k*.14,.119,Y,P);const N=t(R,k*.263,.022,0);for(let z=0;z<4;z++)e(N,n,z%2?T:y,k*(.21+z*.037),.04-z*.064,0,.288,.076,.08);h.push(z=>N.rotation.z=k*Math.sin(z*5)*.54)}e(R,r,a,0,.005,.366,.057,.152,.058).rotation.x=-2.93,h.push(k=>R.position.set(1+.58*Math.sin(k*.73),(b?5.6:2.14)+.21*Math.cos(k*1.5)+V.energy,-1.36))}if(M(/神社|鸟居|古寺|寺庙|樱花/)){const R=I(0,-6.8),V=m.register(R,"朱砂鸟居");for(const N of[-1,1]){w(R,S,2*N,2,0,.34,4.9,.35),w(R,o,2*N,.3,0,.44,1,.46),w(R,a,2*N,.82,0,.45,.075,.47),w(R,o,2*N,4.06,0,.69,.18,.6);for(let z=0;z<3;z++){const Y=N*(1.34-z*.388);w(R,y,Y,3.23,0,.023,.55,.023);const P=e(R,n,S,Y,2.92,0,.165,.203,.165);e(R,n,a,Y,2.731,0,.096,.041,.096),p(P,16750135,5,0,.89)}}w(R,S,0,3.55,0,5.64,.24,.22),w(R,S,0,4.33,0,6.16,.27,.48),w(R,o,0,4.53,0,6.7,.22,.71),w(R,y,0,3.97,.16,.58,.84,.13),e(R,new me(.16),a,0,3.96,.26,1,1.55,.5);for(const N of[-1,1])w(R,o,N*3.39,4.62,0,.86,.21,.71).rotation.z=N*.24;const k=p(R,16756313,4,3.25,.25);h.push(N=>k.material.opacity=.19+.07*Math.sin(N)+V.energy*.62)}if(M(/灯塔|海岸|海边|海岛|航海/)){const R=I(4,-9),V=m.register(R,"引航灯塔");e(R,new fr(1),o,0,-.25,0,3,1.12,2.7);for(let Y=0;Y<6;Y++)e(R,new De(1-(Y+1)*.065,1-Y*.065,1,16),Y%2?x:S,0,Y+1,0,1);e(R,new De(1,1,.2,16),T,0,6.55,0,1),e(R,new De(.58,.58,1,12),a,0,7.1,0,1),e(R,r,S,0,8,0,1,.95,1);for(let Y=0;Y<6;Y++)w(R,o,.58*Math.sin(Y*aa/6),7.1,.58*Math.cos(Y*aa/6),.08,1.16,.08);const k=p(R,16767626,6,7,.9),N=t(R,0,7,0),z=e(N,r,new Ae({color:16772513,transparent:!0,opacity:.09,depthWrite:!1,blending:ir}),0,0,6,1.5,12,1.5);z.rotation.x=-Math.PI/2,h.push(Y=>{N.rotation.y=Y*.59,k.material.opacity=.59+.32*Math.cos(Y*.59)+V.energy})}if(M(/木屋|雪夜|雪村|小屋|山村|风车/)){const R=I(2.5,-6),V=m.register(R,"松林小屋");w(R,y,0,1,0,3.6,2.55,3);for(const N of[-1,1])w(R,M(/雪/)?x:T,N,2.75,0,2.7,.25,3.65).rotation.z=-N*.62,w(R,a,N*1.08,1.3,1.51,.72,.83,.06),w(R,y,N*1.08,1.3,1.56,.07,.85,.056),w(R,y,N*1.08,1.3,1.56,.74,.07,.056);e(R,new yn(2.53,1.39,4),y,0,2.78,0,1,1,.83).rotation.y=Math.PI/4,w(R,o,0,.74,1.536,.83,1.73,.09),w(R,y,1,3.31,0,.52,1.7,.62);const k=p(R,16758097,3,1.27,.62);if(k.position.z=1.64,h.push(N=>k.material.opacity=.46+.06*Math.sin(N*3)+V.energy),M(/风车/)){const N=t(R,0,3.03,1.96);for(let z=0;z<4;z++){const Y=t(N);Y.rotation.z=z*aa/4,w(Y,y,0,1.31,0,.105,2.62,.1),w(Y,x,.25,1.71,0,.44,1.65,.07)}e(N,n,a,0,0,.1,.23),h.push(z=>N.rotation.z=z*.48)}}if(M(/樱花|桃花|枫叶|秋天|落叶/)){const R=M(/枫叶|秋天|落叶/),V=u(R?16750139:16759519),k=Array.from({length:d?120:260},()=>[g()*22-11,g()*9,g()*22-11]),N=_(new li(.052),V,k.length,(Y,P)=>{Y.position.set(...k[P]),Y.scale.set(.82,1.44,.32),Y.rotation.set(0,P*.23,P)}),z=new Ze;h.push(Y=>{for(let P=0;P<N.count;P++){const[Z,dt,Mt]=k[P];z.position.set(Z+.58*Math.sin(Y+P),(dt+9-Y*.57%9)%9,Mt+.39*Math.cos(P+Y)),z.rotation.set(Y+P,P,Y*.83+P),z.scale.set(.82,1.44,.32),z.updateMatrix(),N.setMatrixAt(P,z.matrix)}N.instanceMatrix.needsUpdate=!0})}}const I_=[{kind:"人物",name:"紫色星月礼裙，宽裙摆收腰",radii:[9,7,5,3,5,4],color:"紫",detail:"星月",finish:"绒毛"},{kind:"人物",name:"青色羽翼斗篷",radii:[8,1,3,6,4,2],color:"青",detail:"羽翼",finish:"金属"},{kind:"人物",name:"粉色荷花裙",radii:[9,7,5,3,5,4],color:"粉",detail:"花瓣",finish:"水晶"},{kind:"人物",name:"银色收腰长袍",radii:[9,7,5,3,5,4],color:"银",detail:"花瓣",finish:"金属"},{kind:"动物",name:"橙色狐狸，圆肚细颈",radii:[9,7,5,3,5,4],color:"橙",detail:"花瓣",finish:"金属"},{kind:"动物",name:"白色猫咪",radii:[9,7,5,3,5,4],color:"白",detail:"花瓣",finish:"金属"},{kind:"动物",name:"金色小狗",radii:[9,7,5,3,5,4],color:"金",detail:"花瓣",finish:"金属"},{kind:"动物",name:"银灰兔子",radii:[9,7,5,3,5,4],color:"银",detail:"花瓣",finish:"绒毛"},{kind:"建筑",name:"蓝色流线尖塔",radii:[9,6,4,3,2,1],color:"蓝",detail:"流苏",finish:"金属"},{kind:"建筑",name:"紫色洋葱圆顶",radii:[9,6,4,3,2,1],color:"紫",detail:"花瓣",finish:"金属"},{kind:"建筑",name:"青色宝塔飞檐",radii:[9,6,4,3,2,1],color:"青",detail:"花瓣",finish:"金属"},{kind:"建筑",name:"红色锥形钟楼",radii:[9,6,4,3,2,1],color:"红",detail:"花瓣",finish:"金属"},{kind:"物件",name:"金色流苏提灯",radii:[9,6,4,3,2,1],color:"金",detail:"流苏",finish:"金属"},{kind:"物件",name:"蓝水晶花瓶",radii:[9,7,5,3,5,4],color:"蓝",detail:"花瓣",finish:"水晶"},{kind:"物件",name:"粉色莲花灯",radii:[4,7,8,7,5,3],color:"粉",detail:"花瓣",finish:"金属"},{kind:"物件",name:"银色魔法瓶",radii:[9,7,5,3,5,4],color:"银",detail:"花瓣",finish:"金属"}];function N_(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Ue;c.morphTargetsRelative=a;let l=0;for(let f=0;f<i.length;++f){const u=i[f];let p=0,h=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const g in u.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(u.attributes[g]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const g in u.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(u.morphAttributes[g]),h++}if(h!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of morph attributes."),null;if(t){let g;if(e)g=u.index.count;else if(u.attributes.position!==void 0)g=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,g,f),l+=g}}if(e){let f=0;const u=[];for(let p=0;p<i.length;++p){const h=i[p].index;for(let g=0;g<h.count;++g)u.push(h.getX(g)+f);f+=i[p].attributes.position.count}c.setIndex(u)}for(const f in r){const u=lf(r[f]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;c.setAttribute(f,u)}for(const f in o){const u=o[f][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[f]=[];for(let p=0;p<u;++p){const h=[];for(let v=0;v<o[f].length;++v)h.push(o[f][v][p]);const g=lf(h);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;c.morphAttributes[f].push(g)}}}return c}function lf(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){const f=i[l];if(t===void 0&&(t=f.array.constructor),t!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=f.itemSize),e!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=f.normalized),n!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;const u=f.isInterleavedBufferAttribute?_n:f.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*e}const o=new t(r),a=new In(o,e,n);let c=0;for(let l=0;l<i.length;++l){const f=i[l];if(f.isInterleavedBufferAttribute){const u=c/e;for(let p=0,h=f.count;p<h;p++)for(let g=0;g<e;g++){const v=f.getComponent(p,g);a.setComponent(p+u,g,v)}}else o.set(f.array,c);c+=f.count*e}return s!==void 0&&(a.gpuType=s),a}const U_=new Float64Array(1);new Int32Array(U_.buffer);const cs=Math.PI*2,F_={金:16759368,银:11782911,白:16774370,蓝:3565252,青:1617071,绿:5815156,紫:10247900,粉:15892648,红:12598352,橙:15429937,黑:2498617,棕:8737331};function as(i,t,e,n,s,r=0,o=!1){const a=new Rl(i.map((h,g)=>new qt(h,t*g/(i.length-1)))),c=[],l=[],f=o?32:64,u=o?14:32;a.getPoints(u).forEach(({x:h,y:g},v)=>{for(let m=0;m<f;m++){const d=cs*m/f,_=e*h*(1+s*Math.cos(n*d+r*v/u));c.push(Math.cos(d)*_,g,Math.sin(d)*_);const b=v*f+m,M=v*f+(m+1)%f;v&&l.push(b-f,b,M,M,M-f,b-f)}});const p=new Ue;return p.setAttribute("position",new pe(c,3)),p.setIndex(l),p.computeVertexNormals(),p}function O_({scene:i,group:t,shape:e,put:n,ball:s,ink:r,white:o,gold:a,glow:c,moving:l,rng:f,text:u,heights:p,flying:h,compact:g}){const v=[],m=new fn({color:16762999,metalness:.52,roughness:.23,emissive:5580808}),d=(w,L=.44)=>new fn({color:w,roughness:L,side:Cn});function _(w,L=null){const F=I_.filter(k=>k.kind===w),R=F[L??Math.floor(f()*F.length)],V=new ne(F_[R.color]).offsetHSL((f()-.5)*.045,0,0);return{...R,color:V,fold:6+Math.floor(f()*8),curve:R.radii.map(k=>k/9*(.91+f()*.18))}}const b=(w,L,F,R=m,V=.012)=>{const k=n(w,new le(new we(L,V,8,44),R),0,F);return k.rotation.x=Math.PI/2,k};function M(w,L,F,R){const V=new Qf(L.map(k=>new $(...k)));return n(w,new le(new Ll(V,18,F,7),R))}function y(w,L){const F={p:w,name:L,energy:0};return v.push(F),F}function S(w,L){const F=/紫色|紫裙/.test(u)?0:/粉色/.test(u)?2:null,R=_("人物",F),{color:V,curve:k,fold:N}=R,z=/魔女|魔法师|巫师|女巫|星术师/.test(L),Y=/公主|王子|国王|女王/.test(L),P=/探险家|旅人|水手/.test(L),Z=/精灵/.test(L);z&&V.set(5719725),Y&&V.set(12337516),P&&V.set(3437690),Z&&V.set(4832412);const dt=d(V,R.finish==="金属"?.3:.56),Mt=d(/奶奶|爷爷|老人/.test(L)?13222869:3482423),St=d(16762777),at=d(16157831),it=t(w,0,1.5,0),Pt=y(w,L);if(z){e(it,s,dt,0,.263,-.04,.52,.052,.46),n(it,new le(as([1,.85,.57,.43,.2,.012],.67,.316,8,.04),dt),0,.245,-.04).rotation.z=.19,b(it,.29,.348,m,.027),e(it,new me(.071),a,-.13,.916,-.04,1,1.62,1);const K=t(w,.58,.15,.18);e(K,new De(.025,.034,1.59,7),m,0,.72,0,1);const tt=e(K,new me(.13),a,0,1.64,0,1,1.55,1);c(tt,9559807,1.13,0,.82),l.push(_t=>{tt.rotation.y=_t,K.position.y=.19+.06*Math.sin(_t*2)})}else if(Y){b(it,.235,.286,m,.039);for(let K=0;K<9;K++){const tt=K*cs/9;e(it,new yn(.076,.202,5),m,Math.sin(tt)*.23,.38,Math.cos(tt)*.23,1,K%3?1:1.47,1)}e(it,new me(.063),a,0,.352,.281,1,1.44,1)}else if(P)e(it,s,dt,0,.222,0,.42,.044,.39),e(it,s,dt,0,.281,0,.291,.164,.284),b(it,.288,.301,m,.021),e(w,s,Mt,0,.881,-.235,.308,.331,.183);else if(Z){for(const K of[-1,1])e(it,s,St,.294*K,.01,0,.064,.174,.064).rotation.z=-K*.95,e(it,s,m,.357*K,.1,0,.022);b(it,.24,.433,a,.012)}const et=[.44,.37,.275,.172,.196,.15].map((K,tt)=>K*(.75+.32*k[tt])),lt=.34+f()*.13;n(w,new le(as(et,1.22-lt,1,N,.076,1.8),dt),0,lt),b(w,et[0],lt+.01,m,.019),b(w,et[3]+.012,lt+(1.22-lt)*.6,m,.029),e(w,s,St,0,1.236,0,.093,.13,.092),e(it,s,St,0,0,0,.26,.274,.246),e(it,s,Mt,0,.066,-.068,.302,.285,.265);for(let K=-4;K<=4;K++){const tt=K*.285;e(it,s,Mt,.232*Math.sin(tt),.184+.027*Math.sin(K),.218*Math.cos(tt),.077,.108+.03*Math.cos(K),.06).rotation.z=.39}const J=[],xt=[];for(const K of[-1,1]){const tt=K;e(it,s,Mt,tt*.245,.01,.04,.062,.193,.11),e(it,s,Mt,tt*.237,.221,-.086,.118,.118,.118),e(it,s,m,tt*.25,-.14,.106,.025,.047,.025),xt.push(e(it,s,r,tt*.103,.001,.226,.035,.05,.023)),e(it,s,o,tt*.095,.019,.246,.011),e(it,s,at,tt*.147,-.062,.196,.042,.019,.013),M(it,[[.065*tt,.079,.233],[.108*tt,.091,.218],[.144*tt,.078,.199]],.009,Mt);const _t=t(w,tt*.173,1.158,0);e(_t,s,dt,0,-.061,0,.107,.125,.107),e(_t,s,St,0,-.279,0,.055,.185,.056),b(_t,.058,-.39,m,.011),e(_t,s,St,0,-.47,0,.06,.083,.053),e(_t,s,St,.044,-.455,.029,.03,.048,.026);const vt=t(w,tt*.102,.57,0);e(vt,s,o,0,-.26,0,.075,.275,.077),e(vt,s,dt,0,-.504,.034,.094,.072,.139),e(vt,s,m,0,-.48,.144,.043,.027,.025),J.push({arm:_t,leg:vt,sign:K});for(let Et=0;Et<5;Et++){const ht=Et*cs/5;e(it,s,Et%2?a:dt,tt*.217+Math.cos(ht)*.042,.178+.043*Math.sin(ht),.186,.034,.032,.027)}}M(it,[[-.039,-.084,.231],[0,-.097,.232],[.039,-.084,.231]],.007,d(11289675)),b(w,.171,1.202),e(w,new me(.054),a,0,1.12,.202,1,1.4,1);for(let K=0;K<N;K++){const tt=cs*K/N;e(w,new me(.028),a,Math.sin(tt)*et[0],lt-.024,Math.cos(tt)*et[0],1,1.55,1)}if(Z||h||R.detail==="羽翼")for(const K of[-1,1])for(let tt=0;tt<6;tt++){const _t=e(w,s,d(tt%2?16768957:16774655),K*(.38+tt*.029),.83+tt*.07,-.21,.085,.34+tt*.036,.046);_t.rotation.z=K*(-1.99+tt*.23)}return l.push(K=>{it.rotation.z=.05*Math.sin(K*1.5)+Pt.energy*.26,it.rotation.y=.12*Math.sin(K*.9),xt.forEach(tt=>tt.scale.y=.05*(Math.cos(K*2+1.3)>.996?.14:1))}),{limbs:J,state:Pt}}function x(w,L,F){const R=/狐/.test(w),V=/兔/.test(w),k=/狗|犬/.test(w),N=_("动物",R?0:k?2:V?3:1),z=d(/白/.test(w)?16774107:/黑/.test(w)?3156288:/橘|橙/.test(w)?14846526:N.color,.86),Y=d(16773849),P=d(16160662),Z=[0,1.62,-.75][L],dt=[-1,-2.35,-3.76][L],Mt=/睡|打盹/.test(F),St=/跳|蹦/.test(F),at=/跑|追/.test(F),it=t(i,Z,0,dt),Pt=t(it,0,1.07,.05),et=y(it,w);n(it,new le(as(N.curve.map((J,xt)=>[.24,.35,.37,.315,.24,.175][xt]*(.74+.42*J)),.87,1,N.fold,.018),z),0,.06),e(it,s,Y,0,.49,.256,.196,.314,.117),e(Pt,s,z,0,0,0,.468,.389,.394);for(const J of[-1,1]){const xt=t(Pt,.305*J,.235,0);xt.rotation.z=J*(k?-2.78:-.26);const K=V?.75:k?.43:R?.405:.295;for(const tt of[!1,!0]){const _t=as(k?[.65,1,.89,.03]:V?[.55,1,.79,.01]:[1,.81,.48,.01],K*(tt?.7:1),tt?.091:.15,6,.016),vt=n(xt,new le(_t,tt?P:z),0,.012,tt?.082:0);vt.scale.z=.63}if(e(Pt,s,Y,J*.092,-.092,.344,.147,.104,.091),e(Pt,s,r,J*.17,.019,.366,.068,.089,.04),e(Pt,s,o,J*.154,.05,.402,.019),e(Pt,s,P,J*.277,-.075,.313,.058,.026,.022),e(it,s,Y,J*.19,.12,.29,.145,.105,.164),!k&&!V)for(let tt=0;tt<3;tt++)M(Pt,[[J*.148,-.1,.424],[J*.33,-.098+tt*.026,.419],[J*.54,-.141+tt*.06,.394]],.004,o)}e(Pt,s,r,0,-.058,.446,.05,.035,.034);const lt=t(it,.227,.16,-.16);M(lt,[[0,0,0],[.31,.14,.01],[.49,.53,.01],[.37,.78,0]],R?.173:.083,z),e(lt,s,Y,.37,.78,0,R?.169:.086),b(it,.265,.743,m,.03),e(it,s,a,0,.67,.298,.064),l.push(J=>{it.position.x=Z+(at?Math.sin(J*1.8)*1.2:0),it.position.z=dt+(at?Math.cos(J*1.8)*.66:0),it.position.y=(St||at?Math.abs(Math.sin(J*4))*(St?.54:.14):0)+(h?4.24+.14*Math.sin(J):p(it.position.x,it.position.z))+et.energy*.4,Pt.rotation.z=.091*Math.sin(J*1.44)+et.energy*.36;const xt=Mt?1-et.energy:0;Pt.rotation.x=xt*.56+et.energy*.21,it.scale.y=1-xt*.41+Math.sin(J*2)*.015,lt.rotation.z=Math.sin(J*(k?6:2)+et.energy*3)*(.24+.52*et.energy),it.rotation.y=.19*Math.sin(J)})}function T(w,L,F,R){const V=t(i,w,p(w,L)-.24,L),k=_("建筑",R%4),N=.78+f()*.61,z=R%2?8:12,Y=d(new ne(6574474).lerp(k.color,.2)),P=d(k.color.clone().multiplyScalar(.6)),Z=new De(N,N*1.1,F,z);n(V,new le(Z,Y),0,F/2);const dt=k.curve.map((et,lt)=>et*[1,.95,.72,.6,.44,.2][lt]+(R%4===1?Math.sin(lt*.63)*.35:0)),Mt=F+N*2.14;n(V,new le(as(dt,N*2.14,N*1.26,z,.056,0,g),P),0,F),e(V,new me(.12),a,0,Mt,0,1,2.8,1);const St=[],at=[];for(let et=0;et<Math.floor(F);et++)for(let lt=0;lt<8;lt++){const J=cs*(lt+.5)/8,xt=new Tl(.105,.32,g?1:3,g?4:6);xt.translate(Math.sin(J)*N*(1.075-et*.1/F),et+.6,Math.cos(J)*N*(1.075-et*.1/F)),at.push(xt)}for(const et of[.36,F-.25,F,F+.12])St.push(new we(N*(et<1?1.1:1.055),.041,g?4:6,g?18:32).rotateX(Math.PI/2).translate(0,et,0));for(const[et,lt]of[[St,m],[at,a]])n(V,new le(N_(et),lt)),et.forEach(J=>J.dispose());const it=y(V,"星塔"),Pt=c(V,16759648,2.9,Mt,.46);l.push(et=>Pt.material.opacity=.38+.14*Math.sin(et+R)+it.energy)}function I(){const w=_("物件",/灯/.test(u)?0:/花瓶/.test(u)?1:3),L=t(i,1.66,h?5.12:1.43,-.32),F=y(L,/灯/.test(u)?"愿灯":"星瓶"),R=new Xd({color:w.color,emissive:w.color,emissiveIntensity:.42,roughness:.15,clearcoat:1,transparent:!0,opacity:.65,side:Cn});n(L,new le(as(w.curve,.62,.31,w.fold,.145,2),R),0,-.31);for(const k of[-1,1])b(L,.31*w.curve[k<0?0:5],.31*k,m,.022);e(L,new me(.119),a,0,0,0,1,1.65,1);const V=c(L,w.color,1.96,0,.65);M(L,[[-.14,.29,0],[-.17,.47,0],[0,.59,0],[.17,.47,0],[.14,.29,0]],.015,m);for(let k=0;k<6;k++){const N=cs*k/6,z=.3*w.curve[0];e(L,new me(.04),m,z*Math.sin(N),-.38,z*Math.cos(N),1,2.5,1)}l.push(k=>{L.rotation.y=k*.63+F.energy*3,L.position.y=(h?5.1:1.42)+.095*Math.sin(k),V.material.opacity=.58+.21*Math.sin(k*2)+F.energy})}return{person:S,animal:x,tower:T,relic:I,register:y,targets:v}}const Li=Math.PI*2;function B_(i,t,e,n,s=!1){const r=new hr,o=R_(i.text+Pu(i.text)),a=o.text,c=i.plan,l=Lu(a,c),f=c?[...c.places,...c.objects,...c.events,c.mood,c.action,a].join(" "):a,u=H=>H.test(f),p=u(/樱花|桃花|秋天|枫叶|落叶/),h=u(/灯塔|海|鲸|船|潜水|游泳|沙滩|湖|水面|河流|水下|大水/),g=p||u(/鹿|神社|木屋|树|森|林|花|草|山|公园|猫|狗|兔|狐狸/),v=u(/雪|冰川|冬天/),m=u(/城|宫殿|塔楼|学校|街|楼|家|房|村|车站|小镇|教室/),d=l||u(/飞|云端|天空|宇宙|星空|太空/),_=u(/雨|风暴/),b=u(/落日|夕阳|晚霞|黄昏|日出|火焰/),M=u(/黑暗|害怕|逃|追赶|恐怖|噩梦|焦虑|紧张|恐惧|不安/),y=new ne(p?"#ff97c9":b?"#ff9969":v?"#a6e9ff":M?"#da5985":i.hue),S=new ne(p?"#ffaccb":b?"#ff9261":M?"#8e477e":g?"#81d8cb":h?"#68bfff":"#c28aff").lerp(y,.22),x=t()*30;r.fog=new As(S,.032);const T=H=>new fn({color:H,roughness:.62}),I=H=>new Ae({color:H});function w(H,X,q=0,ft=0,mt=0){return X.position.set(q,ft,mt),H.add(X),X}const L=(...H)=>w(H[0],new Le,...H.slice(1)),F=new tn,R=new Ge(1,s?14:24,s?10:16),V=new fr(1),k=new yn(1,1,9);function N(H,X,q,ft,mt,D,ot,B=ot,nt=ot){const pt=w(H,new le(X,q),ft,mt,D);return pt.scale.set(ot,B,nt),pt}const z=I(16770976),Y=I(16775137),P=T(1381938),Z=T(4405873),dt=T(v?13171455:2583668);r.add(new pr(16772863,10060478,1.22));const Mt=w(r,new ws(16768693,2.35),-8,14,6);Mt.castShadow=!0,Object.assign(Mt.shadow.camera,{left:-16,right:16,bottom:-16,top:16,near:.3,far:45}),Mt.shadow.camera.updateProjectionMatrix(),Mt.shadow.mapSize.set(1024,1024),Mt.shadow.normalBias=.026,Mt.shadow.bias=-35e-5,w(r,new ws(y,2.25),4,4,-7);const St=w(r,new iu(16759399,0,5),0,0,0),at={value:0},it=new Nn({side:cn,depthWrite:!1,uniforms:{clock:at,base:{value:S},light:{value:y},seed:{value:x}},vertexShader:`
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
 }`}),Pt=N(r,new Ge(1,64,32),it,0,0,0,54),et=n(r,4800,42,32,16775935,.14,t),lt=N(r,R,Y,-5,8,-25,3.15);e(lt,y,4.8,0,.85);const J=(H,X)=>h?0:Math.sin(H*.33+x)*Math.cos(X*.41)*.53+.25*Math.sin(X*.68+H*.15),xt=new _i(86,86,s?80:148,s?80:148);xt.rotateX(-Math.PI/2);const K=xt.attributes.position;for(let H=0;H<K.count;H++)K.setY(H,J(K.getX(H),K.getZ(H)));xt.computeVertexNormals();const tt=T(v?11131642:g?1393746:4206693),_t=new Nn({uniforms:{clock:at,base:{value:S}},vertexShader:`
 varying vec3 v;uniform float clock;void main(){v=position;v.y=.06*sin(v.x*1.7+clock)+.07*cos(v.z*2.-clock);gl_Position=projectionMatrix*modelViewMatrix*vec4(v,1.);}`,fragmentShader:`
 varying vec3 v;uniform float clock;uniform vec3 base;
 void main(){vec3 n=normalize(cameraPosition-v);float d=length(cameraPosition-v);
 float wave=sin(16.*v.z+clock+2.*sin(v.x*2.+clock+v.z)+sin(8.*v.x+v.z*9.)+sin(v.x*14.-v.z*17.+clock));
 float b=pow(max(dot(normalize(-n.xz),normalize(vec2(-5.,-25.)+vec2(wave*3.,0.))),0.),75.);
 vec3 col=mix(vec3(.006,.028,.115),base,.08+.042*wave+.56*exp(-.26*d)+smoothstep(4.,45.,d)*.9);
 col+=vec3(1.,.78,.55)*b*smoothstep(.25,1.,wave)*smoothstep(2.,12.,d);
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 }`});w(r,new le(xt,h?_t:tt)).receiveShadow=!0;const vt=new Ze;function Et(H,X,q,ft){const mt=w(r,new Ms(H,X,s?Math.ceil(q*(q>800?.38:q>=120?.73:1)):q));for(let D=0;D<q;D++)ft(vt,D),vt.updateMatrix(),D<mt.count&&mt.setMatrixAt(D,vt.matrix);return mt}Et(k,Z,64,(H,X)=>{const q=X*Li/64,ft=26+t()*10,mt=4+t()*12;H.position.set(Math.cos(q)*ft,-1,Math.sin(q)*ft),H.scale.set(4+t()*5,mt*2,6)});const ht=[];if(g||v||!h&&!m&&!d){for(let H=0;H<245;H++){const X=t()*46-23,q=t()*46-23;if(Math.abs(X)<3||Math.hypot(X,q-4)<5)continue;const ft=1+t()*4;p&&Math.abs(X)<3.2+.65*ft&&q>-12&&q<7||u(/木屋|风车|雪夜/)&&Math.hypot(X-2.5,q+6)<5||ht.push([X,J(X,q)-.2,q,ft])}Et(F,P,ht.length,(H,X)=>{const[q,ft,mt,D]=ht[X];H.position.set(q,ft+D*.26,mt),H.scale.set(.16,D*.9,.16)}),Et(p?new fr(1):k,p?T(u(/枫叶|秋天|落叶/)?15297323:16753103):v?T(13493758):dt,ht.length*3,(H,X)=>{const[q,ft,mt,D]=ht[Math.floor(X/3)],ot=X%3;H.position.set(q,ft+D*(.46+.22*ot),mt),H.scale.setScalar(D*(.28-ot*.045)),H.scale.y=D*.56,p&&(H.position.x+=Math.sin(X*3.7)*.38*D,H.position.y=ft+D*(.67+ot*.13),H.scale.set(.37*D,.26*D,.34*D))})}const Ft=[],bt=[];let Dt=0;const At=u(/快乐|开心|温馨|温暖|喜悦|幸福|兴奋|愉悦/),wt=u(/平静|宁静|安详|思念|想念|怀念/);At&&S.lerp(new ne("#ffc584"),.42),wt&&y.lerp(new ne("#9fdfff"),.36);const ct=[...o.people,...(c==null?void 0:c.people)||[]],Tt=O_({scene:r,group:L,shape:N,put:w,ball:R,ink:P,white:Y,gold:z,glow:e,moving:Ft,rng:t,text:a,heights:J,flying:l,compact:s});u(/灯笼|提灯|灯盏|魔法瓶|花瓶|水晶瓶|愿灯|一盏|神灯/)&&Tt.relic(),D_({scene:r,group:L,shape:N,ball:R,box:F,cone:k,ink:P,gold:z,white:Y,heights:J,material:T,lit:I,glow:e,moving:Ft,rng:t,text:a,art:Tt,compact:s,batch:Et,flying:l});for(const[H,X]of[...new Set(ct)].filter(q=>q&&!/^(无|自己|我|没有|未知)$/.test(q)).slice(0,4).entries()){const q=o.action(X),ft=/追逐|奔跑|跑步|追赶|逃跑/.test(q),mt=/跳舞|起舞|旋转/.test(q),D=/跳跃|蹦跳|跳起来/.test(q),ot=/低头|鞠躬|哭|点头/.test(q),B=L(r),{limbs:nt,state:pt}=Tt.person(B,X);/小孩|孩子|小朋友/.test(X)&&B.scale.setScalar(.73);const yt=(H%2?1:-1)*((s?1.14:1.65)+Math.floor(H/2)*1.4),Bt=-1-H*.8;Ft.push(gt=>{const zt=Math.sin(gt*(ft?7:2)+H),kt=yt+(ft?1.5*Math.sin(gt):0);B.position.set(kt,l?4.15+.32*Math.sin(gt+H):J(kt,Bt),Bt),(D||mt)&&(B.position.y+=Math.abs(Math.sin(gt*3.1))*(D?.46:.15)),B.rotation.x=ot?.27+.22*Math.sin(gt*2.5):0,B.rotation.z=mt?.12*Math.sin(gt*3):0,B.rotation.y=mt?gt*1.5:-yt*.23;for(const{arm:Ut,leg:te,sign:Jt}of nt)Ut.rotation.z=Jt===1&&(/挥手|招手/.test(q)||pt.energy>.08)?2.54+.42*Math.sin(gt*5):Jt*(l?1.42:mt?1.8+zt*.55:.27),Ut.rotation.x=Jt*zt*(ft?.78:.1),te.rotation.x=-Jt*zt*(ft?.76:.09)}),e(B,16768407,1.3,1.25,.22)}if(l){for(let ft=0;ft<7;ft++){const mt=ft*Li/7,D=L(r,Math.sin(mt)*12,5+Math.sin(mt*.5)*6,-Math.cos(mt)*12);D.rotation.y=-mt,bt.push(D);for(const ot of[1.86,2.01])w(D,new le(new we(ot,.022,8,80),ot<2?z:Y));for(let ot=0;ot<12;ot++){const B=Li*ot/12,nt=N(D,new me(.08),Y,Math.sin(B)*1.935,Math.cos(B)*1.935,0,1,ot%3?1:2.8,1);nt.rotation.z=-B,(!s||ot%3===0)&&e(nt,y,.93,0,.63)}Ft.push(ot=>D.rotation.z=ot*.16+ft)}const H=I(16772863);H.transparent=!0,H.opacity=.062,H.depthWrite=!1;const X=Array.from({length:24},()=>[t()*44-22,1+t()*10,t()*44-22]);Et(new Ge(1,9,6),H,120,(ft,mt)=>{const[D,ot,B]=X[Math.floor(mt/5)];ft.position.set(D+mt%5-2,ot+t()*.6,B+t()),ft.scale.set(1.3+t(),.5+t()*.48,1.2)});const q=L(r);for(let ft=0;ft<9;ft++){const mt=L(q,t()*11-5,6+t()*2,-7-t()*6);for(const D of[-1,1]){const ot=L(mt);N(ot,R,Y,D*.21,0,0,.245,.025,.091),Ft.push(B=>ot.rotation.z=D*(.26+.7*Math.sin(B*4+ft)))}}Ft.push(ft=>{q.rotation.y=ft*.12,q.position.y=Math.sin(ft*.6)*1.4})}if(u(/灯|思念|心愿|愿望|怀念|庙|古镇|节日|烟火|烟花/))for(let H=0;H<24;H++){const X=L(r,t()*26-13,0,t()*26-13),q=t()*7+2;N(X,new De(.17,.11,.39,8),z,0,0,0,1),N(X,F,P,0,-.2,0,.21,.022,.21),e(X,16750402,2.4,0,.7),Ft.push(ft=>X.position.y=q+Math.sin(ft*.54+H)*.64)}if(u(/火车|列车|地铁|车厢|铁轨/)){const H=L(r);for(let X=0;X<5;X++){const q=L(H,(X-2)*3,0,0);N(q,F,T(8926030),0,.91,0,2.92,1.35,1.4),N(q,F,P,0,1.6,0,3.01,.14,1.53);for(const ft of[-.95,0,.95])N(q,F,z,ft,1.12,0,.57,.48,1.42);for(const ft of[-.91,.91])N(q,R,P,ft,.27,0,.29,.29,.77)}Ft.push(X=>H.position.set((X*2+25)%50-25,l?5:.4,-6))}function O(H,X,q,ft){if(l&&Math.hypot(H,q-4)<6)return;const mt=L(r,H,X,q);N(mt,k,Z,0,-ft*.54,0,ft,ft*1.3,ft).rotation.z=Math.PI,N(mt,V,dt,0,0,0,ft*1.06,ft*.23,ft*1.06),Ft.push(D=>mt.position.y=X+.25*Math.sin(D*.5+H))}if(d||!g&&!m&&!h)for(let H=0;H<14;H++)O((t()-.5)*38,4+t()*8,(t()-.5)*36,.65+t()*1.8);if(m)for(let H=0;H<15;H++)Tt.tower((H%2?1:-1)*(4+t()*5),12-H*1.9,2+t()*6,H);if(u(/城堡|宫殿|古堡/)){Tt.tower(0,-15,9,0);for(const H of[-1,1])Tt.tower(H*2.1,-14,6,1)}if(u(/鲸|鱼|海豚/)){const H=L(r),X=Tt.register(H,"星鲸"),q=new fn({color:8709887,emissive:3579903,emissiveIntensity:.8});for(let B=0;B<54;B++){const nt=t()*3.45-1.75,pt=t()*2.4+.23,yt=Math.sqrt(1-(nt/2.35)**2);N(H,R,q,nt,.89*yt*Math.sin(pt),.939*yt*Math.cos(pt),.012+t()*.021)}const ft=n(H,200,1.62,.84,10087167,.091,t);ft.position.y=.26;const mt=T(3701428),D=T(12774906);N(H,R,mt,0,0,0,2.35,.88,.93),N(H,R,D,-.25,-.31,0,1.94,.61,.84),N(H,R,mt,1.95,.14,0,1.54,.42,.44).rotation.z=.23;const ot=L(H,3.25,.49,0);for(const B of[-1,1])N(ot,R,mt,.15,0,B*.66,.55,.12,1).rotation.y=B*.5,N(H,R,mt,.1,-.37,B*.99,.53,.14,.94).rotation.z=-.37,N(H,R,P,-1.34,-.08,B*.764,.089),N(H,R,Y,-1.37,-.06,B*.84,.024);for(let B=0;B<16;B++)N(H,R,Y,t()*2-1,.87,t()*.13-.065,.023);Ft.push(B=>{H.position.set(Math.sin(B*.23)*5,(l?5.4:2.48)+X.energy+Math.sin(B*.65)*.68,-4+Math.cos(B*.23)),H.rotation.set(.27,B*.23+.35,.1*Math.cos(B)),ot.rotation.z=.36*Math.sin(2*B)})}if(o.animals.forEach((H,X)=>Tt.animal(H,X,o.action(H))),u(/船|帆/)){const H=L(r,-3.5,0,-4);N(H,V,Z,0,.1,0,1.4,.42,.64),N(H,F,P,0,1.24,0,.07,2.5,.07),N(H,k,Y,.35,1.48,0,.74,1.88,.1),Ft.push(X=>H.rotation.z=.09*Math.sin(X))}if(!h&&!v&&(g||u(/花|草|花园/))){let X=function(){return new fn({color:16757983,emissive:7481687})};const H=Array.from({length:840},()=>{const q=t()*32-16,ft=t()*32-16;return[q,J(q,ft),ft,.14+t()*.29]});Et(new yn(.014,1,4),dt,H.length,(q,ft)=>{const[mt,D,ot,B]=H[ft];q.position.set(mt,D+B*.48,ot),q.scale.set(1,B,1)}),Et(new li(1),X(),H.length*5,(q,ft)=>{const[mt,D,ot,B]=H[Math.floor(ft/5)],nt=ft*Li/5;q.position.set(mt+Math.sin(nt)*.048,D+B,ot+Math.cos(nt)*.048),q.scale.set(.036,.038,.064),q.rotation.set(-.38,nt,0,"YXZ")}),Et(V,z,H.length,(q,ft)=>{const[mt,D,ot,B]=H[ft];q.position.set(mt,D+B+.026,ot),q.rotation.set(0,0,0),q.scale.setScalar(.032)}),Et(new yn(1,1,3),dt,6200,q=>{const ft=t()*32-16,mt=t()*32-16,D=.06+t()*.23;q.position.set(ft,J(ft,mt)+D*.4,mt),q.rotation.set(0,t()*Li,.3),q.scale.set(.025,D,.024)})}const Vt=n(r,1700,26,13,_?11787519:16770202,v?.17:.092,t);(_||v)&&Ft.push(H=>{const X=Vt.geometry.attributes.position;for(let q=0;q<X.count;q++)X.setY(q,(q*1.618+13-H*(_?4:.67)%13)%13);X.needsUpdate=!0});const Xt=i.text.split(/[，。！？、；,!?\n]+/).map(H=>H.trim()).filter(Boolean).flatMap(H=>H.match(/.{1,26}/gu)||[]).slice(0,8);Xt.length||Xt.push(i.title);function Wt(H){const X=w(H,new le(new we(.25,.009,8,36),z));X.rotation.x=.56}let Rt=null;const ie=Xt.map((H,X)=>{const q=X*Li/Xt.length+.2,ft=6+X%3*2,mt=Math.sin(q)*ft,D=4-Math.cos(q)*ft,ot=l?5+X%4*2.3:J(mt,D)+1.35,B=N(r,new me(.14),z,mt,ot,D);return B.scale.set(1,1.75,1),e(B,16760160,1.25,0,1),Wt(B),Ft.push(nt=>{B.rotation.y=nt,B.position.y=ot+.15*Math.sin(nt+X)}),B});if(r.traverse(H=>{!s&&H.isMesh&&H.material.isMeshStandardMaterial&&(H.castShadow=!0,H.receiveShadow=!0)}),s&&!h&&!l){const H=new Nn({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 p;void main(){p=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 p;void main(){gl_FragColor=vec4(.015,.009,.065,.49*(1.-smoothstep(.0,.49,length(p))));}"}),X=new _i(1.5,1.2);for(const q of Tt.targets){if(/星鲸|夜枭|猫头鹰|星塔|灯塔|小屋|鸟居|星瓶|愿灯/.test(q.name))continue;const ft=w(r,new le(X,H));ft.rotation.x=-Math.PI/2,Ft.push(()=>{const{x:mt,z:D}=q.p.position;ft.position.set(mt,J(mt,D)+.045,D),ft.rotation.order="YXZ",ft.rotation.x=-Math.PI/2-Math.atan(J(mt,D+.5)-J(mt,D-.5)),ft.rotation.y=Math.atan(J(mt+.5,D)-J(mt-.5,D))})}}const Zt=n(r,172,1,1,16768135,.16,t);Zt.visible=!1;let Yt=-1/0,U=null;function A(H,X){Yt=X,Zt.position.copy(H),St.position.copy(H),St.position.y+=.44}const Q=L_({d:i,story:o,art:Tt,scene:r,group:L,put:w,shape:N,glow:e,sparks:n,heights:J,flying:l,gold:z,white:Y,burst:A}),Ct=new Set;let st="",ut=0;return{scene:r,flying:l,quest:Q,touch(H,X,q){var D;const ft=H.intersectObjects(Tt.targets.map(ot=>ot.p),!0).find(ot=>ot.object.isMesh);if(!ft)return;let mt=ft.object;for(;mt&&mt.parent!==r;)mt=mt.parent;if(U=Tt.targets.find(ot=>ot.p===mt),!!U){if(Q.nearby&&((D=Q.step)==null?void 0:D.target)===U){Q.act(q);return}!/塔|小屋|鸟居|灯|星瓶/.test(U.name)&&!Q.locked&&Q.talk.chat(U.name,Q.step),st="✧ "+ge(U.name)+" · Spark activated",ut=X+1900,A(ft.point,X),q(920)}},get passed(){return Dt},get nearest(){return Rt},update(H,X,q,ft,mt=0){at.value=H,Pt.position.copy(X),et.rotation.y=H*.009;const D=Math.max(0,(q-Yt)/1350),ot=Math.max(0,1-D);for(const gt of Tt.targets)gt.energy=Math.max(gt===U?ot:0,Math.min(1,Math.max(0,((gt.reaction||0)-q)/1800)));Zt.visible=D<1,Zt.visible&&(Zt.scale.setScalar(.12+D*1.7),Zt.material.opacity=ot,Zt.rotation.y=D*2),St.intensity=ot*3,!_&&!v&&(Vt.rotation.y=H*.026,Vt.position.y=.31*Math.sin(H*.64)),Ft.forEach(gt=>gt(H));const B=X.y;X.y=0,X.clampLength(0,20);const nt=J(X.x,X.z)+1.6;X.y=l?vs.clamp(B,nt,16):nt,Q.update(H,X,q,mt);for(const gt of bt){if(!gt.visible)continue;const zt=gt.worldToLocal(X.clone());if(Math.abs(zt.z)<.46&&Math.hypot(zt.x,zt.y)<1.86){gt.visible=!1,A(gt.position,q),Dt++,ft(550+60*Dt),st=Dt===7?"All seven gates lit":"Star gates · "+Dt+" / 7";const kt=fa(i,"gate"+bt.indexOf(gt));kt&&(st+=" · "+kt),ut=q+1800}}let pt=1/0;Rt=null,ie.forEach((gt,zt)=>{if(Ct.has(zt))return;const kt=X.distanceTo(gt.position);kt<1.85?(A(gt.position,q),Ct.add(zt),gt.visible=!1,st=[Xt[zt],fa(i,"piece"+zt)].filter(Boolean).join(" · "),ut=q+5500,ft(680+zt*50)):kt<pt&&(pt=kt,Rt=gt.position)});const yt=Rt?Math.atan2(Rt.x-X.x,X.z-Rt.z)+mt:0,Bt="↑↗→↘↓↙←↖"[(Math.round(yt*8/Li)%8+8)%8];return[q<ut?"「"+st+"」":Ct.size===Xt.length?"All fragments found":Bt+"  Find a spark · "+Math.ceil(pt)+" m",Ct.size+" / "+Xt.length]},dispose(){r.traverse(H=>{var X,q;(X=H.geometry)==null||X.dispose(),(q=H.material)==null||q.dispose(),H.isInstancedMesh&&H.dispose()}),Mt.shadow.dispose(),tt.dispose(),_t.dispose()}}}const z_=""+new URL("atlas-small-1HOPauSb.webp",import.meta.url).href,k_=""+new URL("atlas-CKfR4c88.webp",import.meta.url).href,$n=Math.PI*2,Ie=i=>document.querySelector(i);function cf(i){let t=17;for(const e of i)t=Math.imul(t,31)+e.charCodeAt(0)>>>0;return()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296}function H_(i,t,e,n,s,r,o){const a=new jx({canvas:i,antialias:!0}),c=new hr,l=new an(68,1,.04,65);c.background=new ne(1381440),c.fog=new As(2170960,.055);const f=l.position;f.set(0,1.56,t.length?-1:2);let u=(e==null?void 0:e.yaw)||0,p=(e==null?void 0:e.pitch)??(t.length?0:.28),h=(e==null?void 0:e.idx)||0,g=null;e&&f.copy(e.pos);const v=new AbortController,m=(B,nt,pt)=>B.addEventListener(nt,pt,{signal:v.signal}),d=matchMedia("(pointer:coarse), (max-width:700px)").matches;let _=d?1.25:1.6;function b(){a.setPixelRatio(Math.min(devicePixelRatio,_)),a.setSize(innerWidth,innerHeight),l.aspect=innerWidth/innerHeight,l.updateProjectionMatrix()}b(),m(window,"resize",b);function M(B,nt,pt,yt=0,Bt=0,gt=0){const zt=new le(nt,pt);return B.add(zt),zt.position.set(yt,Bt,gt),zt}const y=B=>new Ae(B),S=new fn({color:16761964,metalness:.48,roughness:.25}),x=new fn({color:2433086});c.add(new pr(16772607,11638271,1.6));const T=new ws(16768687,2.6);T.position.set(3,5,3),c.add(T);function I(B,nt,pt,yt=.015,Bt=S){const gt=M(B,new we(nt,yt,8,80),Bt,0,pt);return gt.rotation.x=Math.PI/2,gt}const w=new Qd().load(d?z_:k_,()=>{L[1].needsUpdate=!0}),L=[0,1].map(B=>{const nt=B?w.clone():w;return nt.colorSpace=gn,nt.repeat.x=.497,nt.offset.x=B*.5+.001,nt.anisotropy=4,nt}),F=new _i(4.31,8.58),R=new De(.14,.19,8.6,12);for(let B=0;B<12;B++){const nt=new Le;c.add(nt),nt.rotation.y=$n*B/12;const pt=L[+(B%3===0)];M(nt,F,y({map:pt,color:13024746}),0,4.29,-8),M(nt,F,y({map:pt,color:8879817}),0,-4.29,-8).scale.y=-1,M(nt,R,x,2.14,4.3,-7.89);for(const yt of[.22,7.98,8.4])M(nt,new De(.25,.26,.12,12),S,2.14,yt,-7.89)}M(c,new ys(8.5,100),y({color:593193,transparent:!0,opacity:.77}),0,0).rotation.x=-Math.PI/2;for(const B of[1.2,1.32,3.21,3.28,4.75,4.83,7.5])I(c,B,.012,.01);for(let B=0;B<48;B++){const nt=$n*B/48,pt=M(c,new me(.08),S,Math.sin(nt)*3.06,.018,Math.cos(nt)*3.06);pt.rotation.y=nt,pt.scale.set(.48,.12,B%4?1:3)}for(const B of[5.8,6.1,8.48])I(c,B===8.48?8:2.7,B,.045);const V=document.createElement("canvas");V.width=V.height=128;const k=V.getContext("2d"),N=k.createRadialGradient(64,64,0,64,64,64);N.addColorStop(0,"white"),N.addColorStop(.28,"#ffffff60"),N.addColorStop(1,"#ffffff00"),k.fillStyle=N,k.fillRect(0,0,128,128);const z=new Ed(V);function Y(B,nt,pt,yt,Bt){const gt=new Sd(new Wf({map:z,color:nt,transparent:!0,opacity:Bt,blending:ir,depthWrite:!1}));return gt.scale.setScalar(pt),gt.position.y=yt,B.add(gt),gt}function P(B,nt,pt,yt,Bt,gt,zt=Math.random){const kt=[];for(let Jt=0;Jt<nt;Jt++){const Me=zt()*$n,se=Math.sqrt(zt())*pt;kt.push(Math.sin(Me)*se,zt()*yt,Math.cos(Me)*se)}const Ut=new Ue;Ut.setAttribute("position",new pe(kt,3));const te=new Yf(Ut,new El({color:Bt,size:gt,map:z,transparent:!0,depthWrite:!1,blending:ir}));return B.add(te),te}const Z=P(c,2600,8,11,16768415,.073);P(c,2600,14,3,11656703,.12).position.y=8.5;const dt=[];for(let B=0;B<3;B++)I(c,1.25+B*.28,4.8,.019).rotation.set(.55+B*.9,B*1.7,.4);const Mt=M(c,new Ge(.44,36,24),y({color:16772541}),0,4.8);Y(Mt,16759912,4,0,.83);for(let B=0;B<12;B++){const nt=B*$n/12,pt=M(c,new me(.1),y({color:16766090}),Math.sin(nt)*2.7,5.94,Math.cos(nt)*2.7);pt.scale.y=1.7}function St(B,nt){const pt=cf(B.id+B.text),yt=nt*$n/12,Bt=new Le;c.add(Bt),Bt.position.set(Math.sin(yt)*4,0,-Math.cos(yt)*4);const gt=new ne(B.hue).offsetHSL((pt()-.5)*.12,0,-.09);for(const[Fe,nn,ze,un,ci]of[[.47,.56,.08,.16,x],[.22,.37,.48,.68,x],[.44,.22,.87,.17,S],[.46,.46,.98,.09,x]])M(Bt,new De(Fe,nn,un,32),ci,0,ze);for(const[Fe,nn]of[[.55,.065],[.47,.16],[.32,.4],[.245,.74],[.46,1.025]])I(Bt,Fe,nn);I(Bt,.34,1.03,.012,y({color:gt}));const zt=new Le;Bt.add(zt),zt.position.y=1.56;const kt=.24+pt()*.105,Ut=.85+pt()*.42,te=pt()*.13,Jt=[[0,-.31],[.16,-.3],[kt,-.21],[kt+.028,-te],[kt,.08],[.12,.24],[.085,.29],[.09,.39]],Me=new Rl(Jt.map(([Fe,nn])=>new qt(Fe,nn*Ut))),se=new Cl(Me.getPoints(44),48),fe=new Nn({transparent:!0,depthWrite:!1,uniforms:{tint:{value:gt}},vertexShader:`
 varying vec3 N,V;
 void main(){vec4 p=modelViewMatrix*vec4(position,1.);N=normalMatrix*normal;V=-p.xyz;gl_Position=projectionMatrix*p;}`,fragmentShader:`
 varying vec3 N,V;uniform vec3 tint;
 void main(){vec3 n=normalize(N),v=normalize(V);float f=pow(1.-abs(dot(n,v)),2.);
 float s=pow(max(0.,dot(reflect(-v,n),normalize(vec3(-.6,.7,.3)))),28.);
 gl_FragColor=vec4(tint*(.52+f)+vec3(f*.85+s),.23+.73*f+.68*s);
 #include <colorspace_fragment>
 }`});M(zt,se,fe);const dn=M(zt,new li(.084+pt()*.04,0),new qd({color:gt,emissive:gt,emissiveIntensity:.65,flatShading:!0})),Xe=I(zt,.177,0,.005);Xe.rotation.z=pt()*3,Xe.rotation.x=pt()*2,P(zt,85,kt*.74,.34,16777215,.026,pt).position.y=-.18,Y(zt,gt,1.6,0,.48),Y(zt,gt,.68,0,.95);const re=.39*Ut;for(const Fe of[re,re-.085])I(zt,.104,Fe,.019);M(zt,new De(.083,.07,.112,20),S,0,re+.052),M(zt,new me(.058),y({color:gt}),0,re+.15),I(zt,.161,-.298*Ut,.014);const Be=M(zt,new Ge(.43,12,8),y({visible:!1}));Be.userData.i=nt,dt.push({base:Bt,body:zt,core:dn,hit:Be,phase:pt()*$n})}const at=Math.floor(h/12)*12;t.slice(at,at+12).forEach(St);const it=new Le;c.add(it);for(let B=0;B<36;B++){const nt=$n*B/36,pt=2.5+Math.sin(7*nt)*1.3,yt=M(it,new me(.06),y({color:B%2?16768161:10091263}),Math.sin(nt)*pt,3.4+Math.cos(nt*5)*.64,Math.cos(nt)*pt);yt.scale.y=1.8,Y(yt,yt.material.color,.78,0,.7)}const Pt=Ie("#help"),et=Ie("#focusDream"),lt=Ie("#stick"),J=new Set,xt=new qt,K=new Fl,tt=getComputedStyle(lt).display!=="none";function _t(B){if(h=(B+t.length)%t.length,Math.floor(h/12)*12!==at){o({idx:h,pos:new $(0,1.56,0),yaw:-h%12*$n/12,pitch:0});return}g=dt[h-at].base.position.clone().multiplyScalar(.51),g.y=1.56,s(460+h%12*24)}let vt=!1,Et,ht=null,Ft=null,bt,Dt=0;const At=Ie("#room"),wt=Ie("#back");let ct=null;const Tt=document.createElement("button");Tt.id="gate",Tt.textContent=ge("✧ 伙伴家园");const O=p_(At,Tt,t.length>0),Vt=vu(Ie("#tourBar"),ie),Xt=l_(Ie("#tourBar"),t,B=>{const nt=B%12*$n/12;o({idx:B,yaw:-nt,pitch:0,pos:new $(Math.sin(nt)*2,1.56,-Math.cos(nt)*2),direct:!0})}),Wt=document.createElement("button");Wt.id="sail",Wt.textContent=E("✧ 每周探险","✧ Weekly quest"),Ie("#tourBar").append(Wt),Wt.onclick=()=>{ct||ht||Ft||(Ct(),O.close(),At.classList.add("visiting"),Rt(!1))};function Rt(B,nt=0,pt=!1){ct==null||ct.dispose(),Ct(),ct=(B?r_:s_)({reset:Ct,joy:xt,chart:()=>Rt(!B,nt,pt),id:nt,hard:pt,swap:(yt,Bt=pt)=>Rt(!1,yt,Bt),room:At,renderer:a,glow:Y,sparks:P,keys:J,exit:Zt,still:n,ping:s})}function ie(B,nt){var Bt;if(["home","plant","wish","decor"].includes(B)&&O.invite()){ct&&Zt();return}if(B==="dream"){ct&&Zt(),O.close(),et.click();return}ct||Tt.click();const pt=Ie("#haven");if(!pt)return;const yt={expand:"expand",plant:"tab1",decor:"tab2",home:"tab0"}[B];yt&&!(B==="home"&&pt.querySelector("#starterTask:not([hidden])"))&&((Bt=pt.querySelector('[data-action="'+yt+'"]'))==null||Bt.click()),(B==="gather"||B==="wish")&&(pt.querySelector('[data-life="open"]').click(),B==="wish"&&Ie("#islandLife [data-life=tab4]").click()),pt.querySelector("section p").textContent=nt}function Zt(){try{Vt(vn()),Xt()}catch{}Ct(),ct==null||ct.dispose(),ct=null,At.classList.remove("visiting")}Tt.onclick=()=>{ht||ct||Ft||(Ct(),O.close(),At.classList.add("visiting"),ct=S_(At,a,Y,P,n,s,Zt,J,xt,Ct,ie))};function Yt(B){O.close();const nt=t[B],pt=dt[B-at];o_(nt),bt={idx:B,pos:f.clone(),yaw:u,pitch:p},g=null,Ct(),ut=null,a.shadowMap.enabled=!d,a.shadowMap.type=Zs,ht=B_(nt,cf(nt.id+nt.text),Y,P,d),Et=y_(At,ht.quest,s,()=>vt=!1);const yt=pt.body.getWorldPosition(new $),Bt=new an(68,l.aspect,.04,80);if(Bt.position.set(0,ht.flying?5:1.6,l.aspect<.6?5.35:4),ht.flying){const Ut=document.createElement("div");Ut.id="flight",Ut.innerHTML='<button aria-label="Up">↑</button><button aria-label="Down">↓</button>',At.append(Ut);for(const[te,Jt]of[...Ut.children].entries()){const Me=te?"lower":"raise";Jt.onpointerdown=se=>{Jt.setPointerCapture(se.pointerId),J.add(Me)},Jt.onlostpointercapture=()=>J.delete(Me)}}const gt=new Dn(d?384:640,d?384:640),zt=M(c,new ys(1,64),y({map:gt.texture,transparent:!0,depthTest:!1,fog:!1}));zt.renderOrder=100,zt.position.copy(yt),Ft={begin:performance.now(),center:yt,view:Bt,rt:gt,portal:zt,from:l.quaternion.clone(),to:null};const kt=l.clone();kt.lookAt(yt),Ft.to=kt.quaternion,At.className="entering",wt.textContent="‹ Museum",wt.onclick=()=>o(bt),Ie("#add").textContent="Journal",Ie("#add").onclick=()=>r(nt,bt),Ie(".heading").firstChild.textContent="✧　"+ge(nt.title)+"　✧",Ie(".heading div").textContent="",et.textContent="Follow light",et.onclick=()=>{if(nt.id==="SKY"&&(ht.passed>=7||!ht.nearest))return o(bt);ht.quest.stop(),vt=!vt},i.setAttribute("aria-label","Dream world")}function U(){if(!Ft)return;const{rt:B,portal:nt}=Ft;c.remove(nt),nt.geometry.dispose(),nt.material.dispose(),B.dispose(),Ft=null}function A(B){const{begin:nt,center:pt,view:yt,rt:Bt,portal:gt,from:zt,to:kt}=Ft,Ut=n?1:Math.min(1,Math.max(0,(B-nt)/2700)),te=Ut*Ut*(3-2*Ut);f.lerpVectors(bt.pos,pt,te*.982),l.quaternion.slerpQuaternions(zt,kt,Math.min(1,te*3)),gt.quaternion.copy(l.quaternion),gt.scale.setScalar(.105+.32*te),gt.material.opacity=Math.min(1,Ut*4);const Jt=l.aspect;yt.aspect=Jt,yt.updateProjectionMatrix();const Me=2*f.distanceTo(pt)*Math.tan(l.fov*Math.PI/360),se=gt.scale.x*2/Me;Bt.texture.repeat.set(se/Jt,se),Bt.texture.offset.set(.5-se/Jt/2,.5-se/2),ht.update(n?0:Ut,yt.position,B,s),a.setRenderTarget(Bt),a.render(ht.scene,yt),a.setRenderTarget(null),a.render(c,l),(se>Math.hypot(1,Jt)||Ut===1)&&(U(),u=p=0,f.copy(yt.position),Dt=n?0:Ut,At.className="dreaming",Ct(),s(1046))}function Q(B){if(ht)return;const nt=dt[B-at];if(Math.hypot(f.x-nt.base.position.x,f.z-nt.base.position.z)>2.65){_t(B);return}s(880),Yt(B)}Ie("#prev").onclick=()=>_t(h-1),Ie("#next").onclick=()=>_t(h+1),et.onclick=()=>t.length?Q(h):Ie("#add").click();for(const B of["#prev","#next"])Ie(B).hidden=t.length<2;m(window,"keydown",B=>{if(!document.querySelector("#friends,#islandLife[open],#weekBook[open],#album[open]")){if(ct){B.code==="Escape"?Zt():J.add(B.code);return}if(B.code==="KeyE"&&t.length&&!B.repeat){ht&&!Ft?Et.activate():Q(h);return}if(ht&&B.code==="Escape"){o(bt);return}ht!=null&&ht.flying&&B.code==="Space"&&B.preventDefault(),J.add(B.code)}}),m(window,"keyup",B=>J.delete(B.code));function Ct(){J.clear(),xt.set(0,0),lt.firstChild.style.transform=""}m(window,"blur",Ct);function st(B){const nt=lt.getBoundingClientRect();xt.set(B.clientX-nt.left-48,B.clientY-nt.top-48).clampLength(0,34),lt.firstChild.style.transform="translate("+xt.x+"px,"+xt.y+"px)",xt.divideScalar(34)}lt.onpointerdown=B=>{lt.setPointerCapture(B.pointerId),st(B)},lt.onpointermove=B=>{lt.hasPointerCapture(B.pointerId)&&st(B)},lt.onlostpointercapture=()=>{xt.set(0,0),lt.firstChild.style.transform=""};let ut;i.onpointerdown=B=>{ut||(i.setPointerCapture(B.pointerId),ct==null||ct.start(B),ut={x:B.clientX,y:B.clientY,id:B.pointerId,total:0})},i.onpointermove=B=>{if((ut==null?void 0:ut.id)!==B.pointerId)return;const nt=B.clientX-ut.x,pt=B.clientY-ut.y;if(ut.total+=Math.hypot(nt,pt),ut.x=B.clientX,ut.y=B.clientY,ct)return ct.move(B,nt,pt,ut.total);ut.total>5&&(g=null,u-=nt*.005,p=vs.clamp(p-pt*.004,-1.18,1.4))},i.onpointercancel=B=>{B.pointerId===(ut==null?void 0:ut.id)&&(ct==null||ct.finish(!0),ut=null)},i.onpointerup=B=>{if((ut==null?void 0:ut.id)!==B.pointerId)return;const nt=ut.total<6;if(ut=null,ct==null||ct.finish(nt),!nt||Ft)return;if(ct)return ct.tap(B);if(K.setFromCamera(new qt(2*B.clientX/innerWidth-1,1-2*B.clientY/innerHeight),l),ht){ht.touch(K,performance.now(),s);return}const pt=K.intersectObjects(dt.map(yt=>yt.hit),!1)[0];pt&&Q(at+pt.object.userData.i)};let H=performance.now();const X=new $,q=new $,ft=new $(0,1,0);let mt=0,D=0;function ot(B){var Me;const nt=Math.min(.075,(B-H)/1e3);if(H=B,ct)return ct.frame(B);if(Ft){A(B);return}if(d&&!document.hidden&&(mt++,D+=nt,mt===60)){const se=D>2.25?Math.max(.85,_-.2):D<1.25?Math.min(1.25,_+.1):_;se!==_&&(_=se,b()),mt=D=0}const pt=n?0:B*.001;Z.rotation.y=pt*.018,it.rotation.y=pt*.038;const yt=se=>Number(J.has(se)),Bt=yt("ArrowLeft")-yt("ArrowRight");if(u+=Bt*nt*1.8,X.set(yt("KeyD")-yt("KeyA")+xt.x,0,yt("KeyS")-yt("KeyW")+yt("ArrowDown")-yt("ArrowUp")+xt.y).clampLength(0,1),ht!=null&&ht.quest.talk.current){vt=!1,Ct(),Et.update();const se=f.clone(),fe=l.quaternion.clone();ht.quest.frameSpeaker(l),a.render(ht.scene,l),f.copy(se),l.quaternion.copy(fe);return}if(ht){const se=ht.flying?Math.sign(yt("Space")+yt("raise")-yt("ShiftLeft")-yt("ShiftRight")-yt("lower")):0;(X.lengthSq()||Bt||ut||se)&&(vt=!1,ht.quest.stop());const fe=ht.quest.destination||(vt?ht.nearest:null);if(fe){X.subVectors(fe,f),ht.flying||(X.y=0);const nn=Math.atan2(-X.x,-X.z)-u;u+=Math.atan2(Math.sin(nn),Math.cos(nn))*(n?1:1-Math.exp(-nt*5)),p*=Math.exp(-nt*5);const ze=X.length(),un=ht.quest.destination?ht.quest.stopDistance:.6;f.addScaledVector(X.normalize(),n?Math.max(0,ze-un):Math.min(ze,nt*4.4*ht.quest.boost))}else ht.flying&&(X.applyAxisAngle(new $(1,0,0),p),se&&(X.y=se)),f.addScaledVector(X.applyAxisAngle(ft,u),nt*(ht.flying?6.4:4.2));l.rotation.set(p,u,0,"YXZ"),Dt+=n?0:nt;const[dn,Xe]=ht.update(Dt,f,B,s,u);Et.update(),(dn.startsWith("「")||!ht.nearest)&&(vt=!1);const re=((Me=t[h])==null?void 0:Me.id)==="SKY"&&(ht.passed>=7||!ht.nearest);et.hidden=!re&&(!ht.nearest||dn.startsWith("「"));const Be=re?"✧ My museum":vt?"Stop":"Follow light";et.textContent!==Be&&(et.textContent=Be),Pt.textContent!==dn&&(Pt.textContent=dn);const Fe=ht.flying?(tt?"Hold ↑ ↓ to fly":"Space up · Shift down")+"　"+f.y.toFixed(1)+" m　✦ "+Xe+"　◎ "+ht.passed+"/7":"Fragments　"+Xe;Ie(".heading div").textContent!==Fe&&(Ie(".heading div").textContent=Fe),a.render(ht.scene,l);return}if((X.lengthSq()||Bt)&&(g=null),g){const se=n?1:1-Math.exp(-nt*5);f.lerp(g,se);const fe=Math.atan2(-g.x,-g.z)-u;u+=Math.atan2(Math.sin(fe),Math.cos(fe))*se,p*=1-se,f.distanceTo(g)<.01&&Math.cos(fe)>.999&&(g=null)}else f.addScaledVector(X.applyAxisAngle(ft,u),nt*2.9);f.y=0,f.clampLength(0,7.35);for(const se of dt)X.subVectors(f,se.base.position),X.length()<.83&&f.copy(se.base.position).add(X.setLength(.83));f.y=1.56,l.rotation.set(p,u,0,"YXZ"),l.getWorldDirection(q);let gt=.86;dt.forEach(({body:se,base:fe,core:dn,phase:Xe},re)=>{se.position.y=1.56+.053*Math.sin(pt*1.45+Xe),se.rotation.y=pt*.47+Xe,dn.rotation.x=pt+Xe,X.subVectors(fe.position,f),X.y=0;const Be=X.normalize().dot(q);!g&&Be>gt&&(gt=Be,h=at+re)});const zt=dt[h-at],kt=zt&&Math.hypot(f.x-zt.base.position.x,f.z-zt.base.position.z)<=2.65,Ut=zt?(kt?"Visit":"Approach")+" · "+ge(t[h].title):"Write a dream",te=t[h],Jt=te?(t.length>12?"Room "+(at/12+1)+" · ":"")+te.date+"　·　"+te.symbols.split(" · ")[0]+"　·　"+(h+1)+" / "+t.length:"Write a dream to light a bottle";Ie(".heading div").textContent!==Jt&&(Ie(".heading div").textContent=Jt),et.textContent!==Ut&&(et.textContent=Ut,Pt.textContent=tt?"Move with joystick · Drag to look · Tap a bottle":"WASD to move · Drag to look · Press E"),a.render(c,l)}return e!=null&&e.direct&&(l.rotation.set(p,u,0,"YXZ"),Yt(h)),e!=null&&e.direct||O.start(),a.setAnimationLoop(ot),()=>{U(),Zt(),ht==null||ht.dispose(),v.abort(),a.setAnimationLoop(null),c.traverse(B=>{var nt,pt;(nt=B.geometry)==null||nt.dispose(),(pt=B.material)==null||pt.dispose()}),L.forEach(B=>B.dispose()),z.dispose(),a.dispose(),a.forceContextLoss()}}export{H_ as explore};
